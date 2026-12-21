import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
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
export const BG = `linear-gradient(180deg, #1D3E7C 0%, #17507E 48%, #286F74 82%, #3F8578 100%)`;
export const BG_DEEP = `linear-gradient(180deg, #0B3470 0%, #114588 100%)`;
export const BG_NIGHT = `radial-gradient(circle at 50% 40%, #0F2B40 0%, #06121E 70%)`;
export const SANS = "'Open Sans', sans-serif";
export const HAND = "'Caveat', cursive";

// 128 BPM a 60 fps
export const BEAT = (60 * 60) / 128; // 28,125 cuadros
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
    <span>SJB · SEDE SAN LUIS</span>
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
        return <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.8} />;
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
export const Xmas: React.FC<{baubles?: boolean; holly?: boolean; ground?: boolean; snow?: number; garland?: boolean}> = ({baubles = true, holly = true, ground = false, snow = 45, garland = true}) => (
  <>
    <Snow n={snow} />
    {ground && <SnowGround />}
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
