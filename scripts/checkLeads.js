import { getStore, StorageError } from '../lib/server/storage/store.js';

const messages = {
  configuration: 'Set LEADS_FILE_PATH to an absolute private file path for the intended environment.',
  missing: 'The configured lead file or directory is missing. Recover the existing store if this environment has already taken enquiries.',
  permissions: 'This process needs read and write access to the file and its private directory. Check the owner and permissions.',
  'invalid-json': 'The configured lead file contains invalid JSON or records that fail the storage schema. Preserve the file for recovery.',
};

try {
  if (!process.env.LEADS_FILE_PATH) throw new StorageError('configuration');
  const store = getStore();
  if (store.kind !== 'file') throw new StorageError('configuration');
  await store.check();
  console.log('Lead store is readable, valid and writable by this process. No records changed.');
} catch (error) {
  const code = error instanceof StorageError ? error.code : 'unavailable';
  console.error(`Lead store check failed (${code}). ${messages[code] ?? 'Check private storage and try again.'}`);
  process.exitCode = 1;
}
