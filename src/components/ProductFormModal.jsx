import { useEffect, useMemo, useState } from 'react';
import { Calculator, Save, TriangleAlert } from 'lucide-react';
import Modal from './Modal';
import ImageUpload from './ImageUpload';
import BatteryIllustration from './BatteryIllustration';
import { useCatalog } from '../context/CatalogContext';
import { useImages } from '../context/ImageContext';
import { bundledBatteryImage } from '../utils/assets';
import { useToast } from './Toast';
import { SPEC_FIELDS, computeEnergy, getPageProducts, padPageNumber } from '../utils/catalogRenderer';

const autoName = (v, c) => `${v} ${c} Lithium-ion Battery Pack`.trim();
const autoId = (v, c) => `BLD-${String(v).replace(/[^\d]/g, '')}-${String(c).replace(/[^\d]/g, '')}`;

function blankProduct(pages) {
  const first = pages[0];
  return {
    id: '', voltage: first?.voltage ?? '', capacity: '', name: '', label: '', image: null, imageScale: 100,
    active: true, pageNumber: first?.pageNumber ?? null,
    specs: Object.fromEntries(SPEC_FIELDS.map((f) => [f.key, ''])),
  };
}

export function SpecFields({ specs, onChange, voltage, capacity, compact = false }) {
  const energy = computeEnergy(voltage, capacity);
  return (
    <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
      {SPEC_FIELDS.map((f) => (
        <div key={f.key}>
          <label className="label">{f.label}</label>
          <div className="flex gap-1.5">
            <input className="input" value={specs[f.key] ?? ''} placeholder={f.placeholder} onChange={(e) => onChange(f.key, e.target.value)} />
            {f.key === 'nominalEnergy' && energy && (
              <button
                type="button"
                className="btn-outline !px-2 shrink-0"
                title={`Fill with voltage × capacity (${energy})`}
                onClick={() => onChange(f.key, energy)}
              >
                <Calculator size={15} />
              </button>
            )}
          </div>
        </div>
      ))}
      <p className={`text-xs text-slate-500 ${compact ? '' : 'sm:col-span-2'}`}>
        Empty fields print as the “missing value” text from Design Settings. Values are never filled in automatically.
      </p>
    </div>
  );
}

