import { buildSheets, getPageProducts, padNo, pageTitle } from '../../utils/catalogRenderer';
import { capacityRange } from './TechnicalPage';
import { PageFooter, PageHeader } from './PageChrome';
import { PerspectiveFloor } from './Scene3D';

/** Contents page: every series with its page range. */
export default function IndexPage({ pages, products, settings }) {
  const { navy, yellow } = settings.colors;
  const series = [...pages].sort((a, b) => a.pageNumber - b.pageNumber).map((page) => ({ page, list: getPageProducts(products, page.pageNumber) }));
  const modelCount = series.reduce((n, s) => n + s.list.length, 0);
  const rule = '1px solid #EDF1F6';
  const sheets = buildSheets(pages);
  const pagesOf = (pageNumber) => sheets.filter((s) => (s.kind === 'series' || s.kind === 'wall-mount') && s.pageNumber === pageNumber).map((s) => s.no);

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
      <section style={{ margin: '20px 36px 0', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', borderRadius: 14, overflow: 'hidden', background: '#FFFFFF', border: '1px solid #E3EAF3', boxShadow: '0 16px 30px -22px rgba(8,43,80,0.5)' }}>
        {series.map(({ page, list }, i) => {
          const no = padNo(page.pageNumber - 1);
          const nums = pagesOf(page.pageNumber);
          const range = nums.length > 1 ? `${padNo(nums[0])}–${padNo(nums[nums.length - 1])}` : padNo(nums[0] ?? 0);
          const title = pageTitle(page);
          const rest = page.voltage && title.includes(page.voltage) ? title.replace(page.voltage, '').trim() : title;
          return (
            <div key={page.pageNumber} style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minHeight: 61, padding: '0 18px', borderTop: i ? rule : 'none', background: i % 2 ? '#FAFCFE' : '#FFFFFF' }}>
              <span style={{ width: 48, height: 48, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 13, background: `linear-gradient(145deg, #12457A 0%, ${navy} 72%, #05203D 100%)`, color: yellow, fontFamily: 'Montserrat, sans-serif', fontSize: 21, lineHeight: 1, fontWeight: 900, letterSpacing: '-0.04em', boxShadow: '0 8px 16px -9px rgba(8,43,80,0.75), inset 0 1px 0 rgba(255,255,255,0.22)' }}>{no}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 22, fontWeight: 800, color: navy, whiteSpace: 'nowrap' }}>
                  {page.voltage && title.includes(page.voltage) && <span style={{ color: '#E5A600' }}>{page.voltage} </span>}
                  {rest}
                </div>
                <div style={{ marginTop: 4, fontSize: 14, fontWeight: 600, color: '#6B7A8F', letterSpacing: '0.02em' }}>
                  {list.length} {list.length === 1 ? 'model' : 'models'} · {capacityRange(list)}
                </div>
              </div>
              <div style={{ flex: 1, alignSelf: 'center', height: 0, borderBottom: '1.5px dotted #C9D3E0', margin: '0 4px' }} />
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.2em', color: '#8592A3' }}>PAGES</span>
              <span style={{ width: 84, textAlign: 'center', padding: '6px 0', borderRadius: 9, background: navy, color: yellow, fontFamily: 'Montserrat, sans-serif', fontSize: 17, fontWeight: 800, whiteSpace: 'nowrap' }}>{range}</span>
            </div>
          );
        })}
      </section>

      <PageFooter settings={settings} />
    </div>
  );
}
