import { SPEC_FIELDS, specValue, isSpecMissing } from '../utils/catalogRenderer';
import BatteryImage from './BatteryImage';

const JUSTIFY_V = { end: 'flex-end', center: 'center', start: 'flex-start' };

/**
 * Dynamic comparison table: one column per product on the page.
 * With `showImages`, the first body row holds each product's image. That row has
 * no fixed height, so when the table is given extra height (height: 100%) the
 * image row absorbs all of it.
 */
export default function SpecificationTable({
  products, settings, fontSize = 13, firstColWidth = 32, rowHeight = 34,
  showImages = false, imageScale = 100, valign = 'end', minImageHeight = 140, fill = false,
}) {
  const { navy, lightBlue } = settings.colors;
  const border = '1px solid rgba(8, 43, 80, 0.16)';
  const valueCol = products.length ? (100 - firstColWidth) / products.length : 0;

  const cell = { border, padding: '0 10px', height: rowHeight, verticalAlign: 'middle', lineHeight: 1.2 };

  return (
    <table style={{ width: '100%', height: fill ? '100%' : undefined, borderCollapse: 'collapse', tableLayout: 'fixed', fontSize, color: '#14263D' }}>
      <colgroup>
        <col style={{ width: `${products.length ? firstColWidth : 100}%` }} />
        {products.map((p) => (
          <col key={p.id} style={{ width: `${valueCol}%` }} />
        ))}
      </colgroup>
      <thead>
        <tr style={{ background: navy, color: '#FFFFFF' }}>
          <th style={{ ...cell, textAlign: 'left', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: fontSize - 0.5 }}>Parameter</th>
          {products.map((p) => (
            <th key={p.id} style={{ ...cell, textAlign: 'center', fontWeight: 700, fontSize: fontSize + 0.5 }}>
              {p.label || p.capacity}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {showImages && products.length > 0 && (
          <tr style={{ background: `linear-gradient(180deg, #FFFFFF 0%, ${lightBlue} 100%)` }}>
            <td style={{ border, padding: '0 10px', verticalAlign: 'middle' }} />
            {products.map((p) => {
              const s = Math.min(1, (imageScale / 100) * ((p.imageScale ?? 100) / 100));
              return (
                <td key={p.id} style={{ border, padding: 0, position: 'relative' }}>
                  <div style={{ height: minImageHeight }} />
                  {/* Absolutely positioned so the image never dictates the row height. */}
                  <div style={{ position: 'absolute', inset: 10, display: 'flex', alignItems: JUSTIFY_V[valign] ?? 'flex-end', justifyContent: 'center' }}>
                    <div style={{ width: `${s * 100}%`, height: `${s * 100}%` }}>
                      <BatteryImage product={p} settings={settings} valign={valign} />
                    </div>
                  </div>
                </td>
              );
            })}
          </tr>
        )}
        {SPEC_FIELDS.map((f, i) => (
          <tr key={f.key} style={{ background: i % 2 === 0 ? lightBlue : '#FFFFFF' }}>
            <td style={{ ...cell, fontWeight: 700, color: navy }}>{f.label}</td>
            {products.map((p) => {
              const missing = isSpecMissing(p, f.key);
              return (
                <td
                  key={p.id}
                  style={{ ...cell, textAlign: 'center', fontWeight: missing ? 500 : 600, color: missing ? '#8592A3' : '#14263D', fontStyle: missing ? 'italic' : 'normal' }}
                >
                  {specValue(p, f.key, settings)}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
