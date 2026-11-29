import { test, expect } from '@playwright/test';
import { resetApi } from './helpers';

test.describe('POST /api/waitlist @desktop-only', () => {
  test.beforeEach(async ({ request }) => resetApi(request));

  const post = (request: import('@playwright/test').APIRequestContext, data: unknown, ip = '10.0.0.1') =>
    request.post('/api/waitlist', { data, headers: { 'x-forwarded-for': ip } });

  test('rejects an invalid email with 422 and the field message', async ({ request }) => {
    const res = await post(request, { email: 'nope', tools: [], company: '' });
    expect(res.status()).toBe(422);
    expect(await res.json()).toEqual({ ok: false, field: 'email', error: 'Enter an email address like name@example.com.' });
  });

  test('rejects an oversized body with 413', async ({ request }) => {
    const res = await post(request, { email: 'a@b.co', tools: [], company: '', pad: 'x'.repeat(6000) });
    expect(res.status()).toBe(413);
  });

  test('rate limits after 5 requests per IP', async ({ request }) => {
    const codes: number[] = [];
    const id = Date.now();
    for (let i = 0; i < 6; i++) codes.push((await post(request, { email: `r${i}.${id}@example.com` }, `10.9.${id % 250}.9`)).status());
    expect(codes.slice(0, 5)).toEqual([201, 201, 201, 201, 201]);
    expect(codes[5]).toBe(429);
  });

  test('honeypot returns success but stores nothing', async ({ request }) => {
    const addr = `bot.${Date.now()}@example.com`;
    const res = await post(request, { email: addr, company: 'Acme' });
    expect(res.status()).toBe(201);
    const entries: { email: string }[] = await (await request.get('/api/__test/entries')).json();
    expect(entries.map((e) => e.email)).not.toContain(addr);
  });

  test('stores a normalised lowercase email and rejects a duplicate with 409', async ({ request }) => {
    const id = Date.now();
    expect((await post(request, { email: `  Grace.${id}@Example.COM `, tools: ['kiro', 'nonsense'] })).status()).toBe(201);
    const entries = await (await request.get('/api/__test/entries')).json();
    expect(entries).toContainEqual(expect.objectContaining({ email: `grace.${id}@example.com`, tools: ['kiro'] }));
    expect((await post(request, { email: `grace.${id}@example.com` })).status()).toBe(409);
  });

  test('a plain form post (no JavaScript) is redirected with 303', async ({ request }) => {
    const res = await request.post('/api/waitlist', {
      form: { email: `form.${Date.now()}@example.com` },
      headers: { 'x-forwarded-for': '10.0.0.2' },
      maxRedirects: 0,
    });
    expect(res.status()).toBe(303);
    expect(res.headers()['location']).toBe('/#waitlist-thanks');
  });

  test('GET is not allowed', async ({ request }) => {
    expect((await request.get('/api/waitlist')).status()).toBe(405);
  });
});
