import { useState } from 'react';
import { Pencil, ZoomIn, ZoomOut, Printer } from 'lucide-react';
import CatalogPreview from '../components/CatalogPreview';
import { useCatalog } from '../context/CatalogContext';
import { useHomeNav } from '../context/HomeNav';
import { padPageNumber, pageTitle } from '../utils/catalogRenderer';
import { printCatalog } from '../utils/pdfGenerator';

const WIDTHS = [420, 560, 720, 860];

/** Read-through of the full catalog exactly as it will be exported. */
export default function ProductCatalog() {
  const { pages } = useCatalog();
  const [zoom, setZoom] = useState(1);
  const { editPage } = useHomeNav();
  const all = [{ pageNumber: 1, label: 'Cover Page' }, ...pages.map((p) => ({ pageNumber: p.pageNumber, label: pageTitle(p) }))];

  return (
    <div className="bg-slate-200/70">
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
        <span className="text-sm font-semibold text-navy-800">{all.length} pages</span>
        <div className="hidden gap-1 overflow-x-auto md:flex">
          {all.map((p) => (
            <a key={p.pageNumber} href={`#page-${p.pageNumber}`} onClick={(e) => { e.preventDefault(); document.getElementById(`page-${p.pageNumber}`)?.scrollIntoView({ behavior: 'smooth' }); }} className="rounded-md px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-navy-800">
              {padPageNumber(p.pageNumber)}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button className="btn-outline !px-2.5" onClick={() => setZoom((z) => Math.max(0, z - 1))} disabled={zoom === 0} aria-label="Zoom out"><ZoomOut size={16} /></button>
          <button className="btn-outline !px-2.5" onClick={() => setZoom((z) => Math.min(WIDTHS.length - 1, z + 1))} disabled={zoom === WIDTHS.length - 1} aria-label="Zoom in"><ZoomIn size={16} /></button>
          <button className="btn-outline" onClick={printCatalog}><Printer size={16} /> Print</button>
        </div>
      </div>
      <div className="mx-auto flex flex-col items-center gap-10 px-4 py-8">
        {all.map((p) => (
          <div key={p.pageNumber} id={`page-${p.pageNumber}`} className="w-full scroll-mt-20" style={{ maxWidth: WIDTHS[zoom] }}>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="rounded bg-navy-800 px-1.5 py-0.5 text-brand-yellow">{padPageNumber(p.pageNumber)}</span>
              {p.label}
              <button onClick={() => editPage(p.pageNumber)} className="ml-auto flex items-center gap-1 text-navy-700 hover:underline"><Pencil size={12} /> Edit</button>
            </div>
            <CatalogPreview pageNumber={p.pageNumber} />
          </div>
        ))}
      </div>
    </div>
  );
}
