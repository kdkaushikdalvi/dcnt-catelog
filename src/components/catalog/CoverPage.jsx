import BeldingLogo from '../BeldingLogo';
import BatteryIllustration from '../BatteryIllustration';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage, bundledCover, bundledShape } from '../../utils/assets';

function HeroBattery({ shape, voltage, capacity, illo }) {
  const productId = `BLD-${voltage.replace('.', '')}-${capacity.replace(/\D/g, '')}`;
  const src = bundledBatteryImage(productId) || bundledShape(shape);
  if (!src) return <BatteryIllustration voltage={voltage} capacity={capacity} {...illo} />;
  return (
    <img
      src={src}
      alt={`${voltage} ${capacity} battery pack`}
      style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom', display: 'block', filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.35))' }}
    />
  );
}
import { getIcon } from '../../utils/icons';

/**
 * Page 1. When an official cover image is supplied (uploaded, or placed in
 * src/assets/cover/) it is used as-is, full-bleed, preserving its design.
 * Otherwise a built-in cover in the BELDING style is rendered.
 */
export default function CoverPage({ cover, settings }) {
  const { resolve } = useImages();
  const src = resolve(cover.image) || bundledCover;

  if (src) {
    return (
      <div style={{ width: '100%', height: '100%', background: cover.fit === 'contain' ? settings.colors.navy : '#FFFFFF' }}>
        <img src={src} alt="Catalog cover" style={{ width: '100%', height: '100%', objectFit: cover.fit || 'cover', display: 'block' }} />
      </div>
    );
  }
  return <DefaultCover cover={cover} settings={settings} />;
}

function DefaultCover({ cover, settings }) {
  const { navy, yellow } = settings.colors;
  const brandSettings = { ...settings, companyName: cover.brand || settings.companyName, tagline: cover.tagline };
  const illo = { navy, yellow, brand: brandSettings.companyName };

  return (
    <div
      style={{
        position: 'relative', width: '100%', height: '100%', overflow: 'hidden', color: '#FFFFFF',
        background: `radial-gradient(ellipse at 80% 18%, #1C4F86 0%, ${navy} 52%, #041A33 100%)`,
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* grid texture */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.07 }} aria-hidden>
        <defs>
          <pattern id="cover-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" fill="none" stroke="#fff" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cover-grid)" />
      </svg>
      {/* corner stripes */}
      <svg width="360" height="230" viewBox="0 0 360 230" style={{ position: 'absolute', top: 0, right: 0 }} aria-hidden>
        <polygon points="150,0 196,0 360,170 360,218" fill={yellow} />
        <polygon points="226,0 360,0 360,124" fill="#FFFFFF" opacity="0.1" />
        <polygon points="214,0 238,0 360,112 360,136" fill={yellow} opacity="0.55" />
      </svg>

      {/* header */}
      <div style={{ position: 'relative', padding: '52px 56px 0' }}>
        <BeldingLogo settings={brandSettings} variant="light" height={58} />
      </div>

      {/* title block */}
      <div style={{ position: 'relative', padding: '64px 56px 0' }}>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 50, lineHeight: 1.04, letterSpacing: '-0.005em', maxWidth: 600 }}>
          {cover.titleLine1}
        </div>
        <div style={{ marginTop: 14, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 34, letterSpacing: '0.12em', color: yellow }}>
          {cover.titleLine2}
        </div>
        <div style={{ marginTop: 20, width: 110, height: 6, background: yellow, borderRadius: 3 }} />
        <div style={{ marginTop: 18, fontSize: 18, fontWeight: 500, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.85)' }}>
          {cover.subtitle}
        </div>
      </div>

      {/* hero product group */}
      <div style={{ position: 'relative', flex: 1, minHeight: 0, margin: '10px 40px 0' }}>
        <div style={{ position: 'absolute', left: '8%', right: '8%', bottom: '6%', height: 90, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,185,0,0.28) 0%, rgba(255,185,0,0) 70%)' }} />
        <div style={{ position: 'absolute', left: '3%', bottom: '8%', width: '40%', height: '88%', display: 'flex', alignItems: 'flex-end' }}>
          <HeroBattery shape="battery-tall" voltage="480V" capacity="314Ah" illo={illo} />
        </div>
        <div style={{ position: 'absolute', left: '42%', bottom: '8%', width: '24%', height: '72%', display: 'flex', alignItems: 'flex-end' }}>
          <HeroBattery shape="battery-compact" voltage="51.2V" capacity="200Ah" illo={illo} />
        </div>
        <div style={{ position: 'absolute', right: '2%', bottom: '6%', width: '33%', height: '44%', display: 'flex', alignItems: 'flex-end' }}>
          <HeroBattery shape="battery-slim" voltage="12.8V" capacity="100Ah" illo={illo} />
        </div>
      </div>

      {/* highlights */}
      <div style={{ position: 'relative', margin: '0 40px 30px', padding: '18px 10px', borderRadius: 14, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {cover.highlights.slice(0, 4).map((h, i) => {
          const Icon = getIcon(h.icon);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, borderLeft: i ? '1px solid rgba(255,255,255,0.15)' : 'none' }}>
              <div style={{ width: 48, height: 48, borderRadius: 999, background: yellow, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={24} color={navy} strokeWidth={2.2} />
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, textAlign: 'center' }}>{`${i + 1}. ${h.label}`}</div>
            </div>
          );
        })}
      </div>

      {/* footer */}
      <div style={{ position: 'relative', height: 74, background: yellow, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        <svg width="150" height="74" viewBox="0 0 150 74" style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden>
          <polygon points="0,0 96,0 58,74 0,74" fill={navy} />
          <polygon points="108,0 124,0 86,74 70,74" fill={navy} opacity="0.5" />
        </svg>
        <div style={{ marginLeft: 150, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 19, letterSpacing: '0.05em', color: navy }}>
          {cover.footer}
        </div>
      </div>
    </div>
  );
}
