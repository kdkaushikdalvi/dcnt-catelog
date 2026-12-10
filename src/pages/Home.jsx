import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import RenderStage from '../components/RenderStage';
import { useImages } from '../context/ImageContext';
import { SECTIONS } from '../context/HomeNav';
import Dashboard from './Dashboard';
import CatalogEditor from './CatalogEditor';
import BatteryModels from './BatteryModels';
import DesignSettings from './DesignSettings';
import ExportCatalog from './ExportCatalog';
import ProductCatalog from './ProductCatalog';

const CONTENT = {
  overview: Dashboard,
  editor: CatalogEditor,
  models: BatteryModels,
  settings: DesignSettings,
  export: ExportCatalog,
  catalog: ProductCatalog,
};

/** The whole app on one scrolling page. */
export default function Home() {
  const { ready } = useImages();
  const scroller = useRef(null);
  const [active, setActive] = useState(SECTIONS[0].id);

  // Highlight the section currently in view.
  useEffect(() => {
    const root = scroller.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { root, rootMargin: '0px 0px -70% 0px' },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex h-full flex-col">
      <Header active={active} />
      <main ref={scroller} className="min-h-0 flex-1 overflow-y-auto">
        {SECTIONS.map(({ id, label, subtitle }, i) => {
          const Content = CONTENT[id];
          return (
            <section key={id} id={id} className={`scroll-mt-0 ${i ? 'border-t border-slate-200' : ''}`}>
              {id !== 'overview' && (
                <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
                  <h2 className="font-display text-xl font-bold text-navy-800">{label}</h2>
                  <p className="text-sm text-slate-500">{subtitle}</p>
                </div>
              )}
              <div className={id === 'editor' ? 'mt-4 lg:h-[calc(100vh-4rem)] lg:min-h-[640px]' : id === 'catalog' ? 'mt-4' : ''}>
                <Content />
              </div>
            </section>
          );
        })}
      </main>
      {ready && <RenderStage />}
    </div>
  );
}
