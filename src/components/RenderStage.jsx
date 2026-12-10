import { createPortal } from 'react-dom';
import { useCatalog } from '../context/CatalogContext';
import { getPageSize } from '../utils/catalogRenderer';
import CatalogPage from './catalog/CatalogPage';

/**
 * All catalog pages at 1:1 print size, kept off-screen. Exports rasterise
 * these nodes, and the print stylesheet shows only this container — so PDF,
 * PNG and print output never include dashboard UI.
 */
export default function RenderStage() {
  const { pages, settings } = useCatalog();
  const size = getPageSize(settings);
  const order = [1, ...pages.map((p) => p.pageNumber).sort((a, b) => a - b)];
  const [wmm, hmm] = size.mm;

  return createPortal(
    <div id="render-stage" aria-hidden>
      <style>{`
        @page { size: ${wmm}mm ${hmm}mm; margin: 0; }
        @media print {
          #render-stage .catalog-page { width: ${wmm}mm !important; height: ${hmm}mm !important; }
        }
      `}</style>
      {order.map((n) => (
        <div key={n} className="render-stage-sheet">
          <CatalogPage pageNumber={n} stage />
        </div>
      ))}
    </div>,
    document.body,
  );
}
