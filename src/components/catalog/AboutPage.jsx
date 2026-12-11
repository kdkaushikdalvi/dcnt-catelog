import {
  BatteryCharging, ClipboardCheck, Cog, Container, Crosshair, Eye, Factory, Handshake, Leaf, Lightbulb, Network, ScanLine, Server, Shield, Target,
} from 'lucide-react';
import about from '../../data/aboutPage.json';
import { PageFooter, PageHeader } from './PageChrome';
import { IconTile, PerspectiveFloor } from './Scene3D';

const ICONS = { BatteryCharging, ClipboardCheck, Cog, Container, Crosshair, Factory, Handshake, Leaf, Lightbulb, ScanLine, Server, Shield };

/** Headings for the two supporting paragraphs, in order. */
const PILLARS = [
  { title: 'Integrated Ecosystem', Icon: Network },
  { title: 'Make in India Foundation', Icon: Factory },
];

const CARD_SHADOW = '0 18px 30px -22px rgba(8,43,80,0.55), 0 2px 6px -3px rgba(8,43,80,0.12)';

/** Eyebrow + heading with a hairline running to the right edge. */
function SectionTitle({ eyebrow, children, navy }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#B57A00' }}>{eyebrow}</div>
        <h2 style={{ margin: '3px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 16, letterSpacing: '0.04em', textTransform: 'uppercase', color: navy }}>{children}</h2>
      </div>
      <div style={{ flex: 1, height: 1, marginBottom: 6, background: 'linear-gradient(90deg, #D9E2EE 0%, rgba(217,226,238,0) 100%)' }} />
    </div>
  );
}

/**
 * Company profile page, read top to bottom as:
 * who we are → what we do → how we work → mission & vision.
 */
export default function AboutPage({ settings }) {
  const { navy, yellow } = settings.colors;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      {/* soft background accents */}
      <div style={{ position: 'absolute', right: -160, top: 420, width: 420, height: 420, borderRadius: '50%', background: `radial-gradient(circle, ${yellow}1A 0%, ${yellow}00 70%)` }} aria-hidden />
      <div style={{ position: 'absolute', left: -180, top: 640, width: 460, height: 460, borderRadius: '50%', background: 'radial-gradient(circle, rgba(36,88,154,0.10) 0%, rgba(36,88,154,0) 70%)' }} aria-hidden />

      <PageHeader settings={settings} label="Company Profile" badge="About Us" />

      <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '0 36px 16px' }}>
        {/* ---------- 1. WHO WE ARE ---------- */}
        <section
          style={{
            position: 'relative', borderRadius: 22, overflow: 'hidden', color: '#FFFFFF', padding: '34px 30px 62px',
            background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
            boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ position: 'absolute', right: -8, top: -26, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }} aria-hidden>
            BELDING
          </div>
          <div style={{ position: 'absolute', top: -160, right: 40, width: 60, height: 300, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}26 0%, ${yellow}00 70%)` }} aria-hidden />
          <div style={{ position: 'absolute', left: 0, top: 34, width: 5, height: 70, borderRadius: '0 4px 4px 0', background: yellow }} aria-hidden />
          <PerspectiveFloor height={44} cell={34} glow={yellow} />

          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Belding India Ltd</div>
            <h1 style={{ margin: '6px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 46, lineHeight: 1, letterSpacing: '-0.02em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
              {about.title}
            </h1>
          </div>
        </section>

        {/* intro, on the page below the hero */}
        <p style={{ margin: 0, padding: '0 4px 0 18px', borderLeft: `4px solid ${yellow}`, fontSize: 15, fontWeight: 500, lineHeight: 1.7, color: '#22374F' }}>{about.intro}</p>

        {/* ---------- 2. WHAT WE DO ---------- */}
        <section>
          <SectionTitle eyebrow="What we do" navy={navy}>Our Businesses</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {about.businesses.map((b, i) => {
              const Icon = ICONS[b.icon] ?? Cog;
              return (
                <div
                  key={b.label}
                  style={{
                    position: 'relative', height: 138, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 14, padding: '0 18px', borderRadius: 14, overflow: 'hidden',
                    background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: CARD_SHADOW,
                  }}
                >
                  <div style={{ position: 'absolute', left: 0, top: 24, bottom: 24, width: 3, borderRadius: '0 3px 3px 0', background: yellow }} aria-hidden />
                  <IconTile Icon={Icon} size={46} yellow={yellow} navy={navy} />
                  <span style={{ minHeight: 34, fontFamily: 'Montserrat, sans-serif', fontSize: 13, fontWeight: 700, lineHeight: 1.3, color: navy }}>{b.label}</span>
                  <span style={{ position: 'absolute', right: 14, top: 10, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 22, color: '#E1E8F1' }}>{String(i + 1).padStart(2, '0')}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- 3. HOW WE WORK (only when there is supporting text) ---------- */}
        {about.paragraphs?.length > 0 && (
        <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {about.paragraphs.map((t, i) => {
            const { title, Icon } = PILLARS[i] ?? PILLARS[0];
            return (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '14px 16px', borderRadius: 14, background: 'linear-gradient(135deg, #FFF8E6 0%, #FFFFFF 70%)', border: '1px solid #F3E2B3' }}>
                <IconTile Icon={Icon} size={32} yellow={yellow} navy={navy} dark />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800, letterSpacing: '0.02em', color: navy }}>{title}</div>
                  <p style={{ margin: '5px 0 0', fontSize: 11.5, lineHeight: 1.6, color: '#3E5269' }}>{t}</p>
                </div>
              </div>
            );
          })}
        </section>
        )}

        {/* ---------- 4. MISSION & VISION ---------- */}
        <section
          style={{
            position: 'relative', borderRadius: 20, overflow: 'hidden', color: '#FFFFFF',
            display: 'grid', gridTemplateColumns: '1fr 1px 1fr',
            background: `radial-gradient(90% 120% at 0% 0%, #24589A 0%, ${navy} 55%, #041A33 100%)`,
            boxShadow: '0 30px 50px -28px rgba(8,43,80,0.7), inset 0 1px 0 rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ position: 'absolute', top: -140, left: '46%', width: 60, height: 460, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}22 0%, ${yellow}00 70%)` }} aria-hidden />
          {[
            { word: 'Mission', text: about.mission, Icon: Target },
            null,
            { word: 'Vision', text: about.vision, Icon: Eye },
          ].map((item, i) =>
            item ? (
              <div key={item.word} style={{ position: 'relative', padding: '26px 28px 30px', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: -6, bottom: -14, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 64, lineHeight: 1, letterSpacing: '-0.03em', textTransform: 'uppercase', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.08)' }} aria-hidden>
                  {item.word}
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 54, height: 54, borderRadius: '50%', flexShrink: 0, display: 'grid', placeItems: 'center', background: `radial-gradient(circle, ${yellow}33 0%, ${yellow}00 70%)`, border: `1.5px solid ${yellow}66`, boxShadow: `0 0 22px -6px ${yellow}99` }}>
                    <IconTile Icon={item.Icon} size={36} yellow={yellow} navy={navy} />
                  </div>
                  <div>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Our</div>
                    <div style={{ marginTop: 2, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 24, lineHeight: 1, letterSpacing: '0.04em', textTransform: 'uppercase', color: yellow }}>{item.word}</div>
                  </div>
                </div>
                <div style={{ position: 'relative', marginTop: 16, width: 40, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${yellow}, ${yellow}00)` }} />
                <p style={{ position: 'relative', margin: '14px 0 0', fontSize: 13.5, fontWeight: 500, lineHeight: 1.65, color: 'rgba(255,255,255,0.9)' }}>{item.text}</p>
              </div>
            ) : (
              <div key={`divider-${i}`} style={{ margin: '24px 0', background: `linear-gradient(180deg, ${yellow}00 0%, ${yellow}99 50%, ${yellow}00 100%)` }} aria-hidden />
            ),
          )}
        </section>
      </div>

      <PageFooter settings={settings} />
    </div>
  );
}
