import { useId } from 'react';
import { parseNumber } from '../utils/catalogRenderer';

/**
 * Parametric 3D (oblique-projection) battery illustrations, drawn as SVG so
 * they stay razor sharp in print. The form factor follows the voltage class:
 *   ≤ 25.6V  → compact box pack with top terminals
 *   48V      → 19" rack-mount module
 *   51.2V    → wall-mounted unit
 *   ≥ 200V   → high-voltage stacked cabinet (module count grows with voltage)
 * Size grows with capacity so a series reads as a family.
 */

const MAX_CAP = 320; // capacity (Ah) that fills the canvas; larger values are clamped
const FONT = "Montserrat, 'Inter', Arial, sans-serif";

function shade(hex, amt) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

/** A box: front face at (x,y,w,h), extruded back by (dx,-dy). */
function Prism({ x, y, w, h, dx, dy, front, top, side, stroke = 'rgba(0,0,0,0.25)', sw = 1 }) {
  return (
    <g strokeLinejoin="round">
      <polygon points={`${x},${y} ${x + dx},${y - dy} ${x + w + dx},${y - dy} ${x + w},${y}`} fill={top} stroke={stroke} strokeWidth={sw} />
      <polygon points={`${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${y + h - dy} ${x + w},${y + h}`} fill={side} stroke={stroke} strokeWidth={sw} />
      <rect x={x} y={y} width={w} height={h} fill={front} stroke={stroke} strokeWidth={sw} />
    </g>
  );
}

function Terminal({ cx, cy, color, label }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 10} rx={15} ry={6} fill="#2b2f36" />
      <rect x={cx - 15} y={cy} width={30} height={10} fill="#3a3f47" />
      <ellipse cx={cx} cy={cy} rx={15} ry={6} fill={color} />
      <rect x={cx - 7} y={cy - 12} width={14} height={12} fill="#c9ced6" />
      <ellipse cx={cx} cy={cy - 12} rx={7} ry={3} fill="#eef1f5" />
      <text x={cx} y={cy + 24} fontSize={11} fontWeight={800} fill="#fff" textAnchor="middle" fontFamily={FONT}>{label}</text>
    </g>
  );
}

function Shadow({ cx, cy, rx }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.09} fill="rgba(8,20,40,0.22)" />;
}

function Brand({ x, y, size = 16, color = '#fff', anchor = 'start', brand }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={800} fill={color} letterSpacing={size * 0.12} textAnchor={anchor} fontFamily={FONT}>
      {brand}
    </text>
  );
}

/* ---------------- 12.8V / 25.6V: box pack ---------------- */
function BoxPack({ voltage, capacity, navy, yellow, brand, uid, svgProps }) {
  const cap = parseNumber(capacity) || 100;
  const v = parseNumber(voltage) || 12.8;
  const c = Math.min(cap, MAX_CAP);
  const baseH = v > 20 ? 196 : 166;
  const w = 230 + c * 0.32, maxW = 230 + MAX_CAP * 0.32;
  const h = baseH + c * 0.06, maxH = baseH + MAX_CAP * 0.06;
  const dx = 70, dy = 52;
  // Shared canvas for the whole series so larger capacities draw larger.
  const x = 10 + (maxW - w) / 2, y = dy + 46 + (maxH - h);
  const W = maxW + dx + 20, H = dy + 46 + maxH + 30;
  const t = (u, d) => [x + u * w + d * dx, y - d * dy]; // point on top face
  const [p1x, p1y] = t(0.16, 0.5);
  const [p2x, p2y] = t(0.84, 0.5);
  const [hx, hy] = t(0.5, 0.5);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" {...svgProps}>
      <defs>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(navy, 28)} />
          <stop offset="1" stopColor={shade(navy, -12)} />
        </linearGradient>
      </defs>
      <Shadow cx={x + w / 2 + dx / 2} cy={y + h + 8} rx={(w + dx) / 2} />
      <Prism x={x} y={y} w={w} h={h} dx={dx} dy={dy} front={`url(#${uid}f)`} top={shade(navy, 50)} side={shade(navy, -25)} />
      {/* top: handle recess + terminals */}
      <polygon points={`${hx - 46},${hy + 4} ${hx - 32},${hy - 8} ${hx + 46},${hy - 8} ${hx + 32},${hy + 4}`} fill={shade(navy, 15)} stroke="rgba(0,0,0,.3)" />
      <Terminal cx={p1x} cy={p1y - 4} color="#d32f2f" label="+" />
      <Terminal cx={p2x} cy={p2y - 4} color="#1f2227" label="−" />
      {/* front graphics */}
      <rect x={x} y={y + h * 0.62} width={w} height={h * 0.09} fill={yellow} />
      <polygon points={`${x + w * 0.62},${y} ${x + w},${y} ${x + w},${y + h * 0.62} ${x + w * 0.9},${y + h * 0.62}`} fill="rgba(255,255,255,0.06)" />
      <Brand x={x + 22} y={y + 38} size={22} brand={brand} />
      <text x={x + 22} y={y + 54} fontSize={9.5} fill={yellow} fontWeight={600} letterSpacing={1.6} fontFamily={FONT}>LITHIUM-ION BATTERY</text>
      <text x={x + 22} y={y + h * 0.54} fontSize={38} fontWeight={800} fill="#fff" fontFamily={FONT}>{voltage}</text>
      <text x={x + w - 20} y={y + h * 0.54} fontSize={26} fontWeight={700} fill={yellow} textAnchor="end" fontFamily={FONT}>{capacity}</text>
      <text x={x + 22} y={y + h * 0.88} fontSize={9} fill="rgba(255,255,255,.75)" letterSpacing={1.2} fontFamily={FONT}>BMS PROTECTED · ENERGY STORAGE</text>
      {/* side vents */}
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={x + w + 18} y1={y + 40 + i * 14 - 6} x2={x + w + dx - 18} y2={y + 40 + i * 14 - dy + 18} stroke="rgba(0,0,0,.28)" strokeWidth={4} strokeLinecap="round" />
      ))}
    </svg>
  );
}

