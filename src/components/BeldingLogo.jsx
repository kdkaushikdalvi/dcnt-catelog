import { useImages } from '../context/ImageContext';
import { bundledLogo, bundledLogoLight } from '../utils/assets';

/** Default BELDING mark: a stylised "B" with an energy bolt. */
export function LogoMark({ size = 40, navy = '#082B50', yellow = '#FFB900', inverted = false }) {
  const bg = inverted ? '#FFFFFF' : navy;
  const fg = inverted ? navy : '#FFFFFF';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <rect width="64" height="64" rx="14" fill={bg} />
      <path d="M17 13h17a10.5 10.5 0 0 1 4.6 19.9A11.5 11.5 0 0 1 35.5 51H17z" fill={fg} />
      <path d="M25 20.5v9h8.2a4.5 4.5 0 0 0 0-9zm0 15.5v8.5h9.2a4.25 4.25 0 0 0 0-8.5z" fill={bg} />
      <path d="M46 9l-9 15.5h6.5L39 38l11.5-17.5H44z" fill={yellow} />
    </svg>
  );
}

/**
 * Brand lock-up. Uses an uploaded/bundled logo image when available,
 * otherwise renders the default mark + wordmark.
 */
export default function BeldingLogo({ settings, variant = 'dark', height = 44, showTagline = true }) {
  const { resolve } = useImages();
  const src = resolve(settings.logo) || (variant === 'light' && bundledLogoLight) || bundledLogo;
  const { navy, yellow } = settings.colors;
  const textColor = variant === 'light' ? '#FFFFFF' : navy;

  if (src) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <img data-logo src={src} alt={settings.companyName} style={{ height, width: 'auto', maxWidth: height * 6, objectFit: 'contain' }} />
        {showTagline && settings.tagline && (
          <span style={{ fontSize: height * 0.26, color: variant === 'light' ? yellow : '#4A5D73', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            {settings.tagline}
          </span>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: height * 0.24 }}>
      <LogoMark size={height} navy={navy} yellow={yellow} inverted={variant === 'light'} />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: height * 0.6, letterSpacing: '0.14em', color: textColor }}>
          {settings.companyName}
        </span>
        {showTagline && settings.tagline && (
          <span style={{ marginTop: height * 0.1, fontSize: height * 0.23, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: variant === 'light' ? yellow : '#4A5D73' }}>
            {settings.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
