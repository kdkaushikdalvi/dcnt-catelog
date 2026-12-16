/**
 * Pure helpers that turn catalog data into what a page renders.
 */
/**
 * Datasheet schema: sections in print order, each with its fields.
 * `sheet` is the page of a series' spread (1, 2, 3 …) the section prints on.
 * Labels follow the technical datasheet wording.
 */
export const SPEC_SECTIONS = [
  {
    id: 'identification', title: 'Product identification', icon: 'Tag', sheet: 1,
    fields: [
      { key: 'productName', label: 'Product name' },
      { key: 'nominalVoltage', label: 'Nominal voltage', emphasis: true },
      { key: 'ratedCapacity', label: 'Capacity', emphasis: true },
      { key: 'cellChemistry', label: 'Cell chemistry' },
      { key: 'packConfiguration', label: 'Pack configuration' },
      { key: 'nominalEnergy', label: 'Nominal energy (as listed)' },
    ],
  },
  {
    id: 'electrical', title: 'Electrical specifications', icon: 'Zap', sheet: 1,
    fields: [
      { key: 'operatingVoltageRange', label: 'Operating voltage range' },
      { key: 'maxChargeCurrent', label: 'Maximum continuous charge current' },
      { key: 'maxDischargeCurrent', label: 'Maximum continuous discharge current' },
      { key: 'recommendedRate', label: 'Recommended charge/discharge rate' },
      { key: 'maxPower', label: 'Maximum charge/discharge power' },
      { key: 'internalResistance', label: 'DC internal resistance' },
      { key: 'selfDischarge', label: 'Self-discharge' },
    ],
  },
  {
    id: 'environment', title: 'Operating and environmental conditions', icon: 'Thermometer', sheet: 2,
    fields: [
      { key: 'chargeTemperature', label: 'Charge temperature range' },
      { key: 'dischargeTemperature', label: 'Discharge temperature range' },
      { key: 'storageTemperature', label: 'Storage temperature range' },
      { key: 'maxAltitude', label: 'Maximum installation altitude' },
      { key: 'coolingMethod', label: 'Cooling method' },
      { key: 'derating', label: 'Temperature/altitude derating' },
      { key: 'installationEnvironment', label: 'Installation environment' },
    ],
  },
  {
    id: 'mechanical', title: 'Mechanical and installation data', icon: 'Ruler', sheet: 2,
    fields: [
      { key: 'dimensions', label: 'Dimensions (L × W × H) (Tolerance: ±1 mm)' },
      { key: 'weight', label: 'Weight' },
      { key: 'mountingMethod', label: 'Mounting method' },
      { key: 'installationOrientation', label: 'Installation orientation' },
      { key: 'communicationConnector', label: 'Communication connector' },
      { key: 'ipRating', label: 'IP rating' },
    ],
  },
  {
    id: 'bms', title: 'BMS, communication and protection', icon: 'Cpu', sheet: 3,
    fields: [
      { key: 'bmsModel', label: 'BMS make/model' },
      { key: 'cellVoltageMonitoring', label: 'Cell voltage monitoring' },
      { key: 'temperatureSensing', label: 'Temperature sensing' },
      { key: 'protectionFunctions', label: 'Protection functions' },
      { key: 'isolationDevices', label: 'Isolation/switching devices' },
      { key: 'communicationInterfaces', label: 'Communication interfaces' },
      { key: 'protocolSettings', label: 'Protocol and settings' },
      { key: 'statusSignals', label: 'Available status/alarm signals' },
      { key: 'emergencyIsolation', label: 'Emergency isolation method' },
    ],
  },
  {
    id: 'performance', title: 'Performance and service life', icon: 'RefreshCw', sheet: 3,
    fields: [
      { key: 'cycleLife', label: 'Cycle life' },
      { key: 'roundTripEfficiency', label: 'Round-trip efficiency' },
      { key: 'eolCriterion', label: 'End-of-life capacity criterion' },
      { key: 'recommendedDod', label: 'Recommended depth of discharge' },
      { key: 'capacityRetention', label: 'Capacity retention' },
      { key: 'performanceTest', label: 'Performance test reference' },
    ],
  },
  {
    id: 'compliance', title: 'Safety, compliance and documentation', icon: 'ShieldCheck', sheet: 3,
    fields: [
      { key: 'productStandards', label: 'Applicable product standards' },
      { key: 'certifications', label: 'Certifications/approvals' },
      { key: 'transportCompliance', label: 'Transport compliance' },
      { key: 'safetyDataSheet', label: 'Safety data sheet' },
      { key: 'manual', label: 'Installation/operation manual' },
      { key: 'warranty', label: 'Warranty' },
    ],
  },
];

export const SPEC_FIELDS = SPEC_SECTIONS.flatMap((s) => s.fields);

/** Datasheet control fields stored per series (revision / approval). */
export const DATASHEET_FIELDS = [
  { key: 'revision', label: 'Revision' },
  { key: 'approvedBy', label: 'Approved by' },
  { key: 'approvalDate', label: 'Approval date' },
  { key: 'status', label: 'Approval status' },
];

/** Pixel size at 96 dpi plus the physical size used for PDF/print. */
export const PAGE_SIZES = {
  A4: { label: 'A4 Portrait (210 × 297 mm)', width: 794, height: 1123, mm: [210, 297], jspdf: 'a4' },
  Letter: { label: 'US Letter Portrait (8.5 × 11 in)', width: 816, height: 1056, mm: [215.9, 279.4], jspdf: 'letter' },
};

export const getPageSize = (settings) => PAGE_SIZES[settings?.pageSize] ?? PAGE_SIZES.A4;

/** Number of printed pages each series occupies (follows the schema). */
export const SERIES_SHEETS = Math.max(...SPEC_SECTIONS.map((s) => s.sheet));

