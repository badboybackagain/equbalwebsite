import { z } from 'zod';
import { privateHeaders, isTrustedOrigin } from '@/lib/server/auth/http.js';
import { requestSession } from '@/lib/server/auth/session.js';
import { getLeadRepository } from '@/lib/server/leads/repository.js';
import { leadStatuses } from '@/lib/server/leads/lead-status.js';
import { leadId } from '@/lib/server/validation/enquiry.js';
import { readSmallJson, RequestBodyError } from '@/lib/server/validation/request.js';

export const runtime = 'nodejs';
const input = z.strictObject({ id: leadId, status: z.enum(leadStatuses) });
const respond = (data, status = 200) => Response.json(data, { status, headers: privateHeaders() });

export async function PATCH(request) {
  try {
    if (!await requestSession(request)) return respond({ error: 'Sign-in required.' }, 401);
    if (!isTrustedOrigin(request)) return respond({ error: 'Open the dashboard to update an enquiry.' }, 403);
    const parsed = input.safeParse(await readSmallJson(request, 512));
    if (!parsed.success) return respond({ error: 'Choose a valid admission status.' }, 422);
    const lead = await getLeadRepository().updateStatus(parsed.data.id, parsed.data.status);
    return lead ? respond({ lead }) : respond({ error: 'Enquiry not found.' }, 404);
  } catch (error) {
    if (error instanceof RequestBodyError) return respond({ error: 'Invalid request.' }, error.status);
    return respond({ error: 'The status could not be saved. Refresh and try again.' }, 503);
  }
}
