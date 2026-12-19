import { PageFooter, PageHeader } from './PageChrome';

const IMAGE = `${import.meta.env.BASE_URL}belding-home-apartment-plan.png`;

/** Third residential Home View example, featuring an apartment plan. */
export default function HomeViewApartmentPage({ settings }) {
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)' }}>
      <PageHeader settings={settings} label="Battery Energy Storage" badge="Home View 03" />
      <figure style={{ position: 'relative', flex: 1, minHeight: 0, margin: '0 36px', overflow: 'hidden', display: 'grid', placeItems: 'center', borderRadius: 20, background: '#0A1A30', boxShadow: '0 30px 46px -28px rgba(8,43,80,0.6)' }}>
        <img src={IMAGE} alt="Apartment floor plan showing Belding home battery storage across living areas" style={{ position: 'absolute', inset: '-4%', width: '108%', height: '108%', objectFit: 'cover', filter: 'blur(22px) brightness(0.48) var(--photo-filter, opacity(1))', transform: 'scale(1.03)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(145deg, rgba(7,25,42,0.18), rgba(7,25,42,0.02) 48%, rgba(7,25,42,0.25))' }} />
        <img src={IMAGE} alt="Belding home battery apartment plan with kitchen, bedroom, living room, bathroom and utility areas" style={{ position: 'relative', zIndex: 1, display: 'block', width: '100%', height: '100%', objectFit: 'contain', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }} />
      </figure>
      <PageFooter settings={settings} />
    </div>
  );
}
