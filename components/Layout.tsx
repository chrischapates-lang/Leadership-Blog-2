import React, { PropsWithChildren, useEffect, useState } from 'react';
import Link from 'next/link';
import SearchBox from '@/components/SearchBox';

export default function Layout({ children }: PropsWithChildren) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme') === 'dark';
    setDark(stored);
    document.documentElement.classList.toggle('dark', stored);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
      <header className="border-b border-neutral-200/60 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-black text-white grid place-items-center font-bold">LC</div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Leadership Commons</h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Stories and tools from the field</p>
            </div>
          </Link>
          <div className="flex-1 mx-3 hidden md:block"><SearchBox /></div>
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="px-3 py-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800">Home</Link>
            <Link href="/about" className="px-3 py-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800">About</Link>
            <button onClick={toggleTheme} className="px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700">
              {dark ? 'Light' : 'Dark'}
            </button>
          </nav>
        </div>
        <div className="px-4 max-w-5xl mx-auto md:hidden pb-3"><SearchBox /></div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      <footer className="border-t border-neutral-200/60 dark:border-neutral-800 py-8 text-sm text-neutral-600 dark:text-neutral-400">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Leadership Commons.</p>
          <div className="flex items-center gap-4">
            <a className="hover:underline" href="/feed.xml">RSS</a>
            <a className="hover:underline" href="/sitemap.xml">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
