import { BatteryCharging } from 'lucide-react';
import { useImages } from '../../context/ImageContext';
import { getPageProducts, isSinglePage, pageTitle, parseNumber } from '../../utils/catalogRenderer';
import { bundledBatteryImage } from '../../utils/assets';
import { PageFooter, PageHeader } from './PageChrome';

/** Split the product directory into three readable groups. */
const isLowVoltage = (page) => !isSinglePage(page) && parseNumber(page.voltage) < 100;
const isMidVoltage = (page) => !isSinglePage(page) && parseNumber(page.voltage) >= 100 && parseNumber(page.voltage) < 500;

const PARTS = {
  1: { label: 'Low Voltage Series', blurb: 'Lithium-ion battery packs for residential, telecom and small commercial storage.', match: isLowVoltage },
  2: { label: 'High Voltage Series', blurb: 'High voltage battery systems for larger commercial and industrial applications.', match: isMidVoltage },
  3: { label: 'Ultra High Voltage Series', blurb: 'Specialized high-voltage battery strings.', match: (page) => !isSinglePage(page) && !isLowVoltage(page) && !isMidVoltage(page) },
};

/** Short caption prefix for wall mount / rack models shown inside their voltage series. */
const mountLabel = (page) => (page.wallMount ? 'Wall Mount' : 'Rack');

/**
 * A series' models, plus any wall mount / rack models of the same voltage,
 * so those categories appear inside their battery series rather than as rows of their own.
 */
function seriesModels(pages, products, page) {
  const voltage = parseNumber(page.voltage);
  const extras = pages
    .filter(isSinglePage)
    .sort((a, b) => a.pageNumber - b.pageNumber)
    .flatMap((single) => getPageProducts(products, single.pageNumber)
      .filter((model) => parseNumber(model.voltage) === voltage)
      .map((model) => ({ ...model, label: `${mountLabel(single)} ${model.capacity}` })));
  // overview-only series (48V, 51.2V) show just their wall mount and rack models
  const own = page.overviewOnly ? [] : getPageProducts(products, page.pageNumber);
  return [...own, ...extras];
}

/** Product overview, split over two pages by content (see PARTS). */
export default function OurProductsPage({ pages, products, settings, part = 1 }) {
  const { navy, yellow } = settings.colors;
  const { resolve } = useImages();
  const { label, blurb, match } = PARTS[part] ?? PARTS[1];
  const series = [...pages]
    .filter(match)
    .sort((a, b) => a.pageNumber - b.pageNumber)
    .map((page) => ({ page, title: pageTitle(page), models: seriesModels(pages, products, page) }));

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Battery Energy Storage" badge="Our Products" />

      {/* the "Our Products" header box only opens the first page */}
      {part === 1 ? (
        <section style={{ position: 'relative', margin: '0 36px', minHeight: 150, flexShrink: 0, display: 'flex', alignItems: 'center', overflow: 'hidden', padding: '20px 0 24px', color: navy, borderBottom: `4px solid ${yellow}` }}>
          <div style={{ position: 'relative', maxWidth: 520 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: yellow }}>Belding Energy Storage</div>
            <h1 style={{ margin: '7px 0 0', fontFamily: 'Montserrat, sans-serif', fontSize: 36, fontWeight: 800, lineHeight: 1.1, color: navy }}>Our Products</h1>
            <p style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.5, color: '#52657A' }}>{blurb}</p>
            <div style={{ display: 'inline-flex', marginTop: 10, padding: '4px 0', color: '#B87800', fontSize: 8.5, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>{label}</div>
          </div>
        </section>
      ) : (
        <div style={{ margin: '4px 36px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#B57A00', whiteSpace: 'nowrap' }}>{label}</span>
          <div style={{ flex: 1, height: 1, background: '#E1E8F1' }} />
        </div>
      )}

      <section style={{ margin: '14px 36px 0', flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1fr', gridTemplateRows: `repeat(${series.length}, 1fr)`, gap: 0 }}>
        {series.map(({ page, title, models }) => (
          <article key={page.pageNumber} style={{ minWidth: 0, display: 'grid', gridTemplateColumns: '210px 1fr', alignItems: 'center', gap: 18, padding: '10px 0', borderBottom: '1px solid #D9E4EF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
              <div style={{ width: 25, height: 25, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 8, color: yellow, background: navy }}>
                <BatteryCharging size={14} strokeWidth={2.1} />
              </div>
              <div>
                <div style={{ fontSize: 8, fontWeight: 800, letterSpacing: '0.16em', color: '#B87800' }}>SERIES {String(page.pageNumber).padStart(2, '0')}</div>
                <h2 style={{ margin: '3px 0 0', fontFamily: 'Montserrat, sans-serif', fontSize: 15, lineHeight: 1.1, fontWeight: 800, color: navy }}>{title}</h2>
              </div>
            </div>
            <div style={{ minHeight: 0, display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 10 }}>
              {models.map((model) => {
                const image = resolve(model.image) || bundledBatteryImage(model.id);
                return (
                  <figure key={model.id} style={{ flex: 1, minWidth: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
                    {image && <img src={image} alt={model.name} style={{ flex: 1, minHeight: 0, width: '100%', maxHeight: 150, objectFit: 'contain', filter: 'drop-shadow(0 4px 5px rgba(8,43,80,0.2))' }} />}
                    <figcaption style={{ maxWidth: '100%', overflow: 'hidden', padding: '2px 5px', borderRadius: 5, background: '#FFF5D9', color: '#7D5700', fontSize: 8, lineHeight: 1.2, fontWeight: 700, textAlign: 'center', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{model.label || model.capacity}</figcaption>
                  </figure>
                );
              })}
            </div>
          </article>
        ))}
      </section>

      <PageFooter settings={settings} />
    </div>
  );
}
