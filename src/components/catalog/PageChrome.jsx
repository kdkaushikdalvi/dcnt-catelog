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
