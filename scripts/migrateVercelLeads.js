import { createHash } from 'node:crypto';
import { isAbsolute } from 'node:path';
import { createBlobStore } from '../lib/server/storage/store.js';
import { createFileStore, initializeStore } from '../lib/server/storage/file-store.js';
import { archivePath, decodeLead, recordPrefix, recordPath } from '../lib/server/leads/repository.js';
import { deliveryPath, restoredDelivery } from '../lib/server/webhook/delivery.js';
import { consolidatedSchema } from '../lib/server/validation/enquiry.js';

try {
  const mode = process.argv[2];
  const output = process.argv[3];
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const expected = process.env.EQBAL_PRODUCTION_BLOB_STORE_ID?.replace(/^store_/, '');
  if (!['--inventory', '--export'].includes(mode) || !token || !expected || token.split('_')[3] !== expected ||
      (mode === '--export' && (!isAbsolute(output || '') || process.env.EQBAL_BLOB_EXPORT_AUTHORIZED !== '1'))) {
    throw new Error('Explicit source credentials and mode required');
  }
  const source = createBlobStore({ kind: 'production', storeId: expected, auth: { token } });
  const archive = await source.read(archivePath);
  const rows = new Map();
  const notifications = {};
  for await (const key of source.list(recordPrefix)) {
    const id = key.slice(recordPrefix.length, -5);
    if (key !== recordPath(id) || rows.has(id)) throw new Error('Unexpected source key');
    const record = decodeLead((await source.read(key))?.value, id);
    rows.set(id, {
      ...record, status: record.status ?? 'new', updatedAt: record.updatedAt ?? record.createdAt,
      statusUpdatedAt: record.statusUpdatedAt ?? record.createdAt, idempotencyKey: id,
    });
    notifications[id] = restoredDelivery((await source.read(deliveryPath(id)))?.value);
  }
  if (archive && consolidatedSchema.parse(archive.value).leads.some(lead => !rows.has(lead.id))) {
    throw new Error('Archive contains records absent from authoritative listing. Reconcile before export.');
  }
  const leads = [...rows.values()].sort((a, b) => a.id.localeCompare(b.id));
  const checksum = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
  const sha256 = checksum(leads);
  if (mode === '--export') {
    const snapshot = { schemaVersion: 1, updatedAt: new Date().toISOString(), leads, notifications, operations: {} };
    await initializeStore(output, { hosted: true, importData: snapshot });
    const verified = await createFileStore(output, { hosted: true }).snapshot();
    if (verified.leads.length !== rows.size || checksum(verified.leads) !== sha256 ||
        checksum(verified.notifications) !== checksum(notifications)) throw new Error('Export integrity mismatch');
  }
  console.log(JSON.stringify({ mode, count: rows.size, sha256 }));
} catch (error) {
  console.error('Blob inventory or export stopped: ' + (error.code || error.message));
  process.exitCode = 1;
}
