import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
import {BAR, FPS, Fonts} from './kit';
import {Aprendimos, Arbolito, Carta, Cierre, Frases, Hook, PlacaMercado, PlacaNosotros} from './scenes';

// Escenas en compases de la música (124 BPM). Ver scripts/music_v14.py.
const PLAN: [React.FC, number][] = [
  [Hook, 4],
  [Frases, 4],
  [PlacaMercado, 4],
  [PlacaNosotros, 4],
  [Aprendimos, 4],
  [Carta, 6],
  [Arbolito, 4],
  [Cierre, 4],
];
const TAIL = FPS * 2;
export const TOTAL_V14 = Math.round(PLAN.reduce((a, [, b]) => a + b, 0) * BAR) + TAIL;

export const VideoV14: React.FC = () => {
  let bars = 0;
  return (
    <AbsoluteFill style={{background: '#F6F1E7'}}>
      <Fonts />
      {PLAN.map(([S, n], i) => {
        const from = Math.round(bars * BAR);
        bars += n;
        const to = i === PLAN.length - 1 ? TOTAL_V14 : Math.round(bars * BAR);
        return (
          <Sequence key={i} from={from} durationInFrames={to - from}>
            <S />
          </Sequence>
        );
      })}
      <Audio src={staticFile('music-v14.wav')} volume={(f) => interpolate(f, [TOTAL_V14 - 50, TOTAL_V14], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
