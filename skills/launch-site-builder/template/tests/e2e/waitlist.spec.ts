import { test, expect, type Page } from '@playwright/test';
import { gotoReady, resetApi, scrollToChapter } from './helpers';

const email = (page: Page) => page.locator('#email');
const submit = (page: Page) => page.locator('form[data-waitlist] button[type="submit"]');
const emailError = (page: Page) => page.locator('#email-error');
const formError = (page: Page) => page.locator('[data-form-error]');

test.describe('2.8 Waitlist', () => {
  test.beforeEach(async ({ page, request }) => {
    await resetApi(request);
    await gotoReady(page);
    await scrollToChapter(page, 'waitlist');
  });

  test('empty submit shows the empty error, focuses email, sets aria-invalid @smoke', async ({ page }) => {
    await submit(page).click();
    await expect(emailError(page)).toHaveText('Enter your email address.');
    await expect(email(page)).toBeFocused();
    await expect(email(page)).toHaveAttribute('aria-invalid', 'true');
    await expect(email(page)).toHaveAttribute('aria-describedby', 'email-error');
  });

  test('invalid email shows the format error, and it clears while typing a valid one', async ({ page }) => {
    await email(page).fill('name@');
    await email(page).blur();
    await expect(emailError(page)).toHaveText('Enter an email address like name@example.com.');
    await email(page).fill('name@example.com');
    await expect(emailError(page)).toBeHidden();
    await expect(email(page)).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('valid submit stores the entry and shows the success message with the email @smoke', async ({ page, request }, info) => {
    const addr = `Ada.${info.project.name}.${Date.now()}@Example.com`;
    await email(page).fill(addr);
    await page.getByRole('checkbox', { name: 'GitHub Copilot' }).check();
    await submit(page).click();
    const status = page.locator('[data-form-status]');
    await expect(status).toHaveText(`You’re on the list. We’ll email ${addr} when pre-orders open.`);
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(page.locator('form[data-waitlist]')).toBeHidden();
    const entries = await (await request.get('/api/__test/entries')).json();
    expect(entries).toContainEqual(expect.objectContaining({ email: addr.toLowerCase(), tools: ['copilot'] }));
  });

  test('Enter key submits', async ({ page }, info) => {
    await email(page).fill(`enter.${info.project.name}.${Date.now()}@example.com`);
    await email(page).press('Enter');
    await expect(page.locator('[data-form-status]')).toContainText('You’re on the list.');
  });

  for (const [status, body, expected, kind] of [
    [409, { ok: false }, 'That email is already on the list.', 'status'],
    [422, { ok: false, field: 'email', error: 'Enter an email address like name@example.com.' }, 'Enter an email address like name@example.com.', 'field'],
    [429, { ok: false }, 'Too many attempts. Try again in a minute.', 'form'],
    [500, { ok: false }, 'We couldn’t add you. Check your connection and try again.', 'form'],
  ] as const) {
    test(`server ${status} shows the right message`, async ({ page }) => {
      await page.route('**/api/waitlist', (route) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) }));
      await email(page).fill('mock@example.com');
      await submit(page).click();
      if (kind === 'status') await expect(page.locator('[data-form-status]')).toHaveText(expected);
      else if (kind === 'field') await expect(emailError(page)).toHaveText(expected);
      else {
        await expect(formError(page)).toHaveText(expected);
        await expect(email(page)).toHaveValue('mock@example.com');
      }
    });
  }

  test('network failure keeps the values and explains what to do', async ({ page }) => {
    await page.route('**/api/waitlist', (route) => route.abort('failed'));
    await email(page).fill('offline@example.com');
    await submit(page).click();
    await expect(formError(page)).toHaveText('We couldn’t add you. Check your connection and try again.');
    await expect(email(page)).toHaveValue('offline@example.com');
  });

  test('double click sends one request and shows the sending state', async ({ page }) => {
    let calls = 0;
    await page.route('**/api/waitlist', async (route) => {
      calls++;
      await new Promise((r) => setTimeout(r, 600));
      await route.fulfill({ status: 201, contentType: 'application/json', body: '{"ok":true}' });
    });
    await email(page).fill('double@example.com');
    await submit(page).dblclick();
    await expect(submit(page)).toHaveText('Joining…');
    await expect(submit(page)).toHaveAttribute('aria-disabled', 'true');
    await expect(page.locator('[data-form-status]')).toContainText('You’re on the list.');
    expect(calls).toBe(1);
  });
});

test.describe('2.8 Waitlist without JavaScript', () => {
  test('the form posts and lands on the thanks message @smoke', async ({ browser, request, baseURL }, info) => {
    await resetApi(request);
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.locator('#email').fill(`nojs.${info.project.name}.${Date.now()}@example.com`);
    await page.locator('form[data-waitlist] button[type="submit"]').click();
    await expect(page).toHaveURL(/#waitlist-thanks$/);
    await expect(page.locator('#waitlist-thanks')).toBeVisible();
    await ctx.close();
  });
});
