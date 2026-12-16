import { boardsForGrade, enquiryBoards } from '../../enquiry-boards.js';
import { z } from 'zod';
import { leadStatuses } from '../leads/lead-status.js';

export const leadId = z.uuidv4().transform((value) => value.toLowerCase());
const grade = z.number().int().min(7).max(12);
const board = z.enum(enquiryBoards);
const name = z.string().trim().min(2, 'Enter a parent or guardian name.').max(80).regex(/^[^\p{Cc}\p{Cf}]+$/u, 'Enter a name without control characters.');
const message = z.string().trim().max(500).refine((text) => !text.replace(/[\t\n\r]/g, '').match(/[\p{Cc}\p{Cf}]/u), 'Enter a message without control characters.');
const mobile = z.string().regex(/^\+91[6-9][0-9]{9}$/);

export const enquiry = z.strictObject({
  parentName: name,
  phone: z.string().trim().max(28).transform((value) => {
    const compact = value.replace(/[\s()-]/g, '');
    return compact.replace(/^(?:\+91|91(?=\d{10}$)|0(?=\d{10}$))?([6-9]\d{9})$/, '+91$1');
  }).pipe(mobile),
  grade,
  board,
  message: message.default(''),
  consent: z.literal(true, { error: 'Confirm that we may use your details to respond to this enquiry.' }),
  website: z.literal('').default(''),
  sourcePage: z.string().max(100).optional(),
}).refine(({ grade, board }) => boardsForGrade(grade).includes(board), {
  path: ['board'], message: 'Select a board available for this class.',
});

export const recordedLead = z.strictObject({
  schemaVersion: z.literal(1),
  id: leadId,
  createdAt: z.iso.datetime({ precision: 3 }),
  parentName: name,
  phone: mobile,
  grade,
  board,
  message,
  consentVersion: z.literal(1),
  source: z.literal('equbal-website'),
  sourcePage: z.string().max(100).regex(/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/).optional(),
  status: z.enum(leadStatuses).optional(),
  updatedAt: z.iso.datetime({ precision: 3 }).optional(),
  statusUpdatedAt: z.iso.datetime({ precision: 3 }).optional(),
  idempotencyKey: leadId.optional(),
});

export const consolidatedSchema = z.strictObject({
  schemaVersion: z.literal(1),
  updatedAt: z.iso.datetime({ precision: 3 }),
  leads: z.array(recordedLead).refine((rows) => new Set(rows.map((row) => row.id)).size === rows.length),
});
