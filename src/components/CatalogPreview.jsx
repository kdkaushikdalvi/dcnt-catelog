import { useLayoutEffect, useRef, useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { getPageSize } from '../utils/catalogRenderer';
import CatalogPage from './catalog/CatalogPage';

/**
 * Renders a catalog page scaled to fit its container (width, and optionally
 * height). The page itself is laid out at full print size, so the preview is
 * pixel-identical to the export — only visually scaled.
 */
export default function CatalogPreview({ pageNumber, fitHeight = false, className = '', shadow = true }) {
  const { settings } = useCatalog();
  const size = getPageSize(settings);
  const ref = useRef(null);
  const [scale, setScale] = useState(0.3);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      let s = w / size.width;
      if (fitHeight && h > 0) s = Math.min(s, h / size.height);
      if (s > 0) setScale(s);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [size.width, size.height, fitHeight]);

  return (
    <div ref={ref} className={`${className} ${fitHeight ? 'h-full' : ''} flex justify-center`} style={{ width: '100%' }}>
      <div
        className={shadow ? 'shadow-[0_10px_40px_-10px_rgba(8,43,80,0.35)] ring-1 ring-slate-200' : ''}
        style={{ width: size.width * scale, height: size.height * scale, overflow: 'hidden', flexShrink: 0, background: '#fff' }}
      >
        <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: size.width, height: size.height }}>
          <CatalogPage pageNumber={pageNumber} />
        </div>
      </div>
    </div>
  );
}
