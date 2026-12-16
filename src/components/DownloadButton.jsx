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

/** Lets the browser paint between pages, so the progress label updates. */
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

/**
 * "Download PDF" button. It mounts every page at full size in the off-screen
 * #render-stage, captures each one as a high-resolution image and writes them
 * into a PDF, one catalog page per sheet, which downloads straight away.
 */
export default function DownloadButton() {
  const { pages, products, cover, settings } = useCatalog();
  const [preparing, setPreparing] = useState(false);
  const [progress, setProgress] = useState(null);
  const [clearing, setClearing] = useState(false);
  const size = getPageSize(settings);
  const [wmm, hmm] = size.mm;

  useEffect(() => {
    if (!preparing) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const [{ toJpeg }, { jsPDF }] = await Promise.all([import('html-to-image'), import('jspdf')]);
        const stage = document.getElementById('render-stage');
        if (!stage) return;
        await whenReady(stage);
        const sheets = [...stage.querySelectorAll('.catalog-page')];
        const pdf = new jsPDF({ unit: 'mm', format: [wmm, hmm], orientation: 'portrait', compress: true });
        for (let i = 0; i < sheets.length; i += 1) {
          if (cancelled) return;
          setProgress({ done: i + 1, total: sheets.length });
          await nextFrame();
          // 2.5x the 96 dpi layout is about 240 dpi: sharp in print, still a manageable file.
          const image = await toJpeg(sheets[i], { pixelRatio: 2.5, quality: 0.92, cacheBust: true, backgroundColor: '#FFFFFF' });
          if (i > 0) pdf.addPage([wmm, hmm], 'portrait');
          pdf.addImage(image, 'JPEG', 0, 0, wmm, hmm, undefined, 'FAST');
        }
        if (cancelled) return;
        pdf.save(`${settings.companyName || 'Catalog'} Product Catalog ${cover.edition || new Date().getFullYear()}.pdf`);
      } catch (error) {
        console.error('Could not create the catalog PDF', error);
        window.alert('Sorry, the PDF could not be created. Please try again.');
      } finally {
        if (!cancelled) {
          setPreparing(false);
          setProgress(null);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [preparing, wmm, hmm, settings.companyName, cover.edition]);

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
      <div className="fixed right-6 bottom-16 z-50 max-sm:hidden flex flex-col-reverse items-center gap-2 print:hidden">
      <button
        type="button"
        onClick={clearCache}
        disabled={clearing || preparing}
        aria-label={clearing ? 'Refreshing' : 'Refresh'}
        title="Refresh"
        className="grid h-12 w-12 place-items-center rounded-full border border-white/30 shadow-lg transition cursor-pointer hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-70 bg-linear-to-br from-[#4A9BE8] to-[#1A5596] text-white shadow-[0_10px_20px_-8px_rgba(26,85,150,0.7)]"
      >
        {clearing ? <Loader2 size={20} className="animate-spin" /> : <RefreshCw size={20} />}
      </button>
      <button
        type="button"
        onClick={() => setPreparing(true)}
        disabled={preparing}
        aria-label={preparing ? 'Preparing PDF' : 'Download PDF'}
        title={preparing ? (progress ? `Creating PDF… ${progress.done}/${progress.total}` : 'Preparing PDF…') : 'Download PDF'}
        className="grid h-12 w-12 place-items-center rounded-full border border-white/30 shadow-lg transition cursor-pointer hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-70 bg-linear-to-br from-[#FFD45C] to-[#FFB900] text-navy-950 shadow-[0_10px_20px_-8px_rgba(255,170,0,0.75)]"
      >
        {preparing ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} strokeWidth={2.5} />}
      </button>
      </div>

      {preparing &&
        createPortal(
          <div id="render-stage" aria-hidden>
            {buildSheets(pages, products).map((sheet) => (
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
