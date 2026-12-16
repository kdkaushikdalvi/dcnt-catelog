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
 * to its container's height and the body rows share the extra space. `compact`
 * shrinks the header, section bands and padding so many models fit on one page.
 */
export default function SpecificationTable({ products, settings, sections, fontSize = 13, firstColWidth = 44, rowHeight = 24, fill = false, compact = false }) {
  const ink = '#111111';
  const { navy } = settings.colors;
  const n = products.length;
  const valueCol = n ? (100 - firstColWidth) / n : 0;
  const rule = '1px solid #E2E2E2';
  const colRule = '1px solid #D6D6D6';
  const pad = compact ? 6 : 10;
  const headHeight = compact ? 40 : 58;
  const cell = { padding: `0 ${pad}px`, height: rowHeight, verticalAlign: 'middle', lineHeight: 1.15 };
  const headSep = '1px solid rgba(255,255,255,0.18)';
  const missingText = settings.missingValueText || 'Not Specified';

  const Missing = () => (
    <span style={{ display: 'inline-block', padding: '1px 8px', borderRadius: 999, background: '#F4F4F4', border: '1px dashed #BDBDBD', color: '#777777', fontSize: fontSize - 1.5, fontWeight: 500, fontStyle: 'italic' }}>
      {missingText}
    </span>
  );
  const Value = ({ text, emphasis }) =>
    emphasis ? (
      <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: fontSize + 0.5, color: ink }}>{text}</span>
    ) : (
      <span style={{ fontWeight: 600, color: ink }}>{text}</span>
    );

  return (
    <div
      style={{
        height: fill ? '100%' : undefined, borderRadius: 16, overflow: 'hidden', background: '#FFFFFF', border: `1px solid ${ink}`,
        boxShadow: '0 24px 40px -28px rgba(0,0,0,0.45), 0 4px 10px -6px rgba(0,0,0,0.15)',
      }}
    >
      <table style={{ width: '100%', height: fill ? '100%' : undefined, borderCollapse: 'collapse', tableLayout: 'fixed', fontSize, color: ink }}>
        <colgroup>
          <col style={{ width: `${n ? firstColWidth : 100}%` }} />
          {products.map((p) => (
            <col key={p.id} style={{ width: `${valueCol}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ position: 'relative', background: navy, color: '#FFFFFF' }}>
            <th style={{ ...cell, height: headHeight, textAlign: 'left', paddingLeft: 18 }}>
            </th>
            {products.map((p, j) => (
              <th
                key={p.id}
                style={{
                  ...cell, height: headHeight, padding: compact ? '5px 4px' : '8px 10px 9px', textAlign: 'center', borderLeft: headSep,
                  background: j % 2 ? 'transparent' : 'rgba(255,255,255,0.05)',
                }}
              >
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: compact ? 13 : 18, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.01em' }}>{p.label || p.capacity}</div>
                {/* long model codes don't fit narrow columns; compact tables show the label only */}
                {!compact && <span style={{ display: 'inline-block', marginTop: 6, padding: '2px 8px', borderRadius: 999, lineHeight: 1.2, background: '#FFFFFF', color: navy, fontSize: 10, fontWeight: 800, letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  {p.id}
                </span>}
              </th>
            ))}
          </tr>
          <tr aria-hidden>
            <td colSpan={n + 1} style={{ height: 3, padding: 0, background: '#FFFFFF' }} />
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
                    height: compact ? 21 : 30, padding: '0 18px 0 15px', borderLeft: `3px solid ${ink}`,
                    background: '#E6E6E6', borderTop: '1px solid #CFCFCF', borderBottom: '1px solid #CFCFCF',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <span style={{ width: compact ? 15 : 21, height: compact ? 15 : 21, borderRadius: compact ? 4 : 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: ink }}>
                      <Icon size={compact ? 10 : 13} color="#FFFFFF" strokeWidth={2.4} />
                    </span>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: compact ? 10 : 12.5, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: ink }}>{section.title}</span>
                  </span>
                </td>
              </tr>,
              ...section.fields.map((f, i) => {
                const values = products.map((p) => {
                  if (isSpecMissing(p, f.key)) return null;
                  const value = specValue(p, f.key, settings);
                  return f.key === 'dimensions' && !compact ? formatDimensions(value) : value;
                });
                const merged = n > 1 && values.every((v) => v === values[0]);
                const fieldCell = f.key === 'dimensions' && !compact ? { ...cell, height: Math.max(rowHeight, 56), paddingTop: 8, paddingBottom: 8, lineHeight: 1.4 } : cell;
                const zebra = i % 2 ? '#F3F3F3' : '#FFFFFF';
                return (
                  <tr key={`${section.id}-${f.key}`} style={{ background: zebra }}>
                    <td
                      style={{
                        ...fieldCell, paddingLeft: 18, borderBottom: rule, borderRight: colRule, fontWeight: 600, color: '#333333',
                        background: i % 2 ? '#EBEBEB' : '#F7F7F7',
                      }}
                    >
                      {f.label}
                    </td>
                    {merged ? (
                      <td colSpan={n} style={{ ...fieldCell, textAlign: 'center', paddingLeft: pad, paddingRight: pad, borderBottom: rule }}>
                        {values[0] == null ? <Missing /> : <Value text={values[0]} emphasis={f.emphasis} />}
                      </td>
                    ) : (
                      values.map((v, j) => (
                        <td key={products[j].id} style={{ ...fieldCell, textAlign: 'center', paddingLeft: pad, paddingRight: pad, borderBottom: rule, borderLeft: j ? rule : 'none' }}>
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
