import { Cpu, RefreshCw, Ruler, ShieldCheck, Tag, Thermometer, Zap } from 'lucide-react';
import { specValue, isSpecMissing } from '../utils/catalogRenderer';

const SECTION_ICONS = { Tag, Zap, Thermometer, Ruler, Cpu, RefreshCw, ShieldCheck };

function formatDimensions(value) {
  const parts = String(value).split(/\s*[×xX]\s*/);
  if (parts.length !== 3) return value;
  return `L: ${parts[0]} × W: ${parts[1]} × H: ${parts[2]}`;
}

/**
 * Datasheet table for one series: a column per model, the given sections as
 * banded groups. A row whose value is identical for every model is shown as
 * one merged cell so shared data reads once. With `fill`, the table stretches
 * to its container's height and the body rows share the extra space.
 */
export default function SpecificationTable({ products, settings, sections, fontSize = 13, firstColWidth = 44, rowHeight = 24, fill = false }) {
  const { navy, yellow } = settings.colors;
  const n = products.length;
  const valueCol = n ? (100 - firstColWidth) / n : 0;
  const rule = '1px solid rgba(255,255,255,0.09)';
  const colRule = '1px solid rgba(255,255,255,0.10)';
  const cell = { padding: '0 10px', height: rowHeight, verticalAlign: 'middle', lineHeight: 1.15 };
  const headSep = '1px solid rgba(255,255,255,0.12)';
  const missingText = settings.missingValueText || 'Not Specified';

  const Missing = () => (
    <span style={{ display: 'inline-block', padding: '1px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px dashed rgba(255,255,255,0.22)', color: 'rgba(255,255,255,0.5)', fontSize: fontSize - 1.5, fontWeight: 500, fontStyle: 'italic' }}>
      {missingText}
    </span>
  );
  const Value = ({ text, emphasis }) =>
    emphasis ? (
      <span
        style={{
          display: 'inline-block', padding: '2px 9px', borderRadius: 7, lineHeight: 1.2,
          background: `linear-gradient(180deg, #FFD45C 0%, ${yellow} 100%)`, boxShadow: '0 3px 8px -4px rgba(0,0,0,0.6)',
          fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: fontSize + 0.5, color: navy,
        }}
      >
        {text}
      </span>
    ) : (
      <span style={{ fontWeight: 600, color: '#FFFFFF' }}>{text}</span>
    );

  return (
    <div
      style={{
        height: fill ? '100%' : undefined, borderRadius: 16, overflow: 'hidden', background: '#24456D', border: '1px solid #1E3C60',
        boxShadow: '0 30px 44px -26px rgba(4,20,40,0.8), 0 4px 10px -6px rgba(8,43,80,0.3)',
      }}
    >
      <table style={{ width: '100%', height: fill ? '100%' : undefined, borderCollapse: 'collapse', tableLayout: 'fixed', fontSize, color: '#FFFFFF' }}>
        <colgroup>
          <col style={{ width: `${n ? firstColWidth : 100}%` }} />
          {products.map((p) => (
            <col key={p.id} style={{ width: `${valueCol}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ position: 'relative', background: `linear-gradient(100deg, #2F78C4 0%, #1A5596 26%, ${navy} 60%, #021226 100%)`, color: '#FFFFFF', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)' }}>
            <th style={{ ...cell, height: 58, textAlign: 'left', paddingLeft: 18 }}>
              <div style={{ fontSize: 11.5, fontWeight: 500, color: 'rgba(255,255,255,0.6)' }}>
                {n} {n === 1 ? 'model' : 'models'}
              </div>
            </th>
            {products.map((p, j) => (
              <th
                key={p.id}
                style={{
                  ...cell, height: 58, padding: '8px 10px 9px 18px', textAlign: 'left', borderLeft: headSep,
                  background: `linear-gradient(180deg, rgba(255,255,255,${j % 2 ? 0.04 : 0.1}) 0%, rgba(255,255,255,0) 70%)`,
                }}
              >
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 18, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.01em' }}>{p.label || p.capacity}</div>
                <span style={{ display: 'inline-block', marginTop: 6, padding: '2px 8px', borderRadius: 999, lineHeight: 1.2, background: yellow, color: navy, fontSize: 10, fontWeight: 800, letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  {p.id}
                </span>
              </th>
            ))}
          </tr>
          <tr aria-hidden>
            <td colSpan={n + 1} style={{ height: 3, padding: 0, background: `linear-gradient(90deg, ${yellow} 0%, #FFD45C 50%, ${yellow} 100%)` }} />
          </tr>
        </thead>
        <tbody>
          {sections.map((section) => {
            const Icon = SECTION_ICONS[section.icon] ?? Tag;
            return [
              <tr key={section.id}>
                <td
                  colSpan={n + 1}
                  style={{
                    height: 30, padding: '0 18px 0 15px', borderLeft: `3px solid ${yellow}`,
                    background: `linear-gradient(90deg, ${yellow}38 0%, ${yellow}12 45%, ${yellow}00 100%), #1C3A5E`,
                    borderTop: `1px solid ${yellow}40`, borderBottom: `1px solid ${yellow}40`,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <span style={{ width: 21, height: 21, borderRadius: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(145deg, #FFD45C 0%, ${yellow} 60%, #E89B00 100%)`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7), 0 2px 4px -2px rgba(201,138,0,0.6)' }}>
                      <Icon size={13} color={navy} strokeWidth={2.4} />
                    </span>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12.5, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: yellow }}>{section.title}</span>
                  </span>
                </td>
              </tr>,
              ...section.fields.map((f, i) => {
                const values = products.map((p) => {
                  if (isSpecMissing(p, f.key)) return null;
                  const value = specValue(p, f.key, settings);
                  return f.key === 'dimensions' ? formatDimensions(value) : value;
                });
                const merged = n > 1 && values.every((v) => v === values[0]);
                const fieldCell = f.key === 'dimensions' ? { ...cell, height: Math.max(rowHeight, 56), paddingTop: 8, paddingBottom: 8, lineHeight: 1.4 } : cell;
                const zebra = i % 2 ? '#355E89' : '#233F63';
                return (
                  <tr key={`${section.id}-${f.key}`} style={{ background: zebra }}>
                    <td
                      style={{
                        ...fieldCell, paddingLeft: 18, borderBottom: rule, borderRight: colRule, fontWeight: 600, color: 'rgba(255,255,255,0.85)',
                        background: i % 2 ? '#2E5882' : '#1C385A',
                      }}
                    >
                      {f.label}
                    </td>
                    {merged ? (
                      <td colSpan={n} style={{ ...fieldCell, textAlign: 'left', paddingLeft: 18, borderBottom: rule }}>
                        {values[0] == null ? <Missing /> : <Value text={values[0]} emphasis={f.emphasis} />}
                      </td>
                    ) : (
                      values.map((v, j) => (
                        <td key={products[j].id} style={{ ...fieldCell, textAlign: 'left', paddingLeft: 18, borderBottom: rule, borderLeft: j ? rule : 'none' }}>
                          {v == null ? <Missing /> : <Value text={v} emphasis={f.emphasis} />}
                        </td>
                      ))
                    )}
                  </tr>
                );
              }),
            ];
          })}
        </tbody>
      </table>
    </div>
  );
}
