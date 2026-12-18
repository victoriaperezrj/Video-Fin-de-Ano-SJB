import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './theme';

export const EASE = Easing.bezier(0.22, 1, 0.36, 1);

// Tiempo en "unidades de 30 fps": las animaciones duran lo mismo a 30 o 60 fps.
export const useF = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (f * 30) / fps;
};

export const p = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE});

export const fmt = (n: number, dec = 0) =>
  n.toLocaleString('es-AR', {minimumFractionDigits: dec, maximumFractionDigits: dec});

const WEIGHTS = [300, 400, 600, 700, 800];

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender('Cargando Open Sans'));
  useEffect(() => {
    const faces = WEIGHTS.flatMap((w) =>
      ['latin', 'latin-ext'].map((sub) =>
        new FontFace('Open Sans', `url(${staticFile(`fonts/open-sans-${sub}-${w}-normal.woff2`)}) format('woff2')`, {
          weight: String(w),
          unicodeRange: sub === 'latin' ? 'U+0000-00FF, U+2010-2027, U+2190-2212, U+20AC' : 'U+0100-024F, U+2C60-2C7F',
        }),
      ),
    );
    Promise.all(faces.map((f) => f.load())).then((loaded) => {
      loaded.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    });
  }, [handle]);
  return null;
};

// Escena con entrada y salida suaves.
export const Scene: React.FC<{bg: string; children: React.ReactNode; fadeIn?: number; fadeOut?: number}> = ({
  bg,
  children,
  fadeIn = 10,
  fadeOut = 10,
}) => {
  const f = useF();
  const {durationInFrames, fps} = useVideoConfig();
  const dur = (durationInFrames * 30) / fps;
  const o = Math.min(fadeIn > 0 ? p(f, 0, fadeIn) : 1, fadeOut > 0 ? 1 - p(f, dur - fadeOut, fadeOut) : 1);
  return (
    <AbsoluteFill style={{background: bg, fontFamily: FONT, opacity: o, fontFeatureSettings: '"tnum" 1, "lnum" 1'}}>
      {children}
    </AbsoluteFill>
  );
};

// Texto que entra subiendo apenas, sin rebote.
export const Rise: React.FC<{at: number; dur?: number; dist?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  at,
  dur = 22,
  dist = 28,
  style,
  children,
}) => {
  const f = useF();
  const t = p(f, at, dur);
  return <div style={{opacity: t, transform: `translateY(${(1 - t) * dist}px)`, ...style}}>{children}</div>;
};

export const Kicker: React.FC<{at: number; color: string; children: React.ReactNode}> = ({at, color, children}) => {
  const f = useF();
  const w = p(f, at, 20);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 56 * w, height: 4, background: color}} />
      <Rise at={at + 4} dist={0} style={{color, fontSize: 28, fontWeight: 700, letterSpacing: 5}}>
        {children}
      </Rise>
    </div>
  );
};

export const Source: React.FC<{at: number; color?: string; children: React.ReactNode}> = ({at, color = C.light, children}) => (
  <Rise at={at} dist={0} style={{position: 'absolute', left: 80, right: 80, bottom: 90, fontSize: 22, lineHeight: 1.45, color}}>
    {children}
  </Rise>
);
