import { cp, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const shared = new URL('./shared/', import.meta.url);

// Each source download and CLI install carries its own renderer, stylesheet and font.
export async function prepareGhostboardMarks(labPath) {
  const lab = labPath instanceof URL ? fileURLToPath(labPath) : labPath;
  const entries = await readdir(lab, { withFileTypes: true });
  await Promise.all(entries
    .filter(entry => entry.isDirectory() && entry.name.startsWith('mark-'))
    .map(entry => cp(shared, join(lab, entry.name), { recursive: true })));
}
