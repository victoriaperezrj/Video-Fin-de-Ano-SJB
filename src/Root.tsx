import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Video, TOTAL} from './Video';
import {C, FPS} from './theme';
import {RiesgoV11, Sp500} from './scenes';
import {Fonts} from './ui';
import {TOTAL_V14, VideoV14} from './v14/Video';
import {TOTAL_V15, VideoV15} from './v15/Video';
import {TOTAL_V16, VideoV16} from './v16/Video';
import {TOTAL_V17, VideoV17} from './v17/Video';
import {TOTAL_V18, VideoV18} from './v18/Video';
import {TOTAL_V19, VideoV19} from './v19/Video';

// Tramos nuevos que reemplazan los gráficos dentro de la v11 (60 fps, duración exacta del tramo original).
// Franja de marca de la v11: 14 px abajo, verde -> azul.
const BrandBar: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: `linear-gradient(90deg, ${C.green}, ${C.blue})`}} />
);
const Seg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: C.navy}}>
    <Fonts />
    {children}
    <BrandBar />
  </AbsoluteFill>
);
const RiesgoSeg: React.FC = () => <Seg><RiesgoV11 /></Seg>;
const Sp500Seg: React.FC = () => <Seg><Sp500 wipe /></Seg>;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SJBFiestasV19" component={VideoV19} durationInFrames={TOTAL_V19} fps={60} width={1080} height={1920} />
    <Composition id="SJBFiestasV18" component={VideoV18} durationInFrames={TOTAL_V18} fps={60} width={1080} height={1920} />
    <Composition id="SJBFiestasV17" component={VideoV17} durationInFrames={TOTAL_V17} fps={60} width={1080} height={1920} />
    <Composition id="SJBFiestasV16" component={VideoV16} durationInFrames={TOTAL_V16} fps={60} width={1080} height={1920} />
    <Composition id="SJBFiestasV15" component={VideoV15} durationInFrames={TOTAL_V15} fps={60} width={1080} height={1920} />
    <Composition id="SJBFiestasV14" component={VideoV14} durationInFrames={TOTAL_V14} fps={60} width={1080} height={1920} />
    <Composition id="SJB2026" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="V11Riesgo" component={RiesgoSeg} durationInFrames={484} fps={60} width={1080} height={1920} />
    <Composition id="V11Sp500" component={Sp500Seg} durationInFrames={536} fps={60} width={1080} height={1920} />
  </>
);
