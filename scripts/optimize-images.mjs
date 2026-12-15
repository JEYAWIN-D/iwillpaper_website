import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Image Optimization Pipeline for IWill Paper Products
 * ----------------------------------------------------
 * Converts high-resolution master photography (>= 3840px hero, >= 2400px products)
 * placed in `assets/raw-photos/` into responsive AVIF, WebP, and JPEG fallbacks
 * in `public/images/optimized/` plus a blur-up placeholder manifest.
 *
 * Usage: npm run optimize-images
 */

const RAW_DIR = path.join(process.cwd(), 'assets', 'raw-photos');
const OUT_DIR = path.join(process.cwd(), 'public', 'images', 'optimized');
const MANIFEST_PATH = path.join(process.cwd(), 'content', 'image-manifest.json');

const WIDTHS = [768, 1280, 1920, 2400, 3840];

async function run() {
  if (!fs.existsSync(RAW_DIR)) {
    console.log(`No raw photos directory found at ${RAW_DIR}. Create it and add JPG/PNG masters (min 2400px wide).`);
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const files = fs.readdirSync(RAW_DIR).filter((f) => /\.(jpe?g|png|tiff?)$/i.test(f));
  const manifest = {};

  for (const file of files) {
    const inputPath = path.join(RAW_DIR, file);
    const baseName = path.parse(file).name;
    const meta = await sharp(inputPath).metadata();
    const maxWidth = meta.width || 2400;

    if (maxWidth < 2400) {
      console.warn(`[WARN] ${file} is ${maxWidth}px wide (below 2400px minimum). Do not upscale.`);
    }

    const blurBuf = await sharp(inputPath).resize(24).jpeg({ quality: 50 }).toBuffer();
    manifest[baseName] = {
      width: meta.width,
      height: meta.height,
      blurDataURL: `data:image/jpeg;base64,${blurBuf.toString('base64')}`,
      variants: [],
    };

    for (const w of WIDTHS) {
      if (w > maxWidth) continue;

      const avifName = `${baseName}-${w}w.avif`;
      const webpName = `${baseName}-${w}w.webp`;
      const jpgName = `${baseName}-${w}w.jpg`;

      await sharp(inputPath).resize(w).avif({ quality: 78 }).toFile(path.join(OUT_DIR, avifName));
      await sharp(inputPath).resize(w).webp({ quality: 84 }).toFile(path.join(OUT_DIR, webpName));
      await sharp(inputPath).resize(w).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT_DIR, jpgName));

      manifest[baseName].variants.push({ width: w, avif: avifName, webp: webpName, jpg: jpgName });
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`Optimized ${files.length} master photos -> ${OUT_DIR}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
