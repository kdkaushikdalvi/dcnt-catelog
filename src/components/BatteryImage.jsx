import { useImages } from '../context/ImageContext';
import { bundledBatteryImage } from '../utils/assets';
import BatteryIllustration from './BatteryIllustration';

/**
 * Product visual: uploaded image → bundled asset (src/assets/batteries/<id>.png)
 * → generated 3D illustration. Always contained, never stretched.
 */
const FLEX = { end: 'flex-end', center: 'center', start: 'flex-start' };

export default function BatteryImage({ product, settings, className = '', style, valign = 'end' }) {
  const { resolve } = useImages();
  const src = resolve(product.image) || bundledBatteryImage(product.id);
  const box = { width: '100%', height: '100%', display: 'flex', alignItems: FLEX[valign] ?? 'flex-end', justifyContent: 'center', ...style };

  if (src) {
    return (
      <div className={className} style={box}>
        <img src={src} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }} />
      </div>
    );
  }
  return (
    <div className={`battery-svg ${className}`} style={box}>
      <BatteryIllustration
        voltage={product.voltage}
        capacity={product.capacity}
        navy={settings.colors.navy}
        yellow={settings.colors.yellow}
        brand={settings.companyName}
        valign={valign}
      />
    </div>
  );
}
