import { filePath, initializeStore } from '../lib/server/storage/file-store.js';

try {
  if (!['local', 'staging', 'production'].includes(process.env.EQBAL_DATA_ENV) || !process.env.LEADS_FILE_PATH) {
    throw new Error('configuration');
  }
  const path = filePath(process.env);
  await initializeStore(path, { hosted: process.env.EQBAL_DATA_ENV !== 'local' });
  console.log('Created and validated the empty private lead store.');
} catch (error) {
  console.error(error.code === 'EEXIST'
    ? 'Initialization refused: the destination already exists. Existing records were preserved.'
    : 'Initialization failed: ' + (error.code || 'invalid configuration'));
  process.exitCode = 1;
}
