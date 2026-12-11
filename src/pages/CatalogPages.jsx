import { useEffect } from 'react';
import CatalogPreview from '../components/CatalogPreview';
import DownloadButton from '../components/DownloadButton';
import { useCatalog } from '../context/CatalogContext';
import { buildSheets } from '../utils/catalogRenderer';

/** Every catalog page in print order, shown one below the other. */
export default function CatalogPages() {
  const { pages } = useCatalog();
  const sheets = buildSheets(pages);

  // Pages render after load, so honour a #page link (e.g. #about) once they exist.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <main className="h-full overflow-y-auto bg-[radial-gradient(120%_60%_at_50%_0%,#16345C_0%,#0A1A30_55%,#060F1D_100%)] bg-fixed">
      <div className="mx-auto flex max-w-[860px] flex-col gap-10 px-4 py-10 sm:gap-14 sm:py-14">
        {sheets.map((sheet) => (
          <div key={sheet.id} id={sheet.id} className="rounded-sm shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.06)]">
            <CatalogPreview sheet={sheet} shadow={false} />
          </div>
        ))}
      </div>
      <DownloadButton />
    </main>
  );
}
