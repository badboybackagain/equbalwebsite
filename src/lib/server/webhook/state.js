import { z } from 'zod';
import { leadId } from '../validation/enquiry.js';
const time = z.iso.datetime({ precision: 3 }).nullable();
const failure = z.enum(['configuration', 'network', 'timeout', 'rate-limit', 'upstream', 'rejected', 'restored-unconfirmed']).nullable();
export const deliveryState = z.strictObject({
  schemaVersion: z.literal(1), status: z.enum(['pending', 'delivering', 'failed', 'delivered']), attempts: z.number().int().nonnegative(),
  lastAttemptAt: time, nextAttemptAt: time, acknowledgedAt: time, failure, leaseToken: leadId.nullable(), leaseExpiresAt: time,
}).refine((state) => {
  const leased = Boolean(state.leaseToken && state.leaseExpiresAt);
  return (state.status === 'delivering' ? leased : !state.leaseToken && !state.leaseExpiresAt) &&
    (state.status === 'delivered' ? Boolean(state.acknowledgedAt) : !state.acknowledgedAt) &&
    Boolean(state.lastAttemptAt) === (state.attempts > 0);
});

export const pendingDelivery = () => ({ schemaVersion: 1, status: 'pending', attempts: 0, lastAttemptAt: null,
  nextAttemptAt: null, acknowledgedAt: null, failure: null, leaseToken: null, leaseExpiresAt: null });
