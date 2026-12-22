import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {BAR, Fonts18, Light, P} from './fx';
import {Aprendimos, Arbolito, Carta, Cierre, Frases, Hook, PlacaMercado, PlacaNosotros} from './scenes';

// Escenas en compases de la música (144 BPM). 21 compases = 35 s. Ver scripts/music_v19.py.
const PLAN: [React.FC, number][] = [
  [Hook, 2],
  [Frases, 3],
  [PlacaMercado, 2],
  [PlacaNosotros, 2],
  [Aprendimos, 2],
  [Carta, 4],
  [Arbolito, 3],
  [Cierre, 3],
];
const TAIL = 0;
export const TOTAL_V19 = Math.round(PLAN.reduce((a, [, b]) => a + b, 0) * BAR) + TAIL;

// Cortina de color que sube y tapa el corte entre escenas (como en la v11).
const WIPE_COLORS = [P.green, P.red, P.teal, P.green, P.ink, P.red, P.green];
const Wipes: React.FC<{cuts: number[]}> = ({cuts}) => {
  const f = useCurrentFrame();
  const H = 1920;
  return (
    <>
      {cuts.map((c, i) => {
        const d = f - c;
        if (d < -9 || d > 9) return null;
        const u = interpolate(d, [-9, 9], [0, 1]);
        const top = H * (1.05 - u * 2.1);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 0, right: 0, top, height: H, background: WIPE_COLORS[i % WIPE_COLORS.length]}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: top + H - 40, height: 80, background: '#fff', opacity: 0.6}} />
          </React.Fragment>
        );
      })}
    </>
  );
};

export const VideoV19: React.FC = () => {
  let bars = 0;
  const cuts: number[] = [];
  const seqs = PLAN.map(([S, n], i) => {
    const from = Math.round(bars * BAR);
    if (i > 0) cuts.push(from);
    bars += n;
    const to = i === PLAN.length - 1 ? TOTAL_V19 : Math.round(bars * BAR);
    return (
      <Sequence key={i} from={from} durationInFrames={to - from}>
        <S />
      </Sequence>
    );
  });
  return (
    <AbsoluteFill style={{background: P.ink}}>
      <Fonts18 />
      {seqs}
      <Light />
      <Wipes cuts={cuts} />
      <Audio src={staticFile('music-v19.wav')} volume={(f) => interpolate(f, [TOTAL_V19 - 40, TOTAL_V19], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
