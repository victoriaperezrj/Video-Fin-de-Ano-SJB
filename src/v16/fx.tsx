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
  <div style={{position: 'absolute', left: 70, right: 70, top: 80, display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 24, fontWeight: 800, letterSpacing: 5, color: dark ? 'rgba(255,255,255,0.8)' : P.muted}}>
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
