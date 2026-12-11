import { BatteryCharging } from 'lucide-react';
import { useImages } from '../../context/ImageContext';
import { getPageProducts, pageTitle } from '../../utils/catalogRenderer';
import { bundledBatteryImage } from '../../utils/assets';
import { PageFooter, PageHeader } from './PageChrome';

export default function OurProductsPage({ pages, products, settings }) {
  const { navy, yellow } = settings.colors;
  const { resolve } = useImages();
  const series = [...pages]
    .sort((a, b) => a.pageNumber - b.pageNumber)
    .map((page) => ({ page, title: pageTitle(page), models: getPageProducts(products, page.pageNumber) }));

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Battery Energy Storage" badge="Our Products" />

      <section style={{ position: 'relative', margin: '0 36px', minHeight: 175, flexShrink: 0, display: 'flex', alignItems: 'center', overflow: 'hidden', borderRadius: 20, padding: '24px 30px', color: '#FFFFFF', background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`, boxShadow: '0 26px 42px -26px rgba(8,43,80,0.6)' }}>
        <div style={{ position: 'relative', maxWidth: 520 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: yellow }}>Belding Energy Storage</div>
          <h1 style={{ margin: '7px 0 0', fontFamily: 'Montserrat, sans-serif', fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: '#FFFFFF' }}>Our Products</h1>
          <p style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.8)' }}>Lithium-ion battery systems across multiple voltage and capacity ranges.</p>
          <div style={{ display: 'inline-flex', marginTop: 10, padding: '5px 9px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: yellow, fontSize: 8.5, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Wall Mount Energy Storage</div>
        </div>
      </section>

      <section style={{ margin: '18px 36px 0', flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: `repeat(${Math.ceil(series.length / 2)}, 1fr)`, gap: 12 }}>
        {series.map(({ page, title, models }) => (
          <article key={page.pageNumber} style={{ minWidth: 0, display: 'flex', flexDirection: 'column', padding: '10px 12px 8px', borderRadius: 15, background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: '0 14px 26px -20px rgba(8,43,80,0.5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
              <div style={{ width: 25, height: 25, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 8, color: yellow, background: navy }}>
                <BatteryCharging size={14} strokeWidth={2.1} />
              </div>
              <h2 style={{ flex: 1, minWidth: 0, margin: 0, fontFamily: 'Montserrat, sans-serif', fontSize: 15, lineHeight: 1.1, fontWeight: 800, color: navy }}>{title}</h2>
              <span style={{ flexShrink: 0, fontSize: 8, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7B899A' }}>{models.length} {models.length === 1 ? 'model' : 'models'}</span>
            </div>
            <div style={{ flex: 1, minHeight: 0, marginTop: 5, display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 5 }}>
              {models.map((model) => {
                const image = resolve(model.image) || bundledBatteryImage(model.id);
                return (
                  <figure key={model.id} style={{ flex: 1, minWidth: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
                    {image && <img src={image} alt={model.name} style={{ flex: 1, minHeight: 0, width: '100%', maxHeight: 82, objectFit: 'contain', filter: 'drop-shadow(0 4px 5px rgba(8,43,80,0.2))' }} />}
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
