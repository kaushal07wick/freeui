import { expect, test } from '@playwright/test';

test('Folio sidebar filters decks and changes the glass appearance', async ({ page }) => {
  await page.goto('lab/liquid-glass-sidebar/');
  await page.getByRole('button', { name: 'Favorites' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Paper studies']);
  await page.getByRole('button', { name: 'Archived' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['First proofs']);
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('combobox', { name: 'Appearance' }).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('Control glass has an offline still and a working local sign-in demo', async ({ page, context }) => {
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
  await offline.getByLabel('Username or work email').fill('demo');
  await offline.getByLabel('Password', {exact:true}).fill('example');
  await offline.getByRole('button', {name:'Show password'}).click();
  await expect(offline.locator('#password')).toHaveAttribute('type','text');
  await offline.getByRole('button', {name:'Sign in'}).click();
  await expect(offline.getByRole('status')).toContainText('Preview complete');
  await expect(offline.locator('#password')).toHaveValue('');
  expect(requests).toEqual([]);
});

test('OrionEdge design picker previews the selected footer and loads its source on demand', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', request => { if (request.url().includes('/source/orion-footers/')) requests.push(request.url()); });
  await page.goto('components/orion-footers/');
  const design = page.getByRole('combobox', {name:'Design'});
  await expect(design.locator('option')).toHaveCount(27);
  await design.selectOption('grid.html');
  const preview = page.locator('.detail-stage iframe').contentFrame();
  await preview.getByRole('button', {name:'Hide grid'}).click();
  await expect(preview.locator('#footer-print-grid')).toBeHidden();
  expect(requests).toEqual([]);
  await page.getByRole('tab', {name:'Code'}).click();
  await expect(page.locator('.source-view')).toContainText('footer-print-grid');
  expect(requests.some(url => url.endsWith('/grid.html.json'))).toBe(true);
  await page.getByRole('combobox', {name:'Source file'}).selectOption('js');
  await expect(page.locator('.source-view')).toContainText('pointermove');
});

test('every OrionEdge edition renders within a mobile viewport', async ({page}) => {
  test.slow();
  await page.setViewportSize({ width:360, height:640 });
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('components/orion-footers/');
  const editions = await page.getByRole('combobox', {name:'Design'}).locator('option').evaluateAll(options => options.map(o => (o as HTMLOptionElement).value));
  const failures: string[] = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => { if (response.status() >= 400) failures.push(response.url()); });
  for (const edition of editions) {
    await page.goto('lab/orion-footers/' + edition);
    await expect(page.locator('footer').first(), edition).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), edition).toBe(true);
  }
  expect(failures).toEqual([]);
});

test('portfolio mosaic opens on the native apps artwork and can change under reduced motion', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('lab/pixel-story-card/');
  const board = page.getByRole('figure');
  await expect(board.locator('.board-cell')).toHaveCount(384);
  await expect(board.getByRole('heading')).toHaveText('Native apps for everyday use.');
  await board.press('ArrowRight');
  await expect(board.getByRole('heading')).toHaveText('A coding agent, in Rust.');
  await expect(board.locator('.board-grid')).toHaveAttribute('data-running','false');
  await board.press('ArrowLeft');
  await expect(board.getByRole('heading')).toHaveText('Native apps for everyday use.');
});
