'use client';

import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { contact, links } from '@/data/content';
import { Reveal } from './Reveal';
import { SocialLinks } from './SocialLinks';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-14 md:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-muted">
            <span className="text-accent">06</span> — Contact
          </p>
          <h2 id="contact-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
            {contact.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">{contact.line}</p>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid mt-8 px-8 py-3 text-base"
          >
            Say hello
          </a>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <CopyItem
              icon={<Mail size={16} aria-hidden />}
              text={links.email}
              href={`mailto:${links.email}`}
              copyLabel="Copy email address"
            />
            <CopyItem
              icon={<Phone size={16} aria-hidden />}
              text={links.phone}
              href={`tel:${links.phone.replace(/[^+\d]/g, '')}`}
              copyLabel="Copy phone number"
            />
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 font-mono text-sm text-muted">
            <MapPin size={14} aria-hidden /> {contact.location}
          </p>
          <SocialLinks className="mt-4 justify-center" />
        </Reveal>
      </div>
    </section>
  );
}

interface CopyItemProps {
  icon: React.ReactNode;
  text: string;
  href: string;
  copyLabel: string;
}

function CopyItem({ icon, text, href, copyLabel }: CopyItemProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable (e.g. insecure context); the link still works
    }
  };

  return (
    <div className="relative flex items-center gap-2 rounded-lg border border-line bg-bg px-4 py-2 font-mono text-sm text-muted">
      {icon}
      <a href={href} className="hover:text-accent">
        {text}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copyLabel}
        className="rounded p-1 hover:text-accent"
      >
        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      </button>
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute -top-8 right-0 whitespace-nowrap rounded-md border border-line bg-surface px-2 py-0.5 text-xs text-accent transition-opacity ${copied ? 'opacity-100' : 'opacity-0'}`}
      >
        {copied ? 'Copied!' : ''}
      </span>
    </div>
  );
}
