import React from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Easing} from 'remotion';

// v16: colores medidos del feed de Instagram de SJB: azul profundo con degradé a verde azulado,
// tipografía blanca, píldoras verdes, tarjetas blancas. Rojo solo como toque navideño.
export const P = {
  white: '#FFFFFF',
  ice: '#EEF4F8',
  ink: '#0D3B72', // azul profundo (fondo base del feed)
  marine: '#114588',
  night: '#06121E', // fondo oscuro ("Conocé a nuestro equipo")
  teal: '#276F75',
  sea: '#4F8C7E',
  blue: '#126EDE',
  green: '#4CC184', // píldoras del feed
  mint: '#B9F0CF', // texto verde claro sobre azul
  greenDeep: '#1F8A52',
  red: '#E0464E',
  muted: '#6B7A90',
};
// Degradé de las placas "Balances / Calendario": azul arriba, verde azulado abajo
// v18: los mismos tonos del feed, un punto más luminosos (se veían apagados al comprimir)
export const BG = `linear-gradient(180deg, #2453A3 0%, #1F69A6 46%, #2B8C86 82%, #46A58D 100%)`;
export const BG_DEEP = `linear-gradient(180deg, #13479A 0%, #1C62BE 100%)`;
export const BG_NIGHT = `radial-gradient(circle at 50% 42%, #1C4A72 0%, #0C2238 75%)`;
export const SANS = "'Montserrat', 'Open Sans', sans-serif"; // titulares (como el feed)
export const BODY = "'Open Sans', sans-serif";
export const HAND = "'Dancing Script', cursive";

// 144 BPM a 60 fps: 1 tiempo = 25 cuadros, 1 compás = 100 cuadros exactos
export const BEAT = 25;
export const BAR = BEAT * 4;
export const bt = (n: number) => Math.round(n * BEAT);

