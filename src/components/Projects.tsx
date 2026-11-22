import { Apple, ExternalLink, Github, Globe, Smartphone } from 'lucide-react';
import { featuredProject, isSet, otherProjects, type Project } from '@/data/content';
import { GrowthLensGallery } from './GrowthLensGallery';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading id="projects-title" number="04" title="Personal Projects" />
        <Reveal>
          <FeaturedProject />
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {otherProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((c) => (
        <li key={c} className="chip">
          {c}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ links }: { links?: Project['links'] }) {
  if (!links) return null;
  const items = [
    { href: links.github, label: 'GitHub', icon: <Github size={14} aria-hidden /> },
    { href: links.live, label: 'Live site', icon: <Globe size={14} aria-hidden /> },
    { href: links.appStore, label: 'App Store', icon: <Apple size={14} aria-hidden /> },
    { href: links.playStore, label: 'Google Play', icon: <Smartphone size={14} aria-hidden /> },
  ].filter((l) => isSet(l.href));
  if (!items.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {items.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex items-center gap-1.5"
        >
          {l.icon}
          {l.label}
          <ExternalLink size={11} aria-hidden />
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card h-full p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-semibold">{project.title}</h3>
        {project.note && <span className="font-mono text-xs text-muted">({project.note})</span>}
      </div>
      <p className="mt-3 text-sm text-muted">{project.description}</p>
      {project.badge && (
        <a
          href={project.badge.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full border border-accent bg-bg px-3 py-1 font-mono text-xs text-accent hover:underline"
        >
          {project.badge.label}
        </a>
      )}
      <Chips items={project.chips} />
      <ProjectLinks links={project.links} />
    </article>
  );
}

function FeaturedProject() {
  const p = featuredProject;
  return (
    <article className="card p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
        <span className="font-mono text-xs text-accent">Featured</span>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {p.platforms?.map((b) => (
          <li
            key={b}
            className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-accent"
          >
            {b}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-muted">{p.description}</p>

      <GrowthLensGallery webImages={p.webImages} mobileImages={p.mobileImages} />

      <Chips items={p.chips} />
      <ProjectLinks links={p.links} />
    </article>
  );
}
