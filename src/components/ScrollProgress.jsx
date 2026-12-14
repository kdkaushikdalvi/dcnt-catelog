import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** localStorage key for the last page the reader had in view. */
const LAST_PAGE_KEY = 'belding-catalog:last-page';

/**
 * Fixed footer that tracks how far the catalog has been scrolled: a progress
 * bar across the window, the page in view and the percentage read, plus a
 * floating button back to the top once the reader has scrolled down, and a
 * vertical page list on the left: click any number to jump to that page.
 * The page in view is remembered, so a reload opens straight at it.
 */
export default function ScrollProgress({ scrollRef, sheetIds }) {
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  // 'pending' until the saved page has been restored; nothing is saved before then
  const restoredRef = useRef('pending');

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
      setScrolled(el.scrollTop > el.clientHeight * 0.6);
      // The page in view is the last one whose top has passed the middle of the window.
      const middle = el.getBoundingClientRect().top + el.clientHeight / 2;
      let index = 0;
      sheetIds.forEach((id, i) => {
        const sheet = document.getElementById(id);
        if (sheet && sheet.getBoundingClientRect().top <= middle) index = i;
      });
      setCurrent(index);
      if (restoredRef.current !== 'done') return;
      try {
        localStorage.setItem(LAST_PAGE_KEY, sheetIds[index]);
      } catch {
        /* storage unavailable: nothing to remember */
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Once per load, jump straight to the page the reader last had in view.
    // Page previews size themselves just after mount, so wait two frames for
    // the layout to settle (a #page link in the URL takes priority).
    let restoreFrame = 0;
    if (restoredRef.current === 'pending') {
      restoredRef.current = 'restoring';
      restoreFrame = requestAnimationFrame(() => {
        restoreFrame = requestAnimationFrame(() => {
          let saved = null;
          try {
            saved = localStorage.getItem(LAST_PAGE_KEY);
          } catch {
            /* storage unavailable */
          }
          const sheet = !window.location.hash && saved && sheetIds.includes(saved) ? document.getElementById(saved) : null;
          if (sheet) el.scrollTop += sheet.getBoundingClientRect().top - el.getBoundingClientRect().top;
          restoredRef.current = 'done';
          update();
        });
      });
    }
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      if (restoreFrame) {
        cancelAnimationFrame(restoreFrame);
        if (restoredRef.current === 'restoring') restoredRef.current = 'pending';
      }
    };
  }, [scrollRef, sheetIds]);

  // Keep the page in view centred in the side list, so the pages still to
  // come stay visible below it. Scrolls only the list, never the catalog.
  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector('[aria-current="page"]');
    if (!nav || !item) return;
    nav.scrollTo({ top: item.offsetTop - (nav.clientHeight - item.offsetHeight) / 2, behavior: 'smooth' });
  }, [current]);

  const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const percent = Math.round(progress * 100);
  const total = sheetIds.length;

  return (
    <>
    <nav
      ref={navRef}
      aria-label="Jump to page"
      className="fixed left-6 top-6 bottom-16 z-40 max-sm:hidden flex flex-col justify-between gap-0.5 overflow-y-auto rounded-full border border-white/15 bg-navy-950/85 p-1.5 shadow-lg backdrop-blur scrollbar-none print:hidden"
    >
      {sheetIds.map((id, i) => {
        const active = i === current;
        return (
          <button
            key={id}
            type="button"
            onClick={() => jumpTo(id)}
            aria-current={active ? 'page' : undefined}
            title={`Go to page ${i + 1}`}
            className={`grid min-h-5 w-7 flex-1 max-h-9 cursor-pointer place-items-center rounded-full text-[10.5px] font-bold tabular-nums transition ${
              active ? 'bg-brand-yellow text-navy-950' : 'text-white/60 hover:bg-white/15 hover:text-white'
            }`}
          >
            {String(i + 1).padStart(2, '0')}
          </button>
        );
      })}
    </nav>
    <button
      type="button"
      onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      title="Back to top"
      tabIndex={scrolled ? 0 : -1}
      className={`fixed right-6 bottom-44 z-50 max-sm:hidden grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/30 bg-linear-to-br from-[#FF9A3C] to-[#F26B0F] text-white shadow-[0_10px_20px_-8px_rgba(242,107,15,0.75)] hover:brightness-110 transition duration-200 hover:-translate-y-0.5 print:hidden ${scrolled ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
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
    </>
  );
}
