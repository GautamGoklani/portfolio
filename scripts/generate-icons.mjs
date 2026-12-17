/** Generate browser and home-screen icons from the same mark used in the site header. */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = await readFile(join(root, 'public', 'favicon.svg'), 'utf8');
// Phones crop these icons to their own shape, so they need colour to the edge:
// rounded transparent corners would show through as black or white notches.
const fullBleed = svg.replace(' rx="22"', '');
if (fullBleed === svg) throw new Error('favicon.svg no longer has rx="22"; update generate-icons.mjs');

function render(size, { palette = true, source = svg } = {}) {
  const sized = source.replace(/width="100%"\s+height="100%"/, `width="${size}" height="${size}"`);
  return sharp(Buffer.from(sized)).ensureAlpha().png({ compressionLevel: 9, palette }).toBuffer();
}

const pngs = [
  { file: 'apple-touch-icon.png', size: 180, source: fullBleed },
  { file: 'icon-192.png', size: 192 },
  { file: 'icon-512.png', size: 512 },
  { file: 'icon-maskable-512.png', size: 512, source: fullBleed },
];

await Promise.all(pngs.map(async ({ file, size, source }) => {
  await writeFile(join(root, 'public', file), await render(size, { source }));
}));

// ICO stores a directory followed by the PNG payload for each size.
const sizes = [16, 32, 48];
// RGBA frames: some ICO readers don't accept palette PNGs.
const frames = await Promise.all(sizes.map((size) => render(size, { palette: false })));
const directory = Buffer.alloc(6 + 16 * sizes.length);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);

let offset = directory.length;
for (const [index, size] of sizes.entries()) {
  const entry = 6 + index * 16;
  const frame = frames[index];
  directory[entry] = size;
  directory[entry + 1] = size;
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(frame.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += frame.length;
}

// In public/, not src/app/: Next adds its own <link> for an app/favicon.ico, listed
// first and declared as 16x16, and Google wants a search icon of at least 48px.
await writeFile(join(root, 'public', 'favicon.ico'), Buffer.concat([directory, ...frames]));
