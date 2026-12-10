import { SPEC_FIELDS, specValue, isSpecMissing } from '../utils/catalogRenderer';

/**
 * Model comparison table: one column per product on the page, set as a
 * rounded card with light row rules.
 */
export default function SpecificationTable({ products, settings, fontSize = 12.5, firstColWidth = 32, rowHeight = 30 }) {
  const { navy, yellow } = settings.colors;
  const valueCol = products.length ? (100 - firstColWidth) / products.length : 0;
  const rule = '1px solid #EDF1F6';
  const cell = { padding: '0 12px', height: rowHeight, verticalAlign: 'middle', lineHeight: 1.2, borderBottom: rule };

  return (
    <div style={{ borderRadius: 14, overflow: 'hidden', background: '#FFFFFF', border: '1px solid #E3EAF3', boxShadow: '0 16px 30px -22px rgba(8,43,80,0.5)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontSize, color: '#14263D' }}>
        <colgroup>
          <col style={{ width: `${products.length ? firstColWidth : 100}%` }} />
          {products.map((p) => (
            <col key={p.id} style={{ width: `${valueCol}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ background: '#F5F8FC' }}>
            <th style={{ ...cell, height: rowHeight + 10, textAlign: 'left', fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8592A3', borderBottom: `2px solid ${yellow}` }}>
              Parameter
            </th>
            {products.map((p) => (
              <th key={p.id} style={{ ...cell, height: rowHeight + 10, textAlign: 'center', borderBottom: `2px solid ${yellow}`, borderLeft: rule }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: fontSize + 1.5, fontWeight: 800, color: navy }}>{p.label || p.capacity}</div>
                <div style={{ marginTop: 1, fontSize: 8.5, fontWeight: 600, letterSpacing: '0.08em', color: '#8592A3' }}>{p.id}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SPEC_FIELDS.map((f, i) => {
            const last = i === SPEC_FIELDS.length - 1;
            return (
              <tr key={f.key} style={{ background: i % 2 ? '#FAFCFE' : '#FFFFFF' }}>
                <td style={{ ...cell, borderBottom: last ? 'none' : rule, fontWeight: 600, color: navy }}>
                  <span style={{ display: 'inline-block', width: 5, height: 5, borderRadius: 99, background: yellow, marginRight: 9, verticalAlign: 'middle' }} />
                  {f.label}
                </td>
                {products.map((p) => {
                  const missing = isSpecMissing(p, f.key);
                  return (
                    <td
                      key={p.id}
                      style={{
                        ...cell, borderBottom: last ? 'none' : rule, borderLeft: rule, textAlign: 'center',
                        fontWeight: missing ? 500 : 600, color: missing ? '#A3AEBD' : '#14263D', fontStyle: missing ? 'italic' : 'normal',
                      }}
                    >
                      {specValue(p, f.key, settings)}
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
