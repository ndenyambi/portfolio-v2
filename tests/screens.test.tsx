import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import HomeScreen from '@/screens/HomeScreen';
import AboutScreen from '@/screens/AboutScreen';
import ProjectsScreen from '@/screens/ProjectsScreen';

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, preload: _p, priority: _pr, quality: _q, sizes: _s, ...props }: Record<string, unknown>) => <img {...props} />,
}));
vi.mock('next/navigation', () => ({ usePathname: () => '/en' }));

function renderIn(ui: ReactNode, locale: 'en' | 'fr' = 'en') {
  return render(
    <NextIntlClientProvider locale={locale} messages={locale === 'en' ? en : fr}>
      {ui}
    </NextIntlClientProvider>,
  );
}

/** Content hidden until a scroll animation fires is invisible to crawlers, print and slow devices. */
function expectNothingHidden(container: HTMLElement) {
  const hidden = [...container.querySelectorAll<HTMLElement>('[style]')].filter((el) =>
    /opacity:\s*0(?![.\d])/.test(el.getAttribute('style') ?? ''),
  );
  expect(hidden.map((el) => el.outerHTML.slice(0, 120))).toEqual([]);
}

function expectAllImagesDescribed(container: HTMLElement) {
  for (const img of container.querySelectorAll('img')) {
    expect(img.getAttribute('alt')?.trim(), img.getAttribute('src') ?? '').toBeTruthy();
  }
}

describe('Home screen', () => {
  it('introduces him by name in a single h1 with a clear role', () => {
    const { container } = renderIn(<HomeScreen lang="en" />);
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(container.textContent).toContain('Nfor Nde Nyambi');
    expect(container.textContent).toMatch(/Full[- ]Stack Engineer/i);
  });

  it('shows the five featured products with their images', () => {
    renderIn(<HomeScreen lang="en" />);
    for (const name of ['Shoracy', 'Nkwa', 'River Pools', 'Academia V2', 'Wandaprep']) {
      expect(screen.getAllByText(new RegExp(name)).length).toBeGreaterThan(0);
    }
    const projectImgs = document.querySelectorAll('img[src^="/images/projects/"]');
    expect(projectImgs.length).toBeGreaterThanOrEqual(5);
  });

  it('shows at least six real photos of him before the footer', () => {
    const { container } = renderIn(<HomeScreen lang="en" />);
    expect(container.querySelectorAll('img[src^="/images/me/"]').length).toBeGreaterThanOrEqual(6);
  });

  it('renders every section visibly, with alt text on every image', () => {
    const { container } = renderIn(<HomeScreen lang="en" />);
    expectNothingHidden(container);
    expectAllImagesDescribed(container);
  });

  it('renders in French too', () => {
    const { container } = renderIn(<HomeScreen lang="fr" />, 'fr');
    expect(container.textContent).toContain('Nfor Nde Nyambi');
    expect(container.textContent).toMatch(/Ingénieur/);
  });
});

describe('About screen', () => {
  it('shows at least eight photos, all visible and described', () => {
    const { container } = renderIn(<AboutScreen lang="en" />);
    expect(container.querySelectorAll('img[src^="/images/me/"]').length).toBeGreaterThanOrEqual(8);
    expectNothingHidden(container);
    expectAllImagesDescribed(container);
  });
});

describe('Projects screen', () => {
  it('presents each featured product as a case study with role, image and outcomes', () => {
    const { container } = renderIn(<ProjectsScreen lang="en" />);
    for (const p of en.projects.featured) {
      expect(container.textContent).toContain(p.title);
      expect(container.textContent).toContain(p.role);
      expect(container.querySelector(`img[src="${p.image}"]`), p.image).not.toBeNull();
      expect(container.textContent).toContain(p.highlights[0]);
    }
    expectNothingHidden(container);
    expectAllImagesDescribed(container);
  });

  it('still lists the open-source projects, with screenshots where they exist', () => {
    const { container } = renderIn(<ProjectsScreen lang="en" />);
    for (const p of en.projects.items as { title: string; image?: string }[]) {
      expect(container.textContent).toContain(p.title);
      if (p.image) expect(container.querySelector(`img[src="${p.image}"]`), p.image).not.toBeNull();
    }
  });
});
