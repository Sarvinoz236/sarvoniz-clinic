import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const owner = process.env.GITHUB_OWNER || 'Sarvinoz236';
const repo = process.env.REPO_NAME || 'sarvoniz-clinic';
const runId = process.env.RUN_ID || '';
const outDir = path.resolve('assets/screenshots');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1.5,
  locale: 'en-US'
});
const page = await context.newPage();

async function shot(url, filename, opts = {}) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1800);
  if (opts.scrollText) {
    const loc = page.getByText(opts.scrollText, { exact: false }).first();
    if (await loc.count()) {
      await loc.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
    }
  }
  if (opts.fullPage) {
    await page.screenshot({ path: path.join(outDir, filename), fullPage: true });
  } else {
    await page.screenshot({ path: path.join(outDir, filename) });
  }
  console.log('saved', filename);
}

await shot(`https://github.com/${owner}/${repo}`, 'github-repo.png');
await shot(`https://github.com/${owner}/${repo}/pull/1`, 'github-pr.png');
await shot(`https://github.com/${owner}/${repo}/pull/1`, 'github-pr-review.png', { scrollText: 'Review xulosasi' });
if (runId) {
  await shot(`https://github.com/${owner}/${repo}/actions/runs/${runId}`, 'github-actions.png');
}
await shot(`https://github.com/${owner}/${repo}/issues`, 'github-issues.png');

await context.close();
await browser.close();
