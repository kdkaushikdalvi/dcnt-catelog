import { useCatalog } from '../../context/CatalogContext';
import { getPageProducts, getPageSize, numberedPageCount, hasOwnPage } from '../../utils/catalogRenderer';
import CoverPage from './CoverPage';
import TechnicalPage from './TechnicalPage';
import DatasheetPage from './DatasheetPage';
import IndexPage from './IndexPage';
import BackCover from './BackCover';
import AboutPage from './AboutPage';
import HomeStoragePage from './HomeStoragePage';
import HomeViewVillaPage from './HomeViewVillaPage';
import HomeViewApartmentPage from './HomeViewApartmentPage';
import OurProductsPage from './OurProductsPage';
import WallMountProductPage from './WallMountProductPage';

/**
 * A single catalog page at its true print size (A4: 794 × 1123 px @ 96 dpi).
 * `sheet` comes from buildSheets(): cover, index, series (part 1…n), about or back.
 */
export default function CatalogPage({ sheet }) {
  const { pages, products, cover, settings } = useCatalog();
  const size = getPageSize(settings);
  const page = sheet.kind === 'series' || sheet.kind === 'wall-mount' ? pages.find((p) => p.pageNumber === sheet.pageNumber) : null;
  const total = numberedPageCount(pages, products);

  let content = null;
  if (sheet.kind === 'cover') content = <CoverPage cover={cover} settings={settings} pages={pages} products={products} />;
  else if (sheet.kind === 'index') content = <IndexPage pages={pages} products={products} settings={settings} />;
  else if (sheet.kind === 'about') content = <AboutPage settings={settings} />;
  else if (sheet.kind === 'our-products') content = <OurProductsPage pages={pages} products={products} settings={settings} pageNumbers={sheet.pageNumbers} first={sheet.first} />;
  else if (sheet.kind === 'home-storage') content = <HomeStoragePage settings={settings} />;
  else if (sheet.kind === 'home-view-villa') content = <HomeViewVillaPage settings={settings} />;
  else if (sheet.kind === 'home-view-apartment') content = <HomeViewApartmentPage settings={settings} />;
  else if (sheet.kind === 'wall-mount' && page) content = <WallMountProductPage page={page} products={getPageProducts(products, page.pageNumber)} settings={settings} pageNo={sheet.no} totalPages={total} heroOnly={hasOwnPage(page)} />;
  else if (sheet.kind === 'back') content = <BackCover cover={cover} settings={settings} pages={pages} products={products} />;
  else if (page) {
    const list = getPageProducts(products, page.pageNumber);
    // part 0: the series' product image page; then its datasheet parts
    content = sheet.part === 0
      ? <TechnicalPage page={page} products={list} settings={settings} pageNo={sheet.no} totalPages={total} />
      : <DatasheetPage page={page} products={list} settings={settings} part={sheet.part} pageNo={sheet.no} totalPages={total} hideEmpty={sheet.hideEmpty} />;
  }

  return (
    <div
      className={`catalog-page ${sheet.kind !== 'cover' && sheet.kind !== 'back' ? 'interior-page' : ''}`}
      style={{
        position: 'relative', width: size.width, height: size.height, overflow: 'hidden', flexShrink: 0,
        background: settings.colors.background, fontFamily: "Inter, 'Segoe UI', Arial, sans-serif", color: '#14263D',
        WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact',
      }}
    >
      {content}
    </div>
  );
}