/**
 * The catalog in print order. Cover, contents, a home-storage visual,
 * company profile, product overview, numbered series and back cover
 * are unnumbered;
 * series pages are numbered 01, 02, … in sequence.
 */
/** Categories laid out on one product page (image + table) instead of a 3-page series. */
export const isSinglePage = (page) => Boolean(page.wallMount || page.rack || page.rackMounted || page.cabinet);

/**
 * Series that get datasheet pages (tables). `overviewOnly` series (48V, 51.2V)
 * only appear on Our Products, holding their wall mount and rack models.
 */
export const hasSeriesSheets = (page) => !isSinglePage(page) && !page.overviewOnly;

/** Categories with one numbered catalog page of their own (image + spec table). */
export const hasOwnPage = (page) => Boolean(page.rackMounted || page.cabinet);

/**
 * The catalog in print order. With `products`, pages that would be empty are
 * left out: a series or category with no active models, and a category's
 * datasheet part where no model has any of that part's rows filled in.
 */
export function buildSheets(pages, products = null) {
  const active = (page) => !products || products.some((p) => p.active && p.pageNumber === page.pageNumber);
  const partHasRows = (page, part) => !products || SPEC_SECTIONS.some((s) => s.sheet === part
    && s.fields.some((f) => products.some((p) => p.active && p.pageNumber === page.pageNumber && !isSpecMissing(p, f.key))));
  const sheets = [
    { id: 'cover', kind: 'cover' },
    { id: 'index', kind: 'index' },
    { id: 'about', kind: 'about' },
  ];
  // Our Products: one page per battery series (wall mount / rack models sit inside theirs);
  // neighbouring series with the same `ourProductsGroup` share a page
  const groups = [];
  [...pages].filter((p) => !isSinglePage(p) && (p.overviewOnly || active(p))).sort((a, b) => a.pageNumber - b.pageNumber).forEach((page) => {
    const last = groups[groups.length - 1];
    if (page.ourProductsGroup && last?.key === page.ourProductsGroup) last.pageNumbers.push(page.pageNumber);
    else groups.push({ key: page.ourProductsGroup, pageNumbers: [page.pageNumber] });
  });
  groups.forEach(({ pageNumbers }, i) => {
    sheets.push({ id: `our-products-${pageNumbers.join('-')}`, kind: 'our-products', pageNumbers, first: i === 0 });
  });
  const homeStorage = { id: 'home-storage', kind: 'home-storage' };
  let no = 0;
  [...pages].sort((a, b) => a.pageNumber - b.pageNumber).forEach((page) => {
    // Wall mount / rack models and overview-only series appear on Our
    // Products alone, so they get no datasheet pages of their own.
    if (!active(page)) return; // nothing to show: no page at all
    if (hasOwnPage(page)) {
      // rack mounted battery / cabinet: an image page, then the datasheet parts (filled rows only)
      no += 1;
      sheets.push({ id: `category-${page.pageNumber}`, kind: 'wall-mount', pageNumber: page.pageNumber, no });
      for (let part = 1; part <= SERIES_SHEETS; part += 1) {
        if (!partHasRows(page, part)) continue;
        no += 1;
        sheets.push({ id: `category-${page.pageNumber}-${part}`, kind: 'series', pageNumber: page.pageNumber, part, no, hideEmpty: true });
      }
      return;
    }
    if (!hasSeriesSheets(page)) return;
    // part 0 is the product image page; the datasheet parts follow it
    for (let part = 0; part <= SERIES_SHEETS; part += 1) {
      no += 1;
      sheets.push({ id: `series-${page.pageNumber}-${part}`, kind: 'series', pageNumber: page.pageNumber, part, no });
    }
  });
  // Keep one Home View after all numbered product pages.
  sheets.push(homeStorage);
  sheets.push({ id: 'home-view-villa', kind: 'home-view-villa' });
  sheets.push({ id: 'home-view-apartment', kind: 'home-view-apartment' });
  sheets.push({ id: 'back', kind: 'back' });
  return sheets;
}

/** Total of numbered pages, for "03 / 16" badges. */
export const numberedPageCount = (pages, products = null) => buildSheets(pages, products).filter((s) => s.no).length;

export const padNo = (n) => String(n).padStart(2, '0');

/**
 * Models that show the same picture are drawn once, captioned with all of
 * them: the 240V 200Ah and 314Ah racks become one image labelled "200Ah / 314Ah".
 * `items` are { product, src }; returns the same shape with merged products.
 */
export function mergeSameImage(items) {
  const out = [];
  items.forEach(({ product, src }) => {
    const prev = out.find((o) => src && o.src === src);
    if (!prev) { out.push({ product, src, list: [product] }); return; }
    prev.list.push(product);
    prev.product = {
      ...prev.list[0],
      id: prev.list.map((p) => p.id).join(' / '),
      label: prev.list.map((p) => p.label || p.capacity).join(' / '),
    };
  });
  return out.map(({ product, src }) => ({ product, src }));
}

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
  if (key === 'warranty') return '3–4 Years';
  if (key === 'maxChargeCurrent' || key === 'maxDischargeCurrent') return '0.5C';
  const v = product.specs?.[key];
  if (key === 'recommendedRate' && String(v).trim() === '0.5C / 0.5C') return '0.5C';
  return v != null && String(v).trim() !== '' ? String(v) : settings.missingValueText || 'Not Specified';
}

export const isSpecMissing = (product, key) => (key === 'warranty' || key === 'maxChargeCurrent' || key === 'maxDischargeCurrent') ? false : !String(product.specs?.[key] ?? '').trim();

export function missingSpecCount(product) {
  return SPEC_FIELDS.filter((f) => isSpecMissing(product, f.key)).length;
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
