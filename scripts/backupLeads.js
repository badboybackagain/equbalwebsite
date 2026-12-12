import { lstat, readdir, readFile, rmdir, unlink } from 'node:fs/promises';
import { isAbsolute, dirname, join } from 'node:path';
import { backupKey, createBackup, unseal } from '../lib/server/leads/backups.js';
import { restoredDelivery } from '../lib/server/webhook/delivery.js';
import { createFileStore, filePath, initializeStore } from '../lib/server/storage/file-store.js';
import { getStore, StorageError } from '../lib/server/storage/store.js';

async function removeExpired(directory, retention) {
  const cutoff = Date.now() - retention * 86400000;
  async function removeIfExpired(path) {
    try {
      const info = await lstat(path);
      if (info.isFile() && info.mtimeMs < cutoff) await unlink(path);
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    // Keep supporting snapshots written by the original flat-file CLI.
    if (item.isFile() && /^eqbal-[0-9T.Z-]+[0-9a-f-]{36}\.json$/i.test(item.name)) await removeIfExpired(path);
    if (!item.isDirectory() || !/^\d{4}-\d{2}-\d{2}T[\d.Z-]+$/.test(item.name)) continue;
    try {
      for (const file of await readdir(path)) {
        if (/^[a-f\d-]{36}\.json$/i.test(file)) await removeIfExpired(join(path, file));
      }
      if ((await lstat(path)).mtimeMs < cutoff) await rmdir(path);
    } catch (error) { if (!['ENOENT', 'ENOTEMPTY', 'EEXIST'].includes(error.code)) throw error; }
  }
}

try {
  const [mode, source, target] = process.argv.slice(2);
  if (mode === '--restore') {
    if (process.env.EQBAL_DATA_ENV !== 'local' || !isAbsolute(source || '') || !isAbsolute(target || '')) {
      throw new Error('Restore requires isolated mode and absolute source and new destination paths');
    }
    const key = backupKey(process.env.LEADS_BACKUP_KEY);
    const { archive, delivery } = unseal(JSON.parse(await readFile(source, 'utf8')), key);
    const notifications = Object.fromEntries(archive.leads.map(({ id }, index) => [id, restoredDelivery(delivery[index])]));
    await initializeStore(target, { hosted: true, importData: {
      schemaVersion: 1, updatedAt: archive.updatedAt, leads: archive.leads, notifications, operations: {},
    } });
    const snapshot = await createFileStore(target).snapshot();
    console.log(JSON.stringify({ restored: snapshot.leads.length }));
  } else if (!mode) {
    const retention = Number(process.env.LEADS_BACKUP_RETENTION_DAYS || 14);
    if (!Number.isInteger(retention) || retention < 1 || retention > 365) throw new Error('Invalid snapshot retention');
    if (!process.env.LEADS_FILE_PATH) throw new StorageError('configuration');
    const store = getStore();
    if (store.kind !== 'file') throw new StorageError('configuration');
    const { path, count, sha256 } = await createBackup(store, process.env.LEADS_BACKUP_KEY);
    console.log(JSON.stringify({ snapshot: path.slice('backups/'.length), count, sha256 }));
    await removeExpired(join(dirname(filePath()), 'backups'), retention);
  } else throw new Error('Unknown backup mode');
} catch (error) {
  console.error('Backup or restore stopped: ' + (error.code || 'invalid arguments, retention or runtime failure'));
  process.exitCode = 1;
}
