import { useLocation, Link } from 'react-router-dom';
import { Menu, CircleCheck, Loader2, TriangleAlert, FileDown } from 'lucide-react';
import { NAV_ITEMS } from './Sidebar';
import { useCatalog } from '../context/CatalogContext';

const SUBTITLES = {
  '/': 'Overview of the Low Voltage Battery Pack catalog',
  '/catalog': 'Read-through of the complete 9-page catalog',
  '/models': 'Add, edit and assign battery products',
  '/pages': 'Visual editor for each catalog page',
  '/settings': 'Branding, colours and page format',
  '/export': 'PDF, PNG and print output',
};

export default function Header({ onMenu }) {
  const { pathname } = useLocation();
  const { saveStatus } = useCatalog();
  const base = '/' + (pathname.split('/')[1] ?? '');
  const item = NAV_ITEMS.find((n) => n.to === base) ?? NAV_ITEMS[0];

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={onMenu} aria-label="Open menu">
        <Menu size={20} />
      </button>
      <div className="min-w-0">
        <h1 className="truncate font-display text-lg font-bold text-navy-800">{item.label}</h1>
        <p className="hidden truncate text-xs text-slate-500 sm:block">{SUBTITLES[base]}</p>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <span className="hidden items-center gap-1.5 text-xs font-medium sm:flex">
          {saveStatus === 'saving' && (<><Loader2 size={14} className="animate-spin text-slate-400" /><span className="text-slate-500">Saving…</span></>)}
          {saveStatus === 'saved' && (<><CircleCheck size={14} className="text-emerald-500" /><span className="text-slate-500">All changes saved</span></>)}
          {saveStatus === 'error' && (<><TriangleAlert size={14} className="text-red-500" /><span className="text-red-600">Save failed — storage full?</span></>)}
        </span>
        {base !== '/export' && (
          <Link to="/export" className="btn-accent">
            <FileDown size={16} /> <span className="hidden sm:inline">Export PDF</span>
          </Link>
        )}
      </div>
    </header>
  );
}