export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const prog = (f: number, start: number, dur: number, easing = OUT) =>
  interpolate(f, [start, start + Math.max(dur, 1)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
// Golpe con un poco de rebote (para los "punch")
export const punch = (f: number, start: number, dur = 12) =>
  interpolate(f, [start, start + dur * 0.6, start + dur], [0, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});

// Sacudida que decae después de cada golpe
export const shake = (f: number, hits: number[], amp = 14) => {
  let x = 0, y = 0;
  for (const h of hits) {
    const d = f - h;
    if (d >= 0 && d < 18) {
      const k = Math.exp(-d / 5) * amp;
      x += Math.sin(d * 2.1 + h) * k;
      y += Math.cos(d * 2.7 + h) * k * 0.7;
    }
  }
  return {x, y};
};

// Pulso de escala en cada tiempo (estribillos)
export const pulse = (f: number, amount = 0.014) => 1 + amount * Math.exp(-(f % BEAT) / 6);

// Escena con cámara: pulso por tiempo + sacudidas + empuje lento
export const Cam: React.FC<{children: React.ReactNode; beatPulse?: number; hits?: number[]; push?: number; shakeAmp?: number}> = ({children, beatPulse = 0, hits = [], push = 0, shakeAmp = 14}) => {
  const f = useCurrentFrame();
  const s = (beatPulse ? pulse(f, beatPulse) : 1) * (1 + push * (f / 600));
  const {x, y} = shake(f, hits, shakeAmp);
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s})`}}>{children}</AbsoluteFill>;
};

export const BrandBar: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: `linear-gradient(90deg, ${P.green}, ${P.blue})`}} />
);

export const Header: React.FC<{dark?: boolean}> = ({dark = true}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top: 150, display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 24, fontWeight: 800, letterSpacing: 5, color: dark ? 'rgba(255,255,255,0.8)' : P.muted}}>
    <span>SJB · SAN LUIS · VILLA MERCEDES</span>
    <span>2026</span>
  </div>
);

// Destellos que flotan (fondo vivo)
export const Sparkles: React.FC<{n?: number; color?: string; seed?: string}> = ({n = 26, color = '#FFFFFF', seed = 's'}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const x = random(`${seed}x${i}`) * 1080;
        const y0 = random(`${seed}y${i}`) * 1920;
        const sp = 0.3 + random(`${seed}v${i}`) * 0.8;
        const y = (((y0 - f * sp) % 1920) + 1920) % 1920;
        const tw = 0.25 + 0.75 * Math.abs(Math.sin(f / (14 + i) + i));
        const r = 2 + random(`${seed}r${i}`) * 4;
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.35 * tw} />;
      })}
    </svg>
  );
};

// Nieve
export const Snow: React.FC<{n?: number}> = ({n = 70}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const x0 = random(`nx${i}`) * 1080;
        const y0 = random(`ny${i}`) * 1920;
        const sp = 1 + random(`nv${i}`) * 2.2;
        const y = (y0 + f * sp) % 1980 - 30;
        const x = x0 + Math.sin(f / 40 + i) * 18;
        const r = 3 + random(`nr${i}`) * 6;
        if (i % 4 === 0) {
          const R2 = r * 2.6;
          return (
            <g key={i} transform={`translate(${x},${y}) rotate(${f * 0.6 + i * 20})`} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.9}>
              {[0, 60, 120].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <line x1={-R2} y1={0} x2={R2} y2={0} />
                  <line x1={R2 * 0.55} y1={0} x2={R2 * 0.85} y2={-R2 * 0.25} />
                  <line x1={R2 * 0.55} y1={0} x2={R2 * 0.85} y2={R2 * 0.25} />
                  <line x1={-R2 * 0.55} y1={0} x2={-R2 * 0.85} y2={-R2 * 0.25} />
                  <line x1={-R2 * 0.55} y1={0} x2={-R2 * 0.85} y2={R2 * 0.25} />
                </g>
              ))}
            </g>
          );
        }
        return <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.85} />;
      })}
    </svg>
  );
};

// Explosión de confeti desde un punto
export const Confetti: React.FC<{at: number; n?: number; x?: number; y?: number; seed?: string}> = ({at, n = 140, x = 540, y = 900, seed = 'c'}) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 240) return null;
  const cols = [P.green, '#FFFFFF', P.red, P.mint, '#6FA8F0', P.blue];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const v = 14 + random(`${seed}v${i}`) * 26;
        const px = x + Math.cos(a) * v * t * 0.9 * Math.exp(-t / 70) * 2.2;
        const py = y + Math.sin(a) * v * t * Math.exp(-t / 70) * 1.6 + 0.09 * t * t;
        const rot = t * (6 + random(`${seed}r${i}`) * 14);
        const w = 10 + random(`${seed}w${i}`) * 12;
        const o = interpolate(t, [180, 240], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return <rect key={i} x={px - w / 2} y={py - w / 4} width={w} height={w / 2} rx={2} fill={cols[i % cols.length]} opacity={o} transform={`rotate(${rot} ${px} ${py})`} />;
      })}
    </svg>
  );
};

/* ===================== Navidad ===================== */
const BULB = ['#FF5A5F', '#FFFFFF', '#4CC184', '#8FC8FF', '#FFB3B5'];

// Guirnalda de pino con luces que cuelga arriba (3 caídas). `lit` = cuadro en que se encienden de izquierda a derecha.
export const Garland: React.FC<{lit?: number; y?: number}> = ({lit = 0, y = 18}) => {
  const f = useCurrentFrame();
  const swags = 3;
  const W = 1080 / swags;
  const pts: {x: number; y: number}[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = -10 + (i / 120) * 1100;
    const u = ((x + 10) % W) / W;
    pts.push({x, y: y + 70 * Math.sin(Math.PI * u)});
  }
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const bulbs = pts.filter((_, i) => i % 4 === 2);
  return (
    <svg width={1080} height={260} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={d} fill="none" stroke="#0E5A35" strokeWidth={30} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#1F8A52" strokeWidth={22} strokeDasharray="3 5" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#2FA866" strokeWidth={12} strokeDasharray="2 7" />
      {bulbs.map((p, i) => {
        const on = f >= lit + i * 0.8;
        const tw = 0.6 + 0.4 * Math.abs(Math.sin(f / 9 + i * 1.3));
        const c = BULB[i % BULB.length];
        return (
          <g key={i} transform={`translate(${p.x},${p.y + 14})`}>
            <rect x={-4} y={-4} width={8} height={8} fill="#2B3440" rx={1} />
            {on && <circle cx={0} cy={12} r={20} fill={c} opacity={0.28 * tw} />}
            <ellipse cx={0} cy={12} rx={7} ry={10} fill={on ? c : '#3A4656'} opacity={on ? tw : 1} />
          </g>
        );
      })}
    </svg>
  );
};

// Bola de árbol con brillo
export const Bauble: React.FC<{x: number; y: number; r?: number; color: string; at?: number; string?: number}> = ({x, y, r = 46, color, at = 0, string = 120}) => {
  const f = useCurrentFrame();
  const t = interpolate(f - at, [0, 16, 26], [0, 1.06, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  if (t <= 0) return null;
  const sway = Math.sin((f - at) / 26 + x) * 6 * Math.min(1, t);
  const drop = (1 - Math.min(1, t)) * -(string + r * 2);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <g transform={`translate(${x},${y - string + drop}) rotate(${sway})`}>
        <line x1={0} y1={0} x2={0} y2={string} stroke="#E8EEF6" strokeOpacity={0.7} strokeWidth={2} />
        <rect x={-r * 0.28} y={string - 4} width={r * 0.56} height={r * 0.32} rx={3} fill="#C9D3DE" />
        <circle cx={0} cy={string + r * 1.05} r={r} fill={color} />
        <circle cx={0} cy={string + r * 1.05} r={r} fill="url(#bshine)" />
        <path d={`M${-r},${string + r * 1.05} Q0,${string + r * 1.45} ${r},${string + r * 1.05}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} fill="none" />
        <ellipse cx={-r * 0.35} cy={string + r * 0.65} rx={r * 0.22} ry={r * 0.14} fill="#fff" opacity={0.75} />
      </g>
      <defs>
        <radialGradient id="bshine" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.35} />
          <stop offset="60%" stopColor="#fff" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.3} />
        </radialGradient>
      </defs>
    </svg>
  );
};

