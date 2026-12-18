import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

// v14: paleta de marca con base crema (menos azul, sin amarillo).
export const K = {
  cream: '#F6F1E7',
  paper: '#FBF8F2',
  line: '#E7DFD0',
  ink: '#022E68',
  inkSoft: '#3D4F6B',
  muted: '#8A8172',
  green: '#41C27B',
  greenDeep: '#23804F',
  greenMid: '#2FA266',
  blue: '#126EDE',
  red: '#D9434A',
};
export const SANS = "'Open Sans', sans-serif";
export const HAND = "'Caveat', cursive";

// Música a 124 BPM y video a 60 fps: un tiempo = 29,03 cuadros.
export const FPS = 60;
export const BEAT = (60 * FPS) / 124;
export const BAR = BEAT * 4;
export const beats = (n: number) => Math.round(n * BEAT);

export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const prog = (f: number, start: number, dur: number, easing = EASE) =>
  interpolate(f, [start, start + Math.max(dur, 1)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

const FACES: [string, string, number, string][] = [
  ['Open Sans', 'open-sans-latin', 400, 'U+0000-00FF, U+2010-2027, U+2190-2212'],
  ['Open Sans', 'open-sans-latin', 600, 'U+0000-00FF, U+2010-2027, U+2190-2212'],
  ['Open Sans', 'open-sans-latin', 700, 'U+0000-00FF, U+2010-2027, U+2190-2212'],
  ['Open Sans', 'open-sans-latin', 800, 'U+0000-00FF, U+2010-2027, U+2190-2212'],
  ['Caveat', 'caveat-latin', 500, 'U+0000-00FF, U+2010-2027'],
  ['Caveat', 'caveat-latin', 600, 'U+0000-00FF, U+2010-2027'],
  ['Caveat', 'caveat-latin', 700, 'U+0000-00FF, U+2010-2027'],
];

export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('fuentes v14'));
  useEffect(() => {
    Promise.all(
      FACES.map(([fam, file, w, range]) =>
        new FontFace(fam, `url(${staticFile(`fonts/${file}-${w}-normal.woff2`)}) format('woff2')`, {weight: String(w), unicodeRange: range}).load(),
      ),
    ).then((fs) => {
      fs.forEach((f) => document.fonts.add(f));
      continueRender(h);
    });
  }, [h]);
  return null;
};

// Textura de papel muy sutil, para que no se vea "plano digital".
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.06}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

export const BrandBar: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: `linear-gradient(90deg, ${K.green}, ${K.blue})`}} />
);

export const Header: React.FC<{dark?: boolean; at?: number}> = ({dark, at = 0}) => {
  const f = useCurrentFrame();
  const c = dark ? 'rgba(246,241,231,0.7)' : K.muted;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 90, display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 24, fontWeight: 700, letterSpacing: 5, color: c, opacity: prog(f, at, 20)}}>
      <span>SJB · SEDE SAN LUIS</span>
      <span>2026</span>
    </div>
  );
};

export const Base: React.FC<{bg?: string; dark?: boolean; header?: boolean; children: React.ReactNode; grain?: number}> = ({bg = K.cream, dark, header = true, children, grain}) => (
  <AbsoluteFill style={{background: bg, fontFamily: SANS, color: dark ? K.cream : K.ink, fontFeatureSettings: '"lnum" 1, "tnum" 1'}}>
    {children}
    <Grain opacity={grain ?? (dark ? 0.1 : 0.07)} />
    {header && <Header dark={dark} />}
    <BrandBar />
  </AbsoluteFill>
);

// Entra subiendo, sin rebote.
export const In: React.FC<{at: number; dur?: number; y?: number; x?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, dur = 16, y = 30, x = 0, style, children}) => {
  const f = useCurrentFrame();
  const t = prog(f, at, dur);
  return <div style={{opacity: t, transform: `translate(${(1 - t) * x}px, ${(1 - t) * y}px)`, ...style}}>{children}</div>;
};
