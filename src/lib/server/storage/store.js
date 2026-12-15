import 'server-only';
import { createFileStore, filePath } from './file-store.js';
export { StorageError } from './storage-error.js';

export function getStore() {
  return createFileStore(filePath(), { hosted: true, local: process.env.NODE_ENV === 'development' });
}
