import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
import {Cierre, Gracias, Intro, Numeros, Riesgo, Sp500, Title} from './scenes';
import {Fonts} from './ui';

// Duraciones en frames (30 fps). Ritmo pausado: ~56 s.
const PLAN: [React.FC, number][] = [
  [Intro, 210],
  [Title, 120],
  [Sp500, 330],
  [Riesgo, 300],
  [Numeros, 270],
  [Gracias, 180],
  [Cierre, 270],
];
export const TOTAL = PLAN.reduce((a, [, d]) => a + d, 0);

export const Video: React.FC = () => {
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#0A2A5E'}}>
      <Fonts />
      {PLAN.map(([S, d], i) => {
        const from = t;
        t += d;
        return (
          <Sequence key={i} from={from} durationInFrames={d}>
            <S />
          </Sequence>
        );
      })}
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(f, [0, 15, TOTAL - 50, TOTAL], [0, 1, 1, 0], {extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
