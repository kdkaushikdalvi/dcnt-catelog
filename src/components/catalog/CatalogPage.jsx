import { useCatalog } from '../../context/CatalogContext';
import { getPageProducts, getPageSize } from '../../utils/catalogRenderer';
import CoverPage from './CoverPage';
import TechnicalPage from './TechnicalPage';
import IndexPage from './IndexPage';
import BackCover from './BackCover';

/**
 * A single catalog page at its true print size (A4: 794 × 1123 px @ 96 dpi).
 * pageNumber: 1 = cover, 'index' = contents, 2… = series pages, 'back' = back cover.
 * Contains no app chrome — this exact DOM is what gets exported.
 */
export default function CatalogPage({ pageNumber, stage = false }) {
  const { pages, products, cover, settings } = useCatalog();
  const size = getPageSize(settings);
  const page = pages.find((p) => p.pageNumber === pageNumber);

  return (
    <div
      className="catalog-page"
      data-catalog-page={stage ? pageNumber : undefined}
      style={{
        position: 'relative', width: size.width, height: size.height, overflow: 'hidden', flexShrink: 0,
        background: settings.colors.background, fontFamily: "Inter, 'Segoe UI', Arial, sans-serif", color: '#14263D',
        WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact',
      }}
    >
      {pageNumber === 1 ? (
        <CoverPage cover={cover} settings={settings} pages={pages} products={products} />
      ) : pageNumber === 'index' ? (
        <IndexPage pages={pages} products={products} settings={settings} />
      ) : pageNumber === 'back' ? (
        <BackCover cover={cover} settings={settings} pages={pages} products={products} />
      ) : page ? (
        <TechnicalPage page={page} products={getPageProducts(products, pageNumber)} settings={settings} totalPages={pages.length} />
      ) : null}
    </div>
  );
}