export default function ProductFormModal({ open, product, onClose }) {
  const { pages, products, settings, addProduct, updateProduct } = useCatalog();
  const { deleteImage } = useImages();
  const toast = useToast();
  const isNew = !product;
  const [draft, setDraft] = useState(() => product ?? blankProduct(pages));
  const [idTouched, setIdTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(product ? structuredClone(product) : blankProduct(pages));
      setIdTouched(false);
    }
  }, [open, product, pages]);

  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const setSpec = (key, value) => setDraft((d) => ({ ...d, specs: { ...d.specs, [key]: value } }));

  function changeVoltage(voltage) {
    setDraft((d) => {
      const next = { ...d, voltage };
      if (!d.specs.nominalVoltage || d.specs.nominalVoltage === d.voltage) next.specs = { ...d.specs, nominalVoltage: voltage };
      if (!d.name || d.name === autoName(d.voltage, d.capacity)) next.name = autoName(voltage, d.capacity);
      const match = pages.find((p) => p.voltage.toLowerCase() === voltage.trim().toLowerCase());
      if (match) next.pageNumber = match.pageNumber;
      if (isNew && !idTouched) next.id = autoId(voltage, d.capacity);
      return next;
    });
  }

  function changeCapacity(capacity) {
    setDraft((d) => {
      const next = { ...d, capacity };
      if (!d.specs.ratedCapacity || d.specs.ratedCapacity === d.capacity) next.specs = { ...d.specs, ratedCapacity: capacity };
      if (!d.label || d.label === d.capacity) next.label = capacity;
      if (!d.name || d.name === autoName(d.voltage, d.capacity)) next.name = autoName(d.voltage, capacity);
      if (isNew && !idTouched) next.id = autoId(d.voltage, capacity);
      return next;
    });
  }

  const errors = useMemo(() => {
    const e = {};
    if (!draft.voltage.trim()) e.voltage = 'Voltage is required';
    if (!draft.capacity.trim()) e.capacity = 'Capacity is required';
    if (!draft.id.trim()) e.id = 'Product ID is required';
    else if (products.some((p) => p.id === draft.id.trim() && p.id !== product?.id)) e.id = 'This ID is already used';
    return e;
  }, [draft, products, product]);

  const pageLoad = draft.pageNumber
    ? getPageProducts(products, draft.pageNumber).filter((p) => p.id !== product?.id).length + (draft.active ? 1 : 0)
    : 0;

  function cancel() {
    if (draft.image && draft.image !== product?.image) deleteImage(draft.image);
    onClose();
  }

  function save() {
    if (Object.keys(errors).length) return;
    const clean = {
      ...draft,
      id: draft.id.trim(),
      voltage: draft.voltage.trim(),
      capacity: draft.capacity.trim(),
      name: draft.name.trim() || autoName(draft.voltage, draft.capacity),
      label: draft.label.trim() || draft.capacity.trim(),
      pageNumber: draft.pageNumber ? Number(draft.pageNumber) : null,
    };
    if (isNew) {
      addProduct(clean);
      toast(`${clean.name} added.`);
    } else {
      updateProduct(product.id, clean);
      if (product.image && product.image !== clean.image) deleteImage(product.image);
      toast(`${clean.name} updated.`);
    }
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={cancel}
      title={isNew ? 'Add Battery Product' : `Edit ${product.voltage} ${product.capacity}`}
      subtitle="Changes are reflected on the assigned catalog page immediately after saving."
      size="max-w-4xl"
      footer={
        <>
          <button className="btn-outline" onClick={cancel}>Cancel</button>
          <button className="btn-primary" onClick={save} disabled={Object.keys(errors).length > 0}>
            <Save size={16} /> {isNew ? 'Add product' : 'Save changes'}
          </button>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <div className="flex h-52 items-end justify-center rounded-xl bg-gradient-to-b from-white to-ice p-4 ring-1 ring-slate-200">
            <ProductVisual draft={draft} settings={settings} />
          </div>
          <ImageUpload
            label="Product image"
            value={draft.image}
            onChange={(image) => set({ image })}
            keepOld
            hint="Default 3D illustration · PNG with transparency works best"
            preview={<span className="text-[10px] text-slate-400">3D</span>}
          />
          <div>
            <label className="label">Image size on page — {draft.imageScale}%</label>
            <input type="range" min={40} max={100} step={5} value={draft.imageScale} onChange={(e) => set({ imageScale: Number(e.target.value) })} className="w-full" />
          </div>
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-slate-700">Active</div>
              <div className="text-xs text-slate-500">Inactive products are hidden from the catalog.</div>
            </div>
            <input type="checkbox" className="h-5 w-5 accent-navy-800" checked={draft.active} onChange={(e) => set({ active: e.target.checked })} />
          </label>
        </div>

        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Voltage" error={errors.voltage}>
              <input className="input" value={draft.voltage} placeholder="e.g. 12.8V" onChange={(e) => changeVoltage(e.target.value)} />
            </Field>
            <Field label="Capacity" error={errors.capacity}>
              <input className="input" value={draft.capacity} placeholder="e.g. 100Ah" onChange={(e) => changeCapacity(e.target.value)} />
            </Field>
            <Field label="Product ID" error={errors.id}>
              <input className="input font-mono" value={draft.id} onChange={(e) => { setIdTouched(true); set({ id: e.target.value }); }} />
            </Field>
            <Field label="Capacity label (on page)">
              <input className="input" value={draft.label} placeholder={draft.capacity} onChange={(e) => set({ label: e.target.value })} />
            </Field>
            <Field label="Product name" className="sm:col-span-2">
              <input className="input" value={draft.name} onChange={(e) => set({ name: e.target.value })} />
            </Field>
            <Field label="Catalog page" className="sm:col-span-2">
              <select className="input" value={draft.pageNumber ?? ''} onChange={(e) => set({ pageNumber: e.target.value ? Number(e.target.value) : null })}>
                <option value="">Unassigned (not in catalog)</option>
                {pages.map((p) => (
                  <option key={p.pageNumber} value={p.pageNumber}>
                    Page {padPageNumber(p.pageNumber)} — {p.voltage} Battery Series
                  </option>
                ))}
              </select>
              {pageLoad > 4 && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-700">
                  <TriangleAlert size={13} /> This page would show {pageLoad} products; layouts are optimised for up to 4.
                </p>
              )}
            </Field>
          </div>
          <div>
            <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-navy-800">Technical Specifications</h3>
            <SpecFields specs={draft.specs} onChange={setSpec} voltage={draft.voltage} capacity={draft.capacity} />
          </div>
        </div>
      </div>
    </Modal>
  );
}

function ProductVisual({ draft, settings }) {
  const { resolve } = useImages();
  const src = resolve(draft.image) || bundledBatteryImage(draft.id);
  if (src) return <img src={src} alt="" className="max-h-full max-w-full object-contain" />;
  return (
    <div className="h-full w-full">
      <BatteryIllustration voltage={draft.voltage} capacity={draft.capacity || '—'} navy={settings.colors.navy} yellow={settings.colors.yellow} brand={settings.companyName} />
    </div>
  );
}

function Field({ label, error, className = '', children }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
