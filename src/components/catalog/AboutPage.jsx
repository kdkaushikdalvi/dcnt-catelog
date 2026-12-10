import {
  BatteryCharging, ClipboardCheck, Cog, Container, Crosshair, Eye, Factory, Handshake, Leaf, Lightbulb, Quote, ScanLine, Server, Shield, Target,
} from 'lucide-react';
import about from '../../data/aboutPage.json';
import { PageFooter, PageHeader } from './PageChrome';
import { IconTile, PerspectiveFloor } from './Scene3D';

const ICONS = { BatteryCharging, ClipboardCheck, Cog, Container, Crosshair, Factory, Handshake, Leaf, Lightbulb, ScanLine, Server, Shield };

/** Company profile page: who we are, mission, vision and core values. */
export default function AboutPage({ settings }) {
  const { navy, yellow } = settings.colors;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Company Profile" badge="About Us" />

      {/* ---------- WHO WE ARE ---------- */}
      <section
        style={{
          position: 'relative', margin: '0 36px', flexShrink: 0, borderRadius: 22, overflow: 'hidden', color: '#FFFFFF', padding: '26px 30px 24px',
          background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
          boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', right: -8, top: -26, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }} aria-hidden>
          BELDING
        </div>
        <div style={{ position: 'absolute', top: -120, left: 300, width: 70, height: 600, transform: 'rotate(28deg)', background: `linear-gradient(180deg, ${yellow}2A 0%, ${yellow}00 70%)` }} aria-hidden />
        <PerspectiveFloor height={90} cell={34} glow={yellow} />

        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Belding India Ltd</div>
          <h1 style={{ margin: '6px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 44, lineHeight: 1, letterSpacing: '-0.02em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
            {about.title}
          </h1>
          <p style={{ margin: '14px 0 0', fontSize: 12.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.88)' }}>{about.intro}</p>

          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {about.businesses.map((b) => {
              const Icon = ICONS[b.icon] ?? Cog;
              return (
                <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderRadius: 10, background: 'linear-gradient(160deg, rgba(40,78,124,0.85) 0%, rgba(10,32,62,0.9) 100%)', border: '1px solid rgba(255,255,255,0.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15)' }}>
                  <Icon size={15} color={yellow} strokeWidth={2.2} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 10.5, fontWeight: 600, lineHeight: 1.25 }}>{b.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- SUPPORTING TEXT ---------- */}
      <section style={{ margin: '14px 36px 0', flexShrink: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {about.paragraphs.map((t, i) => (
          <p key={i} style={{ margin: 0, paddingLeft: 14, borderLeft: `3px solid ${yellow}`, fontSize: 12.5, lineHeight: 1.6, color: '#33475E' }}>{t}</p>
        ))}
      </section>

      {/* ---------- MISSION & VISION ---------- */}
      <section style={{ margin: '14px 36px 0', flexShrink: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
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

      {/* ---------- CORE VALUES ---------- */}
      <section style={{ margin: '14px 36px 0', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', color: navy }}>Our Core Values</h2>
          <div style={{ flex: 1, height: 1, background: '#D9E2EE' }} />
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: '1fr', gap: 10 }}>
          {about.values.map((v) => (
            <div key={v.title} style={{ display: 'flex', flexDirection: 'column', padding: '13px 14px', borderRadius: 14, background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: '0 14px 26px -20px rgba(8,43,80,0.5)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <IconTile Icon={ICONS[v.icon] ?? Cog} size={32} yellow={yellow} navy={navy} />
                <div style={{ minWidth: 0 }}>
                  {v.tag && <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B57A00' }}>{v.tag}</div>}
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 13, fontWeight: 800, lineHeight: 1.2, color: navy }}>{v.title}</div>
                </div>
              </div>
              <p style={{ margin: '8px 0 0', fontSize: 11.5, lineHeight: 1.45, color: '#4A5D73' }}>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <PageFooter settings={settings} />
    </div>
  );
}
