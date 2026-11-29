import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const consoleErrors = [];
const pageErrors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => pageErrors.push(err.message));

await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
console.log('TITLE:', await page.title());
console.log('H1:', await page.locator('h1').first().innerText());
await page.screenshot({ path: '/tmp/arambh-shots/01-landing.png', fullPage: true });

await page.getByRole('button', { name: /Load Sample Veteran Profile/i }).first().click();
await page.waitForURL('**/app', { timeout: 15000 });
await page.waitForTimeout(1800);
console.log('APP URL:', page.url());
console.log('DASHBOARD H2:', await page.locator('h2').first().innerText().catch(() => 'n/a'));
await page.screenshot({ path: '/tmp/arambh-shots/02-dashboard.png', fullPage: true });

await page.getByRole('link', { name: /Profile, Translator & Security/i }).first().click();
await page.waitForTimeout(700);
console.log('PROFILE URL:', page.url());
await page.screenshot({ path: '/tmp/arambh-shots/03-profile.png', fullPage: true });

await page.getByRole('link', { name: /Career Growth/i }).first().click();
await page.waitForTimeout(700);
console.log('CAREER URL:', page.url());

await page.getByRole('link', { name: /Settings/i }).first().click();
await page.waitForTimeout(700);
console.log('SETTINGS URL:', page.url());
await page.screenshot({ path: '/tmp/arambh-shots/04-settings.png', fullPage: true });

console.log('CONSOLE ERRORS:', JSON.stringify(consoleErrors, null, 2));
console.log('PAGE ERRORS:', JSON.stringify(pageErrors, null, 2));
await browser.close();
