// The public SVG is also the source for the inline wheel and the static icons.
// Artwork © The App Fair Project
// SPDX-License-Identifier: CC-BY-SA-4.0
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const file = path => new URL('../' + path, import.meta.url);
const wheel = await readFile(file('public/assets/icons/appfair-icon.svg'), 'utf8');
const themes = await readFile(file('src/styles/themes.css'), 'utf8');

// Freeze the animation at its starting position. Use the standalone Fairground
// colors by default, or the same four overrides as the inline Cyanotype wheel.
const still = wheel.replace(/<style>[\s\S]*?<\/style>\s*/, '');
const palette = themes.match(/:root\[data-style=['"]cyanotype['"]\]\s*\{([^}]+)\}/)?.[1];
if (!palette) throw new Error('Missing Cyanotype palette');
const colors = new Map(Array.from(palette.matchAll(/(--wheel-\w+):\s*(#[\da-f]{6})/gi), ([, key, value]) => [key, value]));
const cyanotype = still.replace(/var\((--wheel-\w+),\s*#[\da-f]+\)/gi, (_, name) => {
  if (!colors.has(name)) throw new Error(`Missing Cyanotype color ${name}`);
  return colors.get(name);
});
await writeFile(file('src/assets/cyanotype-icon.svg'), cyanotype);

async function png(svg, size) {
  return sharp(Buffer.from(svg), { density: 288 }).resize(size, size).removeAlpha().png().toBuffer();
}

const icon = await png(still, 360);
await writeFile(file('public/appfair-icon.png'), icon);
await writeFile(file('src/assets/favicon.png'), icon);
await writeFile(file('src/assets/appfair-icon.png'), await png(still, 200));
await writeFile(file('src/assets/cyanotype-icon.png'), await png(cyanotype, 180));
