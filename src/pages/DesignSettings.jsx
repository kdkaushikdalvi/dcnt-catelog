import { useState } from 'react';
import { RotateCcw, TriangleAlert } from 'lucide-react';
import CatalogPreview from '../components/CatalogPreview';
import ImageUpload from '../components/ImageUpload';
import { LogoMark } from '../components/BeldingLogo';
import { ConfirmDialog } from '../components/Modal';
import { useToast } from '../components/Toast';
import { useCatalog } from '../context/CatalogContext';
import { useImages } from '../context/ImageContext';
import { PAGE_SIZES, pageLabel } from '../utils/catalogRenderer';
import { FEATURE_ICONS, getIcon } from '../utils/icons';
import defaults from '../data/defaultSettings.json';

const HEX = /^#[0-9a-fA-F]{6}$/;

function ColorField({ label, value, fallback, onChange }) {
  const [text, setText] = useState(value);
  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex items-center gap-2">
        <input type="color" value={value} onChange={(e) => { setText(e.target.value); onChange(e.target.value); }} className="h-10 w-12 cursor-pointer rounded-lg border border-slate-300 bg-white p-1" />
        <input
          className="input font-mono uppercase"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (HEX.test(e.target.value)) onChange(e.target.value);
          }}
          onBlur={() => setText(value)}
        />
        {value.toLowerCase() !== fallback.toLowerCase() && (
          <button className="btn-ghost !p-2" title={`Reset to ${fallback}`} onClick={() => { setText(fallback); onChange(fallback); }}><RotateCcw size={14} /></button>
        )}
      </div>
    </div>
  );
}

