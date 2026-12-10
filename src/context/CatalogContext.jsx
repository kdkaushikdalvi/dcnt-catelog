import { createContext, useContext, useMemo, useReducer } from 'react';
import productsData from '../data/batteryProducts.json';
import pagesData from '../data/catalogPages.json';
import defaultSettings from '../data/defaultSettings.json';
import defaultCover from '../data/coverPage.json';
import mockSpecs from '../data/mockSpecs.json';
import { clearState } from '../utils/storage';
import { SPEC_FIELDS } from '../utils/catalogRenderer';

const EMPTY_SPECS = Object.fromEntries(SPEC_FIELDS.map((f) => [f.key, '']));
const EMPTY_DATASHEET = { revision: '', approvedBy: '', approvalDate: '', status: '' };
const PAGE_DEFAULTS = { title: '', subtitle: '', imageScale: 100, spacing: 24, align: 'center', valign: 'end' };

/** Fill empty fields from `mock`; real (non-empty) values always win. */
function fillBlanks(real = {}, mock = {}) {
  const out = { ...real };
  for (const [k, v] of Object.entries(mock)) if (!String(out[k] ?? '').trim()) out[k] = v;
  return out;
}

export function buildDefaultState() {
  const useMock = Boolean(defaultSettings.useMockData);
  return {
    catalogTitle: pagesData.catalog.title,
    products: productsData.products.map((p) => ({
      ...structuredClone(p),
      specs: useMock ? fillBlanks(p.specs, mockSpecs.products[p.id]) : { ...p.specs },
    })),
    pages: pagesData.pages.map(({ pageNumber, voltage, datasheet }) => ({
      pageNumber, voltage, ...PAGE_DEFAULTS,
      datasheet: useMock ? fillBlanks({ ...EMPTY_DATASHEET, ...datasheet }, mockSpecs.datasheets[pageNumber]) : { ...EMPTY_DATASHEET, ...datasheet },
    })),
    cover: structuredClone(defaultCover),
    settings: structuredClone(defaultSettings),
  };
}

/** Merge saved data over defaults so newly added fields always exist. */
function hydrate(saved) {
  const base = buildDefaultState();
  if (!saved) return base;
  return {
    ...base,
    ...saved,
    pages: (saved.pages ?? base.pages).map((p) => ({ ...PAGE_DEFAULTS, ...p })),
    products: (saved.products ?? base.products).map((p) => ({
      imageScale: 100, label: p.capacity, active: true, ...p,
      specs: { ...EMPTY_SPECS, ...p.specs },
    })),
    cover: { ...base.cover, ...saved.cover },
    settings: {
      ...base.settings, ...saved.settings,
      colors: { ...base.settings.colors, ...saved.settings?.colors },
    },
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'product/update':
      return {
        ...state,
        products: state.products.map((p) => (p.id === action.id ? { ...p, ...action.patch } : p)),
      };
    case 'product/spec':
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.id ? { ...p, specs: { ...p.specs, [action.key]: action.value } } : p,
        ),
      };
    case 'product/add': {
      const order = Math.max(-1, ...state.products.map((p) => p.order)) + 1;
      return { ...state, products: [...state.products, { ...action.product, order }] };
    }
    case 'product/delete':
      return { ...state, products: state.products.filter((p) => p.id !== action.id) };
    case 'product/move': {
      // Swap order with the neighbour on the same page.
      const p = state.products.find((x) => x.id === action.id);
      const siblings = state.products
        .filter((x) => x.pageNumber === p.pageNumber)
        .sort((a, b) => a.order - b.order);
      const idx = siblings.findIndex((x) => x.id === p.id);
      const other = siblings[idx + action.dir];
      if (!other) return state;
      return {
        ...state,
        products: state.products.map((x) =>
          x.id === p.id ? { ...x, order: other.order } : x.id === other.id ? { ...x, order: p.order } : x,
        ),
      };
    }
    case 'page/update':
      return {
        ...state,
        pages: state.pages.map((pg) => (pg.pageNumber === action.pageNumber ? { ...pg, ...action.patch } : pg)),
      };
    case 'cover/update':
      return { ...state, cover: { ...state.cover, ...action.patch } };
    case 'settings/update':
      return { ...state, settings: { ...state.settings, ...action.patch } };
    case 'settings/colors':
      return { ...state, settings: { ...state.settings, colors: { ...state.settings.colors, ...action.patch } } };
    case 'reset':
      return buildDefaultState();
    case 'reset/settings':
      return { ...state, settings: buildDefaultState().settings };
    default:
      return state;
  }
}

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  // The catalog is read-only: the data files in src/data are the single source
  // of truth. Drop any copy the old in-browser editor saved, so it can't hide
  // changes made to those files.
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    clearState();
    return hydrate(null);
  });
  const saveStatus = 'saved';

  const actions = useMemo(
    () => ({
      updateProduct: (id, patch) => dispatch({ type: 'product/update', id, patch }),
      updateSpec: (id, key, value) => dispatch({ type: 'product/spec', id, key, value }),
      addProduct: (product) => dispatch({ type: 'product/add', product }),
      deleteProduct: (id) => dispatch({ type: 'product/delete', id }),
      moveProduct: (id, dir) => dispatch({ type: 'product/move', id, dir }),
      updatePage: (pageNumber, patch) => dispatch({ type: 'page/update', pageNumber, patch }),
      updateCover: (patch) => dispatch({ type: 'cover/update', patch }),
      updateSettings: (patch) => dispatch({ type: 'settings/update', patch }),
      updateColors: (patch) => dispatch({ type: 'settings/colors', patch }),
      resetSettings: () => dispatch({ type: 'reset/settings' }),
      resetAll: () => {
        clearState();
        dispatch({ type: 'reset' });
      },
    }),
    [],
  );

  const value = useMemo(() => ({ ...state, ...actions, saveStatus }), [state, actions, saveStatus]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider');
  return ctx;
}
