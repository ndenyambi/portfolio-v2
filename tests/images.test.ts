import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const root = path.resolve(__dirname, '..');
const pub = path.join(root, 'public');

/** Read width/height from a JPEG's SOF marker, with no image library. */
function jpegSize(file: string): { width: number; height: number } {
  const buf = fs.readFileSync(file);
  expect(buf[0] === 0xff && buf[1] === 0xd8, `${file} is not a JPEG`).toBe(true);
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error(`No SOF marker in ${file}`);
}

/** True if the JPEG carries an EXIF (APP1 "Exif") block, which can leak GPS/camera data. */
function hasExif(file: string): boolean {
  const buf = fs.readFileSync(file);
  let i = 2;
  while (i < buf.length - 4 && buf[i] === 0xff) {
    const marker = buf[i + 1];
    if (marker === 0xda) break; // start of scan: no more headers
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xe1 && buf.toString('ascii', i + 4, i + 8) === 'Exif') return true;
    i += 2 + len;
  }
  return false;
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

const sourceFiles = [
  ...walk(path.join(root, 'screens')),
  ...walk(path.join(root, 'components')),
  ...walk(path.join(root, 'lib')),
  ...walk(path.join(root, 'app')),
  path.join(root, 'messages/en.json'),
  path.join(root, 'messages/fr.json'),
].filter((f) => /\.(tsx?|json)$/.test(f));

const photos = fs.readdirSync(path.join(pub, 'images/me')).filter((f) => f.endsWith('.jpg'));
const projectImages = fs.readdirSync(path.join(pub, 'images/projects')).filter((f) => f.endsWith('.jpg'));

describe('photo quality', () => {
  it('has at least 11 curated, distinctly named photos (only ones where he looks good)', () => {
    expect(photos.length).toBeGreaterThanOrEqual(11);
    // Descriptive names only: no numbered "work-01"/"headshot-03" leftovers.
    for (const f of photos) expect(f).toMatch(/^[a-z]+(-[a-z]+)+\.jpg$/);
  });

  it.each(photos)('%s is sharp enough to display large (short side >= 720px)', (f) => {
    const { width, height } = jpegSize(path.join(pub, 'images/me', f));
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(720);
  });

  it.each(photos)('%s is web-optimised (<= 420 KB) and has no EXIF metadata', (f) => {
    const file = path.join(pub, 'images/me', f);
    expect(fs.statSync(file).size).toBeLessThanOrEqual(420 * 1024);
    expect(hasExif(file)).toBe(false);
  });
});

describe('project images', () => {
  it.each(projectImages)('%s is a 16:10 landscape image at least 1440px wide and <= 420 KB', (f) => {
    const file = path.join(pub, 'images/projects', f);
    const { width, height } = jpegSize(file);
    expect(width).toBeGreaterThanOrEqual(1440);
    expect(Math.abs(width / height - 1.6)).toBeLessThan(0.02);
    expect(fs.statSync(file).size).toBeLessThanOrEqual(420 * 1024);
    expect(hasExif(file)).toBe(false);
  });

  it('the social share image is 1200x630', () => {
    expect(jpegSize(path.join(pub, 'images/og-image.jpg'))).toEqual({ width: 1200, height: 630 });
  });
});

describe('image references', () => {
  it('every /images/... path used in code or copy exists on disk', () => {
    const missing: string[] = [];
    for (const file of sourceFiles) {
      const src = fs.readFileSync(file, 'utf-8');
      for (const m of src.matchAll(/["'`](\/images\/[A-Za-z0-9_./-]+\.(?:jpe?g|png|webp))["'`]/g)) {
        if (!fs.existsSync(path.join(pub, m[1]))) missing.push(`${path.relative(root, file)} -> ${m[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('no AI-generated headshots or private screenshots are published', () => {
    const all = walk(path.join(pub, 'images')).map((f) => path.basename(f).toLowerCase());
    for (const f of all) expect(f).not.toMatch(/chatgpt|nde_2|front-facing|screenshot|id-card/);
  });

  it('photos retired for being blurry or unflattering stay retired', () => {
    // portrait-office: blurry low-res source; portrait-formal: standing in front
    // of a TV; portrait-side-profile: soft, awkward angle; office-desk: low-res copy. Owner asked for these gone.
    const retired = /office-desk|officeDesk|portrait-office|portrait-formal|portrait-side-profile|portraitOffice|portraitFormal|portraitSideProfile/;
    const meFiles = walk(path.join(pub, 'images/me')).map((f) => path.basename(f));
    for (const f of meFiles) expect(f).not.toMatch(retired);
    for (const file of sourceFiles) {
      expect(fs.readFileSync(file, 'utf-8'), path.relative(root, file)).not.toMatch(retired);
    }
  });

  it('the home hero photo is sharp, high-resolution source material', () => {
    expect(jpegSize(path.join(pub, 'images/me/portrait-desk.jpg'))).toEqual({ width: 1280, height: 1600 });
  });
});
