'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Apple, ExternalLink, Globe, Smartphone } from 'lucide-react';
import { imageAlts, isSet, workApps, type WorkApp } from '@/data/content';
import { cn } from '@/lib/cn';
import { ImageLightbox, type LightboxImage } from './ImageLightbox';

// Intrinsic sizes reserve space so images never shift layout.
const SIZE_JM = { width: 645, height: 1398 };
const SIZE_EDGE = { width: 504, height: 1030 };

function toLightboxImages(app: WorkApp): LightboxImage[] {
  const size = app.name === 'JM Pro' ? SIZE_JM : SIZE_EDGE;
  return app.images.map((src) => ({ src, alt: imageAlts[src] ?? `${app.name} screenshot`, ...size }));
}

export function AppShowcase() {
  return (
    <div className="mt-8">
      <h4 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Apps I built</h4>
      <div className="flex flex-col gap-4">
        {workApps.map((app) => (
          <AppCard key={app.name} app={app} />
        ))}
      </div>
    </div>
  );
}

function AppCard({ app }: { app: WorkApp }) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const all = toLightboxImages(app);
  const featured = all.slice(0, app.featuredCount);

  const onScroll = () => {
    const el = stripRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? el.scrollLeft / max : 0;
    setActive(Math.round(ratio * (featured.length - 1)));
  };

  const scrollTo = (i: number) => {
    const el = stripRef.current;
    const child = el?.children[i] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <article className="card flex min-w-0 flex-col p-5">
      <div className="flex items-start gap-3">
        {app.logo && (
          <Image
            src={app.logo}
            alt={`${app.name} app icon`}
            width={40}
            height={40}
            unoptimized
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-xl border border-line"
          />
        )}
        <h5 className="pt-1.5 font-semibold">{app.name}</h5>
      </div>
      <p className="mt-3 text-sm text-muted">{app.description}</p>

      <div
        ref={stripRef}
        onScroll={onScroll}
        className="no-scrollbar -mx-1 mt-5 flex h-[280px] snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-1 md:h-[360px]"
      >
        {featured.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setLightbox(i)}
            aria-label={`Enlarge screenshot ${i + 1} of ${all.length}: ${img.alt}`}
            className="h-full shrink-0 snap-center rounded-2xl"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              unoptimized
              loading="lazy"
              className={cn(
                'h-full w-auto object-contain',
                app.hasFrame && app.name !== 'JM Pro'
                  ? 'drop-shadow-xl'
                  : 'rounded-2xl border border-line',
              )}
            />
          </button>
        ))}
      </div>

      {featured.length > 1 && (
        <div className="mt-3 flex justify-center gap-1.5" role="group" aria-label="Screenshot position">
          {featured.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to screenshot ${i + 1}`}
              aria-current={i === active}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === active ? 'w-4 bg-accent' : 'w-1.5 bg-line',
              )}
            />
          ))}
        </div>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {app.chips.map((c) => (
          <li key={c} className="chip">
            {c}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {isSet(app.links.appStore) && (
          <ExtLink href={app.links.appStore} icon={<Apple size={14} aria-hidden />} label="App Store" />
        )}
        {isSet(app.links.playStore) && (
          <ExtLink href={app.links.playStore} icon={<Smartphone size={14} aria-hidden />} label="Google Play" />
        )}
        {isSet(app.links.website) && (
          <ExtLink href={app.links.website} icon={<Globe size={14} aria-hidden />} label="Website" />
        )}
      </div>

      {lightbox !== null && (
        <ImageLightbox
          images={all}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      )}
    </article>
  );
}

function ExtLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
      {icon}
      {label}
      <ExternalLink size={11} aria-hidden />
    </a>
  );
}
