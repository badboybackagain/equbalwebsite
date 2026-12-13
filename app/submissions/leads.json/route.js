import { privateHeaders, privateText } from '@/lib/server/auth/http.js';
import { requestSession } from '@/lib/server/auth/session.js';
import { getConsolidatedLeads } from '@/lib/server/leads/repository.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    if (!await requestSession(request)) return privateText('Sign-in required.', 401);
    const snapshot = await getConsolidatedLeads();
    return Response.json(snapshot, { headers: privateHeaders({ 'Content-Disposition': 'attachment; filename="leads.json"' }) });
  } catch {
    return privateText('The consolidated enquiries file is temporarily unavailable.', 503);
  }
}
