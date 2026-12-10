import BatteryImage from '../BatteryImage';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage } from '../../utils/assets';
import { buildSheets, getPageProducts, padNo, pageTitle, parseNumber } from '../../utils/catalogRenderer';
import { capacityRange } from './TechnicalPage';
import { PageFooter, PageHeader } from './PageChrome';
import { PerspectiveFloor } from './Scene3D';

/** The series' largest model, used as its thumbnail. */
function Thumb({ products, settings }) {
  const { resolve } = useImages();
  const hero = [...products].sort((a, b) => parseNumber(b.capacity) - parseNumber(a.capacity))[0];
  if (!hero) return null;
  const src = resolve(hero.image) || bundledBatteryImage(hero.id);
  return src ? (
    <img src={src} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 6px 6px rgba(0,0,0,0.45))' }} />
  ) : (
    <BatteryImage product={hero} settings={settings} valign="center" />
  );
}

/** Contents page: every series with its page number, plus a model matrix. */
export default function IndexPage({ pages, products, settings }) {
  const { navy, yellow } = settings.colors;
  const series = [...pages].sort((a, b) => a.pageNumber - b.pageNumber).map((page) => ({ page, list: getPageProducts(products, page.pageNumber) }));
  const modelCount = series.reduce((n, s) => n + s.list.length, 0);
  const capacities = [...new Set(series.flatMap((s) => s.list.map((p) => p.capacity)))].sort((a, b) => parseNumber(a) - parseNumber(b));
  const rule = '1px solid #EDF1F6';
  const sheets = buildSheets(pages);
  const pagesOf = (pageNumber) => sheets.filter((s) => s.kind === 'series' && s.pageNumber === pageNumber).map((s) => s.no);

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label={settings.catalogSubtitle} badge="Contents" />

      {/* ---------- HEADING ---------- */}
      <section
        style={{
          position: 'relative', margin: '0 36px', height: 150, flexShrink: 0, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF',
          background: `radial-gradient(110% 120% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', right: -6, top: -22, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.08)' }} aria-hidden>
          INDEX
        </div>
        <PerspectiveFloor height={44} cell={30} glow={yellow} />
        <div style={{ position: 'relative', padding: '26px 30px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
            {series.length} Series · {modelCount} Models
          </div>
          <div style={{ marginTop: 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 50, lineHeight: 1, letterSpacing: '-0.03em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
            Contents
          </div>
        </div>
      </section>

      {/* ---------- SERIES LIST ---------- */}
      <section style={{ margin: '20px 36px 0', flexShrink: 0, borderRadius: 14, overflow: 'hidden', background: '#FFFFFF', border: '1px solid #E3EAF3', boxShadow: '0 16px 30px -22px rgba(8,43,80,0.5)' }}>
        {series.map(({ page, list }, i) => {
          const no = padNo(page.pageNumber - 1);
          const nums = pagesOf(page.pageNumber);
          const range = nums.length > 1 ? `${padNo(nums[0])}–${padNo(nums[nums.length - 1])}` : padNo(nums[0] ?? 0);
          const title = pageTitle(page);
          const rest = page.voltage && title.includes(page.voltage) ? title.replace(page.voltage, '').trim() : title;
          return (
            <div key={page.pageNumber} style={{ display: 'flex', alignItems: 'center', gap: 16, height: 61, padding: '0 18px', borderTop: i ? rule : 'none', background: i % 2 ? '#FAFCFE' : '#FFFFFF' }}>
              <span style={{ width: 30, fontFamily: 'Montserrat, sans-serif', fontSize: 20, fontWeight: 800, color: 'transparent', WebkitTextStroke: `1.2px ${navy}`, opacity: 0.45 }}>{no}</span>
              <div style={{ width: 66, height: 40, borderRadius: 9, background: `linear-gradient(145deg, #1F4A7C 0%, ${navy} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px 6px', flexShrink: 0, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2)' }}>
                <Thumb products={list} settings={settings} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 15, fontWeight: 800, color: navy, whiteSpace: 'nowrap' }}>
                  {page.voltage && title.includes(page.voltage) && <span style={{ color: '#E5A600' }}>{page.voltage} </span>}
                  {rest}
                </div>
                <div style={{ marginTop: 2, fontSize: 10, fontWeight: 600, color: '#8592A3', letterSpacing: '0.04em' }}>
                  {list.length} {list.length === 1 ? 'model' : 'models'} · {capacityRange(list)}
                </div>
              </div>
              <div style={{ flex: 1, alignSelf: 'center', height: 0, borderBottom: '1.5px dotted #C9D3E0', margin: '0 4px' }} />
              <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', color: '#8592A3' }}>PAGES</span>
              <span style={{ minWidth: 58, textAlign: 'center', padding: '4px 8px', borderRadius: 8, background: navy, color: yellow, fontFamily: 'Montserrat, sans-serif', fontSize: 12.5, fontWeight: 800, whiteSpace: 'nowrap' }}>{range}</span>
            </div>
          );
        })}
      </section>

      {/* ---------- MODEL MATRIX ---------- */}
      <section style={{ margin: '20px 36px 0', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>Model Overview</h2>
          <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
          <span style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8592A3' }}>Voltage × capacity</span>
        </div>
        <div style={{ borderRadius: 14, overflow: 'hidden', background: '#FFFFFF', border: '1px solid #E3EAF3', boxShadow: '0 16px 30px -22px rgba(8,43,80,0.5)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontSize: 11 }}>
            <thead>
              <tr style={{ background: '#F5F8FC' }}>
                <th style={{ height: 30, padding: '0 14px', textAlign: 'left', fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8592A3', borderBottom: `2px solid ${yellow}` }}>Series</th>
                {capacities.map((c) => (
                  <th key={c} style={{ height: 30, textAlign: 'center', fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800, color: navy, borderBottom: `2px solid ${yellow}`, borderLeft: rule }}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {series.map(({ page, list }, i) => (
                <tr key={page.pageNumber} style={{ background: i % 2 ? '#FAFCFE' : '#FFFFFF' }}>
                  <td style={{ height: 27, padding: '0 14px', fontWeight: 700, color: navy, borderTop: i ? rule : 'none' }}>{page.voltage}</td>
                  {capacities.map((c) => {
                    const model = list.find((p) => p.capacity === c);
                    return (
                      <td key={c} style={{ textAlign: 'center', borderTop: i ? rule : 'none', borderLeft: rule }}>
                        {model ? (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 9, fontWeight: 700, color: '#4A5D73', letterSpacing: '0.04em' }}>
                            <span style={{ width: 8, height: 8, borderRadius: 99, background: yellow, boxShadow: '0 0 0 3px rgba(255,185,0,0.2)' }} />
                            {model.id}
                          </span>
                        ) : (
                          <span style={{ color: '#C9D3E0' }}>—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PageFooter settings={settings} />
    </div>
  );
}
