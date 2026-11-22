import { skills } from '@/data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading id="skills-title" number="03" title="Skills" />
        <Reveal>
          <ul className="space-y-6">
            {skills.map((g) => (
              <li key={g.group} className="flex flex-col gap-2 md:flex-row md:gap-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted md:w-44 md:shrink-0 md:pt-1.5">
                  {g.group}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
