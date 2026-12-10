import BeldingLogo from '../BeldingLogo';
import SpecificationTable from '../SpecificationTable';
import { getIcon } from '../../utils/icons';
import { layoutFor, padPageNumber, pageSubtitle, pageTitle } from '../../utils/catalogRenderer';

function CornerDecoration({ navy, yellow }) {
  return (
    <svg width="290" height="150" viewBox="0 0 290 150" style={{ position: 'absolute', top: 0, right: 0 }} aria-hidden>
      <polygon points="130,0 290,0 290,118" fill={navy} />
      <polygon points="88,0 118,0 290,128 290,150" fill={yellow} />
      <polygon points="200,0 290,0 290,62" fill="rgba(255,255,255,0.08)" />
    </svg>
  );
}

function Title({ text, voltage, navy, yellow }) {
  const idx = voltage ? text.indexOf(voltage) : -1;
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: yellow }}>{voltage}</span>
      {text.slice(idx + voltage.length)}
    </>
  );
}

/** One technical specification page (printed as pages 01–08). */
export default function TechnicalPage({ page, products, settings }) {
  const { navy, yellow } = settings.colors;
  const n = products.length;
  const layout = layoutFor(n);

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* ---------- HEADER ---------- */}
      <header style={{ position: 'relative', padding: '34px 42px 0', flexShrink: 0 }}>
        <CornerDecoration navy={navy} yellow={yellow} />
        <BeldingLogo settings={settings} height={44} />
        <h1 style={{ margin: '30px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 38, lineHeight: 1.08, color: navy, letterSpacing: '-0.01em', maxWidth: 560 }}>
          <Title text={pageTitle(page)} voltage={page.voltage} navy={navy} yellow={yellow} />
        </h1>
        <p style={{ margin: '8px 0 0', fontSize: 14.5, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#4A5D73' }}>
          {pageSubtitle(page, settings)}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 16 }}>
          <div style={{ width: 96, height: 6, background: yellow, borderRadius: 3 }} />
          <div style={{ flex: 1, height: 2, background: yellow, opacity: 0.45, marginLeft: 6 }} />
        </div>
      </header>

      {/* ---------- TECHNICAL SPECIFICATIONS (product images are the table's first row) ---------- */}
      <section style={{ margin: '18px 42px 0', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10, flexShrink: 0 }}>
          <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 18, letterSpacing: '0.1em', color: navy }}>TECHNICAL SPECIFICATIONS</h2>
          <div style={{ flex: 1, height: 3, background: yellow, borderRadius: 2 }} />
        </div>
        {n === 0 ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8592A3', fontStyle: 'italic', fontSize: 15 }}>
            No active products are assigned to this page.
          </div>
        ) : (
          <div style={{ flex: 1, minHeight: 0 }}>
            <SpecificationTable
              products={products}
              settings={settings}
              fontSize={layout.tableFont}
              firstColWidth={layout.firstCol}
              rowHeight={33}
              showImages
              fill
              imageScale={page.imageScale ?? 100}
              valign={page.valign}
            />
          </div>
        )}
      </section>

      {/* ---------- KEY FEATURES ---------- */}
      <section style={{ margin: '20px 42px 0', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', background: navy, color: '#FFFFFF', height: 32, borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ width: 10, height: '100%', background: yellow }} />
          <span style={{ marginLeft: 14, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.16em' }}>KEY PRODUCT FEATURES</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 12 }}>
          {settings.features.slice(0, 4).map((f, i) => {
            const Icon = getIcon(f.icon);
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 42, height: 42, borderRadius: 999, background: yellow, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color={navy} strokeWidth={2.2} />
                </div>
                <div style={{ lineHeight: 1.2 }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: navy }}>{f.label}</div>
                  {f.description && <div style={{ fontSize: 10.5, color: '#4A5D73', marginTop: 2 }}>{f.description}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer style={{ position: 'relative', marginTop: 22, height: 62, flexShrink: 0, background: navy, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <svg width="120" height="62" viewBox="0 0 120 62" style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden>
          <polygon points="0,0 60,0 28,62 0,62" fill={yellow} />
          <polygon points="72,0 88,0 56,62 40,62" fill={yellow} opacity="0.55" />
        </svg>
        <div style={{ marginLeft: 112, color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '0.04em' }}>
          {settings.footerSlogan}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', height: '100%' }}>
          <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, letterSpacing: '0.2em', fontWeight: 600, marginRight: 18 }}>
            {settings.companyName}
          </span>
          {settings.showPageNumbers && (
            <div style={{ height: '100%', width: 92, background: yellow, clipPath: 'polygon(24px 0, 100% 0, 100% 100%, 0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 14 }}>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 24, color: navy }}>{padPageNumber(page.pageNumber)}</span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
