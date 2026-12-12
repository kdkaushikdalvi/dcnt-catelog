/**
 * Bundled image assets. Drop files into src/assets/... and they are picked up
 * automatically at build time:
 *   src/assets/cover/      → first image becomes the default cover
 *   src/assets/logo/       → first image becomes the default logo
 *   src/assets/logo-light/ → first image is the logo used on dark backgrounds
 *   src/assets/batteries/  → file named after a product ID (e.g. BLD-128-100.png)
 *                            becomes that product's default image
 */
const pick = (mods) => Object.values(mods)[0] ?? null;

const coverMods = import.meta.glob('../assets/cover/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' });
const logoMods = import.meta.glob('../assets/logo/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' });
const logoLightMods = import.meta.glob('../assets/logo-light/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' });
const batteryMods = import.meta.glob('../assets/batteries/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' });

export const bundledCover = pick(coverMods);
export const bundledLogo = pick(logoMods);
/** Logo version for dark backgrounds (e.g. the navy cover). */
export const bundledLogoLight = pick(logoLightMods);

const batteryByName = Object.fromEntries(
  Object.entries(batteryMods).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url]),
);

/**
 * Shared product renders, used when no <productId>.png exists.
 * Keyed by the voltage code in the product ID (BLD-<code>-<capacity>).
 *   battery-slim    – long flat pack
 *   battery-compact – medium box
 *   battery-tall    – tall cube
 */
const SERIES_IMAGE = {
  128: 'battery-slim', // 12.8V
  256: 'battery-slim', // 25.6V
  48: 'battery-compact', // 48V
  512: 'battery-compact', // 51.2V
  240: 'battery-tall', // 240V
  348: 'battery-tall', // 348V
  480: 'battery-tall', // 480V
  672: 'battery-tall', // 672V
};

/** A shared render by name, e.g. 'battery-tall'. */
export function bundledShape(name) {
  return batteryByName[name] ?? null;
}

export function bundledBatteryImage(productId) {
  if (!productId) return null;
  if (batteryByName[productId]) return batteryByName[productId];
  const capacity = productId.split('-').pop();
  if (batteryByName[`battery-${capacity}`]) return batteryByName[`battery-${capacity}`];
  const code = productId.split('-')[1];
  // a category render, e.g. BLD-RACK.png for every BLD-RACK-… model
  if (batteryByName[`BLD-${code}`]) return batteryByName[`BLD-${code}`];
  return batteryByName[SERIES_IMAGE[code]] ?? null;
}
