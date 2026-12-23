import Image from 'next/image';
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import type { Photo as PhotoData } from '@/lib/photos';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Page header shared by every inner page: small label, serif headline, one-paragraph intro. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="border-b border-line pb-12 pt-14 sm:pb-16 sm:pt-20">
      <Container>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-[2.6rem] font-medium leading-[1.05] tracking-[-0.02em] text-ink sm:text-6xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
      </Container>
    </header>
  );
}

/** Section heading with a running number, e.g. "01 — Selected work". */
export function SectionHeading({
  index,
  title,
  intro,
  action,
  id,
}: {
  index?: string;
  title: string;
  intro?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {index && <p className="eyebrow text-accent">{index}</p>}
        <h2 id={id} className="mt-2 font-display text-3xl font-medium tracking-[-0.015em] text-ink sm:text-[2.6rem] sm:leading-tight">
          {title}
        </h2>
        {intro && <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  download?: string;
  className?: string;
};

export function Button({ href, children, variant = 'primary', external, download, className = '' }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors duration-200';
  const look =
    variant === 'primary'
      ? 'bg-ink text-white hover:bg-accent'
      : 'border border-ink/20 text-ink hover:border-ink';
  const cls = `${base} ${look} ${className}`;
  if (external || download) {
    return (
      <a href={href} className={cls} download={download} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Arrow link: "All projects →". */
export function ArrowLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const cls = 'group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink';
  const inner = (
    <>
      <span className="text-link">{children}</span>
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
        {external ? '↗' : '→'}
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * A photo of Nfor. The wrapper decides the crop (aspect ratio); the photo's
 * registered focal point decides what stays in frame, so faces are never cut.
 */
export function Photo({
  photo,
  alt,
  caption,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  preload,
  natural,
}: {
  photo: PhotoData;
  alt: string;
  caption?: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Show the whole photo at its own aspect ratio (no crop). */
  natural?: boolean;
}) {
  return (
    <figure className="flex flex-col">
      <div
        className={`relative overflow-hidden rounded-[4px] bg-mist ${className}`}
        style={natural ? { aspectRatio: `${photo.width} / ${photo.height}` } : undefined}
      >
        <Image
          src={photo.src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** A product screenshot inside a thin frame. */
export function Shot({ src, alt, sizes, className = '', preload }: { src: string; alt: string; sizes: string; className?: string; preload?: boolean }) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-[4px] border border-line bg-mist ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
    </div>
  );
}

/** Inline list separated by middots — used for stacks and tags instead of pills. */
export function DotList({ items, className = '' }: { items: string[]; className?: string } & ComponentProps<'p'>) {
  return (
    <p className={`text-sm text-muted ${className}`}>
      {items.map((item, i) => (
        <span key={item}>
          {i > 0 && <span aria-hidden className="px-2 text-line">·</span>}
          {item}
        </span>
      ))}
    </p>
  );
}
