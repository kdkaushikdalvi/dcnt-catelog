import { BatteryMedium, Cog, Hand, Power, ShieldCheck } from 'lucide-react';
import { PageFooter, PageHeader } from './PageChrome';
import { IconTile, PerspectiveFloor } from './Scene3D';

const IMAGE = `${import.meta.env.BASE_URL}belding-home-use-case.png`;

/** The five features called out on the picture, in the same order. */
const FEATURES = [
  { title: 'Robust Enclosure', note: 'Built to last', Icon: ShieldCheck },
  { title: 'Power Indicator', note: 'On / Off', Icon: Power },
  { title: 'Recessed Handle', note: 'Easy to carry', Icon: Hand },
  { title: 'Status Indicator', note: 'SOC / charge level', Icon: BatteryMedium },
  { title: 'Screw Assembly', note: 'Secure & durable', Icon: Cog },
];

/** Use case: the wall mount battery installed in a home, with its features. */
export default function HomeStoragePage({ settings }) {
  const { navy, yellow } = settings.colors;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Battery Energy Storage" badge="Home View" />

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 18, padding: '0 36px 18px' }}>
        {/* ---------- title band ---------- */}
        <section
          style={{
            position: 'relative', borderRadius: 22, overflow: 'hidden', color: '#FFFFFF', padding: '28px 30px 54px',
            background: `radial-gradient(110% 100% at 85% 0%, #24589A 0%, ${navy} 50%, #041A33 100%)`,
            boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ position: 'absolute', right: -8, top: -24, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }} aria-hidden>
            HOME
          </div>
          <div style={{ position: 'absolute', left: 0, top: 28, width: 5, height: 70, borderRadius: '0 4px 4px 0', background: yellow }} aria-hidden />
          <PerspectiveFloor height={42} cell={34} glow={yellow} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Use Case</div>
            <h1 style={{ margin: '6px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 42, lineHeight: 1, letterSpacing: '-0.02em', color: yellow, textShadow: '0 1px 0 #D99A00, 0 2px 0 #C78C00, 0 3px 0 #B47F00, 0 4px 0 #9E6F00, 0 16px 26px rgba(0,0,0,0.45)' }}>
              Home Energy Storage
            </h1>
            <p style={{ margin: '12px 0 0', fontSize: 13.5, fontWeight: 500, color: 'rgba(255,255,255,0.88)' }}>Wall mount battery installed in a modern home.</p>
          </div>
        </section>

        {/* ---------- picture: fills the free height; trims the left so the battery and its labels stay in view ---------- */}
        <figure style={{ flex: 1, minHeight: 0, margin: 0, borderRadius: 18, overflow: 'hidden', border: '1px solid #E1E8F1', boxShadow: '0 30px 46px -28px rgba(8,43,80,0.6)', background: '#101B20' }}>
          <img
            src={IMAGE}
            alt="Belding wall mount battery in a home, with its enclosure, power indicator, handle, status indicator and screw assembly labelled"
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '82% center', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          />
        </figure>

        {/* ---------- key features ---------- */}
        <section>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#B57A00' }}>Design details</div>
              <h2 style={{ margin: '3px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 16, letterSpacing: '0.04em', textTransform: 'uppercase', color: navy }}>Key Features</h2>
            </div>
            <div style={{ flex: 1, height: 1, marginBottom: 6, background: 'linear-gradient(90deg, #D9E2EE 0%, rgba(217,226,238,0) 100%)' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${FEATURES.length}, 1fr)`, gap: 10 }}>
            {FEATURES.map(({ title, note, Icon }) => (
              <div
                key={title}
                style={{
                  position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10, padding: '18px 10px 16px', borderRadius: 14, overflow: 'hidden',
                  background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: '0 18px 30px -22px rgba(8,43,80,0.55), 0 2px 6px -3px rgba(8,43,80,0.12)',
                }}
              >
                <div style={{ position: 'absolute', left: 18, right: 18, top: 0, height: 3, borderRadius: '0 0 3px 3px', background: yellow }} aria-hidden />
                <IconTile Icon={Icon} size={42} yellow={yellow} navy={navy} />
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, fontWeight: 800, lineHeight: 1.25, color: navy }}>{title}</div>
                  <div style={{ marginTop: 4, fontSize: 10.5, fontWeight: 500, color: '#6B7C90' }}>{note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <PageFooter settings={settings} />
    </div>
  );
}
