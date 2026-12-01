import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173/index.html';
const outDir = path.resolve('assets/screenshots');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1100 },
  deviceScaleFactor: 1.5,
  locale: 'uz-UZ'
});
const page = await context.newPage();

async function open(view, filename) {
  await page.goto(`${baseURL}#${view}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(outDir, filename), fullPage: false });
  console.log('saved', filename);
}

await open('dashboard', '01-dashboard.png');
await open('appointments', '02-appointments.png');
await open('patients', '03-patients.png');
await open('doctors', '04-doctors.png');
await open('diagnoses', '05-diagnoses.png');
await open('services', '06-services.png');
await open('reports', '07-reports.png');
await open('settings', '08-settings.png');

await page.goto(`${baseURL}#appointments`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Yangi qabul/ }).click();
await page.waitForTimeout(450);
await page.screenshot({ path: path.join(outDir, '09-appointment-modal.png') });
console.log('saved 09-appointment-modal.png');
await page.keyboard.press('Escape');

await page.goto(`${baseURL}#patients`, { waitUntil: 'networkidle' });
await page.locator('tbody tr').first().locator('button[title="Ko‘rish"]').click();
await page.waitForTimeout(450);
await page.screenshot({ path: path.join(outDir, '10-patient-card.png') });
console.log('saved 10-patient-card.png');

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  locale: 'uz-UZ',
  isMobile: true
});
const mobilePage = await mobile.newPage();
await mobilePage.goto(`${baseURL}#dashboard`, { waitUntil: 'networkidle' });
await mobilePage.waitForTimeout(350);
await mobilePage.screenshot({ path: path.join(outDir, '11-mobile-dashboard.png') });
await mobilePage.getByRole('button', { name: 'Menyuni ochish' }).click();
await mobilePage.waitForTimeout(300);
await mobilePage.screenshot({ path: path.join(outDir, '12-mobile-menu.png') });
console.log('saved mobile screenshots');

await mobile.close();
await context.close();
await browser.close();
