import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Battery, Files, Palette, FileDown, X } from 'lucide-react';
import { LogoMark } from './BeldingLogo';
import { useCatalog } from '../context/CatalogContext';

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/catalog', label: 'Product Catalog', icon: BookOpen },
  { to: '/models', label: 'Battery Models', icon: Battery },
  { to: '/pages', label: 'Catalog Pages', icon: Files },
  { to: '/settings', label: 'Design Settings', icon: Palette },
  { to: '/export', label: 'Export Catalog', icon: FileDown },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { settings, products, pages } = useCatalog();
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-navy-950/50 backdrop-blur-sm transition lg:hidden ${mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy-900 text-slate-300 transition-transform lg:static lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="relative flex items-center gap-3 overflow-hidden px-5 py-5">
          <div className="absolute -right-6 -top-6 h-20 w-20 rotate-45 bg-brand-yellow/10" />
          <LogoMark size={38} />
          <div className="leading-tight">
            <div className="font-display text-lg font-extrabold tracking-[0.14em] text-white">{settings.companyName}</div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-yellow">Catalog Studio</div>
          </div>
          <button className="ml-auto rounded p-1 hover:bg-white/10 lg:hidden" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <div className="mx-5 h-px bg-white/10" />
        <nav className="flex-1 space-y-1 px-3 py-4">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Workspace</div>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute inset-y-2 left-0 w-1 rounded-r bg-brand-yellow" />}
                  <Icon size={18} className={isActive ? 'text-brand-yellow' : 'text-slate-400 group-hover:text-slate-200'} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="m-4 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
          <div className="font-semibold text-white">Low Voltage Battery Pack</div>
          <div className="mt-1 text-slate-400">
            {pages.length + 1} pages · {products.length} models
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded bg-white/10">
            <div className="h-full w-full bg-gradient-to-r from-brand-yellow to-amber-300" />
          </div>
        </div>
      </aside>
    </>
  );
}
