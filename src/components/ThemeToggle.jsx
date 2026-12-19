import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

/** localStorage key for the reader's chosen theme. */
const THEME_KEY = 'belding-catalog:theme';

function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Floating button on the right that switches the catalog viewer between a
 * light and a dark theme. Only the on-screen preview changes: the downloaded
 * PDF is always the light, print-ready version.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme);
  const dark = theme === 'dark';

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  }, [theme, dark]);

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={dark}
      title={dark ? 'Light theme' : 'Dark theme'}
      className="fixed right-6 top-6 z-50 max-sm:right-4 max-sm:top-4 grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/30 bg-linear-to-br from-[#16365E] to-[#041A33] text-brand-yellow shadow-[0_10px_20px_-8px_rgba(4,26,51,0.75)] transition hover:-translate-y-0.5 hover:brightness-125 print:hidden"
    >
      {dark ? <Sun size={20} strokeWidth={2.5} /> : <Moon size={20} strokeWidth={2.5} />}
    </button>
  );
}
