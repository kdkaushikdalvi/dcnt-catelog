import CatalogPreview from '../components/CatalogPreview';
import { useCatalog } from '../context/CatalogContext';

/** Every catalog page, cover first, shown one below the other. */
export default function CatalogPages() {
  const { pages } = useCatalog();
  const order = [1, ...pages.map((p) => p.pageNumber).sort((a, b) => a - b)];

  return (
    <main className="h-full overflow-y-auto bg-[radial-gradient(120%_60%_at_50%_0%,#16345C_0%,#0A1A30_55%,#060F1D_100%)] bg-fixed">
      <div className="mx-auto flex max-w-[860px] flex-col gap-10 px-4 py-10 sm:gap-14 sm:py-14 [perspective:1600px]">
        {order.map((n) => (
          <div
            key={n}
            className="transition-transform duration-500 ease-out [transform:rotateX(2deg)] hover:[transform:rotateX(0deg)_translateY(-4px)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="rounded-sm shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.06)]">
              <CatalogPreview pageNumber={n} shadow={false} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