// Ramita de acebo (hojas + frutos rojos)
export const Holly: React.FC<{x: number; y: number; s?: number; rot?: number; at?: number}> = ({x, y, s = 1, rot = 0, at = 0}) => {
  const f = useCurrentFrame();
  const t = interpolate(f - at, [0, 12, 18], [0, 1.1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const leaf = 'M0,0 C18,-10 30,-6 42,-22 C46,-8 58,-6 70,-14 C68,0 78,8 92,8 C78,16 70,26 74,40 C60,30 48,34 40,44 C36,30 22,24 6,26 C14,16 8,8 0,0 Z';
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * t})`}>
        <path d={leaf} fill="#1F8A52" stroke="#0E5A35" strokeWidth={3} transform="rotate(-20)" />
        <path d={leaf} fill="#2FA866" stroke="#0E5A35" strokeWidth={3} transform="scale(-1,1) rotate(-20)" />
        <path d={leaf} fill="#23955A" stroke="#0E5A35" strokeWidth={3} transform="rotate(70) scale(0.8)" />
        {[[-6, -6], [10, -10], [2, 10]].map(([bx, by], i) => (
          <g key={i}>
            <circle cx={bx} cy={by} r={13} fill="#D7263D" />
            <circle cx={bx - 4} cy={by - 4} r={4} fill="#fff" opacity={0.6} />
          </g>
        ))}
      </g>
    </svg>
  );
};

// Nieve acumulada abajo
export const SnowGround: React.FC<{y?: number}> = ({y = 1810}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <path d={`M0,${y} C150,${y - 40} 300,${y + 10} 460,${y - 22} C620,${y - 50} 800,${y + 6} 1080,${y - 30} L1080,1920 L0,1920 Z`} fill="#FFFFFF" />
    <path d={`M0,${y + 30} C200,${y + 5} 380,${y + 40} 560,${y + 18} C760,${y - 4} 900,${y + 40} 1080,${y + 20} L1080,1920 L0,1920 Z`} fill="#E3EEF8" />
  </svg>
);

// Estrellitas que titilan
export const Twinkles: React.FC<{n?: number; seed?: string; maxY?: number}> = ({n = 18, seed = 't', maxY = 1920}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const x = random(`${seed}x${i}`) * 1080;
        const y = random(`${seed}y${i}`) * maxY;
        const s = (0.4 + random(`${seed}s${i}`) * 0.8) * (0.3 + 0.7 * Math.abs(Math.sin(f / (11 + (i % 7)) + i)));
        return <path key={i} transform={`translate(${x},${y}) scale(${s})`} d="M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5 Z" fill="#fff" opacity={0.85} />;
      })}
    </svg>
  );
};

// Kit navideño estándar para escenas: luces arriba, bolas colgando, acebo en esquinas, nieve
// (sin nieve: en Argentina la Navidad es en verano)
export const Xmas: React.FC<{baubles?: boolean; holly?: boolean; garland?: boolean}> = ({baubles = true, holly = true, garland = true}) => (
  <>
    <Twinkles n={22} seed="xm" />
    {baubles && (
      <>
        <Bauble x={130} y={150} r={36} color="#D7263D" at={6} string={70} />
        <Bauble x={960} y={150} r={30} color="#4CC184" at={12} string={110} />
        <Bauble x={880} y={110} r={22} color="#FFFFFF" at={18} string={40} />
      </>
    )}
    {garland && <Garland />}
    {holly && (
      <>
        <Holly x={70} y={1770} s={1.1} rot={-15} at={8} />
        <Holly x={1010} y={1770} s={1.1} rot={200} at={14} />
      </>
    )}
  </>
);


/* ===================== v18: luz, fuegos artificiales, regalos ===================== */
const FONT_FACES: [string, string, number][] = [
  ['Open Sans', 'open-sans-latin', 400], ['Open Sans', 'open-sans-latin', 600], ['Open Sans', 'open-sans-latin', 700], ['Open Sans', 'open-sans-latin', 800],
  ['Montserrat', 'montserrat-latin', 800], ['Montserrat', 'montserrat-latin', 900], ['Dancing Script', 'dancing-script-latin', 700],
];
export const Fonts18: React.FC = () => {
  const [h] = React.useState(() => delayRender('fuentes v18'));
  React.useEffect(() => {
    Promise.all(FONT_FACES.map(([fam, file, w]) => new FontFace(fam, `url(${staticFile(`fonts/${file}-${w}-normal.woff2`)}) format('woff2')`, {weight: String(w)}).load())).then((fs) => {
      fs.forEach((x) => document.fonts.add(x));
      continueRender(h);
    });
  }, [h]);
  return null;
};

// Luces de Navidad desenfocadas (bokeh) que flotan
export const Bokeh: React.FC<{n?: number; seed?: string; opacity?: number}> = ({n = 16, seed = 'bk', opacity = 0.35}) => {
  const f = useCurrentFrame();
  const cols = ['#FF6B6B', '#FFFFFF', '#6EE7A8', '#8FC8FF', '#FFD9A8'];
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity}}>
      {Array.from({length: n}).map((_, i) => {
        const x = random(`${seed}x${i}`) * 1080 + Math.sin(f / 90 + i) * 30;
        const y = ((random(`${seed}y${i}`) * 2100 - f * (0.25 + random(`${seed}v${i}`) * 0.5)) % 2100 + 2100) % 2100 - 90;
        const r = 30 + random(`${seed}r${i}`) * 70;
        const c = cols[i % cols.length];
        return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${c} 0%, ${c}88 45%, transparent 70%)`, opacity: 0.5 + 0.5 * Math.sin(f / 30 + i)}} />;
      })}
    </AbsoluteFill>
  );
};

