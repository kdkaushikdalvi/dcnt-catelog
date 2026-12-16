import BeldingLogo from '../BeldingLogo';
import coverMetalEnclosure from '../../assets/batteries/cover-metal-enclosure.png';
import { bundledShape } from '../../utils/assets';
import { HeroProduct, PerspectiveFloor, Podium } from './Scene3D';

import WALL_MOUNT_IMAGE from '../../assets/batteries/BLD-WALL-512-100.png';

/** Closing page of the catalog. */
export default function BackCover({ cover, settings, pages = [], products = [] }) {
  const { navy, yellow } = settings.colors;
  const brandSettings = { ...settings, companyName: cover.brand || settings.companyName, tagline: cover.tagline };
  // same metal enclosure battery as the front cover
  const hero = coverMetalEnclosure;
  const rack = bundledShape('BLD-RACK-ANGLE');
  const stack = bundledShape('BLD-STACK');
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
          <Podium width={680} depth={130} thickness={24} yellow={yellow} style={{ position: 'absolute', bottom: 0, left: -40 }} />
          {/* Products stand side by side on the podium's top face (bottom 54–184),
              not overlapping, so each one shows in full. Same order as the front cover. */}
          {/* shortest to tallest, left to right: rack, enclosure, wall mount, tower */}
          {rack && <HeroProduct src={rack} alt="Belding rack battery" left={-25} bottom={86} width={170} height={100} front />}
          {hero && <HeroProduct src={hero} alt="Belding white metal enclosure battery" left={150} bottom={100} width={160} height={150} />}
          <HeroProduct src={WALL_MOUNT_IMAGE} alt="Belding wall mount energy storage battery" left={315} bottom={100} width={150} height={210} />
          {stack && <HeroProduct src={stack} alt="Belding rack mounted battery tower" left={470} bottom={100} width={160} height={262} />}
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
      </div>
    </div>
  );
}
