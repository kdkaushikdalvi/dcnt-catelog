import SpecificationTable from '../SpecificationTable';
import { SPEC_SECTIONS, isSpecMissing, padNo, pageSubtitle, pageTitle } from '../../utils/catalogRenderer';
import { SpecHeading } from './TechnicalPage';
import { PageFooter, PageHeader } from './PageChrome';

/** Follow-on page of a series: its datasheet sections. */
export default function DatasheetPage({ page, products, settings, part, pageNo, totalPages, hideEmpty = false }) {
  const { navy, yellow } = settings.colors;
  // with hideEmpty, only rows at least one model has filled in (sections left empty are dropped)
  const sections = SPEC_SECTIONS.filter((s) => s.sheet === part)
    .map((s) => (hideEmpty ? { ...s, fields: s.fields.filter((f) => products.some((p) => !isSpecMissing(p, f.key))) } : s))
    .filter((s) => s.fields.length > 0);
  // many models (e.g. five rack mounted systems): narrow columns, so a tighter header
  const compact = products.length > 3;
  const rowCount = sections.reduce((n, s) => n + s.fields.length, 0);
  // spread the rows over the page when a part has fewer of them
  const rowHeight = Math.min(34, Math.max(24, Math.floor(690 / Math.max(rowCount, 1))));
  const title = pageTitle(page);
  const rest = page.voltage && title.includes(page.voltage) ? title.replace(page.voltage, '').trim() : title;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader
        settings={settings}
        label={pageSubtitle(page, settings)}
        badge={settings.showPageNumbers ? padNo(pageNo) : null}
        badgeTotal={totalPages ? padNo(totalPages) : null}
      />

      {/* series strip */}
      <section
        style={{
          position: 'relative', margin: '0 36px', height: 50, flexShrink: 0, borderRadius: 14, overflow: 'hidden', color: '#FFFFFF',
          display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px',
          background: `linear-gradient(135deg, #1A4E86 0%, ${navy} 55%, #041A33 100%)`,
          boxShadow: '0 18px 30px -20px rgba(8,43,80,0.6), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: yellow }} />
        {page.voltage && title.includes(page.voltage) && (
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 22, fontWeight: 800, color: yellow, letterSpacing: '-0.02em' }}>{page.voltage}</span>
        )}
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 700 }}>{rest}</span>
        <span style={{ marginLeft: 'auto', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}>
          Detailed specifications
        </span>
      </section>

      {/* specifications (part 2) */}
      {products.length > 0 && sections.length > 0 ? (
        <section style={{ margin: '14px 36px 16px', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <SpecHeading settings={settings} part={part} />
          {/* the table stretches to the footer, so short parts use the whole page */}
          <div style={{ flex: 1, minHeight: 0 }}>
            <SpecificationTable products={products} settings={settings} sections={sections} rowHeight={rowHeight} fill compact={compact} fontSize={compact ? 12 : 13} firstColWidth={compact ? 34 : 44} />
          </div>
        </section>
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8592A3', fontStyle: 'italic', fontSize: 14 }}>
          {products.length ? 'No specifications listed for this part yet.' : 'No active products are assigned to this series.'}
        </div>
      )}

      <PageFooter settings={settings} />
    </div>
  );
}
