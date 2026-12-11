import { useEffect, useState } from 'react';

/**
 * Fixed footer that tracks how far the catalog has been scrolled: a progress
 * bar across the window, the page in view and the percentage read.
 */
export default function ScrollProgress({ scrollRef, sheetIds }) {
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
      // The page in view is the last one whose top has passed the middle of the window.
      const middle = el.getBoundingClientRect().top + el.clientHeight / 2;
      let index = 0;
      sheetIds.forEach((id, i) => {
        const sheet = document.getElementById(id);
        if (sheet && sheet.getBoundingClientRect().top <= middle) index = i;
      });
      setCurrent(index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scrollRef, sheetIds]);

  const percent = Math.round(progress * 100);
  const total = sheetIds.length;

  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/85 backdrop-blur print:hidden">
      <div
        className="h-1 w-full bg-white/10"
        role="progressbar"
        aria-label="Catalog scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="h-full bg-gradient-to-r from-[#FFD45C] via-brand-yellow to-[#FF8A00] shadow-[0_0_10px_rgba(255,185,0,0.6)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div className="flex items-center justify-between px-5 py-2 text-[11px] font-semibold tracking-[0.18em] text-white/70 uppercase">
        <span>
          Page <span className="text-brand-yellow">{String(current + 1).padStart(2, '0')}</span>
          <span className="text-white/40"> / {String(total).padStart(2, '0')}</span>
        </span>
        <span className="tabular-nums">
          <span className="text-brand-yellow">{percent}%</span> read
        </span>
      </div>
    </footer>
  );
}
