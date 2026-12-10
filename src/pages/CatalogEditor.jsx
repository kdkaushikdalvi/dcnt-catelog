import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, Pencil, Eye, ChevronDown, ChevronUp, AlignHorizontalJustifyCenter,
  AlignHorizontalSpaceAround, AlignStartVertical, AlignEndVertical, FileDown, ImageDown, Loader2,
  AlignVerticalJustifyStart, AlignVerticalJustifyCenter, AlignVerticalJustifyEnd, Plus,
} from 'lucide-react';
import CatalogPreview from '../components/CatalogPreview';
import ImageUpload from '../components/ImageUpload';
import { SpecFields } from '../components/ProductFormModal';
import { useToast } from '../components/Toast';
import { useCatalog } from '../context/CatalogContext';
import { getPageProducts, getPageSize, padPageNumber, pageLabel, pageTitle, missingSpecCount } from '../utils/catalogRenderer';
import { exportPagePDF, exportPagePNG } from '../utils/pdfGenerator';
import { FEATURE_ICONS } from '../utils/icons';
import BatteryImage from '../components/BatteryImage';

function Section({ title, children, defaultOpen = true, right }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-slate-200">
      <button className="flex w-full items-center gap-2 px-5 py-3.5 text-left" onClick={() => setOpen((o) => !o)}>
        <span className="font-display text-xs font-bold uppercase tracking-wider text-navy-800">{title}</span>
        {right}
        <span className="ml-auto text-slate-400">{open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</span>
      </button>
      {open && <div className="space-y-4 px-5 pb-5">{children}</div>}
    </div>
  );
}

