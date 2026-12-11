import { Building2, Factory, Network, PlugZap, ShieldCheck, Sun } from 'lucide-react';
import { PageFooter, PageHeader } from './PageChrome';
import { PerspectiveFloor } from './Scene3D';

const USE_CASES = [
  { Icon: Sun, title: 'Renewable energy integration', text: 'Store surplus solar and wind generation, then dispatch it when renewable output falls or demand rises.' },
  { Icon: Network, title: 'Grid support & peak shaving', text: 'Shift energy across the day to reduce peak demand and support a more stable, flexible grid.' },
  { Icon: Factory, title: 'Commercial & industrial', text: 'Lower demand charges, manage time-of-use energy costs and support facility operations.' },
  { Icon: PlugZap, title: 'EV charging infrastructure', text: 'Add storage alongside charging hubs to help manage high-power charging demand and site capacity.' },
  { Icon: ShieldCheck, title: 'Backup for critical loads', text: 'Provide stored energy for essential operations when the grid supply is interrupted.' },
  { Icon: Building2, title: 'Microgrids & remote sites', text: 'Pair batteries with local generation to improve energy resilience in isolated or weak-grid locations.' },
];

export default function ApplicationsPage({ settings }) {
  const { navy, yellow } = settings.colors;

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Battery Energy Storage" badge="Applications" />

      <section style={{ position: 'relative', margin: '0 36px', minHeight: 190, flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden', borderRadius: 22, padding: '28px 34px', color: '#FFFFFF', background: `radial-gradient(110% 130% at 90% 0%, #24589A 0%, ${navy} 52%, #041A33 100%)`, boxShadow: '0 30px 50px -28px rgba(8,43,80,0.65), inset 0 1px 0 rgba(255,255,255,0.12)' }}>
        <div style={{ position: 'absolute', right: 20, top: 8, fontFamily: 'Montserrat, sans-serif', fontSize: 116, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.06em', color: 'rgba(255,255,255,0.045)' }} aria-hidden>BESS</div>
        <PerspectiveFloor height={90} cell={34} glow={yellow} />
        <div style={{ position: 'relative', maxWidth: 620 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: yellow }}>Flexible power. Practical impact.</div>
          <h1 style={{ margin: '10px 0 0', fontFamily: 'Montserrat, sans-serif', fontSize: 34, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-0.025em' }}>Where to Use Belding<br />Energy Storage</h1>
          <p style={{ margin: '12px 0 0', maxWidth: 560, fontSize: 12.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.82)' }}>Battery energy storage helps balance when energy is generated and when it is needed, across utility, commercial and industrial applications.</p>
        </div>
      </section>

      <section style={{ margin: '22px 36px 0', flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gridTemplateRows: 'repeat(3, 1fr)', gap: 12 }}>
        {USE_CASES.map(({ Icon, title, text }, index) => (
          <article key={title} style={{ position: 'relative', display: 'flex', gap: 15, alignItems: 'flex-start', padding: '20px 18px', overflow: 'hidden', borderRadius: 16, background: '#FFFFFF', border: '1px solid #E1E8F1', boxShadow: '0 14px 26px -20px rgba(8,43,80,0.5)' }}>
            <div style={{ width: 42, height: 42, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 13, color: yellow, background: navy, boxShadow: '0 8px 16px -8px rgba(8,43,80,0.55)' }}><Icon size={21} strokeWidth={2} /></div>
            <div style={{ position: 'relative', minWidth: 0 }}>
              <div style={{ marginBottom: 5, fontSize: 8, fontWeight: 800, letterSpacing: '0.18em', color: '#B57A00' }}>0{index + 1} / APPLICATION</div>
              <h2 style={{ margin: 0, fontFamily: 'Montserrat, sans-serif', fontSize: 14, lineHeight: 1.25, fontWeight: 800, color: navy }}>{title}</h2>
              <p style={{ margin: '7px 0 0', fontSize: 11, lineHeight: 1.5, color: '#4A5D73' }}>{text}</p>
            </div>
          </article>
        ))}
      </section>

      <PageFooter settings={settings} />
    </div>
  );
}
