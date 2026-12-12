import about from '../../data/aboutPage.json';
import { PageFooter, PageHeader } from './PageChrome';

const INK = '#111111';
const MUTED = '#555555';

/** Small uppercase label above a heading or block of text. */
function Label({ children }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#888888' }}>{children}</div>;
}

/**
 * Company profile page: a plain black-and-white layout, centred on the page,
 * reading who we are → intro → mission & vision.
 */
export default function AboutPage({ settings }) {
  const { navy, yellow } = settings.colors;
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: '#FFFFFF', color: INK }}>
      <PageHeader settings={settings} label="Company Profile" badge="About Us" />

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 72px' }}>
        <div style={{ width: '100%', maxWidth: 600 }}>
          {/* who we are */}
          <div style={{ textAlign: 'center' }}>
            <Label>Belding India Ltd</Label>
            <h1 style={{ margin: '12px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: '-0.02em' }}>{about.title}</h1>
            <div style={{ width: 48, height: 2, background: INK, margin: '24px auto 28px' }} />
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600, lineHeight: 1.8, color: '#333333' }}>{about.intro}</p>
          </div>

          {/* supporting paragraphs, only when there is text */}
          {about.paragraphs?.map((t, i) => (
            <p key={i} style={{ margin: '16px 0 0', fontSize: 13, lineHeight: 1.75, color: MUTED, textAlign: 'center' }}>{t}</p>
          ))}

          {/* mission & vision */}
          <div style={{ marginTop: 44, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { word: 'Mission', text: about.mission },
              { word: 'Vision', text: about.vision },
            ].map((item) => (
              <div
                key={item.word}
                style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '20px 24px', borderRadius: 12, background: '#F3F6FA', borderLeft: `4px solid ${yellow}` }}
              >
                <div style={{ width: 110, flexShrink: 0 }}>
                  <Label>Our</Label>
                  <div style={{ marginTop: 4, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 20, letterSpacing: '0.04em', textTransform: 'uppercase', color: navy }}>{item.word}</div>
                </div>
                <div style={{ alignSelf: 'stretch', width: 1, background: '#D5DEE9' }} />
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: MUTED }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <PageFooter settings={settings} />
    </div>
  );
}
