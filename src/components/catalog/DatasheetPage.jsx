import { FileCheck2 } from 'lucide-react';
import SpecificationTable from '../SpecificationTable';
import { DATASHEET_FIELDS, SERIES_SHEETS, SPEC_SECTIONS, padNo, pageSubtitle, pageTitle } from '../../utils/catalogRenderer';
import { SpecHeading } from './TechnicalPage';
import { PageFooter, PageHeader } from './PageChrome';

/** Follow-on page of a series: its datasheet sections; the last part adds datasheet control. */
export default function DatasheetPage({ page, products, settings, part, pageNo, totalPages }) {
  const { navy, yellow } = settings.colors;
  const sections = SPEC_SECTIONS.filter((s) => s.sheet === part);
  const lastPart = part === SERIES_SHEETS;
  const rowCount = sections.reduce((n, s) => n + s.fields.length, 0);
  // spread the rows over the page when a part has fewer of them
  const rowHeight = Math.min(34, Math.max(24, Math.floor((lastPart ? 640 : 690) / Math.max(rowCount, 1))));
  const title = pageTitle(page);
  const rest = page.voltage && title.includes(page.voltage) ? title.replace(page.voltage, '').trim() : title;
  const sheet = page.datasheet ?? {};
  const missingText = settings.missingValueText || 'Not Specified';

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
      {products.length > 0 ? (
        <section style={{ margin: '14px 36px 0', flexShrink: 0 }}>
          <SpecHeading navy={navy} part={part} />
          <SpecificationTable products={products} settings={settings} sections={sections} rowHeight={rowHeight} />
        </section>
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8592A3', fontStyle: 'italic', fontSize: 14 }}>
          No active products are assigned to this series.
        </div>
      )}

      {/* datasheet control */}
      {lastPart && (
      <section style={{ margin: '12px 36px 0', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 14, padding: '9px 14px', borderRadius: 12, background: '#FFFFFF', border: '1px solid #E1E8F1' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 9, fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: navy, whiteSpace: 'nowrap' }}>
          <FileCheck2 size={14} color="#B57A00" strokeWidth={2.3} /> Datasheet control
        </span>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: `repeat(${DATASHEET_FIELDS.length}, 1fr)`, gap: 10 }}>
          {DATASHEET_FIELDS.map((f) => {
            const v = String(sheet[f.key] ?? '').trim();
            return (
              <div key={f.key} style={{ borderLeft: '1px solid #EEF2F7', paddingLeft: 10, minWidth: 0 }}>
                <div style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8592A3' }}>{f.label}</div>
                <div style={{ marginTop: 2, fontSize: 10, fontWeight: v ? 700 : 500, fontStyle: v ? 'normal' : 'italic', color: v ? navy : '#9AA6B6', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {v || missingText}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      )}

      <div style={{ flex: 1 }} />
      <PageFooter settings={settings} />
    </div>
  );
}
