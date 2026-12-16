import BeldingLogo from '../BeldingLogo';

/** Top bar shared by the inner catalog pages: logo, a label and a page badge. */
export function PageHeader({ settings, label, badge, badgeTotal }) {
  const { navy, yellow } = settings.colors;
  return (
    <header style={{ display: 'flex', alignItems: 'center', padding: '26px 36px 18px', flexShrink: 0 }}>
      <BeldingLogo settings={settings} height={34} showTagline={false} />
      <span style={{ marginLeft: 'auto', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#6B7A8F' }}>
        {label}
      </span>
      {badge && (
        <span style={{ marginLeft: 14, padding: '5px 11px', borderRadius: 999, background: navy, color: '#FFFFFF', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em' }}>
          <span style={{ color: yellow }}>{badge}</span>
          {badgeTotal ? <span style={{ opacity: 0.6 }}> / {badgeTotal}</span> : null}
        </span>
      )}
    </header>
  );
}

/** Footer shared by the inner catalog pages. */
export function PageFooter({ settings }) {
  const { navy, yellow } = settings.colors;
  return (
    <footer style={{ position: 'relative', margin: '18px 36px 0', height: 46, flexShrink: 0, display: 'flex', alignItems: 'center', borderTop: '1px solid #D9E2EE' }}>
      <div style={{ position: 'absolute', left: 0, top: -1, width: 64, height: 3, background: yellow }} />
      <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 11.5, letterSpacing: '0.04em', color: navy }}>{settings.footerSlogan}</span>
      <span style={{ marginLeft: 'auto', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#8592A3' }}>
        {settings.companyName} · {settings.tagline}
      </span>
    </footer>
  );
}

/**
 * Centred section title on a navy pill, with fading rules on both sides:
 * ──── [ ◆ TECHNICAL SPECIFICATIONS · PART 1 / 3 ] ────
 * Used for "Our Products" and "Technical Specifications".
 */
export function SectionTitle({ settings, title, note, as: Tag = 'h2', style }) {
  const { navy, yellow } = settings.colors;
  const rule = (dir) => ({ flex: 1, height: 2, borderRadius: 2, background: `linear-gradient(${dir}, ${yellow}00 0%, ${yellow}AA 100%)` });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0, ...style }}>
      <div style={rule('90deg')} />
      <div
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 24px', borderRadius: 999, whiteSpace: 'nowrap',
          background: `linear-gradient(135deg, #1F548F 0%, ${navy} 55%, #041A33 100%)`,
          boxShadow: '0 12px 24px -14px rgba(8,43,80,0.7), inset 0 1px 0 rgba(255,255,255,0.18)',
        }}
      >
        <span style={{ width: 7, height: 7, transform: 'rotate(45deg)', background: yellow, flexShrink: 0 }} />
        <Tag style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 15, letterSpacing: '0.18em', marginRight: '-0.18em', textTransform: 'uppercase', color: '#FFFFFF', lineHeight: 1 }}>{title}</Tag>
        {note && (
          <>
            <span style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.3)' }} />
            <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: yellow, lineHeight: 1 }}>{note}</span>
          </>
        )}
      </div>
      <div style={rule('270deg')} />
    </div>
  );
}
