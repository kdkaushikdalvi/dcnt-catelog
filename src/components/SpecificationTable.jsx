import { Cpu, RefreshCw, Ruler, ShieldCheck, Tag, Thermometer, Zap } from 'lucide-react';
import { specValue, isSpecMissing } from '../utils/catalogRenderer';

const SECTION_ICONS = { Tag, Zap, Thermometer, Ruler, Cpu, RefreshCw, ShieldCheck };

/**
 * Datasheet table for one series: a column per model, the given sections as
 * banded groups. A row whose value is identical for every model is shown as
 * one merged cell so shared data reads once.
 */
export default function SpecificationTable({ products, settings, sections, fontSize = 13, firstColWidth = 44, rowHeight = 24 }) {
  const { navy, yellow } = settings.colors;
  const n = products.length;
  const valueCol = n ? (100 - firstColWidth) / n : 0;
  const rule = '1px solid #EEF2F7';
  const cell = { padding: '0 10px', height: rowHeight, verticalAlign: 'middle', lineHeight: 1.15 };
  const headSep = '1px solid rgba(255,255,255,0.12)';
  const missingText = settings.missingValueText || 'Not Specified';

  const Missing = () => (
    <span style={{ display: 'inline-block', padding: '1px 8px', borderRadius: 999, background: '#F1F4F8', border: '1px dashed #D5DDE8', color: '#9AA6B6', fontSize: fontSize - 1.5, fontWeight: 500, fontStyle: 'italic' }}>
      {missingText}
    </span>
  );
  const Value = ({ text, emphasis }) =>
    emphasis ? (
      <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: fontSize + 0.5, color: navy }}>{text}</span>
    ) : (
      <span style={{ fontWeight: 600 }}>{text}</span>
    );

  return (
    <div
      style={{
        borderRadius: 16, overflow: 'hidden', background: '#FFFFFF', border: '1px solid #E1E8F1',
        boxShadow: '0 22px 36px -24px rgba(8,43,80,0.55), 0 4px 10px -6px rgba(8,43,80,0.15)',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontSize, color: '#14263D' }}>
        <colgroup>
          <col style={{ width: `${n ? firstColWidth : 100}%` }} />
          {products.map((p) => (
            <col key={p.id} style={{ width: `${valueCol}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ background: `linear-gradient(135deg, #12457A 0%, ${navy} 55%, #05203D 100%)`, color: '#FFFFFF' }}>
            <th style={{ ...cell, height: 52, textAlign: 'left', paddingLeft: 18 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: yellow }}>Parameter</div>
              <div style={{ marginTop: 3, fontSize: 11.5, fontWeight: 500, color: 'rgba(255,255,255,0.6)' }}>
                {n} {n === 1 ? 'model' : 'models'}
              </div>
            </th>
            {products.map((p) => (
              <th key={p.id} style={{ ...cell, height: 52, textAlign: 'left', paddingLeft: 18, borderLeft: headSep }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 18, fontWeight: 800, letterSpacing: '-0.01em' }}>{p.label || p.capacity}</div>
                <span style={{ display: 'inline-block', marginTop: 3, padding: '1px 8px', borderRadius: 999, background: yellow, color: navy, fontSize: 10, fontWeight: 800, letterSpacing: '0.05em' }}>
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
                <td colSpan={n + 1} style={{ height: 30, padding: '0 18px', background: 'linear-gradient(90deg, #FFF6DD 0%, #FFFBF0 60%, #FFFFFF 100%)', borderTop: '1px solid #F3E2B3', borderBottom: '1px solid #F3E2B3' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 21, height: 21, borderRadius: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(145deg, #FFD45C 0%, ${yellow} 60%, #E89B00 100%)`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7), 0 2px 4px -2px rgba(201,138,0,0.6)' }}>
                      <Icon size={13} color={navy} strokeWidth={2.4} />
                    </span>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12.5, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: navy }}>{section.title}</span>
                  </span>
                </td>
              </tr>,
              ...section.fields.map((f, i) => {
                const values = products.map((p) => (isSpecMissing(p, f.key) ? null : specValue(p, f.key, settings)));
                const merged = n > 1 && values.every((v) => v === values[0]);
                return (
                  <tr key={`${section.id}-${f.key}`} style={{ background: i % 2 ? '#F8FAFD' : '#FFFFFF' }}>
                    <td style={{ ...cell, paddingLeft: 18, borderBottom: rule, fontWeight: 600, color: navy }}>{f.label}</td>
                    {merged ? (
                      <td colSpan={n} style={{ ...cell, textAlign: 'left', paddingLeft: 18, borderBottom: rule, borderLeft: rule }}>
                        {values[0] == null ? <Missing /> : <Value text={values[0]} emphasis={f.emphasis} />}
                      </td>
                    ) : (
                      values.map((v, j) => (
                        <td key={products[j].id} style={{ ...cell, textAlign: 'left', paddingLeft: 18, borderBottom: rule, borderLeft: rule }}>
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
