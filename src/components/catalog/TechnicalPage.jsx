import BatteryImage from '../BatteryImage';
import SpecificationTable from '../SpecificationTable';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage } from '../../utils/assets';
import { SERIES_SHEETS, SPEC_SECTIONS, padNo, pageSubtitle, pageTitle, parseNumber } from '../../utils/catalogRenderer';
import { PerspectiveFloor, ReflectedImage } from './Scene3D';
import { PageFooter, PageHeader } from './PageChrome';

/** Title with the voltage split out so it can be set large. */
function splitTitle(page) {
  const text = pageTitle(page);
  const idx = page.voltage ? text.indexOf(page.voltage) : -1;
  if (idx === -1) return { lead: null, rest: text };
  return { lead: page.voltage, rest: (text.slice(0, idx) + text.slice(idx + page.voltage.length)).trim() };
}

export function capacityRange(products) {
  const caps = products.map((p) => parseNumber(p.capacity)).filter(Number.isFinite);
  if (!caps.length) {
    const labels = [...new Set(products.map((p) => String(p.label || p.capacity || '').trim()).filter(Boolean))];
    return labels.length ? labels.join(', ') : '—';
  }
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

/** First page of a series: 3D product stage plus the first datasheet sections. */
export default function TechnicalPage({ page, products, settings, pageNo, totalPages }) {
  const { navy, yellow } = settings.colors;
  const n = products.length;
  const { lead, rest } = splitTitle(page);
  const stats = [
    { label: 'Models', value: String(n) },
    { label: 'Capacity', value: capacityRange(products) },
  ];
  const gap = Math.max(14, 40 - n * 6);
  const maxWidth = n === 1 ? 420 : n === 2 ? 300 : undefined;
  const sections = SPEC_SECTIONS.filter((s) => s.sheet === 1);

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader
        settings={settings}
        label={pageSubtitle(page, settings)}
        badge={settings.showPageNumbers ? padNo(pageNo) : null}
        badgeTotal={totalPages ? padNo(totalPages) : null}
      />

      {/* ---------- HERO STAGE ---------- */}
      <section
        style={{
          position: 'relative', margin: '0 36px', flex: 1, minHeight: 240, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF',
          background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', right: -10, top: -30, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 170, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }} aria-hidden>
          {page.voltage}
        </div>
        <div style={{ position: 'absolute', top: -120, left: 260, width: 70, height: 600, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}30 0%, ${yellow}00 70%)` }} aria-hidden />
        <PerspectiveFloor height={130} cell={36} glow={yellow} />

        {/* heading + stats, across the top */}
        <div style={{ position: 'absolute', left: 28, right: 28, top: 22, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
          <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Series {padNo(page.pageNumber - 1)}</div>
          {lead && (
            <div style={{ marginTop: 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 56, lineHeight: 0.95, letterSpacing: '-0.03em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
              {lead}
            </div>
          )}
          <div style={{ marginTop: lead ? 8 : 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: lead ? 22 : 30, letterSpacing: '-0.01em' }}>{rest}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ padding: '8px 12px', borderRadius: 12, background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))', border: '1px solid rgba(255,255,255,0.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)' }}>
                <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
                <div style={{ marginTop: 2, fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* products on the floor */}
        {n === 0 ? (
          <div style={{ position: 'absolute', left: 24, right: 24, top: 150, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', fontSize: 13 }}>
            No active products are assigned to this page.
          </div>
        ) : (
          <>
            <div style={{ position: 'absolute', left: 28, right: 28, top: 158, bottom: 56, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap }}>
              {products.map((p) => (
                <HeroProduct key={p.id} product={p} settings={settings} maxWidth={maxWidth} scale={(page.imageScale ?? 100) / 100} />
              ))}
            </div>
            <div style={{ position: 'absolute', left: 28, right: 28, bottom: 16, display: 'flex', justifyContent: 'center', gap }}>
              {products.map((p) => (
                <div key={p.id} style={{ flex: 1, minWidth: 0, maxWidth, display: 'flex', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 5px 4px 10px', borderRadius: 999, background: 'rgba(4,22,44,0.7)', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 8px 18px -8px rgba(0,0,0,0.7)', whiteSpace: 'nowrap' }}>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800 }}>{p.label || p.capacity}</span>
                    <span style={{ padding: '1px 6px', borderRadius: 999, background: yellow, color: navy, fontSize: 8, fontWeight: 800, letterSpacing: '0.04em' }}>{p.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* ---------- SPECIFICATIONS (part 1) ---------- */}
      {n > 0 && (
        <section style={{ margin: '16px 36px 0', flexShrink: 0 }}>
          <SpecHeading navy={navy} part={1} />
          <SpecificationTable products={products} settings={settings} sections={sections} rowHeight={24} />
        </section>
      )}

      <PageFooter settings={settings} />
    </div>
  );
}

/** "Technical specifications" heading with the part marker. */
export function SpecHeading({ navy, part }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
      <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>Technical Specifications</h2>
      <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
      <span style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8592A3' }}>Part {part} of {SERIES_SHEETS}</span>
    </div>
  );
}