function Card({ title, description, children }) {
  return (
    <section className="card p-5">
      <h2 className="font-display text-sm font-bold uppercase tracking-wider text-navy-800">{title}</h2>
      {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export default function DesignSettings() {
  const { settings, pages, updateSettings, updateColors, resetSettings, resetAll } = useCatalog();
  const { deleteAll, deleteImage } = useImages();
  const toast = useToast();
  const [confirm, setConfirm] = useState(null);
  const [previewPage, setPreviewPage] = useState(2);
  const c = settings.colors;

  const setFeature = (i, patch) => updateSettings({ features: settings.features.map((f, j) => (j === i ? { ...f, ...patch } : f)) });

  async function doReset() {
    if (confirm === 'settings') {
      if (settings.logo) deleteImage(settings.logo);
      resetSettings();
      toast('Design settings restored to defaults.');
    } else {
      await deleteAll();
      resetAll();
      toast('Catalog reset to the original 16 models and default design.');
    }
    setConfirm(null);
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_380px] lg:p-8">
      <div className="space-y-6">
        <Card title="Brand identity" description="Shown in every page header and footer.">
          <ImageUpload
            label="Company logo"
            value={settings.logo}
            onChange={(logo) => updateSettings({ logo })}
            maxDimension={1600}
            hint="Default BELDING mark · transparent PNG or SVG recommended"
            preview={<LogoMark size={44} navy={c.navy} yellow={c.yellow} />}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Company name</label>
              <input className="input" value={settings.companyName} onChange={(e) => updateSettings({ companyName: e.target.value })} />
            </div>
            <div>
              <label className="label">Tagline</label>
              <input className="input" value={settings.tagline} onChange={(e) => updateSettings({ tagline: e.target.value })} />
            </div>
            <div>
              <label className="label">Default page subtitle</label>
              <input className="input" value={settings.catalogSubtitle} onChange={(e) => updateSettings({ catalogSubtitle: e.target.value })} />
            </div>
            <div>
              <label className="label">Footer slogan</label>
              <input className="input" value={settings.footerSlogan} onChange={(e) => updateSettings({ footerSlogan: e.target.value })} />
            </div>
          </div>
        </Card>

        <Card title="Colours" description="Applied to all technical pages and the built-in cover.">
          <div className="grid gap-4 sm:grid-cols-2">
            <ColorField key={`n${c.navy}`} label="Primary navy" value={c.navy} fallback={defaults.colors.navy} onChange={(navy) => updateColors({ navy })} />
            <ColorField key={`y${c.yellow}`} label="Secondary yellow" value={c.yellow} fallback={defaults.colors.yellow} onChange={(yellow) => updateColors({ yellow })} />
            <ColorField key={`b${c.background}`} label="Page background" value={c.background} fallback={defaults.colors.background} onChange={(background) => updateColors({ background })} />
            <ColorField key={`l${c.lightBlue}`} label="Table row light blue" value={c.lightBlue} fallback={defaults.colors.lightBlue} onChange={(lightBlue) => updateColors({ lightBlue })} />
          </div>
        </Card>

        <Card title="Key product features" description="The four feature items shown on every technical page.">
          {settings.features.map((f, i) => {
            const Icon = getIcon(f.icon);
            return (
              <div key={i} className="grid gap-2 rounded-xl border border-slate-200 p-3 sm:grid-cols-[auto_1fr_1fr_150px] sm:items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: c.yellow }}><Icon size={20} color={c.navy} /></div>
                <input className="input" value={f.label} placeholder="Label" onChange={(e) => setFeature(i, { label: e.target.value })} />
                <input className="input" value={f.description} placeholder="Optional short description" onChange={(e) => setFeature(i, { description: e.target.value })} />
                <select className="input" value={f.icon} onChange={(e) => setFeature(i, { icon: e.target.value })}>
                  {Object.keys(FEATURE_ICONS).map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
            );
          })}
        </Card>

        <Card title="Page format">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Catalog page dimensions</label>
              <select className="input" value={settings.pageSize} onChange={(e) => updateSettings({ pageSize: e.target.value })}>
                {Object.entries(PAGE_SIZES).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
              </select>
              {settings.pageSize !== 'A4' && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-amber-700"><TriangleAlert size={12} /> The official catalog format is A4 portrait.</p>
              )}
            </div>
            <div>
              <label className="label">Missing specification text</label>
              <select className="input" value={settings.missingValueText} onChange={(e) => updateSettings({ missingValueText: e.target.value })}>
                <option value="To be specified">To be specified</option>
                <option value="-">- (dash)</option>
              </select>
            </div>
          </div>
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-slate-700">Show page numbers</div>
              <div className="text-xs text-slate-500">Footer page number (02–09) on technical pages.</div>
            </div>
            <input type="checkbox" className="h-5 w-5 accent-navy-800" checked={settings.showPageNumbers} onChange={(e) => updateSettings({ showPageNumbers: e.target.checked })} />
          </label>
        </Card>

        <Card title="Reset">
          <div className="flex flex-wrap gap-3">
            <button className="btn-outline" onClick={() => setConfirm('settings')}><RotateCcw size={15} /> Restore default design</button>
            <button className="btn-outline !border-red-200 !text-red-600 hover:!bg-red-50" onClick={() => setConfirm('all')}><RotateCcw size={15} /> Reset entire catalog</button>
          </div>
        </Card>
      </div>

      <aside className="lg:sticky lg:top-6 lg:self-start">
        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-navy-800">Live preview</span>
            <select className="input !w-auto !py-1 text-xs" value={previewPage} onChange={(e) => setPreviewPage(Number(e.target.value))}>
              {[1, ...pages.map((p) => p.pageNumber)].map((n) => <option key={n} value={n}>{pageLabel(n)}</option>)}
            </select>
          </div>
          <div className="rounded-xl bg-slate-100 p-3">
            <CatalogPreview pageNumber={previewPage} />
          </div>
        </div>
      </aside>

      <ConfirmDialog
        open={confirm != null}
        title={confirm === 'all' ? 'Reset the entire catalog?' : 'Restore default design?'}
        message={
          confirm === 'all'
            ? 'All products, specifications, page settings, uploaded images and design settings will be replaced by the original catalog data.'
            : 'Logo, colours, texts, feature items and page format will return to the BELDING defaults. Products are not affected.'
        }
        confirmLabel="Reset"
        onConfirm={doReset}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}
