// Turns the originals in photos/ into the sizes and formats the site serves.
// Run it after adding or replacing a photo:  npm run photos
//
// The file name without its ending is the photo's id: photos/bay.jpg -> 'bay'.
// The script writes public/photos/bay-800.avif and so on, and records the
// dimensions in src/config/photo-sizes.json.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const root = join(import.meta.dirname, '..');
const sourceDir = join(root, 'photos');
const outDir = join(root, 'public', 'photos');

const widths = [480, 800, 1200, 1600];

// The picture shown when someone shares a link to the site
const sharePhoto = 'bay';

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const sizes = {};

for (const file of (await readdir(sourceDir)).sort()) {
  const { name, ext } = parse(file);
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext.toLowerCase())) continue;

  // autoOrient applies the rotation a phone stores next to the image
  const original = sharp(join(sourceDir, file)).autoOrient();
  const { width, height } = await original.clone().toBuffer({ resolveWithObject: true }).then((r) => r.info);

  const made = widths.filter((w) => w <= width);
  if (made.length === 0) made.push(width);

  for (const w of made) {
    const resized = original.clone().resize({ width: w });
    await resized.clone().avif({ quality: 55 }).toFile(join(outDir, `${name}-${w}.avif`));
    await resized.clone().webp({ quality: 74 }).toFile(join(outDir, `${name}-${w}.webp`));
  }

  if (name === sharePhoto) {
    await original
      .clone()
      .resize({ width: 1200, height: 630, fit: 'cover' })
      .jpeg({ quality: 80 })
      .toFile(join(root, 'public', 'share.jpg'));
  }

  sizes[name] = { width, height, widths: made };
  console.log(`${name}: ${width}x${height} -> ${made.join(', ')}`);
}

await writeFile(join(root, 'src', 'config', 'photo-sizes.json'), JSON.stringify(sizes, null, 2) + '\n');