// Iluminación general: luz cálida arriba + viñeta suave (más contraste y "brillo")
export const Light: React.FC = () => (
  <>
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'soft-light', background: 'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 60%)'}} />
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 62%, rgba(0,10,30,0.28) 100%)'}} />
  </>
);

// Fuego artificial: cohete que sube + explosión con estelas y chispas
export const Firework: React.FC<{x: number; y: number; at: number; color: string; size?: number; seed?: string}> = ({x, y, at, color, size = 1, seed = 'fw'}) => {
  const f = useCurrentFrame();
  const t = f - at;
  const rise = 26;
  if (t < 0 || t > rise + 110) return null;
  if (t < rise) {
    const u = t / rise;
    const cy = 1950 - (1950 - y) * (1 - Math.pow(1 - u, 2));
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <line x1={x} y1={cy} x2={x} y2={cy + 90} stroke={color} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        <circle cx={x} cy={cy} r={6} fill="#fff" />
      </svg>
    );
  }
  const e = t - rise;
  const n = 46;
  const R = 250 * size * (1 - Math.exp(-e / 14));
  const fade = interpolate(e, [0, 60, 110], [1, 0.85, 0], {extrapolateRight: 'clamp'});
  const grav = 0.012 * e * e;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {e < 8 && <circle cx={x} cy={y} r={90 * size * (1 - e / 8)} fill="#fff" opacity={0.5} />}
      <g opacity={fade}>
        {Array.from({length: n}).map((_, i) => {
          const a = (i / n) * Math.PI * 2 + random(`${seed}a${i}`) * 0.1;
          const k = 0.75 + random(`${seed}k${i}`) * 0.3;
          const px = x + Math.cos(a) * R * k;
          const py = y + Math.sin(a) * R * k + grav;
          const tx = x + Math.cos(a) * R * k * 0.72;
          const ty = y + Math.sin(a) * R * k * 0.72 + grav * 0.8;
          const tw = e > 50 ? 0.4 + 0.6 * Math.abs(Math.sin(e / 3 + i)) : 1;
          return (
            <g key={i}>
              <line x1={tx} y1={ty} x2={px} y2={py} stroke={i % 3 === 0 ? '#fff' : color} strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />
              <circle cx={px} cy={py} r={4.5} fill={i % 3 === 0 ? '#fff' : color} opacity={tw} style={{filter: `drop-shadow(0 0 6px ${color})`}} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const Fireworks: React.FC<{shots: [number, number, number, string, number?][]}> = ({shots}) => (
  <>
    {shots.map(([x, y, at, c, s], i) => (
      <Firework key={i} x={x} y={y} at={at} color={c} size={s ?? 1} seed={`fw${i}`} />
    ))}
  </>
);

// Estrella fugaz
export const ShootingStar: React.FC<{at: number; y?: number; dur?: number}> = ({at, y = 260, dur = 40}) => {
  const f = useCurrentFrame();
  const t = (f - at) / dur;
  if (t < 0 || t > 1) return null;
  const x = 1150 - t * 1400;
  const yy = y + t * 380;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <defs>
        <linearGradient id={`ss${at}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity={1} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <line x1={x} y1={yy} x2={x + 260} y2={yy - 70} stroke={`url(#ss${at})`} strokeWidth={5} strokeLinecap="round" />
      <circle cx={x} cy={yy} r={7} fill="#fff" style={{filter: 'drop-shadow(0 0 10px #fff)'}} />
    </svg>
  );
};

// Regalo bien dibujado: caja con sombra, tapa, cintas, moño y etiqueta
export const Gift: React.FC<{w: number; h: number; box: string; ribbon: string; label?: string; at?: number}> = ({w, h, box, ribbon, label, at = 0}) => {
  const f = useCurrentFrame();
  const t = interpolate(f - at, [0, 12, 20], [0, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const hop = Math.max(0, Math.sin((f - at) / 9)) * 0;
  const lid = 26;
  const W = w + 40;
  const H = h + lid + 70;
  const id = `g${box.replace('#', '')}${w}`;
  return (
    <div style={{position: 'relative', width: W, height: H + (label ? 40 : 0), transform: `translateY(${(1 - Math.min(1, t)) * 160 - hop}px) scale(${Math.max(0, t)})`, transformOrigin: 'bottom center'}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`${id}b`} x1="0" x2="1">
            <stop offset="0" stopColor={box} />
            <stop offset="0.7" stopColor={box} />
            <stop offset="1" stopColor={box} stopOpacity={0.82} />
          </linearGradient>
          <linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.35} />
            <stop offset="0.4" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <ellipse cx={W / 2} cy={H - 4} rx={w * 0.55} ry={10} fill="#000" opacity={0.25} />
        {/* cuerpo */}
        <rect x={20} y={70 + lid} width={w} height={h} rx={8} fill={`url(#${id}b)`} />
        <rect x={20} y={70 + lid} width={w} height={h} rx={8} fill={`url(#${id}s)`} />
        <rect x={20 + w / 2 - 12} y={70 + lid} width={24} height={h} fill={ribbon} />
        {/* tapa */}
        <rect x={12} y={70} width={w + 16} height={lid + 4} rx={6} fill={box} />
        <rect x={12} y={70} width={w + 16} height={lid + 4} rx={6} fill="#fff" opacity={0.18} />
        <rect x={12} y={70 + lid} width={w + 16} height={5} fill="#000" opacity={0.18} />
        <rect x={20 + w / 2 - 13} y={70} width={26} height={lid + 4} fill={ribbon} />
        {/* moño */}
        <g transform={`translate(${20 + w / 2}, 72)`}>
          <path d="M0,0 C-20,-46 -62,-40 -54,-10 C-50,4 -20,4 0,0 Z" fill={ribbon} stroke="#000" strokeOpacity={0.15} strokeWidth={2} />
          <path d="M0,0 C20,-46 62,-40 54,-10 C50,4 20,4 0,0 Z" fill={ribbon} stroke="#000" strokeOpacity={0.15} strokeWidth={2} />
          <path d="M-4,2 L-26,40 L-14,36 L-10,48 L2,6 Z" fill={ribbon} />
          <path d="M4,2 L26,40 L14,36 L10,48 L-2,6 Z" fill={ribbon} />
          <ellipse cx={0} cy={0} rx={13} ry={11} fill={ribbon} stroke="#000" strokeOpacity={0.2} strokeWidth={2} />
          <ellipse cx={-4} cy={-4} rx={4} ry={3} fill="#fff" opacity={0.5} />
        </g>
      </svg>
      {label && (
        <div style={{position: 'absolute', left: 0, right: 0, top: H - 2, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: '#fff', color: '#0D3B72', fontFamily: "'Montserrat', sans-serif", fontWeight: 800, fontSize: 19, padding: '4px 12px', borderRadius: 20, whiteSpace: 'nowrap', boxShadow: '0 4px 10px rgba(0,0,0,0.25)'}}>
            <span style={{color: '#1F8A52'}}>▲ </span>
            {label}
          </div>
        </div>
      )}
    </div>
  );
};

// Loma de pasto de noche: apoyo de los regalos (reemplaza a la nieve)
export const Hill: React.FC<{y?: number}> = ({y = 1800}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <path d={`M0,${y} C260,${y - 40} 620,${y - 40} 1080,${y} L1080,1920 L0,1920 Z`} fill="#1A6B54" />
    <path d={`M0,${y + 50} C320,${y + 15} 760,${y + 20} 1080,${y + 55} L1080,1920 L0,1920 Z`} fill="#15594A" />
  </svg>
);
