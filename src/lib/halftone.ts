import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

// Photos dropped in this folder are turned into newsprint halftones at build time.
export const PHOTO_DIR = path.resolve('src/assets/photos');

const PHOTO_EXT = /\.(jpe?g|png|webp|avif|tiff?)$/i;

export const HALFTONE = {
  width: 900, // output width in px (served at ~half this for retina sharpness)
  cell: 6, // distance between dot centres in output px — bigger = coarser print
  angle: 45, // classic screen angle for black ink
  ink: '#1b1a17',
  contrast: 1.3, // >1 pushes mid-tones apart so faces stay readable
  gamma: 0.65, // <1 opens up shadows so dark photos don't print as solid ink
  localContrast: 3, // evens out bright and shadowed areas so faces survive (1 = off)
};

// Optional per-photo tweaks, keyed by file name. `crop` trims a fraction off each edge;
// `gamma`, `contrast` and `localContrast` override the defaults above for that photo.
type Crop = Partial<Record<'top' | 'right' | 'bottom' | 'left', number>>;
export const PHOTO_OPTIONS: Record<string, { crop?: Crop; gamma?: number; contrast?: number; localContrast?: number }> = {
  drive: { crop: { top: 0.28 }, gamma: 0.7, contrast: 1.25 },
};

export async function listPhotos(): Promise<string[]> {
  const files = await readdir(PHOTO_DIR);
  return files.filter((f) => PHOTO_EXT.test(f)).map((f) => f.replace(PHOTO_EXT, ''));
}

async function findPhoto(name: string): Promise<string> {
  const files = await readdir(PHOTO_DIR);
  const file = files.find((f) => PHOTO_EXT.test(f) && f.replace(PHOTO_EXT, '') === name);
  if (!file) throw new Error(`No photo named "${name}" in ${PHOTO_DIR}`);
  return path.join(PHOTO_DIR, file);
}

async function cropBox(name: string) {
  const meta = await sharp(await findPhoto(name)).rotate().metadata();
  const w = meta.autoOrient?.width ?? meta.width!;
  const h = meta.autoOrient?.height ?? meta.height!;
  const { top = 0, right = 0, bottom = 0, left = 0 } = PHOTO_OPTIONS[name]?.crop ?? {};
  const box = {
    left: Math.round(w * left),
    top: Math.round(h * top),
    width: Math.round(w * (1 - left - right)),
    height: Math.round(h * (1 - top - bottom)),
  };
  return box;
}

export async function halftoneSize(name: string) {
  const box = await cropBox(name);
  return { width: HALFTONE.width, height: Math.round((HALFTONE.width * box.height) / box.width) };
}

export async function renderHalftone(name: string): Promise<Buffer> {
  const { width, height } = await halftoneSize(name);
  const { cell, angle, ink } = HALFTONE;
  const {
    contrast = HALFTONE.contrast,
    gamma = HALFTONE.gamma,
    localContrast = HALFTONE.localContrast,
  } = PHOTO_OPTIONS[name] ?? {};

  // Greyscale luminance at one sample per output pixel.
  const { data } = await sharp(await findPhoto(name))
    .rotate()
    .extract(await cropBox(name))
    .resize(width, height, { fit: 'fill' })
    .greyscale()
    .normalise()
    .clahe({ width: 64, height: 64, maxSlope: localContrast })
    .sharpen({ sigma: 1.2 }) // dots soften edges, so pre-sharpen to keep faces crisp
    .raw()
    .toBuffer({ resolveWithObject: true });

  const tone = (x: number, y: number) => {
    const px = Math.min(width - 1, Math.max(0, Math.round(x)));
    const py = Math.min(height - 1, Math.max(0, Math.round(y)));
    let v = (data[py * width + px] / 255) ** gamma;
    v = 0.5 + (v - 0.5) * contrast;
    return Math.min(1, Math.max(0, v));
  };

  // Walk a rotated grid that covers the whole image and draw one dot per cell.
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const reach = Math.hypot(width, height);
  const maxR = cell * 0.71; // at full darkness neighbouring dots merge into solid ink
  const dots: string[] = [];

  for (let v = -reach; v <= reach; v += cell) {
    for (let u = -reach; u <= reach; u += cell) {
      const x = width / 2 + u * cos - v * sin;
      const y = height / 2 + u * sin + v * cos;
      if (x < -cell || y < -cell || x > width + cell || y > height + cell) continue;
      const r = maxR * Math.sqrt(1 - tone(x, y));
      if (r < 0.35) continue;
      dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}"/>`);
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><g fill="${ink}">${dots.join('')}</g></svg>`;
  return sharp(Buffer.from(svg)).png({ palette: true, colours: 16, compressionLevel: 9 }).toBuffer();
}
