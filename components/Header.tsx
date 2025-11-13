"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', isDark);
    setDark(isDark);
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  }

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/70 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <nav className="container-max flex items-center justify-between py-4">
        <Link href="/" className="font-semibold tracking-tight">Frontend Portfolio</Link>
        <div className="flex items-center gap-2 text-sm">
          <Link href="/projects" className="btn-secondary">Projects</Link>
          <Link href="/resume" className="btn-secondary">Resume</Link>
          <Link href="/contact" className="btn-secondary">Contact</Link>
          <button onClick={toggleDark} aria-label="Toggle theme" className="btn-secondary" title="Toggle theme">
            {dark ? 'Dark' : 'Light'}
          </button>
        </div>
      </nav>
    </header>
  );
}
