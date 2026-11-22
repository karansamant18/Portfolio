import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { achievement, education } from '@/data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading id="education-title" number="05" title="Education & Achievements" />
        <Reveal className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <GraduationCap size={20} className="mb-4 text-accent" aria-hidden />
            <h3 className="font-semibold">{education.degree}</h3>
            <p className="mt-2 text-muted">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {education.dates} · {education.grade}
            </p>
          </div>
          <div className="card p-6">
            <Award size={20} className="mb-4 text-accent" aria-hidden />
            <h3 className="font-semibold">{achievement.title}</h3>
            <p className="mt-2 text-muted">{achievement.description}</p>
            <a
              href={achievement.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-4 inline-flex items-center gap-1.5 text-sm"
            >
              Read the paper
              <ExternalLink size={12} aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
