import { Activity, BatteryFull, Gauge, PlugZap, Ruler, ShieldCheck, Weight, Zap } from 'lucide-react';
import { SPEC_FIELDS, specValue, isSpecMissing } from '../utils/catalogRenderer';

const FIELD_ICONS = {
  nominalVoltage: Zap,
  ratedCapacity: BatteryFull,
  nominalEnergy: Gauge,
  chargingVoltage: PlugZap,
  dischargeCurrent: Activity,
  dimensions: Ruler,
  weight: Weight,
  ipRating: ShieldCheck,
};

/** Rows whose values define the model; set in the display face. */
const KEY_FIELDS = new Set(['nominalVoltage', 'ratedCapacity']);

/**
 * Model comparison table: one column per product on the page, set as a
 * rounded card with a navy header, icon-led parameter labels and soft rules.
 */
export default function SpecificationTable({ products, settings, fontSize = 12.5, firstColWidth = 32, rowHeight = 30 }) {
  const { navy, yellow } = settings.colors;
  const valueCol = products.length ? (100 - firstColWidth) / products.length : 0;
  const rule = '1px solid #EEF2F7';
  const cell = { padding: '0 12px', height: rowHeight, verticalAlign: 'middle', lineHeight: 1.2 };
  const headSep = '1px solid rgba(255,255,255,0.12)';

  return (
    <div
      style={{
        borderRadius: 16, overflow: 'hidden', background: '#FFFFFF', border: '1px solid #E1E8F1',
        boxShadow: '0 1px 0 rgba(255,255,255,0.8) inset, 0 22px 36px -24px rgba(8,43,80,0.55), 0 4px 10px -6px rgba(8,43,80,0.15)',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontSize, color: '#14263D' }}>
        <colgroup>
          <col style={{ width: `${products.length ? firstColWidth : 100}%` }} />
          {products.map((p) => (
            <col key={p.id} style={{ width: `${valueCol}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ background: `linear-gradient(135deg, #12457A 0%, ${navy} 55%, #05203D 100%)`, color: '#FFFFFF' }}>
            <th style={{ ...cell, height: rowHeight + 22, textAlign: 'left', paddingLeft: 16 }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: yellow }}>Specification</div>
              <div style={{ marginTop: 3, fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.6)' }}>
                {products.length} {products.length === 1 ? 'model' : 'models'}
              </div>
            </th>
            {products.map((p) => (
              <th key={p.id} style={{ ...cell, height: rowHeight + 22, textAlign: 'center', borderLeft: headSep }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: fontSize + 4, fontWeight: 800, letterSpacing: '-0.01em' }}>{p.label || p.capacity}</div>
                <span style={{ display: 'inline-block', marginTop: 4, padding: '2px 8px', borderRadius: 999, background: yellow, color: navy, fontSize: 8.5, fontWeight: 800, letterSpacing: '0.05em' }}>
                  {p.id}
                </span>
              </th>
            ))}
          </tr>
          <tr aria-hidden>
            <td colSpan={products.length + 1} style={{ height: 3, padding: 0, background: `linear-gradient(90deg, ${yellow} 0%, #FFD45C 50%, ${yellow} 100%)` }} />
          </tr>
        </thead>
        <tbody>
          {SPEC_FIELDS.map((f, i) => {
            const Icon = FIELD_ICONS[f.key] ?? Gauge;
            const key = KEY_FIELDS.has(f.key);
            const last = i === SPEC_FIELDS.length - 1;
            const bottom = last ? 'none' : rule;
            return (
              <tr key={f.key} style={{ background: i % 2 ? '#F8FAFD' : '#FFFFFF' }}>
                <td style={{ ...cell, paddingLeft: 14, borderBottom: bottom }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <span
                      style={{
                        width: 21, height: 21, borderRadius: 6, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        background: 'linear-gradient(145deg, #FFF6DD 0%, #FFE7A6 100%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 4px -2px rgba(201,138,0,0.5)',
                      }}
                    >
                      <Icon size={12} color="#B57A00" strokeWidth={2.3} />
                    </span>
                    <span style={{ fontWeight: 600, color: navy }}>{f.label}</span>
                  </span>
                </td>
                {products.map((p) => {
                  const missing = isSpecMissing(p, f.key);
                  return (
                    <td key={p.id} style={{ ...cell, textAlign: 'center', borderBottom: bottom, borderLeft: rule }}>
                      {missing ? (
                        <span style={{ display: 'inline-block', padding: '3px 9px', borderRadius: 999, background: '#F1F4F8', border: '1px dashed #D5DDE8', color: '#9AA6B6', fontSize: fontSize - 2.5, fontWeight: 500, fontStyle: 'italic' }}>
                          {specValue(p, f.key, settings)}
                        </span>
                      ) : key ? (
                        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: fontSize + 1, color: navy }}>{specValue(p, f.key, settings)}</span>
                      ) : (
                        <span style={{ fontWeight: 600 }}>{specValue(p, f.key, settings)}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
