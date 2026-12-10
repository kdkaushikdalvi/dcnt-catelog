import { get, set, del, keys, createStore } from 'idb-keyval';

/**
 * Persistence layer.
 * - Catalog data (products, pages, cover, settings) → localStorage (JSON).
 * - Uploaded images → IndexedDB. Images are large; keeping them out of
 *   localStorage avoids its ~5 MB quota. State only stores a reference key.
 */
const STATE_KEY = 'belding-catalog:v1';
const imageStore = createStore('belding-catalog', 'images');

export function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('Could not read saved catalog state', err);
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.error('Could not save catalog state', err);
    return false;
  }
}

export function clearState() {
  localStorage.removeItem(STATE_KEY);
}

export const IMAGE_PREFIX = 'img:';

export function newImageKey() {
  const rand = (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`);
  return `${IMAGE_PREFIX}${rand}`;
}

export async function putImage(key, dataUrl) {
  await set(key, dataUrl, imageStore);
}

export async function removeImage(key) {
  if (key?.startsWith(IMAGE_PREFIX)) await del(key, imageStore);
}

export async function loadAllImages() {
  const all = await keys(imageStore);
  const entries = await Promise.all(all.map(async (k) => [k, await get(k, imageStore)]));
  return Object.fromEntries(entries);
}

export async function clearImages() {
  const all = await keys(imageStore);
  await Promise.all(all.map((k) => del(k, imageStore)));
}
