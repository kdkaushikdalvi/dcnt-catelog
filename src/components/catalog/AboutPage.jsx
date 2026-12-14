import about from '../../data/aboutPage.json';
import { PageFooter, PageHeader } from './PageChrome';

const INK = '#082B50';
const MUTED = '#52657A';

/** Shared style for the opening and closing quote marks, so both match. */
const QUOTE_MARK = { fontFamily: 'Georgia, serif', fontStyle: 'normal', fontWeight: 700, fontSize: 20, lineHeight: 0, verticalAlign: '-0.25em' };

/** Small uppercase label above a heading or block of text. */
function Label({ children }) {
  return <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B87800' }}>{children}</div>;
}

/**
 * Company profile page: a plain black-and-white layout, centred on the page,
 * reading who we are → intro → mission & vision.
 */
export default function AboutPage({ settings }) {
  const { navy, yellow } = settings.colors;
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(145deg, #FFFFFF 0%, #F2F7FC 100%)', color: INK }}>
      <PageHeader settings={settings} label="Company Profile" badge="About Us" />

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 72px' }}>
        <div style={{ width: '100%', maxWidth: 650 }}>
          {/* who we are */}
          <div style={{ position: 'relative', overflow: 'hidden', padding: '24px 0 22px' }}>
            <div style={{ position: 'absolute', right: -54, top: -70, width: 180, height: 180, borderRadius: '50%', background: `${yellow}12` }} aria-hidden />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 20 }}>
              <div>
                <Label>Who We Are</Label>
                <h1 style={{ margin: '10px 0 0', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: '-0.03em', color: INK }}>{about.title}</h1>
              </div>
            </div>
            <div style={{ width: 64, height: 4, margin: '22px 0 18px', borderRadius: 4, background: yellow }} />
            <p style={{ position: 'relative', margin: 0, fontSize: 14.5, fontWeight: 600, lineHeight: 1.8, color: '#29445E' }}>{about.intro}</p>
          </div>

          {/* supporting paragraphs, only when there is text */}
          {about.paragraphs?.map((t, i) => (
            <p key={i} style={{ margin: '18px 12px 0', fontSize: 13, lineHeight: 1.75, color: MUTED, textAlign: 'center' }}>{t}</p>
          ))}

          {/* mission & vision */}
          <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column' }}>
            {[
              { no: '01', word: 'Mission', text: about.mission },
              { no: '02', word: 'Vision', text: about.vision },
            ].map((item) => (
              <div
                key={item.word}
                style={{ display: 'grid', gridTemplateColumns: '150px 1fr', alignItems: 'center', columnGap: 28, padding: '24px 4px', borderTop: '1px solid #C9D8E7', background: 'transparent' }}
              >
                <div style={{ position: 'relative', paddingLeft: 18 }}>
                  <div style={{ position: 'absolute', left: 0, top: 2, bottom: 2, width: 4, borderRadius: 4, background: yellow }} />
                  <Label>Our</Label>
                  <div style={{ marginTop: 5, fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 20, letterSpacing: '0.04em', textTransform: 'uppercase', color: navy }}>{item.word}</div>
                </div>
                <blockquote style={{ margin: 0 }}>
                  <p style={{ margin: 0, fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: 16, fontWeight: 400, lineHeight: 1.6, color: INK }}>
                    <span aria-hidden style={{ ...QUOTE_MARK, color: yellow, marginRight: 3 }}>&ldquo;</span>
                    {item.text}
                    <span aria-hidden style={{ ...QUOTE_MARK, color: yellow, marginLeft: 3 }}>&rdquo;</span>
                  </p>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </main>

      <PageFooter settings={settings} />
    </div>
  );
}
