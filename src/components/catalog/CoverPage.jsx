import BeldingLogo from '../BeldingLogo';
import BatteryIllustration from '../BatteryIllustration';
import { useImages } from '../../context/ImageContext';
import { bundledBatteryImage, bundledCover, bundledShape } from '../../utils/assets';
import { getIcon } from '../../utils/icons';
import { byVoltage } from '../../utils/catalogRenderer';
import { IconTile, PerspectiveFloor, Podium, ReflectedImage } from './Scene3D';

const WALL_MOUNT_IMAGE = `${import.meta.env.BASE_URL}belding-energy-enclosure.png`;

function HeroBattery({ shape, voltage, capacity, illo }) {
  const productId = `BLD-${voltage.replace('.', '')}-${capacity.replace(/\D/g, '')}`;
  const src = bundledBatteryImage(productId) || bundledShape(shape);
  if (!src) return <BatteryIllustration voltage={voltage} capacity={capacity} {...illo} />;
  return <ReflectedImage src={src} alt={`${voltage} ${capacity} battery pack`} reflection={0} />;
}

/**
 * Page 1. When an official cover image is supplied (uploaded, or placed in
 * src/assets/cover/) it is used as-is, full-bleed, preserving its design.
 * Otherwise the built-in BELDING cover is rendered.
 */
export default function CoverPage({ cover, settings, pages = [], products = [] }) {
  const { resolve } = useImages();
  const src = resolve(cover.image) || bundledCover;

  if (src) {
    return (
      <div style={{ width: '100%', height: '100%', background: cover.fit === 'contain' ? settings.colors.navy : '#FFFFFF' }}>
        <img src={src} alt="Catalog cover" style={{ width: '100%', height: '100%', objectFit: cover.fit || 'cover', display: 'block' }} />
      </div>
    );
  }
  return <DefaultCover cover={cover} settings={settings} pages={pages} products={products} />;
}

function DefaultCover({ cover, settings, pages, products }) {
  const { navy, yellow } = settings.colors;
  const brandSettings = { ...settings, companyName: cover.brand || settings.companyName, tagline: cover.tagline };
  const illo = { navy, yellow, brand: brandSettings.companyName };
  const voltages = [...new Set(pages.map((p) => p.voltage).filter(Boolean))].sort(byVoltage);
  const modelCount = products.filter((p) => p.active && p.pageNumber).length;
  const edition = cover.edition || new Date().getFullYear();

  return (
    <div
      style={{
        position: 'relative', width: '100%', height: '100%', overflow: 'hidden', color: '#FFFFFF',
        background: `radial-gradient(120% 70% at 75% 8%, #1F548F 0%, ${navy} 45%, #031326 100%)`,
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* light beams */}
      <div style={{ position: 'absolute', top: -200, right: -120, width: 520, height: 900, transform: 'rotate(32deg)', background: 'linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 70%)' }} aria-hidden />
      <div style={{ position: 'absolute', top: -160, right: 140, width: 90, height: 900, transform: 'rotate(32deg)', background: `linear-gradient(180deg, ${yellow}40 0%, ${yellow}00 60%)` }} aria-hidden />

      {/* 3D floor under the hero */}
      <PerspectiveFloor height={300} style={{ bottom: 205 }} />

      {/* top bar */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '46px 52px 0' }}>
        <BeldingLogo settings={brandSettings} variant="light" height={50} showTagline={false} />
        <div style={{ textAlign: 'right', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
          <div>Product Catalog</div>
          <div style={{ color: yellow }}>Edition {edition}</div>
        </div>
      </div>

      {/* title */}
      <div style={{ position: 'relative', padding: '70px 52px 0' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          <span style={{ width: 7, height: 7, borderRadius: 99, background: yellow, boxShadow: `0 0 10px ${yellow}` }} />
          {cover.subtitle}
        </div>
        <h1 style={{ margin: '22px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.02em', maxWidth: 620, textShadow: '0 1px 0 #0B2B52, 0 2px 0 #0A2849, 0 3px 0 #092441, 0 4px 0 #082038, 0 14px 30px rgba(0,0,0,0.45)' }}>
          {cover.titleLine1}
        </h1>
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 54, height: 4, borderRadius: 2, background: yellow }} />
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 22, letterSpacing: '0.32em', color: yellow }}>{cover.titleLine2}</span>
        </div>
      </div>

      {/* hero: products on a lit podium */}
      <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 18 }}>
        <div style={{ position: 'relative', width: 700, height: '100%' }}>
          <Podium width={700} depth={130} thickness={24} yellow={yellow} style={{ position: 'absolute', bottom: 0, left: 0 }} />
          {/* wall mount, standing tall at the back left */}
          <div style={{ position: 'absolute', left: '13%', bottom: 76, width: '38%', height: '80%' }}>
            <ReflectedImage src={WALL_MOUNT_IMAGE} alt="Belding wall mount energy storage battery" reflection={0} />
          </div>
          {/* 314Ah pack, in front on the right */}
          <div style={{ position: 'absolute', left: '49%', bottom: 66, width: '38%', height: '52%' }}>
            <HeroBattery shape="battery-tall" voltage="480V" capacity="314Ah" illo={illo} />
          </div>
        </div>
      </div>

      {/* series range */}
      {voltages.length > 0 && (
        <div style={{ position: 'relative', margin: '0 52px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap' }}>
            {voltages.length} Series · {modelCount} Models
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.18)' }} />
          <div style={{ display: 'flex', gap: 6 }}>
            {voltages.map((v) => (
              <span key={v} style={{ padding: '4px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)' }}>{v}</span>
            ))}
          </div>
        </div>
      )}

      {/* highlight cards */}
      <div style={{ position: 'relative', margin: '16px 52px 0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {cover.highlights.slice(0, 4).map((h, i) => (
          <div
            key={i}
            style={{
              padding: '14px 14px 13px', borderRadius: 14,
              background: 'linear-gradient(160deg, rgba(40,78,124,0.85) 0%, rgba(10,32,62,0.9) 100%)',
              border: '1px solid rgba(255,255,255,0.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18), 0 14px 28px -14px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <IconTile Icon={getIcon(h.icon)} size={38} yellow={yellow} navy={navy} />
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 20, fontWeight: 800, color: 'rgba(255,255,255,0.14)' }}>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, lineHeight: 1.25 }}>{h.label}</div>
          </div>
        ))}
      </div>

      {/* footer */}
      <div style={{ position: 'relative', marginTop: 26, height: 58, flexShrink: 0, display: 'flex', alignItems: 'center', padding: '0 52px', background: 'rgba(0,0,0,0.25)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '0.06em' }}>{cover.footer}</span>
        <span style={{ marginLeft: 'auto', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{cover.tagline}</span>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 160, height: 3, background: yellow }} />
      </div>
    </div>
  );
}
