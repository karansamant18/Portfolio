import { site } from '@/data/content';

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-6 text-center text-sm text-muted sm:flex-row sm:text-left">
        <p>
          © {site.year} {site.name} · Built with Next.js & Tailwind CSS
        </p>
        <a href="#home" className="link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
