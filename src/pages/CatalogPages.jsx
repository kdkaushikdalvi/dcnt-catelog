import { useEffect, useMemo, useRef } from 'react';
import CatalogPreview from '../components/CatalogPreview';
import DownloadButton from '../components/DownloadButton';
import ScrollProgress from '../components/ScrollProgress';
import ThemeToggle from '../components/ThemeToggle';
import { useCatalog } from '../context/CatalogContext';
import { buildSheets } from '../utils/catalogRenderer';

/** Every catalog page in print order, shown one below the other. */
export default function CatalogPages() {
  const { pages, products } = useCatalog();
  const sheets = buildSheets(pages, products);
  const scrollRef = useRef(null);
  const idKey = sheets.map((sheet) => sheet.id).join('|');
  const sheetIds = useMemo(() => idKey.split('|'), [idKey]);

  // Pages render after load, so honour a #page link (e.g. #about) once they exist.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <>
      <main ref={scrollRef} className="catalog-scroll h-full overflow-y-scroll bg-[#D5DDE8] transition-colors duration-300 [.theme-dark_&]:bg-[#0B1626]">
        <div className="mx-auto flex max-w-[860px] flex-col gap-10 px-4 pt-10 pb-36 sm:gap-14 sm:pt-14">
          {sheets.map((sheet) => (
            <div key={sheet.id} id={sheet.id} className="rounded-sm shadow-[0_0_24px_2px_rgba(8,43,80,0.25),0_12px_28px_-10px_rgba(8,43,80,0.3)]">
              <CatalogPreview sheet={sheet} shadow={false} />
            </div>
          ))}
        </div>
      </main>
      <ThemeToggle />
      <DownloadButton />
      <ScrollProgress scrollRef={scrollRef} sheetIds={sheetIds} />
    </>
  );
}
