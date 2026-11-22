import { about } from '@/data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading id="about-title" number="01" title="About" />
        <Reveal>
          <p>{about.paragraph}</p>
          <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {about.stats.map((s) => (
              <div key={s.label} className="border-l border-line pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight">{s.value}</dd>
                <p className="mt-1 text-sm text-muted" aria-hidden>
                  {s.label}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
