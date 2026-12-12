import { readFile } from 'node:fs/promises';
import { restoreBackup } from '../lib/server/leads/backups.js';
import { getStore } from '../lib/server/storage/store.js';

const source = process.argv[2];
if (!source) {
  console.error('Provide an encrypted backup file to restore into the designated isolated store.');
  process.exitCode = 1;
} else {
  try {
    // Require the real production ID as an independent guard against selecting the production store.
    if (!process.env.EQBAL_PRODUCTION_BLOB_STORE_ID) throw new Error('Missing production store identifier');
    const store = getStore();
    if (store.kind !== 'isolated') throw new Error('Restore requires an isolated Vercel Blob store');
    const outcome = await restoreBackup(store, JSON.parse(await readFile(source, 'utf8')), process.env.LEADS_BACKUP_KEY);
    console.log(JSON.stringify(outcome));
  } catch {
    console.error('Restore did not complete. Inspect the isolated configuration and snapshot integrity before retrying.');
    process.exitCode = 1;
  }
}
