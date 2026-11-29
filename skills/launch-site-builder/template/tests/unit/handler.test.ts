import { beforeEach, describe, expect, it } from 'vitest';
import { handleWaitlist, resetRateLimit, type HandlerRequest } from '../../api/_lib/handler';
import { MemoryStore } from '../../api/_lib/store';

const req = (body: unknown, extra: Partial<HandlerRequest> = {}): HandlerRequest => ({
  method: 'POST',
  contentType: 'application/json',
  accept: 'application/json',
  ip: '1.1.1.1',
  rawBody: typeof body === 'string' ? body : JSON.stringify(body),
  ...extra,
});

describe('waitlist handler', () => {
  let store: MemoryStore;
  beforeEach(() => {
    resetRateLimit();
    store = new MemoryStore();
  });

  it('201 on a valid email, stored lowercase', async () => {
    const res = await handleWaitlist(req({ email: 'A@Example.com', tools: ['kiro'] }), store);
    expect(res.status).toBe(201);
    expect(store.all()).toEqual([expect.objectContaining({ email: 'a@example.com', tools: ['kiro'] })]);
  });

  it('409 on a duplicate', async () => {
    await handleWaitlist(req({ email: 'a@example.com' }), store);
    expect((await handleWaitlist(req({ email: 'A@example.com' }), store)).status).toBe(409);
  });

  it('422 with the field message', async () => {
    const res = await handleWaitlist(req({ email: 'bad' }), store);
    expect(res.status).toBe(422);
    expect(JSON.parse(res.body)).toMatchObject({ field: 'email' });
  });

  it('400 on malformed JSON, 405 on GET, 413 on a large body', async () => {
    expect((await handleWaitlist(req('{not json'), store)).status).toBe(400);
    expect((await handleWaitlist(req({}, { method: 'GET' }), store)).status).toBe(405);
    expect((await handleWaitlist(req({ email: 'a@b.co', pad: 'x'.repeat(5000) }), store)).status).toBe(413);
  });

  it('429 after 5 requests from one IP', async () => {
    const codes = [];
    for (let i = 0; i < 6; i++) codes.push((await handleWaitlist(req({ email: `u${i}@example.com` }), store)).status);
    expect(codes).toEqual([201, 201, 201, 201, 201, 429]);
  });

  it('honeypot pretends to succeed and stores nothing', async () => {
    const res = await handleWaitlist(req({ email: 'bot@example.com', company: 'x' }), store);
    expect(res.status).toBe(201);
    expect(store.all()).toEqual([]);
  });

  it('form posts get 303 redirects', async () => {
    const ok = await handleWaitlist(req('email=form%40example.com&tools=copilot', { contentType: 'application/x-www-form-urlencoded' }), store);
    expect(ok.status).toBe(303);
    expect(ok.headers.Location).toBe('/#waitlist-thanks');
    const bad = await handleWaitlist(req('email=nope', { contentType: 'application/x-www-form-urlencoded' }), store);
    expect(bad.headers.Location).toBe('/#waitlist-error');
  });
});
