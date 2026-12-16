// Serve a built site locally, then run: node apps/docs/scripts/record-previews.mjs <site-url> [slug ...]
// Requires Playwright Firefox and ffmpeg with libx264, and cwebp. No recorder runs during site builds.
import { execFile } from 'node:child_process';
import { mkdtemp, readdir, rename, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as pause } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { firefox } from 'playwright';

const [site, ...requested] = process.argv.slice(2);
if (!site) throw new Error('Pass the local site URL with its base path.');
const base = new URL(site.endsWith('/') ? site : site + '/');
const index = await fetch(new URL('llms.txt', base));
if (!index.ok) throw new Error('Build and serve the site before recording.');
const catalog = [...(await index.text()).matchAll(/^- \[[^\]]+\]\(https?:\/\/[^)]+\/components\/([a-z0-9-]+)\/\)/gm)].map(match => match[1]);
if (!catalog.length || requested.some(slug => !catalog.includes(slug))) throw new Error('Unknown or missing catalog entries.');
const docs = fileURLToPath(new URL('../public/', import.meta.url));
const lab = new Set(await readdir(path.join(docs, 'lab')));
const queue = requested.length ? requested : catalog;
const run = promisify(execFile);
const temporary = await mkdtemp(path.join(tmpdir(), 'freeui-recordings-'));
const browser = await firefox.launch();
const size = { width: 960, height: 540 };
const clicks = {
  'assistant-orb': '[aria-label="Play with Gojo"]', 'connection-badge': 'input[type=checkbox]',
  'control-sidebar': '.cs-edge', 'folder-index': 'button[aria-controls]', 'glass-ticket-cta': 'button[popovertarget]',
  'halftone-storm-cloud': '.storm-cloud', 'halftone-wordmark-footer': '.hwf-art',
  'illuminated-wordmark': '.footer-wordmark, .reel-signature-band', 'mac-mini-hand': '#replay',
  'payments-funnel': '#more', 'recessed-inset': '[aria-label="Collapse sidebar"]',
  'receipt-printer': '#print-receipt', 'shop-shutter': '.fu-shop-pull',
  'tea-timer': '#tea-start', 'user-chip': '#user-toggle', 'vinyl-player': '.play-toggle',
};
async function perform(page, slug) {
  if (slug === 'koi-pond') {
    await page.locator('canvas').dblclick({position: {x: 370, y: 200}});
    await pause(1450);
    await page.locator('label').filter({hasText: 'Ink'}).click();
    await pause(1250);
    await page.locator('label').filter({hasText: 'Dither'}).click();
    return;
  }
  if (slug === 'folders') {
    await page.locator('.glass-folder').click();
    await pause(750);
    for (const id of ['tech-mono-straight','tech-mono-folder','material-texture']) {
      await page.locator('nav a[href="#' + id + '"]').click();
      await page.locator('#' + id + ' article').hover();
      await pause(700);
    }
    return;
  }
  if (slug === 'sand-footer') {
    for (let i = 0; i < 50; i++) {
      await page.mouse.move(120 + 14*i, 280 + 60*Math.sin(i / 5), {steps: 2});
      await pause(24);
    }
    return;
  }
  if (slug === 'search-modal' || slug === 'bi-search-modal-with-detail') {
    const input = page.locator('[data-search-input]');
    if (!await input.isVisible()) await page.locator('[data-search-open]').first().click();
    await input.pressSequentially(slug === 'search-modal' ? 'film' : 'rain', {delay: 130});
    return;
  }
  if (slug === 'upload-hud' || slug === 'activity-skyline') {
    await page.locator('.theme-switch label').last().click();
    return;
  }
  const wallpaper = page.locator('.wallpaper').first();
  if (await wallpaper.isVisible()) {
    // Camera move for still artwork: show the texture in close-up.
    await wallpaper.evaluate(el => el.animate(
      [{transform: 'scale(1)'}, {transform: 'scale(1.3)'}],
      {duration: 1600, easing: 'ease-in-out', fill: 'forwards'}
    ));
    await pause(400);
    return;
  }
  const selector = slug.startsWith('mark-') ? '[data-glyph="blocks"]' : clicks[slug];
  if (selector) {
    const target = page.locator(selector).first();
    if (await target.isVisible()) await target.click();
    return;
  }
  // Hover over the actual artwork and reveal any content below the fold.
  await page.mouse.move(185, 140);
  await page.mouse.move(650, 320, {steps: 16});
  await page.evaluate(() => window.scrollBy({top: innerHeight / 2, behavior: 'smooth'}));
}
async function record(slug) {
  const context = await browser.newContext({viewport: size, colorScheme: 'light', recordVideo: {dir: temporary, size}});
  const page = await context.newPage();
  const recording = page.video();
  try {
    const native = lab.has(slug);
    const route = native ? 'lab/' + slug + '/index.html' : 'components/' + slug + '/';
    const response = await page.goto(new URL(route, base).href, {waitUntil: 'load'});
    if (response?.status() !== 200) throw new Error('Missing demo ' + slug);
    if (!native) {
      const stage = page.locator('.detail-stage');
      await page.locator('astro-island:not([ssr]) .detail-stage').waitFor();
      await stage.evaluate(el => {
        el.setAttribute('popover', 'manual');
        el.showPopover();
        Object.assign(el.style, {position: 'fixed', inset: '0', margin: '0', width: '100vw', height: '100vh', maxHeight: 'none', border: '0', borderRadius: '0'});
      });
    }
    await page.evaluate(() => document.fonts.ready);
    await pause(450);
    const start = performance.now();
    if (!native) {
      // A real frame from the same stage doubles as the React component's social card.
      const png = path.join(temporary, slug + '.png');
      await page.screenshot({path: png});
      await run('cwebp', ['-quiet','-q','88',png,'-o',path.join(docs, 'previews', slug + '.webp')]);
    }
    await pause(500);
    await perform(page, slug);
    await pause(1550);
    const duration = (performance.now() - start) / 1000;
    await context.close();
    const input = await recording.path();
    const movie = path.join(temporary, slug + '.mp4');
    await run('ffmpeg', ['-loglevel','error','-y','-sseof','-' + duration.toFixed(2),'-i',input,
      '-vf','fps=24','-an','-c:v','libx264','-threads','2','-preset','fast','-crf','25',
      '-pix_fmt','yuv420p','-movflags','+faststart',movie]);
    await rename(movie, path.join(docs, 'previews', slug + '.mp4'));
    console.log(slug);
  } finally { await context.close(); }
}
try {
  await Promise.all(Array.from({length: Math.min(4, queue.length)}, async () => {
    while (queue.length) await record(queue.shift());
  }));
} finally {
  await browser.close();
  await rm(temporary, {recursive:true, force:true});
}