function Segmented({ value, onChange, options }) {
  return (
    <div className="flex rounded-lg border border-slate-300 bg-slate-50 p-0.5">
      {options.map(({ value: v, label, icon: Icon }) => (
        <button
          key={v}
          type="button"
          title={label}
          onClick={() => onChange(v)}
          className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-semibold transition ${value === v ? 'bg-white text-navy-800 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
        >
          {Icon && <Icon size={14} />} <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}

export default function CatalogEditor() {
  const params = useParams();
  const navigate = useNavigate();
  const { pages, settings } = useCatalog();
  const toast = useToast();
  const [mode, setMode] = useState('edit');
  const [busy, setBusy] = useState(null);

  const order = [1, ...pages.map((p) => p.pageNumber).sort((a, b) => a - b)];
  const current = order.includes(Number(params.pageNumber)) ? Number(params.pageNumber) : 1;
  const idx = order.indexOf(current);
  const go = (n) => navigate(`/pages/${n}`);
  const baseName = `${settings.companyName}_Battery_Catalog`;

  async function run(kind) {
    setBusy(kind);
    try {
      if (kind === 'pdf') await exportPagePDF({ pageNumber: current, pageSize: getPageSize(settings), baseName });
      else await exportPagePNG({ pageNumber: current, baseName });
      toast(`${pageLabel(current)} exported as ${kind.toUpperCase()}.`);
    } catch (e) {
      console.error(e);
      toast(e.message || 'Export failed.', 'error');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-2.5 sm:px-6">
        <div className="flex gap-1 overflow-x-auto">
          {order.map((n) => (
            <button
              key={n}
              onClick={() => go(n)}
              className={`h-8 min-w-8 rounded-md px-2 font-display text-xs font-bold transition ${n === current ? 'bg-navy-800 text-brand-yellow' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              title={n === 1 ? 'Cover page' : pageTitle(pages.find((p) => p.pageNumber === n))}
            >
              {padPageNumber(n)}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Segmented value={mode} onChange={setMode} options={[{ value: 'edit', label: 'Edit Mode', icon: Pencil }, { value: 'preview', label: 'Preview Mode', icon: Eye }]} />
          <button className="btn-outline !px-2.5" onClick={() => run('pdf')} disabled={!!busy} title="Export this page as PDF">
            {busy === 'pdf' ? <Loader2 size={15} className="animate-spin" /> : <FileDown size={15} />}<span className="hidden md:inline">PDF</span>
          </button>
          <button className="btn-outline !px-2.5" onClick={() => run('png')} disabled={!!busy} title="Export this page as PNG">
            {busy === 'png' ? <Loader2 size={15} className="animate-spin" /> : <ImageDown size={15} />}<span className="hidden md:inline">PNG</span>
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {mode === 'edit' && (
          <aside className="w-full shrink-0 overflow-y-auto border-r border-slate-200 bg-white lg:w-[400px]">
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Editing {pageLabel(current).toLowerCase()}</div>
              <div className="font-display font-bold text-navy-800">{current === 1 ? 'Cover Page' : pageTitle(pages.find((p) => p.pageNumber === current))}</div>
            </div>
            {current === 1 ? <CoverControls /> : <PageControls pageNumber={current} />}
          </aside>
        )}

        <div className={`relative flex min-h-[60vh] flex-1 flex-col ${mode === 'preview' ? 'bg-slate-700' : 'bg-slate-200/80'}`}>
          <div className="min-h-0 flex-1 p-4 sm:p-8">
            <CatalogPreview pageNumber={current} fitHeight />
          </div>
          <div className={`flex items-center justify-center gap-4 pb-4 text-xs font-semibold ${mode === 'preview' ? 'text-slate-200' : 'text-slate-600'}`}>
            <button className="rounded-full bg-white/80 p-1.5 text-navy-800 shadow disabled:opacity-40" disabled={idx === 0} onClick={() => go(order[idx - 1])} aria-label="Previous page"><ChevronLeft size={18} /></button>
            <span>{pageLabel(current)} · {order.length - 1} pages + cover · {getPageSize(settings).label}</span>
            <button className="rounded-full bg-white/80 p-1.5 text-navy-800 shadow disabled:opacity-40" disabled={idx === order.length - 1} onClick={() => go(order[idx + 1])} aria-label="Next page"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Technical page controls ---------------- */
function PageControls({ pageNumber }) {
  const { pages, products, settings, updatePage, updateProduct, updateSpec, moveProduct } = useCatalog();
  const page = pages.find((p) => p.pageNumber === pageNumber);
  const assigned = getPageProducts(products, pageNumber, { includeInactive: true });
  const others = products.filter((p) => p.pageNumber !== pageNumber);
  const [openId, setOpenId] = useState(assigned[0]?.id ?? null);
  const activeCount = assigned.filter((p) => p.active).length;

  return (
    <>
      <Section title="Page content">
        <div>
          <label className="label">Page title</label>
          <input className="input" value={page.title} placeholder={`${page.voltage} Battery Series`} onChange={(e) => updatePage(pageNumber, { title: e.target.value })} />
        </div>
        <div>
          <label className="label">Subtitle</label>
          <input className="input" value={page.subtitle} placeholder={settings.catalogSubtitle} onChange={(e) => updatePage(pageNumber, { subtitle: e.target.value })} />
        </div>
      </Section>

      <Section title="Product layout" right={<span className="rounded bg-ice px-1.5 py-0.5 text-[10px] font-bold text-navy-700">{activeCount}-product layout</span>}>
        <div>
          <label className="label">Battery image size — {page.imageScale}%</label>
          <input type="range" min={40} max={100} step={5} value={page.imageScale} onChange={(e) => updatePage(pageNumber, { imageScale: Number(e.target.value) })} className="w-full" />
        </div>
        <div>
          <label className="label">Product spacing — {page.spacing}px</label>
          <input type="range" min={0} max={64} step={4} value={page.spacing} onChange={(e) => updatePage(pageNumber, { spacing: Number(e.target.value) })} className="w-full" />
        </div>
        <div>
          <label className="label">Horizontal alignment</label>
          <Segmented
            value={page.align}
            onChange={(align) => updatePage(pageNumber, { align })}
            options={[
              { value: 'left', label: 'Left', icon: AlignStartVertical },
              { value: 'center', label: 'Center', icon: AlignHorizontalJustifyCenter },
              { value: 'spread', label: 'Spread', icon: AlignHorizontalSpaceAround },
              { value: 'right', label: 'Right', icon: AlignEndVertical },
            ]}
          />
        </div>
        <div>
          <label className="label">Vertical alignment</label>
          <Segmented
            value={page.valign}
            onChange={(valign) => updatePage(pageNumber, { valign })}
            options={[
              { value: 'start', label: 'Top', icon: AlignVerticalJustifyStart },
              { value: 'center', label: 'Middle', icon: AlignVerticalJustifyCenter },
              { value: 'end', label: 'Bottom', icon: AlignVerticalJustifyEnd },
            ]}
          />
        </div>
      </Section>

      <Section title={`Products & specifications (${assigned.length})`}>
        {assigned.length === 0 && <p className="text-sm italic text-slate-500">No products are assigned to this page.</p>}
        {assigned.map((p, i) => {
          const open = openId === p.id;
          const missing = missingSpecCount(p);
          return (
            <div key={p.id} className={`overflow-hidden rounded-xl border ${open ? 'border-navy-600/40 shadow-sm' : 'border-slate-200'} ${p.active ? '' : 'opacity-70'}`}>
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-2">
                <button className="flex flex-1 items-center gap-2 text-left" onClick={() => setOpenId(open ? null : p.id)}>
                  <span className="font-display text-sm font-bold text-navy-800">{p.voltage} {p.capacity}</span>
                  {missing > 0 && <span className="rounded bg-amber-50 px-1.5 text-[10px] font-semibold text-amber-700">{missing} missing</span>}
                  {!p.active && <span className="rounded bg-slate-200 px-1.5 text-[10px] font-semibold text-slate-600">hidden</span>}
                </button>
                <button className="btn-ghost !p-1" disabled={i === 0} onClick={() => moveProduct(p.id, -1)} title="Move left"><ChevronLeft size={15} /></button>
                <button className="btn-ghost !p-1" disabled={i === assigned.length - 1} onClick={() => moveProduct(p.id, 1)} title="Move right"><ChevronRight size={15} /></button>
                <input type="checkbox" className="h-4 w-4 accent-navy-800" checked={p.active} onChange={(e) => updateProduct(p.id, { active: e.target.checked })} title="Show on page" />
              </div>
              {open && (
                <div className="space-y-4 p-3">
                  <ImageUpload
                    compact
                    label="Battery image"
                    value={p.image}
                    onChange={(image) => updateProduct(p.id, { image })}
                    preview={<div className="h-full w-full p-1"><BatteryImage product={{ ...p, image: null }} settings={settings} valign="center" /></div>}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">Capacity label</label>
                      <input className="input" value={p.label} placeholder={p.capacity} onChange={(e) => updateProduct(p.id, { label: e.target.value })} />
                    </div>
                    <div>
                      <label className="label">Image size — {p.imageScale}%</label>
                      <input type="range" min={40} max={100} step={5} value={p.imageScale} onChange={(e) => updateProduct(p.id, { imageScale: Number(e.target.value) })} className="mt-2 w-full" />
                    </div>
                  </div>
                  <SpecFields compact specs={p.specs} voltage={p.voltage} capacity={p.capacity} onChange={(key, value) => updateSpec(p.id, key, value)} />
                  <button className="btn-ghost w-full text-xs text-slate-500" onClick={() => updateProduct(p.id, { pageNumber: null })}>Remove from this page</button>
                </div>
              )}
            </div>
          );
        })}
        {others.length > 0 && (
          <div>
            <label className="label flex items-center gap-1"><Plus size={12} /> Assign an existing product</label>
            <select
              className="input"
              value=""
              onChange={(e) => {
                if (!e.target.value) return;
                updateProduct(e.target.value, { pageNumber });
                setOpenId(e.target.value);
              }}
            >
              <option value="">Select product…</option>
              {others.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.voltage} {p.capacity} — {p.pageNumber ? `page ${padPageNumber(p.pageNumber)}` : 'unassigned'}
                </option>
              ))}
            </select>
          </div>
        )}
      </Section>
    </>
  );
}

/* ---------------- Cover controls ---------------- */
function CoverControls() {
  const { cover, updateCover } = useCatalog();
  const setHighlight = (i, patch) => updateCover({ highlights: cover.highlights.map((h, j) => (j === i ? { ...h, ...patch } : h)) });

  return (
    <>
      <Section title="Cover image">
        <ImageUpload
          label="Official cover image"
          value={cover.image}
          onChange={(image) => updateCover({ image })}
          maxDimension={3508}
          hint="Upload the official catalog cover (A4 portrait, ≥ 2480 × 3508 px for print)."
          preview={<span className="text-[10px] text-slate-400">Built-in</span>}
        />
        <div>
          <label className="label">Image fit</label>
          <Segmented
            value={cover.fit}
            onChange={(fit) => updateCover({ fit })}
            options={[{ value: 'cover', label: 'Fill page' }, { value: 'contain', label: 'Fit whole image' }]}
          />
          <p className="mt-1.5 text-xs text-slate-500">“Fill page” crops edges if proportions differ from A4; “Fit whole image” never crops.</p>
        </div>
      </Section>
      <Section title="Built-in cover text" defaultOpen={!cover.image}>
        <p className="text-xs text-slate-500">Used when no cover image is uploaded.</p>
        {[
          ['brand', 'Brand'], ['tagline', 'Tagline'], ['titleLine1', 'Title'], ['titleLine2', 'Second title line'],
          ['subtitle', 'Subtitle'], ['footer', 'Footer'],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="label">{label}</label>
            <input className="input" value={cover[key]} onChange={(e) => updateCover({ [key]: e.target.value })} />
          </div>
        ))}
        <div>
          <label className="label">Feature highlights</label>
          <div className="space-y-2">
            {cover.highlights.map((h, i) => (
              <div key={i} className="flex gap-2">
                <input className="input" value={h.label} onChange={(e) => setHighlight(i, { label: e.target.value })} />
                <select className="input !w-36" value={h.icon} onChange={(e) => setHighlight(i, { icon: e.target.value })}>
                  {Object.keys(FEATURE_ICONS).map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
