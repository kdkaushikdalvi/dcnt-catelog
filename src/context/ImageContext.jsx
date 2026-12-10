import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadAllImages, newImageKey, putImage, removeImage, clearImages, IMAGE_PREFIX } from '../utils/storage';
import { processImageFile } from '../utils/imageHandler';

const ImageContext = createContext(null);

export function ImageProvider({ children }) {
  const [images, setImages] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadAllImages()
      .then(setImages)
      .catch((err) => console.error('Could not load stored images', err))
      .finally(() => setReady(true));
  }, []);

  /** Processes and stores an uploaded file; returns the new reference key. */
  const saveImage = useCallback(async (file, opts) => {
    const dataUrl = await processImageFile(file, opts);
    const key = newImageKey();
    await putImage(key, dataUrl);
    setImages((m) => ({ ...m, [key]: dataUrl }));
    return key;
  }, []);

  const deleteImage = useCallback(async (key) => {
    if (!key?.startsWith(IMAGE_PREFIX)) return;
    await removeImage(key);
    setImages((m) => {
      const next = { ...m };
      delete next[key];
      return next;
    });
  }, []);

  const deleteAll = useCallback(async () => {
    await clearImages();
    setImages({});
  }, []);

  const resolve = useCallback((ref) => (ref ? images[ref] ?? null : null), [images]);

  const value = useMemo(() => ({ images, ready, saveImage, deleteImage, deleteAll, resolve }), [images, ready, saveImage, deleteImage, deleteAll, resolve]);
  return <ImageContext.Provider value={value}>{children}</ImageContext.Provider>;
}

export function useImages() {
  const ctx = useContext(ImageContext);
  if (!ctx) throw new Error('useImages must be used inside ImageProvider');
  return ctx;
}
