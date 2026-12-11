import SpecificationTable from '../SpecificationTable';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage } from '../../utils/assets';
import { SPEC_SECTIONS, byVoltage, isSpecMissing, padNo, pageSubtitle, pageTitle } from '../../utils/catalogRenderer';
import { capacityRange } from './TechnicalPage';
import { PerspectiveFloor, ReflectedImage } from './Scene3D';
import { PageFooter, PageHeader } from './PageChrome';

/** "Wall Mount Battery" → lead "Wall Mount" (set large) + rest "Battery". */
function splitTitle(text) {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return { lead: text, rest: '' };
  return { lead: words.slice(0, -1).join(' '), rest: words[words.length - 1] };
}

function voltageRange(products) {
  const volts = [...new Set(products.map((p) => p.voltage).filter(Boolean))].sort(byVoltage);
  if (!volts.length) return '—';
  return volts.length === 1 ? volts[0] : `${volts[0]} – ${volts[volts.length - 1]}`;
}

/**
 * Wall mount series page, styled like the first page of a battery series:
 * a 3D product stage, then a datasheet table of every row that has data.
 */
export default function WallMountProductPage({ page, products, settings, pageNo, totalPages }) {
  const { navy, yellow } = settings.colors;
  const { resolve } = useImages();
  const n = products.length;
  const { lead, rest } = splitTitle(pageTitle(page));
  const first = products[0];
  const image = first ? resolve(first.image) || bundledBatteryImage(first.id) : null;
  const stats = [
    { label: 'Models', value: String(n) },
    { label: 'Voltage', value: voltageRange(products) },
    { label: 'Capacity', value: capacityRange(products) },
  ];

  // Only the rows at least one model has filled in; sections left empty are dropped.
  const sections = SPEC_SECTIONS
    .map((s) => ({ ...s, fields: s.fields.filter((f) => products.some((p) => !isSpecMissing(p, f.key))) }))
    .filter((s) => s.fields.length > 0);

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
          position: 'relative', margin: '0 36px', flex: 1, minHeight: 300, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF',
          background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', right: -10, top: -30, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 170, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }} aria-hidden>
          WALL
        </div>
        <div style={{ position: 'absolute', top: -120, left: 260, width: 70, height: 700, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}30 0%, ${yellow}00 70%)` }} aria-hidden />
        <PerspectiveFloor height={130} cell={36} glow={yellow} />

        {/* heading + stats */}
        <div style={{ position: 'absolute', left: 28, top: 24, width: 300 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Wall Mount Series</div>
          <div style={{ marginTop: 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 46, lineHeight: 0.98, letterSpacing: '-0.03em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
            {lead}
          </div>
          {rest && <div style={{ marginTop: 8, fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em' }}>{rest}</div>}
          <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ padding: '8px 12px', borderRadius: 12, background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))', border: '1px solid rgba(255,255,255,0.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)' }}>
                <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
                <div style={{ marginTop: 2, fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* product on the floor: the models share one housing, so it is shown once */}
        {n === 0 ? (
          <div style={{ position: 'absolute', left: 330, right: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', fontSize: 13 }}>
            No active products are assigned to this page.
          </div>
        ) : (
          <>
            {image && (
              <div style={{ position: 'absolute', left: 340, right: 40, top: 26, bottom: 58 }}>
                <ReflectedImage src={image} alt="Belding wall mount energy storage battery" reflection={0} />
              </div>
            )}
            <div style={{ position: 'absolute', left: 330, right: 24, bottom: 16, display: 'flex', justifyContent: 'center', gap: 10 }}>
              {products.map((p) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 5px 4px 10px', borderRadius: 999, background: 'rgba(4,22,44,0.7)', border: '1px solid rgba(255,255,255,0.18)', boxShadow: '0 8px 18px -8px rgba(0,0,0,0.7)', whiteSpace: 'nowrap' }}>
                  <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800 }}>{p.label || p.capacity}</span>
                  <span style={{ padding: '1px 6px', borderRadius: 999, background: yellow, color: navy, fontSize: 8, fontWeight: 800, letterSpacing: '0.04em' }}>{p.id}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* ---------- SPECIFICATIONS ---------- */}
      {n > 0 && sections.length > 0 && (
        <section style={{ margin: '16px 36px 0', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
            <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>Technical Specifications</h2>
            <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
          </div>
          <SpecificationTable products={products} settings={settings} sections={sections} rowHeight={28} />
        </section>
      )}

      <PageFooter settings={settings} />
    </div>
  );
}
