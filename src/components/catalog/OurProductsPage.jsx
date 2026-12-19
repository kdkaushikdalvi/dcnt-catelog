import { BatteryCharging } from 'lucide-react';
import { useImages } from '../../context/ImageContext';
import { getPageProducts, hasOwnPage, isSinglePage, mergeSameImage, pageTitle, parseNumber } from '../../utils/catalogRenderer';
import { bundledBatteryImage, bundledShape } from '../../utils/assets';
import { PageFooter, PageHeader, SectionTitle } from './PageChrome';

const isHighVoltage = (page) => !isSinglePage(page) && parseNumber(page.voltage) >= 100;

const PARTS = {
  1: { label: 'Low Voltage Series', blurb: 'Lithium-ion battery packs for residential, telecom and small commercial storage.' },
  2: { label: 'High Voltage Series', blurb: 'High voltage battery systems for larger commercial and industrial applications.' },
};

/**
 * Picture by mounting type, per the product mounting list: 48V / 51.2V models
 * are wall mounted (their wall / rack renders come from their own IDs), and
 * every high voltage model (240V and up) is rack mounted, so it shows the
 * rack mounted tower instead of a generic pack.
 */
const RACK_MOUNTED_IMAGE = bundledShape('BLD-STACK');
// a render made for the exact model (e.g. BLD-480-314.png, the 10-module rack) wins
const modelImage = (model) => bundledShape(model.id) || (parseNumber(model.voltage) >= 100 && RACK_MOUNTED_IMAGE) || bundledBatteryImage(model.id);

/** Short caption prefix for wall mount / rack models shown inside their voltage series. */
const mountLabel = (page) => (page.wallMount ? 'Wall Mount' : 'Rack');

/**
 * A series' models, plus any wall mount / rack models of the same voltage,
 * so those categories appear inside their battery series rather than as rows of their own.
 */
function seriesModels(pages, products, page) {
  const voltage = parseNumber(page.voltage);
  const extras = pages
    .filter((p) => isSinglePage(p) && !hasOwnPage(p)) // rack mounted batteries and cabinets have a page of their own
    .sort((a, b) => a.pageNumber - b.pageNumber)
    .flatMap((single) => getPageProducts(products, single.pageNumber)
      .filter((model) => parseNumber(model.voltage) === voltage)
      .map((model) => ({ ...model, label: `${mountLabel(single)} ${model.capacity}` })));
  // overview-only series (48V, 51.2V) show just their wall mount and rack models
  const own = page.overviewOnly ? [] : getPageProducts(products, page.pageNumber);
  return [...own, ...extras];
}

/** One series: its title, then its models as large as the space allows. */
function SeriesBlock({ page, models, settings, eyebrow, titleSize = 26 }) {
  const { navy, yellow } = settings.colors;
  const { resolve } = useImages();
  // models sharing one picture are shown once, captioned with all of them
  const items = mergeSameImage(models.map((model) => ({ product: model, src: resolve(model.image) || modelImage(model) })));
  const n = items.length;
  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <div style={{ width: 38, height: 38, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 11, color: yellow, background: navy }}>
          <BatteryCharging size={21} strokeWidth={2.1} />
        </div>
        <div>
          <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.18em', color: '#B87800' }}>{eyebrow}</div>
          <h2 style={{ margin: '3px 0 0', fontFamily: 'Montserrat, sans-serif', fontSize: titleSize, lineHeight: 1.1, fontWeight: 800, color: navy }}>{pageTitle(page)}</h2>
        </div>
      </div>
      <section style={{ marginTop: 14, flex: 1, minHeight: 0, display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: n > 2 ? 18 : 36 }}>
        {n === 0 && <div style={{ alignSelf: 'center', color: '#8592A3', fontStyle: 'italic', fontSize: 13 }}>No active products in this series.</div>}
        {items.map(({ product: model, src: image }) => {
          return (
            <figure key={model.id} style={{ flex: 1, minWidth: 0, maxWidth: n === 1 ? 420 : undefined, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              {/* the picture is centred in its space and grows evenly up and down; captions stay in one row */}
              {image && <img src={image} alt={model.name} style={{ flex: 1, minHeight: 0, width: '100%', objectFit: 'contain', objectPosition: 'center center', filter: 'drop-shadow(0 10px 12px rgba(8,43,80,0.22)) var(--photo-filter, opacity(1))' }} />}
              <figcaption style={{ maxWidth: '100%', overflow: 'hidden', padding: '5px 12px', borderRadius: 7, background: '#FFF5D9', color: '#7D5700', fontSize: 12, lineHeight: 1.2, fontWeight: 800, textAlign: 'center', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{model.label || model.capacity}</figcaption>
            </figure>
          );
        })}
      </section>
    </div>
  );
}

/**
 * Product overview: one page per battery series, so the renders show large;
 * series that share an `ourProductsGroup` (12.8V and 25.6V) share a page.
 */
export default function OurProductsPage({ pages, products, settings, pageNumbers = [] }) {
  const group = pageNumbers.map((no) => pages.find((p) => p.pageNumber === no)).filter(Boolean);
  if (!group.length) return null;
  const { label } = isHighVoltage(group[0]) ? PARTS[2] : PARTS[1];
  const several = group.length > 1;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Battery Energy Storage" badge="Our Products" />

      {/* centred section title, same style as "Technical Specifications" */}
      <SectionTitle settings={settings} as="h1" title="Our Products" note={label} style={{ margin: '0 36px' }} />

      <div style={{ margin: '20px 36px 24px', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {group.map((page, i) => (
          <div key={page.pageNumber} style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: i ? 18 : 0, borderTop: i ? '1px solid #D9E4EF' : 'none' }}>
            <SeriesBlock
              page={page}
              models={seriesModels(pages, products, page)}
              settings={settings}
              eyebrow={`SERIES ${String(page.pageNumber).padStart(2, '0')}`}
              titleSize={several ? 22 : 26}
            />
          </div>
        ))}
      </div>

      <PageFooter settings={settings} />
    </div>
  );
}
