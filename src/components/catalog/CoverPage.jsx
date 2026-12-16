import BeldingLogo from '../BeldingLogo';
import coverMetalEnclosure from '../../assets/batteries/cover-metal-enclosure.png';
import { useImages } from '../../context/ImageContext';
import { bundledCover, bundledShape } from '../../utils/assets';
import { HeroProduct, PerspectiveFloor, Podium } from './Scene3D';

import WALL_MOUNT_IMAGE from '../../assets/batteries/BLD-WALL-512-100.png';
const RACK_IMAGE = bundledShape('BLD-RACK-ANGLE');
const STACK_IMAGE = bundledShape('BLD-STACK');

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
      <PerspectiveFloor height={300} style={{ bottom: 325 }} />

      {/* top bar: logo on the left, catalog tab flush in the top-right corner */}
      <div style={{ position: 'relative', height: 108, flexShrink: 0 }}>
        <div style={{ position: 'absolute', left: 52, top: 46 }}>
          <BeldingLogo settings={brandSettings} variant="light" height={44} showTagline={false} />
        </div>
        {/* catalog tab: a solid yellow corner ribbon, title above, edition year below */}
        <div
          style={{
            position: 'absolute', top: 0, right: 52, padding: '22px 22px 20px', textAlign: 'center',
            background: yellow, color: navy, borderBottomLeftRadius: 4, borderBottomRightRadius: 4,
            boxShadow: '0 16px 30px -14px rgba(0,0,0,0.55)',
            textTransform: 'uppercase', fontFamily: 'Montserrat, sans-serif', lineHeight: 1,
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 10, letterSpacing: '0.3em', marginRight: '-0.3em', whiteSpace: 'nowrap' }}>{cover.titleLine2}</div>
          <div style={{ width: 28, height: 2, background: navy, margin: '12px auto 10px' }} />
          <div style={{ fontWeight: 600, fontSize: 8, letterSpacing: '0.4em', marginRight: '-0.4em', opacity: 0.75 }}>Edition</div>
          <div style={{ marginTop: 4, fontWeight: 800, fontSize: 30, letterSpacing: '0.04em' }}>{edition}</div>
        </div>
      </div>

      {/* title */}
      <div style={{ position: 'relative', padding: '70px 52px 0' }}>
        <h1 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.02em', maxWidth: 620, textShadow: '0 1px 0 #0B2B52, 0 2px 0 #0A2849, 0 3px 0 #092441, 0 4px 0 #082038, 0 14px 30px rgba(0,0,0,0.45)' }}>
          {cover.titleLine1}
        </h1>
      </div>

      {/* hero: products on a lit podium */}
      <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 138 }}>
        <div style={{ position: 'relative', width: 700, height: '100%' }}>
          <Podium width={760} depth={150} thickness={28} yellow={yellow} style={{ position: 'absolute', bottom: 0, left: -30 }} />
          {/* Products stand side by side on the podium's top face (bottom 58–208),
              not overlapping, so each one shows in full. */}
          <HeroProduct src={WALL_MOUNT_IMAGE} alt="Belding wall mount energy storage battery" left={-10} bottom={112} width={175} height={245} />
          {STACK_IMAGE && <HeroProduct src={STACK_IMAGE} alt="Belding rack mounted battery tower" left={170} bottom={112} width={190} height={310} />}
          {RACK_IMAGE && <HeroProduct src={RACK_IMAGE} alt="Belding rack battery" left={365} bottom={96} width={190} height={110} front />}
          <HeroProduct src={coverMetalEnclosure} alt="Belding white metal enclosure battery" left={560} bottom={112} width={160} height={160} />
        </div>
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
