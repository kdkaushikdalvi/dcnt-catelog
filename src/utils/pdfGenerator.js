import { toCanvas, getFontEmbedCSS } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { padPageNumber } from './catalogRenderer';

/**
 * Export engine.
 *
 * Every catalog page is rendered off-screen at its true size (see
 * RenderStage). Pages are rasterised straight from that DOM node — never from
 * the scaled dashboard previews — at a high pixel ratio (3× ≈ 288 dpi on A4),
 * then placed edge-to-edge on PDF pages of the exact physical size.
 */

export const QUALITY_PRESETS = {
  standard: { label: 'Standard (≈190 dpi)', pixelRatio: 2 },
  high: { label: 'High (≈290 dpi) — recommended for print', pixelRatio: 3 },
  ultra: { label: 'Ultra (≈380 dpi) — large files', pixelRatio: 4 },
};

let fontCssPromise = null;

function getStageNode(pageNumber) {
  const node = document.querySelector(`#render-stage [data-catalog-page="${pageNumber}"]`);
  if (!node) throw new Error(`Page ${pageNumber} is not available for rendering.`);
  return node;
}

async function waitForAssets(node) {
  if (document.fonts?.ready) await document.fonts.ready;
  const imgs = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          }),
    ),
  );
  await Promise.all(imgs.map((img) => img.decode?.().catch(() => {})));
}

async function renderPage(pageNumber, pixelRatio) {
  const node = getStageNode(pageNumber);
  await waitForAssets(node);
  if (!fontCssPromise) fontCssPromise = getFontEmbedCSS(node).catch(() => '');
  const fontEmbedCSS = await fontCssPromise;

  const width = node.offsetWidth;
  const height = node.offsetHeight;
  const options = {
    pixelRatio,
    width,
    height,
    canvasWidth: width,
    canvasHeight: height,
    cacheBust: false,
    fontEmbedCSS,
    backgroundColor: '#ffffff',
    style: { transform: 'none', margin: '0' },
  };
  // First pass warms the image cache (works around a known blank-image
  // issue in some browsers); the second pass is the real render.
  await toCanvas(node, { ...options, pixelRatio: 0.25 });
  return toCanvas(node, options);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const safeName = (s) => s.replace(/[^\w.-]+/g, '_').replace(/_+/g, '_');

function newPdf(pageSize) {
  return new jsPDF({ orientation: 'portrait', unit: 'mm', format: pageSize.mm, compress: true });
}

function addCanvasPage(pdf, canvas, pageSize, isFirst) {
  if (!isFirst) pdf.addPage(pageSize.mm, 'portrait');
  const [w, h] = pageSize.mm;
  const img = canvas.toDataURL('image/jpeg', 0.95);
  pdf.addImage(img, 'JPEG', 0, 0, w, h, undefined, 'FAST');
}

/**
 * @param {object} args
 * @param {number[]} args.pageNumbers  ordered page numbers (1 = cover)
 * @param {object} args.pageSize       from getPageSize()
 * @param {string} args.quality        key of QUALITY_PRESETS
 * @param {string} args.filename
 * @param {(done:number,total:number)=>void} [args.onProgress]
 */
export async function exportCatalogPDF({ pageNumbers, pageSize, quality = 'high', filename, onProgress, title }) {
  const { pixelRatio } = QUALITY_PRESETS[quality] ?? QUALITY_PRESETS.high;
  const pdf = newPdf(pageSize);
  pdf.setProperties({ title: title || filename, creator: 'BELDING Catalog Generator' });

  for (let i = 0; i < pageNumbers.length; i++) {
    onProgress?.(i, pageNumbers.length);
    const canvas = await renderPage(pageNumbers[i], pixelRatio);
    addCanvasPage(pdf, canvas, pageSize, i === 0);
    // Let the UI breathe between pages.
    await new Promise((r) => setTimeout(r, 0));
  }
  onProgress?.(pageNumbers.length, pageNumbers.length);

  const expected = pageNumbers.length;
  const actual = pdf.getNumberOfPages();
  if (actual !== expected) throw new Error(`PDF has ${actual} pages, expected ${expected}.`);

  downloadBlob(pdf.output('blob'), safeName(filename));
  return actual;
}

export async function exportPagePDF({ pageNumber, pageSize, quality = 'high', baseName }) {
  return exportCatalogPDF({
    pageNumbers: [pageNumber],
    pageSize,
    quality,
    filename: `${baseName}_Page-${padPageNumber(pageNumber)}.pdf`,
  });
}

export async function exportPagePNG({ pageNumber, quality = 'high', baseName }) {
  const { pixelRatio } = QUALITY_PRESETS[quality] ?? QUALITY_PRESETS.high;
  const canvas = await renderPage(pageNumber, pixelRatio);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  downloadBlob(blob, safeName(`${baseName}_Page-${padPageNumber(pageNumber)}.png`));
}

/** Uses the browser print dialog; print CSS shows only #render-stage. */
export function printCatalog() {
  window.print();
}
