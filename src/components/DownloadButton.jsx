import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Loader2, RefreshCw } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { buildSheets, getPageSize } from '../utils/catalogRenderer';
import { clearImages, clearState } from '../utils/storage';
import CatalogPage from './catalog/CatalogPage';

/** Waits until web fonts and every image inside `root` have loaded. */
async function whenReady(root) {
  await document.fonts?.ready;
  const images = [...root.querySelectorAll('img')];
  await Promise.all(images.map((img) => (img.complete ? null : img.decode().catch(() => null))));
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

/**
 * Floating "Download PDF" button, pinned to the bottom center of the window. It mounts every page at full print size in
 * the off-screen #render-stage, then opens the browser print dialog, where
 * "Save as PDF" writes a vector PDF with one catalog page per sheet. The
 * print stylesheet in index.css shows only the stage, never the app.
 */
export default function DownloadButton() {
  const { pages, cover, settings } = useCatalog();
  const [preparing, setPreparing] = useState(false);
  const [clearing, setClearing] = useState(false);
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

  const clearCache = async () => {
    setClearing(true);
    try {
      await clearImages();
      clearState();
      if ('caches' in window) {
        const cacheNames = await window.caches.keys();
        await Promise.all(cacheNames.map((name) => window.caches.delete(name)));
      }
      window.location.reload();
    } catch (error) {
      console.error('Could not clear the catalog cache', error);
      setClearing(false);
    }
  };

  return (
    <>
      <div className="fixed right-6 top-6 z-50 flex flex-row-reverse items-center gap-2 print:hidden">
      <button
        type="button"
        onClick={clearCache}
        disabled={clearing || preparing}
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-950/90 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70"
      >
        {clearing ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
        {clearing ? 'Refreshing…' : 'Refresh'}
      </button>
      <button
        type="button"
        onClick={() => setPreparing(true)}
        disabled={preparing}
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-950/90 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70"
      >
        {preparing ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} strokeWidth={2.5} />}
        {preparing ? 'Preparing PDF…' : 'Download PDF'}
      </button>
      </div>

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
