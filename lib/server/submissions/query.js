import 'server-only';
import { z } from 'zod';
import { leadStatuses } from '../leads/lead-status.js';

const localDayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' });
const localTimeFormat = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
const dayPattern = /^\d{4}-\d{2}-\d{2}$/;
const dayMs = 86_400_000;
export const sourcePagePattern = /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/;
const dateSchema = z.string().regex(dayPattern).refine(day => {
  if (day < '2000-01-01' || day > '9999-12-31') return false;
  const stamp = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(+stamp) && stamp.toISOString().slice(0, 10) === day;
});
const filterSchema = z.object({
  q: z.string().trim().max(120).optional(),
  from: z.union([dateSchema, z.literal('')]).optional(),
  to: z.union([dateSchema, z.literal('')]).optional(),
  status: z.enum(['', 'pending', 'delivering', 'failed', 'delivered', 'scheduled']).optional(),
  admission: z.enum(['', ...leadStatuses]).optional(),
  grade: z.enum(['', '7', '8', '9', '10', '11', '12']).optional(),
  board: z.enum(['', 'CBSE', 'ICSE']).optional(),
  source: z.union([z.literal(''), z.literal('unrecorded'), z.string().max(100).regex(sourcePagePattern)]).optional(),
  preset: z.enum(['', 'today', 'yesterday', 'last7', 'last30', 'month']).optional(),
  page: z.string().regex(/^[1-9]\d{0,7}$/).optional(),
});

export class FilterError extends Error {
  name = 'FilterError';
}

export function istDay(value) {
  const parts = Object.fromEntries(localDayFormat.formatToParts(new Date(value)).map(({ type, value: part }) => [type, part]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function istTime(value) {
  return localTimeFormat.format(new Date(value));
}

function shiftDay(day, offset) {
  const value = new Date(`${day}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + offset);
  return value.toISOString().split('T')[0];
}

function midnight(day) {
  // Supported enquiry dates are in modern India, with a fixed +05:30 offset.
  return Date.parse(`${day}T00:00:00Z`) - 330 * 60 * 1000;
}

export function readFilters(input, now = new Date()) {
  const result = filterSchema.safeParse(input);
  if (!result.success) throw new FilterError('Check the dates, status and search filters. Dates must use YYYY-MM-DD.');
  const today = istDay(now);
  const { q = '', preset = '', status = '', admission = '', grade = '', board = '', source = '', page = '1' } = result.data;
  let { from = '', to = '' } = result.data;
  if (preset) {
    from = { today, yesterday: shiftDay(today, -1), last7: shiftDay(today, -6), last30: shiftDay(today, -29), month: `${today.slice(0, 7)}-01` }[preset];
    to = preset === 'yesterday' ? from : today;
  }
  if (from && to && from > to) throw new FilterError('The From date must be on or before the To date.');
  return { q, preset, status, admission, grade, board, source, from, to, page: Number(page), start: from ? midnight(from) : -Infinity,
    end: to ? midnight(to) + dayMs : Infinity };
}

export function filterLeads(leads, filters, deliveries) {
  const needle = filters.q.normalize('NFKC').toLowerCase();
  const phoneNeedle = /^[+\d ()-]{4,}$/.test(needle) ? needle.replace(/\D/g, '') : '';
  return leads.filter(lead => {
    const accepted = Date.parse(lead.createdAt);
    if (!(accepted >= filters.start && accepted < filters.end)) return false;
    if (filters.status && !matchesDelivery(deliveries?.get(lead.id), filters.status)) return false;
    if (filters.admission && (lead.status ?? 'new') !== filters.admission) return false;
    if (filters.grade && String(lead.grade) !== filters.grade) return false;
    if (filters.board && lead.board !== filters.board) return false;
    if (filters.source && (lead.sourcePage ?? 'unrecorded') !== filters.source) return false;
    if (!needle) return true;
    const fields = [lead.parentName, lead.phone, lead.grade, lead.board, lead.message, lead.id];
    return fields.some(value => String(value ?? '').normalize('NFKC').toLowerCase().includes(needle)) ||
      Boolean(phoneNeedle && lead.phone.replace(/\D/g, '').includes(phoneNeedle));
  }).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt) || a.id.localeCompare(b.id));
}

export function matchesDelivery(delivery, filter) {
  if (filter === 'scheduled') return delivery?.status === 'failed' && Boolean(delivery.nextAttemptAt);
  return delivery?.status === filter;
}

export function stats(leads, now = new Date()) {
  const today = istDay(now);
  const month = today.slice(0, 7);
  return leads.reduce((counts, lead) => {
    const day = istDay(lead.createdAt);
    counts.today += Number(day === today);
    counts.month += Number(day.startsWith(month));
    return counts;
  }, { today: 0, month: 0, total: leads.length });
}

export function admissionStats(leads) {
  const byStatus = Object.fromEntries(leadStatuses.map(status => [status, 0]));
  for (const lead of leads) byStatus[lead.status ?? 'new']++;
  return { byStatus, conversionRate: leads.length ? 100 * byStatus.enrolled / leads.length : 0 };
}

export function leadAnalytics(leads, filters) {
  const chart = { byClass: new Map(), byBoard: new Map(), byStatus: new Map(), bySource: new Map(), overTime: [] };
  if (!leads.length) return chart;
  const timestamp = leads.map(lead => midnight(istDay(lead.createdAt)));
  const limits = timestamp.reduce(([low, high], stamp) => [Math.min(low, stamp), Math.max(high, stamp)], [Infinity, -Infinity]);
  const first = filters.from ? filters.start : limits[0];
  const last = filters.to ? filters.end - dayMs : limits[1];
  const dayCount = (last - first) / dayMs + 1;
  const step = Math.max(1, Math.ceil(dayCount / 31));
  chart.overTime = Array.from({ length: Math.ceil(dayCount / step) }, (_, index) => {
    const start = first + index * step * dayMs;
    const end = Math.min(last, start + (step - 1) * dayMs);
    return { from: istDay(start), to: istDay(end), count: 0 };
  });
  const count = (group, label) => group.set(label, (group.get(label) ?? 0) + 1);
  leads.forEach((lead, index) => {
    count(chart.byClass, String(lead.grade));
    count(chart.byBoard, lead.board);
    count(chart.byStatus, lead.status ?? 'new');
    count(chart.bySource, lead.sourcePage ?? 'unrecorded');
    chart.overTime[Math.floor((timestamp[index] - first) / (step * dayMs))].count++;
  });
  return chart;
}

export function csvCell(value) {
  const text = String(value ?? '');
  const risk = /^[\t\r\n]|^[\s\p{Cf}\p{Cc}]*[=+@\-]/u.test(text.normalize('NFKC'));
  return `"${risk ? "'" : ''}${text.replaceAll('"', '""')}"`;
}

export function exportFilename(filters) {
  if (filters.from && filters.to) return `equbal-leads-${filters.from}-to-${filters.to}.csv`;
  if (filters.from) return `equbal-leads-from-${filters.from}.csv`;
  if (filters.to) return `equbal-leads-through-${filters.to}.csv`;
  return 'equbal-leads.csv';
}

export function filtersParams(filters, includePage = false) {
  const params = new URLSearchParams();
  for (const key of ['q', 'status', 'admission', 'grade', 'board', 'source', 'from', 'to']) if (filters[key]) params.set(key, filters[key]);
  if (includePage && filters.page > 1) params.set('page', String(filters.page));
  return params;
}
