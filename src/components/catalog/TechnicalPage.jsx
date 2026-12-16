import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import BatteryImage from '../BatteryImage';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage, bundledShape } from '../../utils/assets';
import { SERIES_SHEETS, mergeSameImage, padNo, pageSubtitle, pageTitle, parseNumber } from '../../utils/catalogRenderer';
import { ReflectedImage } from './Scene3D';
import { PageFooter, PageHeader, SectionTitle } from './PageChrome';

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

/** Width ÷ height of each image once loaded (1 until then). */
function useAspects(srcs) {
  const [aspects, setAspects] = useState({});
  const key = srcs.join('|');
  useEffect(() => {
    srcs.filter(Boolean).forEach((src) => {
      const img = new Image();
      img.onload = () => setAspects((a) => ({ ...a, [src]: img.naturalWidth / img.naturalHeight }));
      img.src = src;
    });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return srcs.map((src) => aspects[src] ?? 1);
}

/** Size of the box the products sit in. */
function useBoxSize() {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 660, h: 600 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}

const PILL_SPACE = 44; // model pill under each picture, plus its gap

/**
 * Side by side or stacked: whichever shows the pictures larger. Wide packs
 * (12.8V, 25.6V) stack one above the other; tall racks stand side by side.
 */
function chooseVertical(aspects, { w, h }, gap) {
  const n = aspects.length;
  if (n < 2) return false;
  const area = (cellW, cellH) => aspects.reduce((sum, a) => {
    const width = Math.min(cellW, Math.max(cellH, 0) * a);
    return sum + (width * width) / a;
  }, 0);
  const row = area((w - gap * (n - 1)) / n, h - PILL_SPACE);
  const column = area(w, (h - gap * (n - 1)) / n - PILL_SPACE);
  return column > row;
}

function ModelPill({ product, navy, yellow }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 5px 4px 10px', borderRadius: 999, background: '#FFFFFF', border: '1px solid #C9D6E5', boxShadow: '0 6px 14px -10px rgba(8,43,80,0.45)', color: navy, whiteSpace: 'nowrap' }}>
      <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800 }}>{product.label || product.capacity}</span>
      <span style={{ padding: '1px 6px', borderRadius: 999, background: yellow, color: navy, fontSize: 8, fontWeight: 800, letterSpacing: '0.04em' }}>{product.id}</span>
    </div>
  );
}

/** One model: its picture, centred and as large as its cell allows, with its pill underneath. */
function HeroProduct({ product, src, settings, scale, maxWidth }) {
  const { navy, yellow } = settings.colors;
  const s = Math.min(1, scale * ((product.imageScale ?? 100) / 100));
  return (
    <div style={{ flex: 1, minWidth: 0, minHeight: 0, maxWidth, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div style={{ flex: 1, minHeight: 0, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: `${s * 100}%`, height: `${s * 100}%` }}>
          {src ? <ReflectedImage src={src} alt={product.name} reflection={0} /> : <BatteryImage product={product} settings={settings} />}
        </div>
      </div>
      <ModelPill product={product} navy={navy} yellow={yellow} />
    </div>
  );
}

/** First page of a series: the product stage across the whole page; the specifications follow on the next pages. */
export default function TechnicalPage({ page, products, settings, pageNo, totalPages }) {
  const { navy, yellow } = settings.colors;
  const n = products.length;
  const { lead, rest } = splitTitle(page);
  const stats = [
    { label: 'Capacity', value: capacityRange(products) },
  ];
  const gap = Math.max(14, 40 - n * 6);
  const { resolve } = useImages();
  // a series can name its own render, e.g. the rack mounted tower for 672V
  const seriesImage = (page.assets ?? []).map(bundledShape).find(Boolean);
  // an uploaded image wins; then the series render (page.assets); then the bundled default
  // models sharing one picture are shown once, captioned with all of them
  const items = mergeSameImage(products.map((p) => ({ product: p, src: resolve(p.image) || seriesImage || bundledBatteryImage(p.id) })));
  const srcs = items.map((it) => it.src);
  const aspects = useAspects(srcs);
  const [boxRef, box] = useBoxSize();
  const vertical = chooseVertical(aspects, box, gap);
  const maxWidth = vertical ? undefined : n === 1 ? 460 : undefined;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader
        settings={settings}
        label={pageSubtitle(page, settings)}
        badge={settings.showPageNumbers ? padNo(pageNo) : null}
        badgeTotal={totalPages ? padNo(totalPages) : null}
      />

      <CenterTitle settings={settings} />

      {/* ---------- HERO STAGE ---------- */}
      <section
        style={{
          position: 'relative', margin: '0 36px 24px', flex: 1, minHeight: 240, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF',
          background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', top: -120, left: 260, width: 70, height: 600, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}30 0%, ${yellow}00 70%)` }} aria-hidden />

        {/* heading + stats, across the top */}
        <div style={{ position: 'absolute', left: 28, right: 28, top: 22, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
          <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Series {padNo(page.pageNumber - 1)}</div>
          {lead && (
            <div style={{ marginTop: 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 56, lineHeight: 0.95, letterSpacing: '-0.03em', color: yellow }}>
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
          <div ref={boxRef} style={{ position: 'absolute', left: 28, right: 28, top: 190, bottom: 24, display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'stretch', justifyContent: 'center', gap }}>
            {items.map(({ product: p, src }) => (
              <HeroProduct key={p.id} product={p} src={src} settings={settings} maxWidth={maxWidth} scale={(page.imageScale ?? 100) / 100} />
            ))}
          </div>
        )}
      </section>


      <PageFooter settings={settings} />
    </div>
  );
}

/** Centred section title over a product picture page: ── TECHNICAL SPECIFICATIONS ── */
export function CenterTitle({ settings, children = 'Technical Specifications' }) {
  return <SectionTitle settings={settings} title={children} style={{ margin: '0 36px 14px' }} />;
}

/** "Technical specifications" heading with the part marker. */
export function SpecHeading({ settings, part }) {
  return <SectionTitle settings={settings} title="Technical Specifications" note={part ? `Part ${part} / ${SERIES_SHEETS}` : null} style={{ marginBottom: 12 }} />;
}
