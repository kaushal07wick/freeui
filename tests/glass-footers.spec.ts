import { pickOption } from "./pick-option";
import { expect, test } from '@playwright/test';

test('Film sidebar filters titles and changes the glass appearance', async ({ page }) => {
  await page.goto('lab/liquid-glass-sidebar/');
  await page.getByRole('button', { name: 'Favorites' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Black Panther']);
  await page.getByRole('button', { name: 'Archived' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Fight Club']);
  await page.getByRole('button', { name: 'Settings' }).click();
  await pickOption(page, 'Appearance', 'Dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('copied sidebar refracts its artwork offline and respects forced colors', async ({ page, context }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: {
      writeText: (html: string) => { Object.assign(window, { copiedSidebar: html }); }
    } });
  });
  await page.goto('components/liquid-glass-sidebar/');
  await page.getByRole('tab', { name: 'Code' }).click();
  await page.getByRole('button', { name: 'Copy component' }).click();
  const copy = await page.waitForFunction(() => (window as Window & { copiedSidebar?: string }).copiedSidebar);
  const offline = await context.newPage();
  const requests: string[] = [];
  await offline.route(/^https?:/, route => { requests.push(route.request().url()); return route.abort(); });
  await offline.setViewportSize({ width: 390, height: 844 });
  await offline.setContent(await copy.jsonValue() as string);
  await offline.locator('.wallpaper').evaluate(el => (el as HTMLImageElement).decode());
  await expect(offline.locator('.lens[data-ready] image')).toHaveAttribute('href', /^data:image\/webp/);
  await expect(offline.locator('feImage')).toHaveAttribute('href', /^data:image\/png/);

  const rail = offline.locator('.sidebar');
  const refracted = await rail.screenshot();
  await offline.locator('feDisplacementMap').evaluate(el => el.setAttribute('scale', '0'));
  await expect.poll(() => rail.screenshot().then(plain => plain.equals(refracted))).toBe(false);
  await offline.emulateMedia({ forcedColors: 'active' });
  await expect(offline.locator('.lens')).toBeHidden();
  await offline.getByRole('button', { name: 'Archived' }).click();
  await expect(offline.getByRole('listitem')).toHaveText(['Fight Club']);
  expect(requests).toEqual([]);
});

test('Cobalt glass has an offline still and a working local sign-in demo', async ({ page, context }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {value: {
      writeText: (html: string) => { document.documentElement.dataset.copy = html; }
    }});
  });
  await page.goto('components/cobalt-glass-sign-in/');
  await page.getByRole('tab', {name:'Code'}).click();
  await page.getByRole('button', {name:'Copy component'}).click();
  await expect.poll(() => page.locator('html').evaluate(el => el.hasAttribute('data-copy'))).toBe(true);
  const html = (await page.locator('html').getAttribute('data-copy'))!;
  expect(html).toContain('data:image/jpeg;base64,');
  const offline = await context.newPage();
  await offline.emulateMedia({reducedMotion:'reduce'});
  const requests: string[] = [];
  await offline.route(/^https?:/, route => { requests.push(route.request().url()); return route.abort(); });
  await offline.setContent(html);
  await expect.poll(() => offline.locator('.glass img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(offline.locator('canvas')).toHaveCount(0);
  await offline.getByLabel('Screen name or email').fill('demo');
  await offline.getByLabel('Password', {exact:true}).fill('example');
  await offline.getByRole('button', {name:'Show password'}).click();
  await expect(offline.locator('#password')).toHaveAttribute('type','text');
  await offline.getByRole('button', {name:'Sign in'}).click();
  await expect(offline.getByRole('status')).toContainText('Preview complete');
  await expect(offline.locator('#password')).toHaveValue('');
  expect(requests).toEqual([]);
});

test('Cinema design picker previews the selected footer and loads its source on demand', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', request => { if (request.url().includes('/source/cinema-footers/')) requests.push(request.url()); });
  await page.goto('components/cinema-footers/');
  const design = page.getByRole('combobox', {name:'Design'});
  await design.click();
  await expect(page.getByRole('option')).toHaveCount(27);
  await design.press('Escape');
  const filmDirectory = page.locator('.detail-stage iframe').contentFrame();
  for (const name of ['Marvel', 'Transformers', 'Fight Club', 'Gangs of Wasseypur']) {
    await expect(filmDirectory.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(filmDirectory.getByRole('link', { name: 'Optimus Prime' })).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Optimus_Prime');
  await page.getByRole('tab', {name:'Preview'}).press('Tab');
  await expect(design).toBeFocused();
  await design.pressSequentially('pearl');
  await expect(design).toHaveText('Pearl directory');
  await expect(filmDirectory.locator('body')).toHaveAttribute('data-design','published');
  expect(requests).toEqual([]);
  await page.getByRole('tab', {name:'Code'}).click();
  await expect(page.getByRole('combobox', {name:'Source file'})).toHaveText('published.html');
  await page.getByRole('tab', {name:'Preview'}).click();
  await expect(design).toHaveText('Pearl directory');
  await pickOption(page, 'Design', 'Orange grid');
  const preview = page.locator('.detail-stage iframe').contentFrame();
  await preview.getByRole('button', {name:'Hide grid'}).click();
  await expect(preview.locator('#footer-print-grid')).toBeHidden();
  expect(requests.some(url => url.endsWith('/grid.html.json'))).toBe(false);
  await page.getByRole('tab', {name:'Code'}).click();
  await expect(page.locator('.source-view')).toContainText('footer-print-grid');
  expect(requests.some(url => url.endsWith('/grid.html.json'))).toBe(true);
  await pickOption(page, 'Source file', 'script.js');
  await expect(page.locator('.source-view')).toContainText('pointermove');
});

test('every cinema edition renders within a mobile viewport', async ({page}) => {
  test.slow();
  await page.setViewportSize({ width:360, height:640 });
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('components/cinema-footers/');
  const design = page.getByRole('combobox', {name:'Design'});
  expect((await design.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  const editions = await page.locator('freeui-picker select option').evaluateAll(options => options.map(o => (o as HTMLOptionElement).value));
  const failures: string[] = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => { if (response.status() >= 400) failures.push(response.url()); });
  for (const edition of editions) {
    await page.goto('lab/cinema-footers/' + edition);
    await expect(page.locator('footer').first(), edition).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), edition).toBe(true);
  }
  expect(failures).toEqual([]);
});

test('film mosaic opens on the Paper Street artwork and can change under reduced motion', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('lab/pixel-story-card/');
  const board = page.getByRole('figure');
  await expect(board.locator('.board-cell')).toHaveCount(384);
  await expect(board.getByRole('heading')).toHaveText('After dark on Paper Street.');
  await board.press('ArrowRight');
  await expect(board.getByRole('heading')).toHaveText('The Dhanbad line.');
  await expect(board.locator('.board-grid')).toHaveAttribute('data-running','false');
  await board.press('ArrowLeft');
  await expect(board.getByRole('heading')).toHaveText('After dark on Paper Street.');
});
