// Diagnoses font loading in WebKit: which faces load, and from which URL.
import { webkit } from '@playwright/test';

const browser = await webkit.launch();
const page = await browser.newPage();
const requests: string[] = [];
page.on('request', (r) => r.url().includes('/fonts/') && requests.push(`${r.url()} ${r.headers()['origin'] ?? '(no origin)'}`));
page.on('console', (m) => m.type() === 'warning' && console.log('console:', m.text().slice(0, 120)));
await page.goto(process.env.BASE_URL ?? 'http://localhost:4173/');
await page.waitForTimeout(5000);
const faces = await page.evaluate(() => [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`));
console.log('requests', requests);
console.log('faces', faces);
await browser.close();
