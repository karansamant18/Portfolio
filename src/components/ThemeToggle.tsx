'use client';

import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // storage unavailable; the choice just won't persist
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="rounded-lg p-2 text-muted transition-colors hover:text-fg"
    >
      <Sun size={18} className="hidden dark:block" aria-hidden />
      <Moon size={18} className="dark:hidden" aria-hidden />
    </button>
  );
}
