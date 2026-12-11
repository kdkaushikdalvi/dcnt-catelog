import {
  BatteryCharging, ClipboardCheck, Cog, Container, Crosshair, Eye, Factory, Handshake, Leaf, Lightbulb, Quote, ScanLine, Server, Shield, Target,
} from 'lucide-react';
import about from '../../data/aboutPage.json';
import { PageFooter, PageHeader } from './PageChrome';
import { IconTile, PerspectiveFloor } from './Scene3D';

const ICONS = { BatteryCharging, ClipboardCheck, Cog, Container, Crosshair, Factory, Handshake, Leaf, Lightbulb, ScanLine, Server, Shield };

/** Centered section heading with hairlines either side. */
function SectionTitle({ children, navy }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
      <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
      <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>{children}</h2>
      <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
    </div>
  );
}

/**
 * Company profile page, read top to bottom as:
 * who we are → what we do → how we work → mission & vision → core values.
 */
export default function AboutPage({ settings }) {
  const { navy, yellow } = settings.colors;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Company Profile" badge="About Us" />

      {/* ---------- 1. WHO WE ARE ---------- */}
      <section
        style={{
          position: 'relative', margin: '0 36px', flexShrink: 0, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF', padding: '26px 30px 28px',
          background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', right: -8, top: -26, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }} aria-hidden>
          BELDING
        </div>
        <div style={{ position: 'absolute', top: -120, left: 300, width: 70, height: 600, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}2A 0%, ${yellow}00 70%)` }} aria-hidden />
        <PerspectiveFloor height={80} cell={34} glow={yellow} />

        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Belding India Ltd</div>
          <h1 style={{ margin: '6px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 44, lineHeight: 1, letterSpacing: '-0.02em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
            {about.title}
          </h1>
          <div style={{ marginTop: 14, width: 56, height: 3, borderRadius: 2, background: yellow }} />
          <p style={{ margin: '14px 0 0', fontSize: 13, lineHeight: 1.65, color: 'rgba(255,255,255,0.9)' }}>{about.intro}</p>
        </div>
      </section>

      {/* ---------- 2. WHAT WE DO ---------- */}
      <section style={{ margin: '16px 36px 0', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <SectionTitle navy={navy}>Our Businesses</SectionTitle>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: '1fr', gap: 10 }}>
          {about.businesses.map((b, i) => {
            const Icon = ICONS[b.icon] ?? Cog;
            return (
              <div
                key={b.label}
                style={{
                  position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, overflow: 'hidden',
                  background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: '0 14px 26px -20px rgba(8,43,80,0.5)',
                }}
              >
                <span style={{ position: 'absolute', right: 10, top: 6, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 26, lineHeight: 1, color: 'rgba(8,43,80,0.07)' }} aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <IconTile Icon={Icon} size={34} yellow={yellow} navy={navy} />
                <span style={{ position: 'relative', fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 700, lineHeight: 1.3, color: navy }}>{b.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- 3. HOW WE WORK ---------- */}
      <section style={{ margin: '16px 36px 0', flexShrink: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {about.paragraphs.map((t, i) => (
          <p key={i} style={{ margin: 0, paddingLeft: 14, borderLeft: `3px solid ${yellow}`, fontSize: 12.5, lineHeight: 1.6, color: '#33475E' }}>{t}</p>
        ))}
      </section>

      {/* ---------- 4. MISSION & VISION ---------- */}
      <section style={{ margin: '16px 36px 0', flexShrink: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[
          { label: 'Mission', text: about.mission, Icon: Target, dark: true },
          { label: 'Vision', text: about.vision, Icon: Eye, dark: false },
        ].map(({ label, text, Icon, dark }) => (
          <div
            key={label}
            style={{
              position: 'relative', padding: '16px 18px', borderRadius: 16, overflow: 'hidden',
              background: dark ? `linear-gradient(145deg, #12457A 0%, ${navy} 60%, #05203D 100%)` : '#FFFFFF',
              border: dark ? 'none' : '1px solid #E1E8F1', color: dark ? '#FFFFFF' : '#14263D',
              boxShadow: '0 22px 36px -24px rgba(8,43,80,0.55)',
            }}
          >
            <Quote size={64} color={dark ? 'rgba(255,255,255,0.07)' : 'rgba(8,43,80,0.06)'} style={{ position: 'absolute', right: 10, top: 6 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <IconTile Icon={Icon} size={30} yellow={yellow} navy={navy} />
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: dark ? yellow : navy }}>{label}</span>
            </div>
            <p style={{ position: 'relative', margin: '10px 0 0', fontSize: 12, lineHeight: 1.55, fontStyle: 'italic', color: dark ? 'rgba(255,255,255,0.9)' : '#33475E' }}>“{text}”</p>
          </div>
        ))}
      </section>

      {/* ---------- 5. CORE VALUES ---------- */}
      <section style={{ margin: '16px 36px 14px', flexShrink: 0 }}>
        <SectionTitle navy={navy}>Our Core Values</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${about.values.length}, 1fr)`, gap: 8 }}>
          {about.values.map((v) => (
            <div
              key={v.title}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '14px 8px 12px', borderRadius: 14, textAlign: 'center',
                background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: '0 14px 26px -20px rgba(8,43,80,0.5)',
              }}
            >
              <IconTile Icon={ICONS[v.icon] ?? Cog} size={34} yellow={yellow} navy={navy} />
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 11, fontWeight: 800, lineHeight: 1.25, color: navy }}>{v.title}</div>
            </div>
          ))}
        </div>
      </section>

      <PageFooter settings={settings} />
    </div>
  );
}
