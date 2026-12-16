import { expect, test } from '@playwright/test';
import { pickOption } from './pick-option';

test('koi looks and image beds are available in the gallery and in a self-contained copy', async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {value: {
    writeText: (source: string) => Object.assign(window, { copiedPond: source })
  }}));
  await page.goto('components/koi-pond/');
  const preview = page.frameLocator('iframe[title="Koi pond"]');
  const surface = preview.locator('.pond-water');
  await expect(preview.getByRole('radio', {name:'Natural'})).toBeChecked();
  await preview.getByRole('radio', {name:'Ink'}).check();
  await expect(surface).toHaveAttribute('data-look','ink');
  await preview.getByRole('radio', {name:'Dither'}).check();
  await expect(surface).toHaveAttribute('data-look','violet');
  await preview.getByRole('combobox', {name:'Background image'}).click();
  await preview.getByRole('option', {name:'Basalt'}).click();
  await expect(surface).toHaveAttribute('data-backdrop','');
  await page.getByRole('tab', {name:'Code'}).click();
  await pickOption(page, 'Source file', 'pond.js');
  await expect(page.locator('.source-view')).toContainText('createKoiPond');
  await page.getByRole('button', {name:'Copy component'}).click();
  const copied = await page.waitForFunction(() => (window as Window & {copiedPond?: string}).copiedPond);
  const offline = await context.newPage();
  const missing: string[] = [];
  await offline.emulateMedia({ reducedMotion: 'reduce' });
  await offline.route(/^https?:/, route => { missing.push(route.request().url()); return route.abort(); });
  await offline.setContent(await copied.jsonValue() as string);
  await offline.getByRole('radio', {name:'Dither'}).check();
  await offline.locator('.pond-still').evaluate(img => (img as HTMLImageElement).decode());
  await offline.getByRole('combobox', {name:'Background image'}).click();
  await offline.getByRole('option', {name:'Green water'}).click();
  expect(await offline.locator('.pond-water').evaluate(el => el.style.backgroundImage)).toContain('data:image/webp;base64,');
  expect(missing).toEqual([]);
  await page.goto('lab/koi-pond/index.html?background&look=ink&bed=river-stones');
  await expect(page.locator('.pond-tools')).toBeHidden();
  await expect(page.locator('.pond-water')).toHaveAttribute('data-look','ink');
  await expect(page.locator('.pond-water')).toHaveAttribute('data-backdrop','');
});
