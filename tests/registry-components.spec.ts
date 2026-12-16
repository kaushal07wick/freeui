import { expect, test } from '@playwright/test';

for (const [slug, search] of [['activity-skyline', '3D chart'], ['upload-hud', 'upload animation']]) {
  test(slug + ' can be copied offline and driven independently by the host', async ({ page, context, baseURL }) => {
    await page.emulateMedia({colorScheme: 'dark'});
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: {
        writeText: (html: string) => { document.documentElement.dataset.copy = html; },
      } });
    });
    await page.goto('components/');
    const directory = page.getByRole('navigation', { name: 'Component navigation' });
    await directory.getByRole('searchbox').fill(search);
    const match = directory.getByRole('link').first();
    await expect(match).toHaveJSProperty('href', new URL('components/' + slug + '/', baseURL).href);
    await match.click();
    const preview = page.locator('.detail-stage iframe').contentFrame();
    const example = preview.locator('freeui-' + slug);
    await expect(example).toHaveCount(1);
    await example.evaluate(el => el.setAttribute('data-instance', 'original'));
    await expect(example).toHaveAttribute('data-theme', 'dark');
    const dark = await example.evaluate(el => getComputedStyle(el).backgroundColor);
    await page.emulateMedia({colorScheme: 'light'});
    await expect(preview.getByRole('radio', {name: 'Light'})).toBeChecked();
    await page.emulateMedia({colorScheme: 'dark'});
    await expect(preview.getByRole('radio', {name: 'Dark'})).toBeChecked();
    await preview.getByRole('radio', { name: 'Light' }).check();
    await expect(example).toHaveAttribute('data-theme', 'light');
    expect(await example.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe(dark);
    await page.emulateMedia({colorScheme: 'light'});
    await page.emulateMedia({colorScheme: 'dark'});
    await page.getByRole('button', { name: 'Replay', exact: true }).click();
    await expect(example).toHaveAttribute('data-theme', 'light');
    await preview.getByRole('radio', { name: 'Dark' }).check();
    await expect(example).toHaveAttribute('data-instance', 'original');
    await expect(example).toHaveCSS('background-color', dark);
    await page.getByRole('tab', { name: 'Code' }).click();
    await page.getByRole('button', { name: 'Copy component' }).click();
    await expect.poll(() => page.locator('html').getAttribute('data-copy')).toContain('<!doctype html>');
    const copied = (await page.locator('html').getAttribute('data-copy'))!;
    const offline = await context.newPage();
    await offline.setViewportSize({width: 360, height: 580});
    await offline.emulateMedia({ reducedMotion: 'reduce' });
    const failures: string[] = [];
    offline.on('pageerror', error => failures.push(error.message));
    await offline.route(/^https?:/, route => { failures.push(route.request().url()); return route.abort(); });
    await offline.setContent(copied);
    await offline.getByRole('radio', { name: 'Light' }).check();
    await expect(offline.locator('freeui-' + slug)).toHaveAttribute('data-theme', 'light');

    if (slug === 'activity-skyline') {
      const chart = offline.locator('freeui-activity-skyline');
      await expect(chart.locator('li').first()).toBeVisible();
      await chart.evaluate(element => {
        const chart = element as HTMLElement & {setData(data: object[], year: number): void; replay(): void};
        chart.setData([{date:'2024-02-29',format:'onnx',size:1048576,count:2}], 2024);
        chart.replay();
      });
      await expect(chart.locator('header p')).toContainText('2 files');
      await expect(chart.locator('li')).toHaveText('ONNX  2', {useInnerText:false});
      await chart.locator('[tabindex]').press('ArrowRight');
      await expect(chart.locator('output')).toContainText('Feb 29, 2024');
      await chart.locator('[tabindex]').press('Escape');
      await expect(chart.locator('output')).toBeHidden();
      await chart.evaluate(el => (el as HTMLElement & {setData(v:object[]):void}).setData([]));
      await expect(chart.getByText('No activity for this year.')).toBeVisible();
    } else {
      await expect(offline.getByRole('progressbar')).toHaveAttribute('value','100');
      await offline.evaluate(() => document.body.append(document.createElement('freeui-upload-hud')));
      const hud = offline.locator('freeui-upload-hud').last();
      const progress = hud.getByRole('progressbar');
      const update = (snapshot: object) => hud.evaluate((el,s) =>
        (el as HTMLElement & {setProgress(s:object):void}).setProgress(s), snapshot);
      await expect(progress).not.toHaveAttribute('value', /.+/);
      await update({name:'sample.bin',loaded:500000,total:1000000,rate:100000});
      await expect(progress).toHaveAttribute('value','50');
      await expect(hud).toContainText('0.8 Mbps');
      await expect(hud).toContainText('5s');
      await update({name:'sample.bin',loaded:1000000,total:1000000,phase:'Verifying file'});
      await expect(hud.locator('[data-upload="phase"]')).toHaveText('Verifying file');
      await expect(progress).toHaveAttribute('value','100');
      await update({name:'sample.bin',total:1000000,approved:true,receipt:'Verified.'});
      await expect(progress).toHaveAttribute('value','100');
      await expect(hud.locator('.upload-check')).toBeVisible();
      await expect(hud.locator('[data-upload="receipt"]')).toBeVisible();
      await expect(offline.locator('freeui-upload-hud').first()).toContainText('cybertron-night-reel');
    }
    expect(await offline.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(failures).toEqual([]);
  });
}
