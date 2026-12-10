import { useMemo, useState } from 'react';
import { FileDown, ImageDown, Printer, Loader2, CircleCheck, TriangleAlert, BookOpen, FileText } from 'lucide-react';
import CatalogPreview from '../components/CatalogPreview';
import { useToast } from '../components/Toast';
import { useCatalog } from '../context/CatalogContext';
import { useImages } from '../context/ImageContext';
import { bundledCover } from '../utils/assets';
import { getPageProducts, getPageSize, missingSpecCount, padPageNumber, pageLabel, pageTitle } from '../utils/catalogRenderer';
import { QUALITY_PRESETS, exportCatalogPDF, exportPagePDF, exportPagePNG, printCatalog } from '../utils/pdfGenerator';
import { useHomeNav } from '../context/HomeNav';

export default function ExportCatalog() {
  const { pages, products, settings, cover, catalogTitle } = useCatalog();
  const { editPage } = useHomeNav();
  const { resolve } = useImages();
  const toast = useToast();
  const [quality, setQuality] = useState('high');
  const [filename, setFilename] = useState(`${settings.companyName}_Low_Voltage_Battery_Pack_Catalog`);
  const [progress, setProgress] = useState(null); // {done,total}
  const [busy, setBusy] = useState(null);

  const size = getPageSize(settings);
  const order = useMemo(() => [1, ...pages.map((p) => p.pageNumber).sort((a, b) => a - b)], [pages]);
  const baseName = filename.trim() || 'Catalog';

  const checks = useMemo(() => {
    const list = [];
    list.push({ ok: order.length === 9, text: `${order.length} pages in catalog (cover + ${pages.length} technical pages)`, warn: order.length !== 9 ? 'The official catalog has exactly 9 pages.' : null });
    list.push({ ok: settings.pageSize === 'A4', text: `Page format: ${size.label}` });
    const coverImg = cover.image ? resolve(cover.image) : bundledCover;
    list.push({
      ok: !cover.image || Boolean(coverImg),
      text: coverImg ? 'Cover uses the official cover image' : 'Cover uses the built-in BELDING design',
      warn: cover.image && !coverImg ? 'Uploaded cover image is missing — re-upload it.' : null,
    });
    pages.forEach((pg) => {
      const items = getPageProducts(products, pg.pageNumber);
      if (items.length === 0) list.push({ ok: false, text: `Page ${padPageNumber(pg.pageNumber)} has no active products` });
      if (items.length > 4) list.push({ ok: false, text: `Page ${padPageNumber(pg.pageNumber)} shows ${items.length} products (optimised for up to 4)` });
      const brokenImages = items.filter((p) => p.image && !resolve(p.image));
      if (brokenImages.length) list.push({ ok: false, text: `Page ${padPageNumber(pg.pageNumber)}: ${brokenImages.length} product image(s) missing` });
    });
    const missing = products.filter((p) => p.active && p.pageNumber).reduce((n, p) => n + missingSpecCount(p), 0);
    list.push({
      ok: missing === 0,
      soft: true,
      text: missing ? `${missing} specification values will print as “${settings.missingValueText}”` : 'All specification values are filled in',
    });
    return list;
  }, [order, pages, products, settings, size, cover, resolve]);

  async function exportAll() {
    setBusy('all');
    setProgress({ done: 0, total: order.length });
    try {
      const n = await exportCatalogPDF({
        pageNumbers: order,
        pageSize: size,
        quality,
        filename: `${baseName}.pdf`,
        title: catalogTitle,
        onProgress: (done, total) => setProgress({ done, total }),
      });
      toast(`Catalog exported — ${n}-page PDF downloaded.`);
    } catch (e) {
      console.error(e);
      toast(e.message || 'Export failed.', 'error');
    } finally {
      setBusy(null);
      setTimeout(() => setProgress(null), 1500);
    }
  }

  async function exportOne(pageNumber, kind) {
    setBusy(`${kind}-${pageNumber}`);
    try {
      if (kind === 'pdf') await exportPagePDF({ pageNumber, pageSize: size, quality, baseName });
      else await exportPagePNG({ pageNumber, quality, baseName });
      toast(`${pageLabel(pageNumber)} exported as ${kind.toUpperCase()}.`);
    } catch (e) {
      console.error(e);
      toast(e.message || 'Export failed.', 'error');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Complete catalog */}
        <section className="card relative overflow-hidden p-6">
          <div className="absolute -right-10 -top-10 h-32 w-32 rotate-45 bg-ice" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-brand-yellow"><BookOpen size={22} /></div>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-800">Complete Catalog PDF</h2>
                <p className="text-sm text-slate-500">{order.length} pages · {size.label} · cover first, then pages {padPageNumber(order[1] ?? 2)}–{padPageNumber(order.at(-1))}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">File name</label>
                <div className="flex items-center rounded-lg border border-slate-300 bg-white pr-3 focus-within:border-navy-600">
                  <input className="w-full rounded-lg px-3 py-2 text-sm outline-none" value={filename} onChange={(e) => setFilename(e.target.value)} />
                  <span className="text-sm text-slate-400">.pdf</span>
                </div>
              </div>
              <div>
                <label className="label">Output quality</label>
                <select className="input" value={quality} onChange={(e) => setQuality(e.target.value)}>
                  {Object.entries(QUALITY_PRESETS).map(([k, q]) => <option key={k} value={k}>{q.label}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="btn-accent !px-5 !py-2.5" onClick={exportAll} disabled={!!busy}>
                {busy === 'all' ? <Loader2 size={17} className="animate-spin" /> : <FileDown size={17} />} Export Complete Catalog PDF
              </button>
              <button className="btn-outline !py-2.5" onClick={printCatalog} disabled={!!busy}><Printer size={16} /> Print Catalog</button>
            </div>
            {progress && (
              <div className="mt-4">
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>{progress.done < progress.total ? `Rendering page ${progress.done + 1} of ${progress.total}…` : 'Finalising PDF…'}</span>
                  <span>{Math.round((progress.done / progress.total) * 100)}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-navy-800 transition-all" style={{ width: `${(progress.done / progress.total) * 100}%` }} />
                </div>
              </div>
            )}
            <p className="mt-4 text-xs text-slate-500">
              Pages are rendered from their full-size layout (not from screen previews) at the selected resolution. For printing, choose
              “Actual size / 100%” and disable headers & footers in the print dialog.
            </p>
          </div>
        </section>

        {/* Pre-flight */}
        <section className="card p-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-navy-800">Pre-flight check</h2>
          <ul className="mt-4 space-y-2.5">
            {checks.map((c, i) => (
              <li key={i} className="flex gap-2.5 text-sm">
                {c.ok ? <CircleCheck size={17} className="mt-0.5 shrink-0 text-emerald-500" /> : <TriangleAlert size={17} className={`mt-0.5 shrink-0 ${c.soft ? 'text-amber-500' : 'text-red-500'}`} />}
                <span className="text-slate-700">
                  {c.text}
                  {c.warn && <span className="block text-xs text-red-600">{c.warn}</span>}
                </span>
              </li>
            ))}
          </ul>
          <button onClick={() => editPage(2)} className="mt-5 inline-flex text-xs font-semibold text-navy-700 hover:underline">Open catalog editor →</button>
        </section>
      </div>

      {/* Individual pages */}
      <section>
        <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-navy-800">Individual pages</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {order.map((n) => {
            const page = pages.find((p) => p.pageNumber === n);
            return (
              <div key={n} className="card overflow-hidden">
                <div className="bg-slate-100 p-3"><CatalogPreview pageNumber={n} /></div>
                <div className="p-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="rounded bg-navy-800 px-1.5 py-0.5 font-display text-[11px] font-extrabold text-brand-yellow">{padPageNumber(n)}</span>
                    <span className="truncate font-semibold text-navy-800">{n === 1 ? 'Cover Page' : pageTitle(page)}</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-outline flex-1 !px-2 !py-1.5 text-xs" onClick={() => exportOne(n, 'pdf')} disabled={!!busy}>
                      {busy === `pdf-${n}` ? <Loader2 size={14} className="animate-spin" /> : <FileText size={14} />} PDF
                    </button>
                    <button className="btn-outline flex-1 !px-2 !py-1.5 text-xs" onClick={() => exportOne(n, 'png')} disabled={!!busy}>
                      {busy === `png-${n}` ? <Loader2 size={14} className="animate-spin" /> : <ImageDown size={14} />} PNG
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
