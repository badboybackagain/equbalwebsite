import 'server-only';
import { getStore, StorageError } from '../storage/store.js';
import { consolidatedSchema, leadId, recordedLead } from '../validation/enquiry.js';

export const recordPrefix = 'leads/records/';
export const archivePath = 'leads.json';
export const recordPath = (id) => `${recordPrefix}${leadId.parse(id)}.json`;

export function decodeLead(value, expectedId) {
  const verified = recordedLead.safeParse(value);
  if (!verified.success || (expectedId && verified.data.id !== expectedId)) throw new StorageError('invalid-json');
  return verified.data;
}

function samePayload(lead, fields) {
  return ['parentName', 'phone', 'grade', 'board', 'message'].every((key) => lead[key] === fields[key]);
}


export function createLeadRepository(store, now = () => new Date()) {
  async function find(candidate) {
    const parsed = leadId.safeParse(candidate);
    if (!parsed.success) return null;
    const item = await store.read(recordPath(parsed.data));
    return item ? decodeLead(item.value, parsed.data) : null;
  }

  async function accept(id, fields) {
    const validId = leadId.parse(id);
    const lead = recordedLead.parse({
      schemaVersion: 1, id: validId, createdAt: now().toISOString(), parentName: fields.parentName, phone: fields.phone,
      grade: fields.grade, board: fields.board, message: fields.message, consentVersion: 1, source: 'equbal-website',
      ...(fields.sourcePage ? { sourcePage: fields.sourcePage } : {}),
    });
    const { created, existing } = await store.createEnquiry(validId, lead);
    if (created) return { lead: created, created: true };
    if (!existing) throw new StorageError('unavailable');
    if (!samePayload(existing, lead)) return { conflict: true };
    return { lead: existing, created: false };
  }

  async function consolidated() {
    return consolidatedSchema.parse((await store.read(archivePath)).value);
  }

  return { accept, find, findByRequest: store.findByRequest, consolidated, updateStatus: store.updateStatus };
}

export function getLeadRepository() { return createLeadRepository(getStore()); }
export function getConsolidatedLeads() { return getLeadRepository().consolidated(); }
