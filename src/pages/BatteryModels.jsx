import { useMemo, useState } from 'react';
import { Plus, Search, LayoutGrid, List, Pencil, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductFormModal from '../components/ProductFormModal';
import BatteryImage from '../components/BatteryImage';
import { ConfirmDialog } from '../components/Modal';
import { useToast } from '../components/Toast';
import { useCatalog } from '../context/CatalogContext';
import { useImages } from '../context/ImageContext';
import { byVoltage, missingSpecCount, padPageNumber, SPEC_FIELDS } from '../utils/catalogRenderer';

export default function BatteryModels() {
  const { products, pages, settings, updateProduct, deleteProduct, moveProduct } = useCatalog();
  const { deleteImage } = useImages();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [voltage, setVoltage] = useState('all');
  const [status, setStatus] = useState('all');
  const [view, setView] = useState('grid');
  const [editing, setEditing] = useState(null); // product | 'new' | null
  const [toDelete, setToDelete] = useState(null);

  const voltages = useMemo(() => [...new Set(products.map((p) => p.voltage))].sort(byVoltage), [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => voltage === 'all' || p.voltage === voltage)
      .filter((p) => status === 'all' || (status === 'active' ? p.active : !p.active))
      .filter((p) => !q || [p.id, p.name, p.voltage, p.capacity].some((s) => s.toLowerCase().includes(q)))
      .sort((a, b) => (a.pageNumber ?? 99) - (b.pageNumber ?? 99) || a.order - b.order);
  }, [products, query, voltage, status]);

  const groups = useMemo(() => {
    const map = new Map();
    filtered.forEach((p) => {
      const key = p.pageNumber ?? 0;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(p);
    });
    return [...map.entries()];
  }, [filtered]);

  const groupTitle = (n) => {
    const pg = pages.find((p) => p.pageNumber === n);
    return pg ? `Page ${padPageNumber(n)} · ${pg.voltage} Battery Series` : 'Unassigned products';
  };

  function confirmDelete() {
    const p = toDelete;
    deleteProduct(p.id);
    if (p.image) deleteImage(p.image);
    setToDelete(null);
    toast(`${p.voltage} ${p.capacity} deleted.`);
  }

  function toggle(p) {
    updateProduct(p.id, { active: !p.active });
    toast(`${p.voltage} ${p.capacity} ${p.active ? 'deactivated' : 'activated'}.`, 'info');
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="card flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input !pl-9" placeholder="Search by ID, name, voltage or capacity…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2">
          <select className="input !w-auto" value={voltage} onChange={(e) => setVoltage(e.target.value)}>
            <option value="all">All voltages</option>
            {voltages.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          <select className="input !w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <div className="flex rounded-lg border border-slate-300 p-0.5">
            <button className={`rounded-md p-1.5 ${view === 'grid' ? 'bg-navy-800 text-white' : 'text-slate-500'}`} onClick={() => setView('grid')} aria-label="Grid view"><LayoutGrid size={16} /></button>
            <button className={`rounded-md p-1.5 ${view === 'table' ? 'bg-navy-800 text-white' : 'text-slate-500'}`} onClick={() => setView('table')} aria-label="Table view"><List size={16} /></button>
          </div>
          <button className="btn-accent" onClick={() => setEditing('new')}><Plus size={16} /> Add product</button>
        </div>
      </div>

      <p className="text-sm text-slate-500">
        Showing <b className="text-navy-800">{filtered.length}</b> of {products.length} battery models.
      </p>

      {groups.length === 0 && <div className="card p-10 text-center text-sm text-slate-500">No products match the current filters.</div>}

      {groups.map(([pageNumber, list]) => (
        <section key={pageNumber}>
          <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-navy-800">
            <span className="h-4 w-1 rounded bg-brand-yellow" /> {groupTitle(pageNumber)}
            <span className="font-sans text-xs font-medium normal-case tracking-normal text-slate-400">({list.length})</span>
          </h2>
          {view === 'grid' ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} settings={settings} onEdit={() => setEditing(p)} onDelete={() => setToDelete(p)} onToggle={() => toggle(p)} />
              ))}
            </div>
          ) : (
            <div className="card overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">Product</th>
                    <th className="px-4 py-2.5">ID</th>
                    <th className="px-4 py-2.5">Voltage</th>
                    <th className="px-4 py-2.5">Capacity</th>
                    <th className="px-4 py-2.5">Specs</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {list.map((p, i) => (
                    <tr key={p.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-12 shrink-0"><BatteryImage product={p} settings={settings} /></div>
                          <span className="font-medium text-slate-700">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2 font-mono text-xs text-slate-500">{p.id}</td>
                      <td className="px-4 py-2 font-semibold text-navy-800">{p.voltage}</td>
                      <td className="px-4 py-2 font-semibold text-navy-800">{p.capacity}</td>
                      <td className="px-4 py-2 text-xs text-slate-500">{SPEC_FIELDS.length - missingSpecCount(p)}/{SPEC_FIELDS.length}</td>
                      <td className="px-4 py-2">
                        <button onClick={() => toggle(p)} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                          {p.active ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex justify-end gap-1">
                          {pageNumber !== 0 && (
                            <>
                              <button className="btn-ghost !p-1.5" disabled={i === 0} onClick={() => moveProduct(p.id, -1)} title="Move left on page"><ChevronUp size={15} /></button>
                              <button className="btn-ghost !p-1.5" disabled={i === list.length - 1} onClick={() => moveProduct(p.id, 1)} title="Move right on page"><ChevronDown size={15} /></button>
                            </>
                          )}
                          <button className="btn-ghost !p-1.5" onClick={() => setEditing(p)} title="Edit"><Pencil size={15} /></button>
                          <button className="btn-ghost !p-1.5 hover:!text-red-600" onClick={() => setToDelete(p)} title="Delete"><Trash2 size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <ProductFormModal open={editing != null} product={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />
      <ConfirmDialog
        open={toDelete != null}
        title="Delete battery product?"
        message={toDelete ? `“${toDelete.name}” (${toDelete.id}) will be permanently removed from the catalog. This cannot be undone.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
