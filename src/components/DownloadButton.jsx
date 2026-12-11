import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Loader2 } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { buildSheets, getPageSize } from '../utils/catalogRenderer';
import CatalogPage from './catalog/CatalogPage';

/** Waits until web fonts and every image inside `root` have loaded. */
async function whenReady(root) {
  await document.fonts?.ready;
  const images = [...root.querySelectorAll('img')];
  await Promise.all(images.map((img) => (img.complete ? null : img.decode().catch(() => null))));
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

/**
 * Floating "Download PDF" button. It mounts every page at full print size in
 * the off-screen #render-stage, then opens the browser print dialog, where
 * "Save as PDF" writes a vector PDF with one catalog page per sheet. The
 * print stylesheet in index.css shows only the stage, never the app.
 */
export default function DownloadButton() {
  const { pages, cover, settings } = useCatalog();
  const [preparing, setPreparing] = useState(false);
  const size = getPageSize(settings);
  const [wmm, hmm] = size.mm;

  useEffect(() => {
    if (!preparing) return undefined;
    let cancelled = false;
    const title = document.title;
    const done = () => {
      document.title = title;
      setPreparing(false);
    };
    (async () => {
      const stage = document.getElementById('render-stage');
      if (stage) await whenReady(stage);
      if (cancelled) return;
      // The browser suggests the document title as the PDF's file name.
      document.title = `${settings.companyName || 'Catalog'} Product Catalog ${cover.edition || new Date().getFullYear()}`;
      window.addEventListener('afterprint', done, { once: true });
      window.print();
    })();
    return () => {
      cancelled = true;
      window.removeEventListener('afterprint', done);
    };
  }, [preparing, settings.companyName, cover.edition]);

  return (
    <>
      <button
        type="button"
        onClick={() => setPreparing(true)}
        disabled={preparing}
        className="fixed right-6 bottom-6 z-50 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-gradient-to-br from-navy-600 to-navy-950 py-3 pr-5 pl-4 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] transition hover:-translate-y-0.5 hover:from-navy-700 disabled:cursor-wait disabled:opacity-80 print:hidden"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-yellow text-navy-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
          {preparing ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} strokeWidth={2.5} />}
        </span>
        {preparing ? 'Preparing PDF…' : 'Download PDF'}
      </button>

      {preparing &&
        createPortal(
          <div id="render-stage" aria-hidden>
            <style>{`
              @page { size: ${wmm}mm ${hmm}mm; margin: 0; }
              @media print {
                #render-stage .catalog-page { width: ${wmm}mm !important; height: ${hmm}mm !important; }
                #render-stage, #render-stage * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
              }
            `}</style>
            {buildSheets(pages).map((sheet) => (
              <div key={sheet.id} className="render-stage-sheet">
                <CatalogPage sheet={sheet} />
              </div>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
