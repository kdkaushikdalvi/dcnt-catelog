import { CircleCheck, Loader2, TriangleAlert, FileDown } from 'lucide-react';
import { LogoMark } from './BeldingLogo';
import { useCatalog } from '../context/CatalogContext';
import { SECTIONS, useHomeNav } from '../context/HomeNav';

export default function Header({ active }) {
  const { settings, saveStatus } = useCatalog();
  const { goTo } = useHomeNav();

  return (
    <header className="shrink-0 border-b border-slate-200 bg-white">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button className="flex items-center gap-2.5" onClick={() => goTo('overview')}>
          <LogoMark size={34} />
          <div className="hidden text-left leading-tight sm:block">
            <div className="font-display text-base font-extrabold tracking-[0.14em] text-navy-800">{settings.companyName}</div>
            <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-amber-600">Catalog Studio</div>
          </div>
        </button>

        <nav className="ml-4 hidden gap-1 lg:flex">
          {SECTIONS.map((s) => (
            <NavButton key={s.id} section={s} active={active === s.id} onClick={() => goTo(s.id)} />
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs font-medium xl:flex">
            {saveStatus === 'saving' && (<><Loader2 size={14} className="animate-spin text-slate-400" /><span className="text-slate-500">Saving…</span></>)}
            {saveStatus === 'saved' && (<><CircleCheck size={14} className="text-emerald-500" /><span className="text-slate-500">All changes saved</span></>)}
            {saveStatus === 'error' && (<><TriangleAlert size={14} className="text-red-500" /><span className="text-red-600">Save failed — storage full?</span></>)}
          </span>
          <button className="btn-accent" onClick={() => goTo('export')}>
            <FileDown size={16} /> <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </div>

      {/* Compact section bar for smaller screens */}
      <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-1.5 lg:hidden">
        {SECTIONS.map((s) => (
          <NavButton key={s.id} section={s} active={active === s.id} onClick={() => goTo(s.id)} />
        ))}
      </nav>
    </header>
  );
}

function NavButton({ section, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition ${
        active ? 'bg-navy-800 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-navy-800'
      }`}
    >
      {section.label}
    </button>
  );
}
