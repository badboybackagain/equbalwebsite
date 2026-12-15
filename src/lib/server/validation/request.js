import 'server-only';
import { isTrustedOrigin } from '../auth/http.js';

export function sameOrigin(request) {
  return isTrustedOrigin(request);
}

export class RequestBodyError extends Error {
  constructor(status) { super('Invalid enquiry request'); this.status = status; }
}

export async function readSmallJson(request, maximumBytes) {
  if (!/^application\/json\s*(?:;|$)/i.test(request.headers.get('content-type') ?? '')) throw new RequestBodyError(415);
  if (Number(request.headers.get('content-length')) > maximumBytes) throw new RequestBodyError(413);
  if (!request.body) throw new RequestBodyError(400);

  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let body = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maximumBytes) throw new RequestBodyError(413);
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error instanceof RequestBodyError ? error : new RequestBodyError(400);
  } finally {
    reader.releaseLock();
  }
}
