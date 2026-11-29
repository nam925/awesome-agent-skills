// Framework-free waitlist handler shared by the Vercel Function (api/waitlist.ts)
// and the Vite dev/preview middleware. Takes a parsed request description and
// returns a response description, so it can be unit-tested directly.

import { validateWaitlist } from '../../src/ui/waitlist/validate';
import { getStore, type WaitlistStore } from './store';

export const MAX_BODY_BYTES = 4 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

export interface HandlerRequest {
  method: string;
  contentType: string;
  accept: string;
  ip: string;
  rawBody: string;
}

export interface HandlerResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

// Per-instance rate limiter. On Vercel each warm instance keeps its own window,
// which is enough to stop casual abuse; a shared limiter belongs in the store.
const hits = new Map<string, number[]>();

export function resetRateLimit() {
  hits.clear();
}

function rateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function parseBody(contentType: string, raw: string): Record<string, unknown> | null {
  if (contentType.includes('application/json')) {
    try {
      const v = JSON.parse(raw || '{}');
      return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }
  if (contentType.includes('application/x-www-form-urlencoded')) {
    const params = new URLSearchParams(raw);
    return { email: params.get('email') ?? '', tools: params.getAll('tools'), company: params.get('company') ?? '' };
  }
  return null;
}

const json = (status: number, data: unknown, extra: Record<string, string> = {}): HandlerResponse => ({
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  body: JSON.stringify(data),
});

const redirect = (hash: string): HandlerResponse => ({
  status: 303,
  headers: { Location: `/${hash}`, 'Cache-Control': 'no-store' },
  body: '',
});

export async function handleWaitlist(req: HandlerRequest, store: WaitlistStore = getStore()): Promise<HandlerResponse> {
  // A plain HTML form post (no JavaScript) gets redirects instead of JSON.
  const isForm = !req.contentType.includes('application/json');

  if (req.method !== 'POST') return json(405, { ok: false, error: 'Method not allowed' }, { Allow: 'POST' });

  if (Buffer.byteLength(req.rawBody, 'utf8') > MAX_BODY_BYTES) {
    return isForm ? redirect('#waitlist-error') : json(413, { ok: false, error: 'Request too large' });
  }

  if (rateLimited(req.ip)) {
    return isForm
      ? redirect('#waitlist-error')
      : json(429, { ok: false, error: 'Too many attempts. Try again in a minute.' }, { 'Retry-After': '60' });
  }

  const body = parseBody(req.contentType, req.rawBody);
  if (!body) return isForm ? redirect('#waitlist-error') : json(400, { ok: false, error: 'Bad request' });

  const result = validateWaitlist(body);
  if (!result.ok) {
    return isForm
      ? redirect('#waitlist-error')
      : json(422, { ok: false, field: result.field, error: result.message });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend it worked.
  if (result.value.company.trim() !== '') {
    return isForm ? redirect('#waitlist-thanks') : json(201, { ok: true });
  }

  try {
    const added = await store.add({ email: result.value.email, tools: result.value.tools, createdAt: new Date().toISOString() });
    if (!added) {
      return isForm ? redirect('#waitlist-thanks') : json(409, { ok: false, error: 'That email is already on the list.' });
    }
  } catch {
    return isForm ? redirect('#waitlist-error') : json(500, { ok: false, error: 'Could not save' });
  }

  return isForm ? redirect('#waitlist-thanks') : json(201, { ok: true });
}
