import CatalogPreview from '../components/CatalogPreview';
import { useCatalog } from '../context/CatalogContext';

/** Every catalog page, cover first, shown one below the other. */
export default function CatalogPages() {
  const { pages } = useCatalog();
  const order = [1, ...pages.map((p) => p.pageNumber).sort((a, b) => a - b)];

  return (
    <main className="h-full overflow-y-auto bg-slate-200/70">
      <div className="mx-auto flex max-w-[860px] flex-col gap-8 px-4 py-8 sm:gap-10 sm:py-10">
        {order.map((n) => (
          <CatalogPreview key={n} pageNumber={n} />
        ))}
      </div>
    </main>
  );
}
