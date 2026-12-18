import React from 'react';
import {Composition} from 'remotion';
import {Video, TOTAL} from './Video';
import {FPS} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition id="SJB2026" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
