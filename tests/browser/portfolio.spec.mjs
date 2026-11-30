import { expect, test } from '@playwright/test';

const capture = canvas => canvas.evaluate(element => element.toDataURL());

test('the dolphin swims, pauses, and responds to keyboard and pointer controls', async ({ page }) => {
  await page.goto('/');
  const canvas = page.locator('.water-surface canvas');
  const toggle = page.getByRole('button', { name: 'Pause motion' });
  await expect(canvas).toBeVisible();
  const initial = await capture(canvas);
  await expect.poll(() => capture(canvas)).not.toBe(initial);

  await toggle.click();
  await expect(page.getByRole('button', { name: 'Resume motion' })).toBeVisible();
  const paused = await capture(canvas);
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 200)));
  expect(await capture(canvas)).toBe(paused);

  await page.getByRole('button', { name: 'Call dolphin' }).press('Enter');
  const called = await capture(canvas);
  expect(called).not.toBe(paused);
  await canvas.click({ position: { x: 75, y: 50 } });
  expect(await capture(canvas)).not.toBe(called);
});

test('phone layout respects reduced motion and the SQL lab still returns results', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Resume motion' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await page.getByRole('link', { name: 'Try the SQL lab' }).click();
  await expect(page.getByRole('cell', { name: 'Linden Bond Fund' })).toBeVisible();
  await page.getByRole('textbox', { name: 'SQL query' }).fill('SELECT COUNT(*) AS funds FROM funds;');
  await page.getByRole('button', { name: 'Run query' }).click();
  await expect(page.getByRole('cell', { name: '6', exact: true })).toBeVisible();
});
