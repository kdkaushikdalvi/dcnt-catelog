import SpecificationTable from '../SpecificationTable';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage, bundledShape } from '../../utils/assets';
import { SPEC_SECTIONS, byVoltage, isSpecMissing, padNo, pageSubtitle, pageTitle } from '../../utils/catalogRenderer';
import { capacityRange } from './TechnicalPage';
import { ReflectedImage } from './Scene3D';
import { PageFooter, PageHeader } from './PageChrome';

/** "Wall Mount Battery" → lead "Wall Mount" + rest "Battery", one per line. */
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
  // many models (e.g. the five rack mounted systems): a smaller stage and a tighter table so it fits one page
  const compact = n > 3;
  const { lead, rest } = splitTitle(pageTitle(page));
  const first = products[0];
  // a category can list several bundled renders (page.assets); otherwise the first model's image
  const pageImages = (page.assets ?? []).map(bundledShape).filter(Boolean);
  const images = pageImages.length ? pageImages : [first && (resolve(first.image) || bundledBatteryImage(first.id))].filter(Boolean);
  const image = images[0];
  const stats = [
    { label: 'Voltage', value: voltageRange(products) },
    { label: 'Capacity', value: capacityRange(products) },
  ];

  // Only the rows at least one model has filled in; sections left empty are dropped.
  const sections = SPEC_SECTIONS
    .map((s) => ({ ...s, fields: s.fields.filter((f) => (!compact || f.key !== 'productName') && products.some((p) => !isSpecMissing(p, f.key))) }))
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
          position: 'relative', margin: '0 36px', flex: 1, minHeight: compact ? 220 : 300, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF',
          background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', top: -120, left: 260, width: 70, height: 700, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}30 0%, ${yellow}00 70%)` }} aria-hidden />

        {/* heading + stats */}
        <div style={{ position: 'absolute', left: 28, top: compact ? 18 : 24, width: 300 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{page.eyebrow || 'Wall Mount Series'}</div>
          {/* the title on two equal lines: "Rack" / "Battery", "Wall Mount" / "Battery" */}
          <h1 style={{ margin: '8px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: compact ? 32 : 42, lineHeight: 1.04, letterSpacing: '-0.025em', color: yellow }}>
            {lead}
            {rest && <><br />{rest}</>}
          </h1>
          <div style={{ marginTop: compact ? 10 : 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ padding: '8px 12px', borderRadius: 12, background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))', border: '1px solid rgba(255,255,255,0.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)' }}>
                <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
                <div style={{ marginTop: 2, fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* product on the floor: the models share one housing, so it is shown once */}
        {n === 0 && !image ? (
          <div style={{ position: 'absolute', left: 330, right: 24, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', fontSize: 13 }}>
            No active products are assigned to this page.
          </div>
        ) : (
          <>
            {image && (
              <div style={{ position: 'absolute', left: 340, right: 40, top: compact ? 14 : 26, bottom: compact ? 14 : 58, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {images.map((src, i) => (
                  <div key={src} style={{ flex: 1, minHeight: 0 }}>
                    <ReflectedImage src={src} alt={`Belding ${pageTitle(page).toLowerCase()}, view ${i + 1}`} reflection={0} />
                  </div>
                ))}
              </div>
            )}
            {!compact && <div style={{ position: 'absolute', left: 330, right: 24, bottom: 16, display: 'flex', justifyContent: 'center', gap: 10 }}>
              {products.map((p) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 5px 4px 10px', borderRadius: 999, background: '#FFFFFF', border: '1px solid #C9D6E5', boxShadow: '0 6px 14px -10px rgba(8,43,80,0.45)', color: navy, whiteSpace: 'nowrap' }}>
                  <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800 }}>{p.label || p.capacity}</span>
                  <span style={{ padding: '1px 6px', borderRadius: 999, background: yellow, color: navy, fontSize: 8, fontWeight: 800, letterSpacing: '0.04em' }}>{p.id}</span>
                </div>
              ))}
            </div>}
          </>
        )}
      </section>

      {/* ---------- SPECIFICATIONS ---------- */}
      {n > 0 && sections.length > 0 && (
        <section style={{ margin: compact ? '12px 36px 0' : '16px 36px 0', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
            <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>Technical Specifications</h2>
            <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
          </div>
          <SpecificationTable products={products} settings={settings} sections={sections} rowHeight={compact ? 18 : 28} fontSize={compact ? 10.5 : 13} firstColWidth={compact ? 36 : 44} compact={compact} />
        </section>
      )}

      <PageFooter settings={settings} />
    </div>
  );
}
