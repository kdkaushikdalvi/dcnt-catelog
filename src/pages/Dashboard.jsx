import { useState } from 'react';
import { Files, FileText, Battery, Zap, Pencil, Eye, TriangleAlert, BookOpen, ArrowRight } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import CatalogPreview from '../components/CatalogPreview';
import Modal from '../components/Modal';
import { useCatalog } from '../context/CatalogContext';
import { useImages } from '../context/ImageContext';
import { useHomeNav } from '../context/HomeNav';
import { bundledCover } from '../utils/assets';
import { getPageProducts, missingSpecCount, padPageNumber, pageLabel, pageTitle, SPEC_FIELDS } from '../utils/catalogRenderer';

export default function Dashboard() {
  const { pages, products, cover } = useCatalog();
  const { resolve } = useImages();
  const [preview, setPreview] = useState(null);
  const { goTo, editPage } = useHomeNav();

  const active = products.filter((p) => p.active && p.pageNumber);
  const voltages = new Set(pages.map((p) => p.voltage));
  const totalSpecs = active.length * SPEC_FIELDS.length;
  const missing = active.reduce((n, p) => n + missingSpecCount(p), 0);
  const completeness = totalSpecs ? Math.round(((totalSpecs - missing) / totalSpecs) * 100) : 0;
  const hasCustomCover = Boolean(resolve(cover.image) || bundledCover);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-navy-800 p-6 text-white sm:p-8">
        <svg className="absolute right-0 top-0 h-full" viewBox="0 0 300 200" preserveAspectRatio="xMaxYMin meet" aria-hidden>
          <polygon points="140,0 300,0 300,150" fill="#ffffff" opacity="0.06" />
          <polygon points="100,0 128,0 300,165 300,195" fill="#FFB900" />
        </svg>
        <div className="relative max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">Product Catalog Generator</div>
          <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">Low Voltage Battery Pack Catalog</h2>
          <p className="mt-2 text-sm text-slate-300">
            Manage battery models, edit specifications and export a print-ready {pages.length + 1}-page A4 catalog.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={() => goTo('catalog')} className="btn-accent"><BookOpen size={16} /> View full catalog</button>
            <button onClick={() => goTo('models')} className="btn border border-white/25 text-white hover:bg-white/10"><Battery size={16} /> Manage models</button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={Files} label="Total Catalog Pages" value={pages.length + 1} hint="Cover + technical pages" accent />
        <DashboardCard icon={FileText} label="Technical Catalog Pages" value={pages.length} hint="One per voltage series" />
        <DashboardCard icon={Battery} label="Total Battery Models" value={products.length} hint={`${active.length} active in catalog`} />
        <DashboardCard icon={Zap} label="Voltage Categories" value={voltages.size} hint={[...voltages].join(' · ')} />
      </section>

      {/* Spec completeness */}
      <section className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <div className="flex-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-navy-800">Specification completeness</span>
            <span className="font-display font-bold text-navy-800">{completeness}%</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-yellow to-amber-400" style={{ width: `${completeness}%` }} />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {missing ? `${missing} of ${totalSpecs} values are not yet specified and will print as placeholders.` : 'All specification values are filled in.'}
          </p>
        </div>
        <button onClick={() => editPage(2)} className="btn-outline shrink-0">Fill in specifications <ArrowRight size={15} /></button>
      </section>

      {/* Pages */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-navy-800">Catalog Pages</h2>
            <p className="text-sm text-slate-500">Cover page and all technical pages in print order.</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Cover card */}
          <div className="card flex flex-col overflow-hidden ring-2 ring-brand-yellow/60">
            <div className="bg-slate-100 p-4">
              <CatalogPreview pageNumber={1} />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center gap-2">
                <span className="rounded bg-brand-yellow px-1.5 py-0.5 font-display text-xs font-extrabold text-navy-900">01</span>
                <span className="font-display font-bold text-navy-800">Cover Page</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{hasCustomCover ? 'Official cover image' : 'Built-in BELDING cover design'}</p>
              <div className="mt-auto flex gap-2 pt-4">
                <button onClick={() => editPage(1)} className="btn-primary flex-1 !py-1.5 text-xs"><Pencil size={14} /> Edit</button>
                <button className="btn-outline flex-1 !py-1.5 text-xs" onClick={() => setPreview(1)}><Eye size={14} /> Preview</button>
              </div>
            </div>
          </div>

          {pages.map((page) => {
            const list = getPageProducts(products, page.pageNumber);
            const pageMissing = list.reduce((n, p) => n + missingSpecCount(p), 0);
            return (
              <div key={page.pageNumber} className="card flex flex-col overflow-hidden">
                <div className="bg-slate-100 p-4">
                  <CatalogPreview pageNumber={page.pageNumber} />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-navy-800 px-1.5 py-0.5 font-display text-xs font-extrabold text-brand-yellow">{padPageNumber(page.pageNumber)}</span>
                    <span className="truncate font-display font-bold text-navy-800">{pageTitle(page)}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <Battery size={13} /> {list.length} {list.length === 1 ? 'model' : 'models'}
                    {pageMissing > 0 && (
                      <span className="ml-auto flex items-center gap-1 text-amber-700"><TriangleAlert size={12} /> {pageMissing} missing</span>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {list.map((p) => (
                      <span key={p.id} className="rounded-md bg-ice px-2 py-0.5 text-[11px] font-semibold text-navy-700">{p.capacity}</span>
                    ))}
                    {!list.length && <span className="text-[11px] italic text-slate-400">No active products</span>}
                  </div>
                  <div className="mt-auto flex gap-2 pt-4">
                    <button onClick={() => editPage(page.pageNumber)} className="btn-primary flex-1 !py-1.5 text-xs"><Pencil size={14} /> Edit</button>
                    <button className="btn-outline flex-1 !py-1.5 text-xs" onClick={() => setPreview(page.pageNumber)}><Eye size={14} /> Preview</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Modal open={preview != null} onClose={() => setPreview(null)} title={`${pageLabel(preview ?? 1)} preview`} size="max-w-2xl">
        {preview != null && (
          <div className="bg-slate-100 p-4">
            <CatalogPreview pageNumber={preview} />
          </div>
        )}
      </Modal>
    </div>
  );
}
