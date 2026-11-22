'use client';

import { useState } from 'react';
import { experience, type Role } from '@/data/content';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { AppShowcase } from './AppShowcase';

/** Renders **bold** segments inside a plain string. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-fg">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      data-dots-wide
      className="py-14 md:py-20"
    >
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading id="experience-title" number="02" title="Experience" />
        <ol data-dots-rail className="space-y-14 border-l border-line">
          {experience.map((role) => (
            <li key={`${role.company}-${role.dates}`} className="relative pl-6 md:pl-8">
              <span
                aria-hidden
                className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
              />
              <Reveal>
                <RoleEntry role={role} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function RoleEntry({ role }: { role: Role }) {
  const [expanded, setExpanded] = useState(false);
  const limit = role.visibleBullets ?? role.bullets.length;
  const hasMore = role.bullets.length > limit;
  const shown = expanded ? role.bullets : role.bullets.slice(0, limit);

  return (
    <>
      <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
        <h3 className="text-lg font-semibold tracking-tight">{role.title}</h3>
        <p className="font-mono text-xs text-muted">{role.dates}</p>
      </div>
      <p className="mt-1 text-sm">
        <span className="text-accent">{role.company}</span>
        <span className="text-muted"> · {role.location}</span>
      </p>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-line">
        {shown.map((b) => (
          <li key={b}>
            <RichText text={b} />
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="link mt-3 font-mono text-xs"
        >
          {expanded ? 'Show less' : `Show more (${role.bullets.length - limit})`}
        </button>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {role.chips.map((c) => (
          <li key={c} className="chip">
            {c}
          </li>
        ))}
      </ul>

      {role.showApps && <AppShowcase />}
    </>
  );
}
