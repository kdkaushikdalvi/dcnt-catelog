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

      {/* top bar: logo on the left, catalog label on the right */}
      <div style={{ position: 'relative', height: 108, flexShrink: 0 }}>
        <div style={{ position: 'absolute', left: 52, top: 46 }}>
          <BeldingLogo settings={brandSettings} variant="light" height={44} showTagline={false} />
        </div>
        {/* catalog label: a yellow lead-in rule and light title, then the year in large gold-gradient type */}
        <div style={{ position: 'absolute', top: 34, right: 52, textAlign: 'right', fontFamily: 'Montserrat, sans-serif', textTransform: 'uppercase', whiteSpace: 'nowrap', lineHeight: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12 }}>
            <span style={{ width: 34, height: 2, borderRadius: 2, background: `linear-gradient(90deg, ${yellow}00 0%, ${yellow} 100%)` }} />
            <span style={{ fontWeight: 300, fontSize: 15, letterSpacing: '0.38em', marginRight: '-0.38em', color: 'rgba(255,255,255,0.88)' }}>{cover.titleLine2}</span>
          </div>
          <div
            style={{
              marginTop: 8, fontWeight: 300, fontSize: 46, letterSpacing: '0.16em', marginRight: '-0.16em',
              background: `linear-gradient(180deg, #FFE7A3 0%, ${yellow} 55%, #C98A12 100%)`,
              WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
              filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.35))',
            }}
          >
            {edition}
          </div>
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
          {/* shortest to tallest, left to right: rack, enclosure, wall mount, tower */}
          {RACK_IMAGE && <HeroProduct src={RACK_IMAGE} alt="Belding rack battery" left={-10} bottom={96} width={190} height={110} front />}
          <HeroProduct src={coverMetalEnclosure} alt="Belding white metal enclosure battery" left={185} bottom={112} width={160} height={160} />
          <HeroProduct src={WALL_MOUNT_IMAGE} alt="Belding wall mount energy storage battery" left={350} bottom={112} width={175} height={245} />
          {STACK_IMAGE && <HeroProduct src={STACK_IMAGE} alt="Belding rack mounted battery tower" left={530} bottom={112} width={190} height={310} />}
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
