/**
 * Shared 3D building blocks for catalog pages: a perspective grid floor,
 * a lit podium, and product renders with a floor reflection.
 * Pure CSS transforms, so pages stay crisp at any zoom and in print.
 */

/** Receding grid floor that gives a page its sense of depth. */
export function PerspectiveFloor({ height = 260, color = 'rgba(255,255,255,0.16)', cell = 46, style }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height, perspective: 520, perspectiveOrigin: '50% 0%', overflow: 'hidden', pointerEvents: 'none', ...style }} aria-hidden>
      <div
        style={{
          position: 'absolute', left: '-60%', right: '-60%', top: 0, height: height * 2.4,
          transform: 'rotateX(68deg)', transformOrigin: '50% 0%',
          backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
          backgroundSize: `${cell}px ${cell}px`,
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
        }}
      />
    </div>
  );
}

/** Elliptical podium: lit top face, extruded side and a soft ground shadow. */
export function Podium({ width = 560, depth = 120, thickness = 22, yellow = '#FFB900', style }) {
  return (
    <div style={{ position: 'relative', width, height: depth + thickness + 30, ...style }} aria-hidden>
      {/* ground shadow */}
      <div style={{ position: 'absolute', left: '4%', right: '4%', top: thickness + 18, height: depth, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(6px)' }} />
      {/* side */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: thickness, height: depth, borderRadius: '50%', background: 'linear-gradient(90deg, #0A2140 0%, #1D3D66 45%, #0A2140 100%)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: depth / 2, height: thickness, background: 'linear-gradient(90deg, #0A2140 0%, #1D3D66 45%, #0A2140 100%)' }} />
      {/* top face */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: depth, borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 35%, #3B5F8F 0%, #1A3A63 55%, #10294A 100%)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.25)' }} />
      {/* accent ring */}
      <div style={{ position: 'absolute', left: '3%', right: '3%', top: depth * 0.06, height: depth * 0.88, borderRadius: '50%', border: `1.5px solid ${yellow}`, opacity: 0.55 }} />
    </div>
  );
}

/** A product render standing on a cover podium, placed by its base (px within the hero). */
export function HeroProduct({ src, alt, left, bottom, width, height, front = false }) {
  return (
    <div style={{ position: 'absolute', left, bottom, width, height, zIndex: front ? 2 : 1 }}>
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom', filter: 'drop-shadow(0 14px 16px rgba(0,0,0,0.5))' }} />
    </div>
  );
}

/** A product render standing on the floor, with a faded mirror reflection. */
export function ReflectedImage({ src, alt, reflection = 0.22, shadow = true }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <img
        src={src}
        alt={alt}
        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block', position: 'relative', zIndex: 1, filter: shadow ? 'drop-shadow(0 16px 18px rgba(0,0,0,0.45)) var(--photo-filter, opacity(1))' : 'var(--photo-filter, none)' }}
      />
      {reflection > 0 && (
        <img
          src={src}
          alt=""
          aria-hidden
          style={{
            position: 'absolute', top: '100%', maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block',
            transform: 'scaleY(-1)', opacity: reflection, marginTop: 2,
            WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 32%)',
            maskImage: 'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 32%)',
          }}
        />
      )}
    </div>
  );
}

/** Rounded "3D" icon tile: gradient face, top highlight and drop shadow. */
export function IconTile({ Icon, size = 44, yellow = '#FFB900', navy = '#082B50', dark = false }) {
  return (
    <div
      style={{
        width: size, height: size, borderRadius: size * 0.3, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: dark ? 'linear-gradient(145deg, #1F4A7C 0%, #0B2B52 100%)' : `linear-gradient(145deg, #FFD45C 0%, ${yellow} 55%, #E89B00 100%)`,
        boxShadow: dark
          ? 'inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 16px -6px rgba(0,0,0,0.6)'
          : 'inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -2px 0 rgba(0,0,0,0.12), 0 8px 16px -6px rgba(200,120,0,0.55)',
      }}
    >
      <Icon size={size * 0.5} color={dark ? yellow : navy} strokeWidth={2.1} />
    </div>
  );
}
