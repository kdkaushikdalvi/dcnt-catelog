import { Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import BatteryImage from './BatteryImage';
import { missingSpecCount, SPEC_FIELDS, padPageNumber } from '../utils/catalogRenderer';

/** Card view of a battery product in the Battery Models module. */
export default function ProductCard({ product, settings, onEdit, onDelete, onToggle }) {
  const missing = missingSpecCount(product);
  return (
    <div className={`card group flex flex-col overflow-hidden transition hover:shadow-md ${product.active ? '' : 'opacity-60'}`}>
      <div className="relative h-40 bg-gradient-to-b from-white to-ice p-4">
        <BatteryImage product={product} settings={settings} />
        <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">{product.id}</span>
        <span className={`absolute right-3 top-3 rounded-md px-2 py-0.5 text-[10px] font-bold ${product.pageNumber ? 'bg-navy-800 text-brand-yellow' : 'bg-slate-200 text-slate-600'}`}>
          {product.pageNumber ? `PAGE ${padPageNumber(product.pageNumber)}` : 'UNASSIGNED'}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <span className="font-display text-xl font-extrabold text-navy-800">
            {product.voltage} <span className="text-slate-400">|</span> {product.capacity.replace(/(\d)\s*(Ah)$/i, '$1 $2')}
          </span>
        </div>
        <div className="truncate text-xs text-slate-500">{product.name}</div>
        <div className="mt-3">
          <div className="flex justify-between text-[11px] font-medium text-slate-500">
            <span>Specifications</span>
            <span>{SPEC_FIELDS.length - missing}/{SPEC_FIELDS.length}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded bg-slate-100">
            <div className={`h-full ${missing ? 'bg-brand-yellow' : 'bg-emerald-500'}`} style={{ width: `${((SPEC_FIELDS.length - missing) / SPEC_FIELDS.length) * 100}%` }} />
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="btn-primary flex-1 !py-1.5 text-xs" onClick={onEdit}><Pencil size={14} /> Edit</button>
          <button className="btn-outline !px-2.5 !py-1.5" onClick={onToggle} title={product.active ? 'Deactivate' : 'Activate'}>
            {product.active ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          <button className="btn-outline !px-2.5 !py-1.5 hover:!border-red-300 hover:!text-red-600" onClick={onDelete} title="Delete"><Trash2 size={15} /></button>
        </div>
      </div>
    </div>
  );
}
