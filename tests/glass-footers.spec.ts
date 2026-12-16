import { unzipSync } from "fflate";
import { pickOption } from "./pick-option";
import { expect, test } from '@playwright/test';

test('Film sidebar filters titles and changes the glass appearance', async ({ page }) => {
  await page.goto('lab/liquid-glass-sidebar/');
  await page.getByRole('button', { name: 'Favorites' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Black Panther']);
  await page.getByRole('button', { name: 'Archived' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Jujutsu Kaisen']);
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
  await expect(offline.getByRole('listitem')).toHaveText(['Jujutsu Kaisen']);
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

const footerNames = ['Silver screen', 'Charged bars', 'Animated directory', 'Folder index', 'Marquee reveal', 'Illuminated wordmark', 'Blue timeline', 'Orange grid', 'Night horizon', 'Line study', 'Sand footer'];

test('each footer has its own preview and copyable source', async ({ page, context }) => {
  await page.setViewportSize({ width: 1440, height: 850 });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {value: {
    writeText: (html: string) => { document.documentElement.dataset.copy = html; }
  }}));
  await page.goto('components/cinema-footers/#orange-grid');
  await expect(page).toHaveURL('components/orange-grid/');
  const contents = page.getByRole('list', {name:'Footers'});
  await expect(contents.getByRole('link', {name:'Orange grid'})).toHaveAttribute('aria-current', 'page');
  const design = page.frameLocator('iframe[title="Orange grid"]');
  await design.getByRole('button', {name:'Hide grid'}).click();
  await expect(design.locator('#footer-print-grid')).toBeHidden();
  await page.getByRole('tab', {name:'Code'}).click();
  await expect(page.getByRole('combobox', {name:'Source file'})).toHaveText('index.html');
  await expect(page.locator('.source-view')).toContainText('footer-print-grid');
  const sourcePicker = page.getByRole('combobox', {name:'Source file'});
  await sourcePicker.click();
  await expect(page.getByRole('option', {name:'orange-grid.js'})).toBeVisible();
  await expect(page.getByRole('option', {name:'charged-bars.js'})).toHaveCount(0);
  await sourcePicker.press('Escape');
  await page.getByRole('button', {name:'Copy component'}).click();
  await expect.poll(() => page.locator('html').getAttribute('data-copy')).toContain('<!doctype html>');
  const copied = (await page.locator('html').getAttribute('data-copy'))!;
  const offline = await context.newPage();
  const requests: string[] = [];
  await offline.route(/^https?:/, route => { requests.push(route.request().url()); return route.abort(); });
  await offline.setContent(copied);
  await offline.getByRole('button', {name:'Hide grid'}).click();
  await expect(offline.locator('#footer-print-grid')).toBeHidden();
  await expect(offline.locator('link[rel="stylesheet"], script[src]')).toHaveCount(0);
  expect(requests).toEqual([]);
  await page.getByRole('tab', {name:'Preview'}).click();
  await expect(design.locator('footer')).toBeVisible();
});

test('each mobile footer preview, thumbnail and archive loads independently', async ({page, request}) => {
  await page.setViewportSize({width:360, height:640});
  await page.emulateMedia({reducedMotion:'reduce'});
  const failures: string[] = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => { if (response.status() >= 400) failures.push(response.url()); });
  for (const name of footerNames) {
    const slug = name.toLowerCase().replaceAll(" ", "-");
    await page.goto("components/" + slug + "/");
    await expect(page.getByRole("heading", {level:1})).toHaveText(name);
    const footer = page.frameLocator('.detail-stage iframe').locator('footer');
    await expect(footer).toBeVisible();
    expect(await footer.evaluate(el => el.ownerDocument.documentElement.scrollWidth <= el.ownerDocument.defaultView!.innerWidth), name).toBe(true);
    const archive = await request.get("downloads/" + slug + ".zip");
    const files = Object.keys(unzipSync(await archive.body()));
    expect(files.filter(file => file.endsWith(".html"))).toEqual(["index.html"]);
    expect(files).toContain("Portfolio-LICENSE.txt");
    expect((await request.get("previews/" + slug + ".webp")).headers()["content-type"]).toContain("image/webp");
  }
  expect(failures).toEqual([]);
});

test('film mosaic opens on the Shibuya artwork and can change under reduced motion', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('lab/pixel-story-card/index.html');
  const board = page.getByRole('figure');
  await expect(board.locator('.board-cell')).toHaveCount(384);
  await expect(board.getByRole('heading')).toHaveText('After dark in Shibuya.');
  await board.press('ArrowRight');
  await expect(board.getByRole('heading')).toHaveText('The sea train.');
  await expect(board.locator('.board-grid')).toHaveAttribute('data-running','false');
  await board.press('ArrowLeft');
  await expect(board.getByRole('heading')).toHaveText('After dark in Shibuya.');
});
