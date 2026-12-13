// Renders public/og/home.png (the image shown when the site is shared) and the
// Apple touch icon from the suite's own icons. Run with `node scripts/og-image.mjs`
// after an icon changes; the output is committed.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const ids = ['edition', 'pdf', 'countup', 'sports', 'speed', 'video', 'file'];
const icon = (id) => readFile(`public/icons/${id}.svg`);

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720">
  <defs>
    <radialGradient id="g" cx="0.78" cy="0.35" r="0.7"><stop offset="0" stop-color="#3a2a0e"/><stop offset="1" stop-color="#0d0a06"/></radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#g)"/>
  <text x="80" y="250" font-family="Georgia, serif" font-size="92" font-weight="700" fill="#f6efe2">Herramientas que</text>
  <text x="80" y="355" font-family="Georgia, serif" font-size="92" font-weight="700" fill="#f6efe2">trabajan <tspan fill="#e9b949" font-style="italic">como vos.</tspan></text>
  <text x="80" y="440" font-family="Arial, sans-serif" font-size="34" fill="#bcae95">Apps y soluciones · tokenización, web, Azure y Cloudflare</text>
  <text x="80" y="140" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#e9b949">Campesino Labs</text>
</svg>`);

const composites = [];
for (const [index, id] of ids.entries()) {
  composites.push({
    input: await sharp(await icon(id)).resize(120, 120).png().toBuffer(),
    left: 80 + index * 150,
    top: 520,
  });
}
await sharp(background).composite(composites).png({ compressionLevel: 9 }).toFile('public/og/home.png');

await sharp(Buffer.from((await readFile('public/favicon.svg', 'utf8')).replace('rx="14"', 'rx="0"')))
  .resize(180, 180)
  .png()
  .toFile('public/apple-touch-icon.png');
console.log('ok');
