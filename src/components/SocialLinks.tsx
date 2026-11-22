import { Github, Linkedin, Mail } from 'lucide-react';
import { links } from '@/data/content';

const iconClass = 'rounded-lg p-2 text-muted transition-colors hover:text-accent';

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <a href={`mailto:${links.email}`} aria-label="Email" className={iconClass}>
        <Mail size={20} aria-hidden />
      </a>
      <a
        href={links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={iconClass}
      >
        <Linkedin size={20} aria-hidden />
      </a>
      <a
        href={links.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className={iconClass}
      >
        <Github size={20} aria-hidden />
      </a>
    </div>
  );
}