/* ---------------- 48V: rack module ---------------- */
function RackModule({ voltage, capacity, navy, yellow, brand, uid, svgProps }) {
  const cap = parseNumber(capacity) || 100;
  const w = 430;
  const h = 96 + Math.min(cap, MAX_CAP) * 0.3, maxH = 96 + MAX_CAP * 0.3;
  const dx = 120, dy = 70;
  const x = 10, y = dy + 12 + (maxH - h);
  const W = x + w + dx + 10, H = dy + 12 + maxH + 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" {...svgProps}>
      <defs>
        <linearGradient id={`${uid}p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F9FC" />
          <stop offset="1" stopColor="#D5DDE7" />
        </linearGradient>
      </defs>
      <Shadow cx={x + w / 2 + dx / 2} cy={y + h + 8} rx={(w + dx) / 2} />
      <Prism x={x} y={y} w={w} h={h} dx={dx} dy={dy} front={`url(#${uid}p)`} top="#C9D2DD" side="#A9B4C2" />
      {/* rack ears + handles */}
      {[x + 6, x + w - 30].map((hx, i) => (
        <g key={i}>
          <rect x={hx} y={y + 10} width={24} height={h - 20} rx={6} fill="none" stroke="#7d8896" strokeWidth={5} />
        </g>
      ))}
      {/* navy branding plate */}
      <rect x={x + 44} y={y + 12} width={w * 0.5} height={h - 24} rx={6} fill={navy} />
      <rect x={x + 44} y={y + h - 24} width={w * 0.5} height={5} fill={yellow} />
      <Brand x={x + 60} y={y + 38} size={20} brand={brand} />
      <text x={x + 60} y={y + 62} fontSize={22} fontWeight={800} fill="#fff" fontFamily={FONT}>{voltage}</text>
      <text x={x + 60 + 72} y={y + 62} fontSize={18} fontWeight={700} fill={yellow} fontFamily={FONT}>{capacity}</text>
      {/* status LEDs + SOC bar */}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={x + w * 0.62 + i * 16} cy={y + 26} r={4.5} fill={i < 3 ? '#2ecc71' : '#9aa5b1'} />
      ))}
      <rect x={x + w * 0.62 - 5} y={y + 40} width={70} height={8} rx={4} fill="#cfd7e1" />
      <rect x={x + w * 0.62 - 5} y={y + 40} width={52} height={8} rx={4} fill={yellow} />
      {/* comm ports */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + w * 0.62 + i * 24 - 5} y={y + h - 34} width={18} height={14} rx={2} fill="#2b3440" />
      ))}
      {/* power terminals */}
      <circle cx={x + w - 74} cy={y + h / 2 - 8} r={11} fill="#d32f2f" stroke="#7a1515" strokeWidth={2} />
      <circle cx={x + w - 74} cy={y + h / 2 + 22} r={11} fill="#22262c" stroke="#000" strokeWidth={2} />
    </svg>
  );
}

