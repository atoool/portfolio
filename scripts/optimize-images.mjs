// Builds web-sized WebP copies of source-images/portfolio into public/img (max 1100px wide).
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'source-images/portfolio';
const OUT = 'public/img';
const MAX_W = 1100;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(png|jpe?g|webp)$/i.test(e.name)) yield p;
  }
}

let before = 0, after = 0, n = 0;
for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(/\.(png|jpe?g|webp)$/i, '.webp');
  const out = path.join(OUT, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const info = await sharp(file).rotate().resize({ width: MAX_W, withoutEnlargement: true }).webp({ quality: 76, effort: 4 }).toFile(out);
  before += (await stat(file)).size; after += info.size; n++;
}
console.log(`${n} images: ${(before/1e6).toFixed(1)} MB -> ${(after/1e6).toFixed(1)} MB`);
