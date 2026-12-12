import { getStore } from '../lib/server/storage/store.js';
import { getDelivery } from '../lib/server/webhook/delivery.js';

try {
  if (!process.env.LEADS_FILE_PATH || !process.env.N8N_WEBHOOK_URL || !process.env.N8N_WEBHOOK_SECRET || getStore().kind !== 'file') {
    throw new Error('Private JSON and n8n configuration required');
  }
  const result = await getDelivery().processDue();
  console.log(JSON.stringify(result));
} catch (error) {
  console.error('Retry job failed: ' + (error.code || 'configuration or runtime failure'));
  process.exitCode = 1;
}
