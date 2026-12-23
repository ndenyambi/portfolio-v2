import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const en = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../messages/en.json'), 'utf-8'));
const fr = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../messages/fr.json'), 'utf-8'));

describe('curated photos of the user', () => {
  const photoDir = path.resolve(__dirname, '../public/images/me');
  const files = fs.readdirSync(photoDir);
  // Which photos each page shows is checked by rendering the screens (tests/screens.test.tsx).

  it('includes at least 11 distinct real photos', () => {
    expect(files.length).toBeGreaterThanOrEqual(11);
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

/** Every key path (with array lengths) in a messages object, so EN and FR can be compared structurally. */
function shape(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) return [`${prefix}[${obj.length}]`, ...obj.flatMap((v, i) => shape(v, `${prefix}[${i}]`))];
  if (obj && typeof obj === 'object') {
    return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) => shape(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

describe('English and French copy stay in sync', () => {
  it('has exactly the same keys and list lengths in both languages', () => {
    const enShape = new Set(shape(en));
    const frShape = new Set(shape(fr));
    expect([...enShape].filter((k) => !frShape.has(k))).toEqual([]);
    expect([...frShape].filter((k) => !enShape.has(k))).toEqual([]);
  });
});

describe('professional work is the centrepiece of the portfolio', () => {
  const expected = ['shoracy', 'nkwa', 'river-pools', 'academia', 'wandaprep'];

  it('features Shoracy, Nkwa, River Pools, Academia V2 and Wandaprep', () => {
    const slugs = en.projects.featured.map((p: { slug: string }) => p.slug);
    expect(slugs).toEqual(expected);
    expect(fr.projects.featured.map((p: { slug: string }) => p.slug)).toEqual(expected);
  });

  it('each featured project is a real case study with a role, an image, details and outcomes', () => {
    for (const locale of [en, fr]) {
      for (const p of locale.projects.featured) {
        expect(p.role, p.slug).toBeTruthy();
        expect(p.company, p.slug).toBeTruthy();
        expect(p.period, p.slug).toBeTruthy();
        expect(p.details.length, p.slug).toBeGreaterThan(200);
        expect(p.highlights.length, p.slug).toBeGreaterThanOrEqual(3);
        expect(p.stack.length, p.slug).toBeGreaterThanOrEqual(3);
        expect(p.image).toMatch(/^\/images\/projects\/[a-z-]+\.jpg$/);
        expect(fs.existsSync(path.resolve(__dirname, '../public', `.${p.image}`)), p.image).toBe(true);
      }
    }
  });

  it('open-source projects with live demos show a real screenshot', () => {
    const withImage = en.projects.items.filter((p: { image?: string }) => p.image);
    expect(withImage.length).toBeGreaterThanOrEqual(4);
    for (const p of withImage) {
      expect(p.image, p.title).toMatch(/^\/images\/projects\/[a-z-]+\.jpg$/);
      expect(fs.existsSync(path.resolve(__dirname, '../public', `.${p.image}`)), p.image).toBe(true);
    }
  });
});

describe('facts are current and verifiable', () => {
  const all = JSON.stringify(en) + JSON.stringify(fr);

  it('uses the current Shoracy numbers, not the outdated 2,500 figure', () => {
    expect(all).not.toMatch(/2[,. \u202f]?500\+/);
    expect(JSON.stringify(en)).toMatch(/3,400\+/);
    expect(JSON.stringify(en)).toMatch(/820\+/);
  });

  it('uses the current Nkwa figure (80,000+), not the outdated 70,000', () => {
    expect(all).not.toMatch(/70[,. \u202f]?000/);
    expect(JSON.stringify(en)).toMatch(/80,000\+/);
    expect(JSON.stringify(fr)).toMatch(/80 000/);
  });

  it('does not present invented percentage skill levels', () => {
    expect(all).not.toMatch(/"level":/);
  });
});

describe('photos are framed so his face is never cut off', () => {
  it('registers every published photo with a focal point and translated alt text + caption', async () => {
    const { photos } = await import('@/lib/photos');
    const onDisk = fs.readdirSync(path.resolve(__dirname, '../public/images/me')).sort();
    expect(Object.values(photos).map((p) => p.src.replace('/images/me/', '')).sort()).toEqual(onDisk);
    for (const [key, p] of Object.entries(photos)) {
      expect(p.position, key).toMatch(/^\d{1,3}% \d{1,3}%$/);
      expect(p.width).toBeGreaterThan(0);
      expect(en.photos[key]?.alt, key).toBeTruthy();
      expect(en.photos[key]?.caption, key).toBeTruthy();
      expect(fr.photos[key]?.alt, key).toBeTruthy();
    }
  });
});

describe('event write-ups do not call him CEO or founder of NdeTek', () => {
  it('has no self-describing CEO/PDG/Founder claim in any event', async () => {
    const { portfolioEvents } = await import('@/lib/eventsData');
    const text = JSON.stringify(portfolioEvents.map((e) => [e.title, e.subtitle, e.summary, e.fullWriteUp]));
    expect(text).not.toMatch(/(CEO|PDG|Founder|fondateur)\s+(and\s+\w+\s+)?(of|de)\s+NdeTek/i);
    expect(text).not.toMatch(/Nfor Nde Nyambi,\s+(CEO|PDG)/i);
  });
});
