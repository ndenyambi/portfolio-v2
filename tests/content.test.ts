import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const en = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../messages/en.json'), 'utf-8'));
const fr = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../messages/fr.json'), 'utf-8'));

describe('curated photos of the user', () => {
  const photoDir = path.resolve(__dirname, '../public/images/me');
  const files = fs.readdirSync(photoDir);

  it('includes at least 10 distinct real photos', () => {
    expect(files.length).toBeGreaterThanOrEqual(10);
  });

  it('every photo referenced on the Home page actually exists on disk', () => {
    const homeSrc = fs.readFileSync(path.resolve(__dirname, '../screens/HomeScreen.tsx'), 'utf-8');
    const refs = [...homeSrc.matchAll(/\/images\/me\/([a-z0-9-]+\.jpg)/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThanOrEqual(4);
    for (const f of refs) {
      expect(files).toContain(f);
    }
  });

  it('every photo referenced on the About page actually exists on disk', () => {
    const aboutSrc = fs.readFileSync(path.resolve(__dirname, '../screens/AboutScreen.tsx'), 'utf-8');
    const refs = [...aboutSrc.matchAll(/\/images\/me\/([a-z0-9-]+\.jpg)/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThanOrEqual(8);
    for (const f of refs) {
      expect(files).toContain(f);
    }
  });
});

describe('project descriptions are genuinely detailed', () => {
  it('every flagship project has a detailed paragraph beyond its one-line summary', () => {
    for (const item of en.projects.items) {
      expect(item.details, `${item.title} is missing a details paragraph`).toBeTruthy();
      expect(item.details.length).toBeGreaterThan(150);
    }
  });

  it('every flagship project lists concrete highlights', () => {
    for (const item of en.projects.items) {
      expect(Array.isArray(item.highlights), `${item.title} is missing highlights`).toBe(true);
      expect(item.highlights.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('the "other projects" section still has more than a one-line blurb', () => {
    for (const item of en.projects.other_items) {
      expect(item.description.length).toBeGreaterThan(80);
    }
  });

  it('French translations mirror the same set of flagship and other projects as English', () => {
    expect(fr.projects.items.length).toBe(en.projects.items.length);
    expect(fr.projects.other_items.length).toBe(en.projects.other_items.length);
    for (let i = 0; i < en.projects.items.length; i++) {
      expect(fr.projects.items[i].details).toBeTruthy();
      expect(fr.projects.items[i].highlights.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('no leftover "CEO/Founder" claim', () => {
  it('does not claim CEO or Founder status anywhere in site copy', () => {
    const asString = JSON.stringify(en) + JSON.stringify(fr);
    expect(/\bCEO\b|\bFounder\b|\bPDG\b|\bFondateur\b/i.test(asString)).toBe(false);
  });
});
