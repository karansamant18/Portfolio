'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GalleryImage } from '@/data/content';
import { cn } from '@/lib/cn';
import { ImageLightbox } from './ImageLightbox';

interface Props {
  webImages: GalleryImage[];
  mobileImages: GalleryImage[];
}

/** Browser-frame mockup for web screens plus phone frames for mobile screens. */
export function GrowthLensGallery({ webImages, mobileImages }: Props) {
  const [tab, setTab] = useState(0);
  const [lightbox, setLightbox] = useState<{ set: GalleryImage[]; index: number } | null>(null);

  const web = webImages[tab];
  const phones: Array<GalleryImage | null> = mobileImages.length ? mobileImages : [null, null];

  return (
    <div className="mt-6 space-y-6">
      <div>
        <div className="overflow-hidden rounded-lg border border-line">
          <div className="flex items-center gap-1.5 border-b border-line bg-bg px-3 py-2">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" />
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" />
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" />
          </div>
          <div className="relative aspect-[1280/820] bg-line/40">
            {web ? (
              <button
                type="button"
                onClick={() => setLightbox({ set: webImages, index: tab })}
                aria-label={`Enlarge: ${web.alt}`}
                className="absolute inset-0 block h-full w-full"
              >
                <Image
                  src={web.src}
                  alt={web.alt}
                  width={web.width}
                  height={web.height}
                  unoptimized
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ) : (
              <p className="absolute inset-0 flex items-center justify-center font-mono text-xs text-muted">
                Screenshots coming soon
              </p>
            )}
          </div>
        </div>

        {webImages.length > 1 && (
          <div className="mt-3 flex justify-center gap-2" role="tablist" aria-label="Web screens">
            {webImages.map((img, i) => (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={i === tab}
                onClick={() => setTab(i)}
                className={cn(
                  'rounded-full border bg-bg px-3 py-1 font-mono text-xs transition-colors',
                  i === tab
                    ? 'border-accent text-accent'
                    : 'border-line text-muted hover:text-fg',
                )}
              >
                {img.label ?? `Screen ${i + 1}`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-center gap-4 sm:gap-6">
        {phones.map((img, i) => (
          <div
            key={img?.src ?? i}
            className="relative aspect-[390/844] w-[28%] max-w-[150px] overflow-hidden rounded-[1.1rem] border-[3px] border-neutral-900 sm:rounded-[1.75rem] sm:border-[6px] bg-line/40 dark:border-neutral-700"
          >
            {img && (
              <button
                type="button"
                onClick={() => setLightbox({ set: mobileImages, index: i })}
                aria-label={`Enlarge: ${img.alt}`}
                className="absolute inset-0 block h-full w-full"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  unoptimized
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            )}
          </div>
        ))}
      </div>

      {lightbox && (
        <ImageLightbox
          images={lightbox.set}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(index) => setLightbox({ ...lightbox, index })}
        />
      )}
    </div>
  );
}
