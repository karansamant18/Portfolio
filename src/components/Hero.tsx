import { links, openToWork, site } from '@/data/content';
import { SocialLinks } from './SocialLinks';

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="py-14 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="fade-up">
          {openToWork && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 font-mono text-[13px] text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Open to opportunities
            </p>
          )}
          <p className="mb-4 font-mono text-[13px] text-soft">Hi, my name is</p>
          <h1
            id="hero-title"
            className="text-5xl font-semibold tracking-[-0.025em] md:text-6xl"
          >
            {site.name}
          </h1>
          <p className="mt-5 max-w-2xl text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-fg md:text-3xl">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">{site.support}</p>
          <p className="mt-4 text-muted">
            {site.location} · Currently at {site.company}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#experience" className="btn-solid">
              View my work
            </a>
            <a href={links.cv} download className="btn-outline">
              Download CV
            </a>
          </div>
          <SocialLinks className="-ml-2 mt-6" />
        </div>
      </div>
    </section>
  );
}