/* ---------------- 51.2V: wall-mounted unit ---------------- */
function WallUnit({ voltage, capacity, navy, yellow, brand, uid, svgProps }) {
  const cap = parseNumber(capacity) || 100;
  const w = 230;
  const h = 260 + Math.min(cap, MAX_CAP) * 0.45, maxH = 260 + MAX_CAP * 0.45;
  const dx = 58, dy = 36;
  const x = 10, y = dy + 10 + (maxH - h);
  const W = x + w + dx + 10, H = dy + 10 + maxH + 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" {...svgProps}>
      <defs>
        <linearGradient id={`${uid}w`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DCE3EC" />
        </linearGradient>
      </defs>
      <Shadow cx={x + w / 2 + dx / 2} cy={y + h + 8} rx={(w + dx) / 2} />
      <Prism x={x} y={y} w={w} h={h} dx={dx} dy={dy} front={`url(#${uid}w)`} top="#EEF2F7" side="#B9C4D1" />
      <rect x={x} y={y} width={26} height={h} fill={navy} />
      <rect x={x + 26} y={y} width={5} height={h} fill={yellow} />
      <Brand x={x + 52} y={y + 44} size={21} color={navy} brand={brand} />
      <text x={x + 52} y={y + 60} fontSize={8.5} fill="#5b6b7d" letterSpacing={1.6} fontWeight={600} fontFamily={FONT}>ENERGY STORAGE SYSTEM</text>
      {/* LED ring */}
      <circle cx={x + w / 2 + 14} cy={y + h * 0.48} r={30} fill="none" stroke="#d6dde6" strokeWidth={6} />
      <circle cx={x + w / 2 + 14} cy={y + h * 0.48} r={30} fill="none" stroke={yellow} strokeWidth={6} strokeDasharray="140 200" transform={`rotate(-90 ${x + w / 2 + 14} ${y + h * 0.48})`} />
      <circle cx={x + w / 2 + 14} cy={y + h * 0.48} r={9} fill={navy} />
      <text x={x + 52} y={y + h - 54} fontSize={30} fontWeight={800} fill={navy} fontFamily={FONT}>{voltage}</text>
      <text x={x + 52} y={y + h - 26} fontSize={22} fontWeight={700} fill={shade(yellow, -40)} fontFamily={FONT}>{capacity}</text>
      {/* side vents */}
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={x + w + 14} y1={y + 60 + i * 18} x2={x + w + dx - 14} y2={y + 60 + i * 18 - dy + 16} stroke="rgba(0,0,0,.18)" strokeWidth={4} strokeLinecap="round" />
      ))}
    </svg>
  );
}

