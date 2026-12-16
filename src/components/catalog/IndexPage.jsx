import { buildSheets, getPageProducts, hasOwnPage, hasSeriesSheets, padNo, pageTitle } from '../../utils/catalogRenderer';
import { capacityRange } from './TechnicalPage';
import { PageFooter, PageHeader } from './PageChrome';

/** Contents page: every series with its page range. */
export default function IndexPage({ pages, products, settings }) {
  const sheets = buildSheets(pages, products);
  const pagesOf = (pageNumber) => sheets.filter((s) => (s.kind === 'series' || s.kind === 'wall-mount') && s.pageNumber === pageNumber).map((s) => s.no);
  // series left out of the catalog (no active models) are left out of Contents too
  const series = [...pages].filter((p) => (hasSeriesSheets(p) || hasOwnPage(p)) && pagesOf(p.pageNumber).length).sort((a, b) => a.pageNumber - b.pageNumber).map((page) => ({ page, list: getPageProducts(products, page.pageNumber) }));

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: '#FFFFFF', color: '#111111' }}>
      <PageHeader settings={settings} label={settings.catalogSubtitle} badge="Contents" />

      {/* contents block, centred with equal space above and below */}
      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 72px' }}>
        <div style={{ width: '100%', maxWidth: 560 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: '-0.02em' }}>Contents</div>
            <div style={{ width: 48, height: 2, background: '#111111', margin: '22px auto 30px' }} />
          </div>

          {series.map(({ page, list }, i) => {
            const no = padNo(page.pageNumber - 1);
            const nums = pagesOf(page.pageNumber);
            const range = nums.length > 1 ? `${padNo(nums[0])}–${padNo(nums[nums.length - 1])}` : padNo(nums[0] ?? 0);
            return (
              <div key={page.pageNumber} style={{ display: 'flex', alignItems: 'baseline', gap: 14, padding: '13px 0', borderTop: i ? '1px solid #E5E5E5' : 'none', borderBottom: i === series.length - 1 ? '1px solid #E5E5E5' : 'none' }}>
                <span style={{ width: 26, flexShrink: 0, fontFamily: 'Montserrat, sans-serif', fontSize: 13, fontWeight: 700, color: '#999999' }}>{no}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 17, fontWeight: 700, whiteSpace: 'nowrap' }}>{pageTitle(page)}</div>
                  {list.length > 0 && (
                    <div style={{ marginTop: 3, fontSize: 11.5, color: '#666666' }}>
                      {capacityRange(list)}
                    </div>
                  )}
                </div>
                <div style={{ flex: 1, borderBottom: '1px dotted #BBBBBB', margin: '0 4px' }} />
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap' }}>{range}</span>
              </div>
            );
          })}
        </div>
      </main>

      <PageFooter settings={settings} />
    </div>
  );
}
