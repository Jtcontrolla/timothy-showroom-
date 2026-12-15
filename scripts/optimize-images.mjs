// Converts the raw photos in /assets into web-optimised covers in /public/assets/covers.
// Run with: npm run optimize-images
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("assets");
const OUT = path.resolve("public/assets/covers");

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const target = path.join(OUT, `${name}.webp`);
  const info = await sharp(path.join(SRC, file))
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(target);
  console.log(`${file} -> ${path.relative(process.cwd(), target)} (${info.width}x${info.height}, ${Math.round(info.size / 1024)}KB)`);
}
