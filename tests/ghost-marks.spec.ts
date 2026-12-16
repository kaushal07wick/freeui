import { expect, test } from '@playwright/test';

const marks = [
  'jellyfish', 'octopus', 'planchette', 'moth', 'lantern', 'comet', 'eye',
  'orbit', 'tide', 'keyhole', 'moon', 'vortex', 'hourglass', 'cat', 'mushroom',
  'prompt', 'lighthouse', 'paper-plane', 'slime', 'radar', 'owl',
];

test('each Ghostboard mark has its own full-size and miniature glyph drawing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const patterns = new Set<string>();
  for (const slug of marks) {
    await page.goto('lab/mark-' + slug + '/index.html');
    const drawing = await page.locator('.stage pre').textContent();
    expect(drawing?.trim(), slug).toBeTruthy();
    expect(drawing?.split('\n')).toHaveLength(22);
    expect(await page.locator('.mini pre').textContent()).toMatch(/^.{14}(\n.{14}){6}$/);
    patterns.add(drawing!);
  }
  expect(patterns.size).toBe(marks.length);
});

test('a copied mark switches glyphs and theme offline and respects the motion preference', async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: (html: string) => document.documentElement.dataset.copy = html },
  }));
  await page.goto('components/mark-jellyfish/');
  await page.getByRole('tab', { name: 'Code' }).click();
  await page.getByRole('button', { name: 'Copy component' }).click();
  const html = await page.waitForFunction(() => document.documentElement.dataset.copy);
  const offline = await context.newPage();
  await offline.setViewportSize({width: 320, height: 625});
  await offline.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  const external: string[] = [];
  await offline.route(/^https?:/, route => { external.push(route.request().url()); return route.abort(); });
  await offline.setContent(await html.jsonValue() as string);
  const drawing = offline.locator('.stage pre');
  const stillFrame = await drawing.textContent();
  const blocks = offline.getByRole('button', { name: 'Blocks' });
  await blocks.focus();
  await blocks.press('Enter');
  await expect(blocks).toHaveAttribute('aria-pressed', 'true');
  await expect(drawing).toContainText(/[░▒▓█]/);
  await offline.getByRole('button', { name: 'Braille' }).click();
  await expect(drawing).toContainText(/[\u2801-\u28ff]/);
  await offline.getByRole('button', { name: 'Dark theme' }).click();
  await expect(offline.locator('.mark')).toHaveAttribute('data-theme', 'dark');
  await offline.getByRole('button', { name: 'ASCII' }).click();
  expect(await drawing.textContent()).toBe(stillFrame);
  expect(await offline.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await offline.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => drawing.textContent()).not.toBe(stillFrame);
  expect(external).toEqual([]);
});
