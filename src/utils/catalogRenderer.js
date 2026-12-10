/**
 * Pure helpers that turn catalog data into what a page renders.
 */
export const SPEC_FIELDS = [
  { key: 'nominalVoltage', label: 'Nominal Voltage', placeholder: 'e.g. 12.8V' },
  { key: 'ratedCapacity', label: 'Rated Capacity', placeholder: 'e.g. 100Ah' },
  { key: 'nominalEnergy', label: 'Nominal Energy', placeholder: 'e.g. 1280Wh' },
  { key: 'chargingVoltage', label: 'Charging Voltage', placeholder: 'e.g. 14.6V' },
  { key: 'dischargeCurrent', label: 'Discharge Current', placeholder: 'e.g. 100A' },
  { key: 'dimensions', label: 'Dimensions (L × W × H)', placeholder: 'e.g. 330 × 172 × 215 mm' },
  { key: 'weight', label: 'Weight', placeholder: 'e.g. 11 kg' },
  { key: 'ipRating', label: 'IP Rating', placeholder: 'e.g. IP65' },
];

/** Pixel size at 96 dpi plus the physical size used for PDF/print. */
export const PAGE_SIZES = {
  A4: { label: 'A4 Portrait (210 × 297 mm)', width: 794, height: 1123, mm: [210, 297], jspdf: 'a4' },
  Letter: { label: 'US Letter Portrait (8.5 × 11 in)', width: 816, height: 1056, mm: [215.9, 279.4], jspdf: 'letter' },
};

export const getPageSize = (settings) => PAGE_SIZES[settings?.pageSize] ?? PAGE_SIZES.A4;

/**
 * Printed page number. Internally the cover is page 1 and technical pages are
 * 2–9; in print the cover is unnumbered and the next page is page 01.
 */
export const padPageNumber = (n) => (Number(n) <= 1 ? 'Cover' : String(Number(n) - 1).padStart(2, '0'));

/** "Cover page" or "Page 01". */
export const pageLabel = (n) => (Number(n) <= 1 ? 'Cover page' : `Page ${padPageNumber(n)}`);

export const pageTitle = (page) => page.title?.trim() || `${page.voltage} Battery Series`;

export function pageSubtitle(page, settings) {
  return page.subtitle?.trim() || settings.catalogSubtitle;
}

export function getPageProducts(products, pageNumber, { includeInactive = false } = {}) {
  return products
    .filter((p) => p.pageNumber === pageNumber && (includeInactive || p.active))
    .sort((a, b) => a.order - b.order);
}

export function specValue(product, key, settings) {
  const v = product.specs?.[key];
  return v != null && String(v).trim() !== '' ? String(v) : settings.missingValueText || 'To be specified';
}

export const isSpecMissing = (product, key) => !String(product.specs?.[key] ?? '').trim();

export function missingSpecCount(product) {
  return SPEC_FIELDS.filter((f) => isSpecMissing(product, f.key)).length;
}

/** Layout tuning per number of products on a page. */
export function layoutFor(count) {
  switch (count) {
    case 0:
    case 1:
      return { itemWidth: 62, imageHeight: 330, labelSize: 22, tableFont: 13.5, firstCol: 40 };
    case 2:
      return { itemWidth: 42, imageHeight: 290, labelSize: 20, tableFont: 13, firstCol: 34 };
    case 3:
      return { itemWidth: 30, imageHeight: 250, labelSize: 18, tableFont: 12.5, firstCol: 28 };
    default:
      return { itemWidth: 23, imageHeight: 215, labelSize: 16, tableFont: 11.5, firstCol: 24 };
  }
}

/** Parses "12.8V" → 12.8 and "100Ah" → 100; returns NaN when not numeric. */
export const parseNumber = (s) => parseFloat(String(s).replace(/[^\d.]/g, ''));

/** Energy derived from voltage × capacity. Only used when the user asks for it. */
export function computeEnergy(voltage, capacity) {
  const v = parseNumber(voltage);
  const ah = parseNumber(capacity);
  if (!Number.isFinite(v) || !Number.isFinite(ah)) return '';
  const wh = v * ah;
  return wh >= 10000 ? `${+(wh / 1000).toFixed(2)} kWh` : `${Math.round(wh)} Wh`;
}

/** Sorts voltage strings numerically ("12.8V" < "48V" < "240V"). */
export const byVoltage = (a, b) => parseNumber(a) - parseNumber(b);
