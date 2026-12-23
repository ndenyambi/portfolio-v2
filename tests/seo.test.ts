import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { buildMetadata } from '@/lib/seo';

const root = path.resolve(__dirname, '..');
const en = JSON.parse(fs.readFileSync(path.join(root, 'messages/en.json'), 'utf-8'));
const fr = JSON.parse(fs.readFileSync(path.join(root, 'messages/fr.json'), 'utf-8'));

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

describe('buildMetadata', () => {
  const meta = buildMetadata({ lang: 'fr', path: '/projects', title: 'Projets', description: 'Une description.' });

  it('sets a canonical URL and hreflang alternates including x-default', () => {
    expect(meta.alternates?.canonical).toBe('/fr/projects');
    expect(meta.alternates?.languages).toEqual({ en: '/en/projects', fr: '/fr/projects', 'x-default': '/en/projects' });
  });

  it('always provides a share image and a large Twitter card', () => {
    const og = meta.openGraph as { images: { url: string }[]; locale: string; url: string };
    expect(og.images[0].url).toBe('/images/og-image.jpg');
    expect(og.locale).toBe('fr_FR');
    expect(og.url).toBe('/fr/projects');
    expect((meta.twitter as { card: string }).card).toBe('summary_large_image');
  });
});

describe('every page is SEO friendly', () => {
  const pages = walk(path.join(root, 'app/[lang]')).filter((f) => f.endsWith('page.tsx'));

  it('finds all the localized pages', () => {
    expect(pages.length).toBeGreaterThanOrEqual(7);
  });

  it.each(pages.map((p) => path.relative(root, p)))('%s builds its metadata with the shared helper', (rel) => {
    const src = fs.readFileSync(path.join(root, rel), 'utf-8');
    expect(src).toMatch(/export async function generateMetadata/);
    expect(src).toMatch(/buildMetadata\(/);
  });

  const metaSections = Object.keys(en).filter((k) => en[k]?.meta);

  it('has a meta title and description for every page section, in both languages', () => {
    for (const k of ['home', 'about', 'experience', 'projects', 'events', 'contact']) expect(metaSections).toContain(k);
  });

  it.each(metaSections)('%s meta title/description have search-friendly lengths', (k) => {
    for (const locale of [en, fr]) {
      const { title, description } = locale[k].meta;
      expect(title.length, `${k} title: ${title}`).toBeLessThanOrEqual(70);
      expect(title).toMatch(/Nfor Nde Nyambi/);
      expect(description.length, `${k} description`).toBeGreaterThanOrEqual(70);
      expect(description.length, `${k} description`).toBeLessThanOrEqual(170);
    }
  });

  it('gives every page a unique title', () => {
    const titles = metaSections.map((k) => en[k].meta.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('structured data and metadata use the real domain and make no founder claim', () => {
    const code = [...walk(path.join(root, 'app')), ...walk(path.join(root, 'components'))]
      .filter((f) => /\.tsx?$/.test(f))
      .map((f) => fs.readFileSync(f, 'utf-8'))
      .join('\n');
    expect(code).not.toMatch(/nfornde\.com/);
    expect(code).not.toMatch(/founder|fondateur/i);
  });
});
