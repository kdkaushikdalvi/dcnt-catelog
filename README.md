# BELDING Low Voltage Battery Pack – Product Catalog Generator

React + Vite + Tailwind app that manages 16 battery models and generates the
9-page A4 product catalog (1 cover + 8 voltage-series pages) as PDF/PNG/print.

## Run

```bash
npm install
npm run dev        # http://localhost:5173 (or the next free port)
npm run build      # production build in dist/
```

## Official images

Drop files into these folders and they become the defaults automatically:

| Folder | Effect |
|---|---|
| `src/assets/cover/` | First image is used as the official cover (page 1), full-bleed |
| `src/assets/logo/` | First image replaces the built-in BELDING logo mark |
| `src/assets/batteries/` | `<productId>.png` (e.g. `BLD-128-100.png`) becomes that product's image. Otherwise the series image from `SERIES_IMAGE` in `src/utils/assets.js` is used (`battery-slim`, `battery-compact`, `battery-tall`) |

Images can also be uploaded in the app (Catalog Pages, Battery Models, Design Settings).
Without images, the app renders its built-in cover and 3D battery illustrations.

## Data

- `src/data/catalogPages.json` – page/voltage/capacity structure (source of truth)
- `src/data/batteryProducts.json` – the 16 initial models. Only nominal voltage and rated
  capacity are pre-filled; all other specs are blank and print as “To be specified” (or “-”).
- `src/data/defaultSettings.json`, `src/data/coverPage.json` – branding and cover text

User edits persist in `localStorage`; uploaded images are stored in IndexedDB
(avoids the ~5 MB localStorage limit). “Reset entire catalog” in Design Settings restores defaults.

## Export

Pages are laid out at true A4 size in an off-screen render stage and rasterised with
`html-to-image` (default 3× ≈ 290 dpi), then placed edge-to-edge in a `jsPDF` A4 document.
Printing uses a print stylesheet that outputs only the catalog pages.
