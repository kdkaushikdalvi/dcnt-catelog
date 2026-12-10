/**
 * Image upload helpers: validate, then downscale to a print-friendly size
 * so stored images stay manageable without losing print quality.
 */
const ACCEPTED = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
const MAX_FILE_MB = 25;

export const IMAGE_ACCEPT = ACCEPTED.join(',');

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('The file is not a valid image.'));
    img.src = src;
  });
}

/**
 * @param {File} file
 * @param {{maxDimension?: number}} opts  maxDimension in px (longest side)
 * @returns {Promise<string>} data URL
 */
export async function processImageFile(file, { maxDimension = 1800 } = {}) {
  if (!file) throw new Error('No file selected.');
  if (!ACCEPTED.includes(file.type)) {
    throw new Error('Unsupported format. Use PNG, JPG, WEBP or SVG.');
  }
  if (file.size > MAX_FILE_MB * 1024 * 1024) {
    throw new Error(`File is larger than ${MAX_FILE_MB} MB.`);
  }

  const dataUrl = await readAsDataURL(file);
  if (file.type === 'image/svg+xml') return dataUrl; // vector: keep as-is

  const img = await loadImage(dataUrl);
  const longest = Math.max(img.naturalWidth, img.naturalHeight);
  if (longest <= maxDimension) return dataUrl;

  const ratio = maxDimension / longest;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.naturalWidth * ratio);
  canvas.height = Math.round(img.naturalHeight * ratio);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // PNG/WEBP may carry transparency (product cut-outs) → keep PNG.
  return file.type === 'image/jpeg'
    ? canvas.toDataURL('image/jpeg', 0.92)
    : canvas.toDataURL('image/png');
}
