import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

const photos = process.argv.slice(2);
if (!photos.length) throw Error('Pass one or more photo paths after npm run photos --');
await mkdir('static/photos', { recursive: true });
for (const file of photos) {
  const name = basename(file, extname(file)).replace(/[^a-z0-9_-]/gi, '-');
  const base = 'static/photos/' + name;
  const image = sharp(file).rotate();
  for (const [suffix, width] of [
    ['', 1280],
    ['-thumb', 180]
  ]) {
    const data = await image
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
    await writeFile(base + suffix + '.webp', data, { flag: 'wx' });
  }
  console.log(`{ src: '/photos/${name}.webp', thumb: '/photos/${name}-thumb.webp', alt: '' },`);
}
