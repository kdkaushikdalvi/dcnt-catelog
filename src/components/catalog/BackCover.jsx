import BeldingLogo from '../BeldingLogo';
import coverMetalEnclosure from '../../assets/batteries/cover-metal-enclosure.png';
import { bundledShape } from '../../utils/assets';
import { PerspectiveFloor, Podium } from './Scene3D';

const WALL_MOUNT_IMAGE = `${import.meta.env.BASE_URL}belding-energy-enclosure.png`;

/** Closing page of the catalog. */
export default function BackCover({ cover, settings, pages = [], products = [] }) {
  const { navy, yellow } = settings.colors;
  const brandSettings = { ...settings, companyName: cover.brand || settings.companyName, tagline: cover.tagline };
  // same metal enclosure battery as the front cover
  const hero = coverMetalEnclosure;
  const rack = bundledShape('BLD-RACK-ANGLE');
  const year = cover.edition || new Date().getFullYear();

  return (
    <div
      style={{
        position: 'relative', width: '100%', height: '100%', overflow: 'hidden', color: '#FFFFFF', display: 'flex', flexDirection: 'column',
        background: `radial-gradient(120% 70% at 25% 8%, #1F548F 0%, ${navy} 45%, #031326 100%)`,
      }}
    >
      {/* light beams */}
      <div style={{ position: 'absolute', top: -200, left: -140, width: 520, height: 900, transform: 'rotate(-32deg)', background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)' }} aria-hidden />
      <div style={{ position: 'absolute', top: -160, left: 150, width: 80, height: 900, transform: 'rotate(-32deg)', background: `linear-gradient(180deg, ${yellow}38 0%, ${yellow}00 60%)` }} aria-hidden />

      <PerspectiveFloor height={230} style={{ bottom: 555 }} />

      {/* top label */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '46px 52px 0', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}>
        <span>{cover.titleLine1}</span>
        <span style={{ color: yellow }}>End of Catalog</span>
      </div>

      {/* hero product on podium */}
      <div style={{ position: 'relative', height: 420, flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 600, height: '100%' }}>
          <Podium width={600} depth={96} thickness={20} yellow={yellow} style={{ position: 'absolute', bottom: 0, left: 0 }} />
          <img src={WALL_MOUNT_IMAGE} alt="Belding wall mount energy storage battery" style={{ position: 'absolute', left: '6%', bottom: 52, width: '31%', height: '80%', objectFit: 'contain', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.45))' }} />
          {hero && (
            <div style={{ position: 'absolute', left: '47%', right: '5%', bottom: 62, height: '68%' }}>
              <img src={hero} alt="Belding white metal enclosure battery" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 12px 16px rgba(0,0,0,0.45))' }} />
            </div>
          )}
          {/* rack battery, front and centre on the podium */}
          {rack && (
            <div style={{ position: 'absolute', left: '26%', bottom: 26, width: '48%', height: '34%', zIndex: 2 }}>
              <img src={rack} alt="Belding rack battery" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom', filter: 'drop-shadow(0 14px 16px rgba(0,0,0,0.5))' }} />
            </div>
          )}
        </div>
      </div>

      {/* brand block */}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingBottom: 30 }}>
        <BeldingLogo settings={brandSettings} variant="light" height={74} showTagline={false} />
        <div style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 40, height: 3, borderRadius: 2, background: yellow }} />
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 26, letterSpacing: '-0.01em', textShadow: '0 1px 0 #0B2B52, 0 2px 0 #0A2849, 0 3px 0 #092441, 0 12px 24px rgba(0,0,0,0.45)' }}>
            {cover.footer}
          </span>
          <div style={{ width: 40, height: 3, borderRadius: 2, background: yellow }} />
        </div>
        <div style={{ marginTop: 12, fontSize: 12, fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}>{cover.subtitle}</div>

      </div>

      {/* footer */}
      <div style={{ position: 'relative', height: 74, flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 5, padding: '0 52px', background: 'rgba(0,0,0,0.25)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ position: 'absolute', right: 0, top: -1, width: 160, height: 3, background: yellow }} />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em' }}>© {year} {brandSettings.companyName}. All rights reserved.</span>
          <span style={{ marginLeft: 'auto', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{cover.tagline}</span>
        </div>
        <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.5)' }}>
          Specifications and product images are for reference only and are subject to change without notice.
        </div>
      </div>
    </div>
  );
}
