import BeldingLogo from '../BeldingLogo';
import BatteryImage from '../BatteryImage';
import SpecificationTable from '../SpecificationTable';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage } from '../../utils/assets';
import { getIcon } from '../../utils/icons';
import { layoutFor, padPageNumber, pageSubtitle, pageTitle, parseNumber } from '../../utils/catalogRenderer';
import { IconTile, PerspectiveFloor, ReflectedImage } from './Scene3D';

/** Title with the voltage split out so it can be set large. */
function splitTitle(page) {
  const text = pageTitle(page);
  const idx = page.voltage ? text.indexOf(page.voltage) : -1;
  if (idx === -1) return { lead: null, rest: text };
  return { lead: page.voltage, rest: (text.slice(0, idx) + text.slice(idx + page.voltage.length)).trim() };
}

function capacityRange(products) {
  const caps = products.map((p) => parseNumber(p.capacity)).filter(Number.isFinite);
  if (!caps.length) return '—';
  const lo = Math.min(...caps);
  const hi = Math.max(...caps);
  return lo === hi ? `${lo}Ah` : `${lo}–${hi}Ah`;
}

function HeroProduct({ product, settings, scale, maxWidth }) {
  const { resolve } = useImages();
  const src = resolve(product.image) || bundledBatteryImage(product.id);
  const s = Math.min(1, scale * ((product.imageScale ?? 100) / 100));
  return (
    <div style={{ flex: 1, minWidth: 0, maxWidth, height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div style={{ width: `${s * 100}%`, height: `${s * 100}%` }}>
        {src ? <ReflectedImage src={src} alt={product.name} /> : <BatteryImage product={product} settings={settings} />}
      </div>
    </div>
  );
}

/** One technical specification page (printed as pages 01–08). */
export default function TechnicalPage({ page, products, settings, totalPages }) {
  const { navy, yellow } = settings.colors;
  const n = products.length;
  const layout = layoutFor(n);
  const { lead, rest } = splitTitle(page);
  const pageNo = padPageNumber(page.pageNumber);
  const stats = [
    { label: 'Models', value: String(n) },
    { label: 'Capacity', value: capacityRange(products) },
    { label: 'Nominal', value: page.voltage || '—' },
  ];
  const gap = Math.max(8, 40 - n * 6);
  const maxWidth = n === 1 ? 330 : n === 2 ? 270 : undefined;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      {/* ---------- TOP BAR ---------- */}
      <header style={{ display: 'flex', alignItems: 'center', padding: '26px 36px 18px', flexShrink: 0 }}>
        <BeldingLogo settings={settings} height={34} showTagline={false} />
        <span style={{ marginLeft: 'auto', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#6B7A8F' }}>
          {pageSubtitle(page, settings)}
        </span>
        {settings.showPageNumbers && (
          <span style={{ marginLeft: 14, padding: '5px 11px', borderRadius: 999, background: navy, color: '#FFFFFF', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em' }}>
            <span style={{ color: yellow }}>{pageNo}</span>
            {totalPages ? <span style={{ opacity: 0.6 }}> / {String(totalPages).padStart(2, '0')}</span> : null}
          </span>
        )}
      </header>

      {/* ---------- HERO STAGE ---------- */}
      <section
        style={{
          position: 'relative', margin: '0 36px', flex: 1, minHeight: 360, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF',
          background: `radial-gradient(110% 80% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        {/* outlined watermark */}
        <div style={{ position: 'absolute', right: -10, top: -26, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 190, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.08)', whiteSpace: 'nowrap' }} aria-hidden>
          {page.voltage}
        </div>
        <div style={{ position: 'absolute', top: -120, left: 220, width: 70, height: 600, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}30 0%, ${yellow}00 70%)` }} aria-hidden />

        <PerspectiveFloor height={190} cell={40} glow={yellow} />

        {/* heading */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', padding: '28px 30px 0' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Series {pageNo}</div>
            {lead && (
              <div style={{ marginTop: 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 64, lineHeight: 0.95, letterSpacing: '-0.03em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
                {lead}
              </div>
            )}
            <div style={{ marginTop: lead ? 8 : 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: lead ? 26 : 34, letterSpacing: '-0.01em' }}>{rest}</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, marginTop: 4 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ minWidth: 76, padding: '9px 12px', borderRadius: 12, background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))', border: '1px solid rgba(255,255,255,0.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)' }}>
                <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
                <div style={{ marginTop: 3, fontFamily: 'Montserrat, sans-serif', fontSize: 15, fontWeight: 800, whiteSpace: 'nowrap' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* products on the floor */}
        {n === 0 ? (
          <div style={{ position: 'absolute', inset: '170px 30px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', fontSize: 14 }}>
            No active products are assigned to this page.
          </div>
        ) : (
          <>
            <div style={{ position: 'absolute', left: 30, right: 30, top: 168, bottom: 70, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap }}>
              {products.map((p) => (
                <HeroProduct key={p.id} product={p} settings={settings} maxWidth={maxWidth} scale={(page.imageScale ?? 100) / 100} />
              ))}
            </div>
            <div style={{ position: 'absolute', left: 30, right: 30, bottom: 18, display: 'flex', justifyContent: 'center', gap }}>
              {products.map((p) => (
                <div key={p.id} style={{ flex: 1, minWidth: 0, maxWidth, display: 'flex', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 6px 5px 12px', borderRadius: 999, background: 'rgba(4,22,44,0.7)', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 8px 18px -8px rgba(0,0,0,0.7)' }}>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 13, fontWeight: 800 }}>{p.label || p.capacity}</span>
                    <span style={{ padding: '2px 7px', borderRadius: 999, background: yellow, color: navy, fontSize: 9, fontWeight: 800, letterSpacing: '0.04em' }}>{p.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* ---------- SPECIFICATIONS ---------- */}
      {n > 0 && (
        <section style={{ margin: '22px 36px 0', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>Technical Specifications</h2>
            <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
            <span style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8592A3' }}>Model comparison</span>
          </div>
          <SpecificationTable products={products} settings={settings} fontSize={layout.tableFont - 0.5} firstColWidth={layout.firstCol} rowHeight={30} />
        </section>
      )}

      {/* ---------- KEY FEATURES ---------- */}
      <section style={{ margin: '18px 36px 0', flexShrink: 0, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {settings.features.slice(0, 4).map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 12px', borderRadius: 14, background: '#FFFFFF', border: '1px solid #E3EAF3', boxShadow: '0 10px 20px -16px rgba(8,43,80,0.45)' }}>
            <IconTile Icon={getIcon(f.icon)} size={34} yellow={yellow} navy={navy} />
            <div style={{ lineHeight: 1.2, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: navy }}>{f.label}</div>
              {f.description && <div style={{ fontSize: 9.5, color: '#6B7A8F', marginTop: 2 }}>{f.description}</div>}
            </div>
          </div>
        ))}
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer style={{ position: 'relative', margin: '18px 36px 0', height: 46, flexShrink: 0, display: 'flex', alignItems: 'center', borderTop: '1px solid #D9E2EE' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 64, height: 3, background: yellow }} />
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 11.5, letterSpacing: '0.04em', color: navy }}>{settings.footerSlogan}</span>
        <span style={{ marginLeft: 'auto', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#8592A3' }}>
          {settings.companyName} · {settings.tagline}
        </span>
      </footer>
    </div>
  );
}
