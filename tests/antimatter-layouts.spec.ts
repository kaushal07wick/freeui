import { expect, test } from '@playwright/test';

test('Liquid Edge switches wallpaper, frost and persisted rail state', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('lab/liquid-edge-sidebar/index.html');
  await page.getByText('Appearance', { exact: true }).click();
  await page.getByRole('button', { name: /Bone$/ }).click();
  await expect(page.locator('html')).toHaveClass(/theme-light/);
  await page.getByRole('slider').fill('80');
  await expect(page.locator('#frost')).toHaveCSS('backdrop-filter', /blur\(21px\)/);
  await page.keyboard.press('Control+b');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Toggle sidebar' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('html')).toHaveClass(/theme-light/);
  await page.getByText('Appearance', { exact: true }).click();
  await page.getByRole('button', { name: 'Aurora', exact: true }).click();
  await expect(page.locator('#stage .aurora-band')).toBeVisible();
  await expect(page.locator('html')).not.toHaveClass(/theme-light/);
  await page.getByRole('button', { name: 'Original glass' }).click();
  await expect(page.locator('#stage > *')).toHaveCount(0);
});

test('the five workspace layouts keep their manual interactions with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [slug, control, selector, state] of [
    ['tahoe-float', '[data-on="toggle"]', '#root', 'closed'],
    ['rail-morph', '[data-on="toggle"]', '#root', 'col'],
    ['spaces-workspace', '[aria-label="Lab space"]', '#root', 'sp2'],
    ['blocks-command', '[data-on="openPal"]', '#root', 'pal']
  ]) {
    await page.goto('lab/' + slug + '/index.html');
    await page.locator(control).click();
    await expect(page.locator(selector)).toHaveClass(new RegExp('\\b' + state + '\\b'));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-on="openPal"]')).toHaveAttribute('aria-expanded', 'false');
  await page.goto('lab/signal-workspace/index.html');
  await page.locator('[data-on="pick2"]').click();
  await expect(page.locator('[data-t="activeName"]')).toHaveText('docs');
});
