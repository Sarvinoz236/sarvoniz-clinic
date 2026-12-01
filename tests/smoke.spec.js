import { test, expect } from '@playwright/test';

const today = new Date();
const pad = n => String(n).padStart(2, '0');
const todayISO = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

let pageErrors = [];

test.beforeEach(async ({ page }) => {
  pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') pageErrors.push(message.text());
  });
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test.afterEach(async () => {
  expect(pageErrors, 'Brauzer konsolida xatolik bo‘lmasligi kerak').toEqual([]);
});

test('boshqaruv paneli asosiy ko‘rsatkichlarni ko‘rsatadi', async ({ page }) => {
  await expect(page).toHaveTitle(/Sarvoniz Clinic/);
  await expect(page.locator('h1')).toHaveText('Boshqaruv paneli');
  await expect(page.locator('.stat-card')).toHaveCount(4);
  await expect(page.locator('.stat-card').first()).toContainText('Jami bemorlar');
  await expect(page.locator('.stat-card').first()).toContainText('64');
  await expect(page.locator('.schedule-list .schedule-item').first()).toBeVisible();
});

test('barcha bo‘limlar ochiladi', async ({ page }) => {
  const views = [
    ['Qabullar', 'Qabullar'],
    ['Bemorlar', 'Bemorlar'],
    ['Shifokorlar', 'Shifokorlar'],
    ['Tashxislar', 'Tashxislar'],
    ['Xizmatlar', 'Xizmatlar'],
    ['Hisobotlar', 'Hisobotlar'],
    ['Sozlamalar', 'Sozlamalar'],
    ['Boshqaruv paneli', 'Boshqaruv paneli']
  ];
  for (const [label, heading] of views) {
    await page.locator('.nav-item', { hasText: label }).click();
    await expect(page.locator('h1')).toHaveText(heading);
  }
});

test('yangi bemor qo‘shiladi va ro‘yxatda ko‘rinadi', async ({ page }) => {
  await page.goto('/#patients');
  await page.getByRole('button', { name: /Yangi bemor/ }).click();
  await page.fill('input[name="firstName"]', 'Test');
  await page.fill('input[name="lastName"]', 'Bemorov');
  await page.fill('input[name="phone"]', '+998 90 000 00 00');
  await page.fill('input[name="birthDate"]', '1990-05-15');
  await page.fill('input[name="address"]', 'Urganch sh., Test ko‘chasi 1');
  await page.getByRole('button', { name: 'Saqlash' }).click();
  await expect(page.locator('.toast')).toContainText('Yangi bemor ro‘yxatga olindi');
  await expect(page.locator('tbody')).toContainText('Test Bemorov');
  await expect(page.locator('.stat-card').first()).toContainText('65');
});

test('yangi qabul rejalashtiriladi', async ({ page }) => {
  await page.goto('/#appointments');
  const before = await page.locator('.filter-tab.active .count').innerText();
  await page.getByRole('button', { name: /Yangi qabul/ }).click();
  await page.selectOption('select[name="doctorId"]', { index: 1 });
  await page.selectOption('select[name="serviceId"]', { index: 1 });
  await page.fill('input[name="date"]', todayISO);
  await page.fill('input[name="time"]', '18:30');
  await page.getByRole('button', { name: 'Saqlash' }).click();
  await expect(page.locator('.toast')).toContainText('Yangi qabul rejalashtirildi');
  const after = await page.locator('.filter-tab.active .count').innerText();
  expect(Number(after)).toBe(Number(before) + 1);

  await page.getByRole('button', { name: 'Keyingi' }).click();
  const row = page.locator('tbody tr').filter({ hasText: '18:30' }).first();
  await row.getByRole('button', { name: 'Qabulni yakunlash' }).click();
  await expect(page.locator('.toast').last()).toContainText('Qabul yakunlangan deb belgilandi');
  await expect(row).toContainText('Yakunlangan');
});

test('bemor kartasi va tashxis tarixi ochiladi', async ({ page }) => {
  await page.goto('/#patients');
  await page.locator('tbody tr').first().locator('button[title="Ko‘rish"]').click();
  await expect(page.locator('.modal h3')).toContainText('Bemor kartasi');
  await expect(page.locator('.modal')).toContainText('Tashxislar');
  await expect(page.locator('.modal')).toContainText('So‘nggi qabullar');
});

test('global qidiruv bemorni topadi', async ({ page }) => {
  await page.fill('#globalSearch', 'Aziza');
  await expect(page.locator('#searchResults')).toHaveClass(/open/);
  await expect(page.locator('#searchResults')).toContainText('Aziza');
});

test('bemorlar CSV fayli yuklab olinadi', async ({ page }) => {
  await page.goto('/#patients');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /CSV/ }).click()
  ]);
  expect(download.suggestedFilename()).toContain('sarvoniz-bemorlar');
});

test('mobil menyu ochiladi', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#dashboard');
  await page.getByRole('button', { name: 'Menyuni ochish' }).click();
  await expect(page.locator('#sidebar')).toHaveClass(/open/);
  await expect(page.locator('#mobileOverlay')).toHaveClass(/open/);
});