/* ---------------- ≥ 200V: high-voltage cabinet ---------------- */
function HvCabinet({ voltage, capacity, navy, yellow, brand, uid, svgProps }) {
  const v = parseNumber(voltage) || 240;
  const totalModules = Math.max(3, Math.round(v / 51.2));
  const cols = totalModules > 8 ? 2 : 1;
  const perCol = Math.ceil(totalModules / cols);
  const colW = 210;
  const modH = 34, gap = 6, topBox = 78, base = 22, pad = 12;
  const w = cols * colW + (cols + 1) * pad;
  const h = topBox + perCol * (modH + gap) + base + pad;
  const dx = 90, dy = 56;
  const x = 10, y = dy + 10;
  const W = x + w + dx + 10, H = y + h + 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" {...svgProps}>
      <defs>
        <linearGradient id={`${uid}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(navy, 22)} />
          <stop offset="1" stopColor={shade(navy, -18)} />
        </linearGradient>
        <linearGradient id={`${uid}m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F7FA" />
          <stop offset="1" stopColor="#CFD8E3" />
        </linearGradient>
      </defs>
      <Shadow cx={x + w / 2 + dx / 2} cy={y + h + 8} rx={(w + dx) / 2} />
      <Prism x={x} y={y} w={w} h={h} dx={dx} dy={dy} front={`url(#${uid}c)`} top={shade(navy, 45)} side={shade(navy, -30)} />
      {/* HV control box */}
      <rect x={x + pad} y={y + pad} width={w - pad * 2} height={topBox - pad - 4} rx={4} fill="#EEF2F6" />
      <rect x={x + pad} y={y + topBox - 12} width={w - pad * 2} height={4} fill={yellow} />
      <Brand x={x + pad + 14} y={y + pad + 26} size={18} color={navy} brand={brand} />
      <text x={x + pad + 14} y={y + pad + 50} fontSize={18} fontWeight={800} fill={navy} fontFamily={FONT}>
        {voltage} <tspan fill={shade(yellow, -45)}>{capacity}</tspan>
      </text>
      <rect x={x + w - pad - 92} y={y + pad + 10} width={52} height={34} rx={3} fill="#1b2633" />
      <rect x={x + w - pad - 88} y={y + pad + 14} width={44} height={26} rx={2} fill="#2e7dd7" opacity={0.85} />
      <circle cx={x + w - pad - 20} cy={y + pad + 27} r={11} fill="#ffd400" />
      <circle cx={x + w - pad - 20} cy={y + pad + 27} r={7} fill="#d32f2f" />
      {/* battery modules */}
      {Array.from({ length: cols }, (_, c) =>
        Array.from({ length: perCol }, (_, r) => {
          if (c * perCol + r >= totalModules) return null;
          const mx = x + pad + c * (colW + pad);
          const my = y + topBox + r * (modH + gap);
          return (
            <g key={`${c}-${r}`}>
              <rect x={mx} y={my} width={colW} height={modH} rx={3} fill={`url(#${uid}m)`} stroke="rgba(0,0,0,.2)" />
              <rect x={mx + 8} y={my + 9} width={14} height={modH - 18} rx={3} fill="none" stroke="#8a95a3" strokeWidth={3} />
              <rect x={mx + colW - 22} y={my + 9} width={14} height={modH - 18} rx={3} fill="none" stroke="#8a95a3" strokeWidth={3} />
              <rect x={mx + 34} y={my + 10} width={58} height={modH - 20} rx={2} fill={navy} />
              <text x={mx + 63} y={my + modH / 2 + 3.5} fontSize={8} fontWeight={800} fill="#fff" textAnchor="middle" letterSpacing={1} fontFamily={FONT}>{brand}</text>
              <circle cx={mx + colW - 46} cy={my + modH / 2} r={3.5} fill="#2ecc71" />
              <rect x={mx + 104} y={my + modH / 2 - 3} width={48} height={6} rx={3} fill={yellow} opacity={0.9} />
            </g>
          );
        }),
      )}
      {/* plinth */}
      <rect x={x} y={y + h - base} width={w} height={base} fill={shade(navy, -35)} />
      {/* side vents */}
      {Array.from({ length: Math.min(10, perCol + 2) }, (_, i) => (
        <line key={i} x1={x + w + 16} y1={y + 40 + i * 26} x2={x + w + dx - 16} y2={y + 40 + i * 26 - dy + 22} stroke="rgba(0,0,0,.3)" strokeWidth={4} strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function illustrationKind(voltage) {
  const v = parseNumber(voltage);
  if (!Number.isFinite(v) || v <= 30) return 'box';
  if (v < 50) return 'rack';
  if (v < 100) return 'wall';
  return 'cabinet';
}

const ASPECT = { end: 'xMidYMax meet', center: 'xMidYMid meet', start: 'xMidYMin meet' };

export default function BatteryIllustration({ voltage, capacity, navy = '#082B50', yellow = '#FFB900', brand = 'BELDING', valign = 'end' }) {
  const uid = `b${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const props = { voltage, capacity, navy, yellow, brand: brand?.toUpperCase?.() || 'BELDING', uid,
    svgProps: { width: '100%', height: '100%', preserveAspectRatio: ASPECT[valign] ?? ASPECT.end, style: { display: 'block', overflow: 'visible' } } };
  switch (illustrationKind(voltage)) {
    case 'rack':
      return <RackModule {...props} />;
    case 'wall':
      return <WallUnit {...props} />;
    case 'cabinet':
      return <HvCabinet {...props} />;
    default:
      return <BoxPack {...props} />;
  }
}
