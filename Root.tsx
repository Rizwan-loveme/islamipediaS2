import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {C, FPS, H, SEC, T, TOTAL, W} from './theme';
import {Fade} from './Fade';
import {Hook} from './Hook';
import {Search} from './Search';
import {Install} from './Install';
import {Features} from './Features';
import {Outro} from './Outro';
import sound from './sound.wav';

const Background: React.FC = () => {
  const f = useCurrentFrame();
  const gx = 50 + Math.sin(f / 60) * 12;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${gx}% 60%, ${C.teal} 0%, ${C.tealDark} 55%, ${C.tealDeep} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 78% ${interpolate(f, [0, 570], [70, 40])}%, rgba(230,200,114,.22), transparent 38%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const seq = (r: readonly [number, number]) => ({from: SEC(r[0]), durationInFrames: SEC(r[1]) - SEC(r[0])});

export const Promo: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Audio src={sound} />
    <Sequence {...seq(T.hook)}>
      <Fade inF={1}><Hook /></Fade>
    </Sequence>
    <Sequence {...seq(T.search)}>
      <Fade><Search /></Fade>
    </Sequence>
    <Sequence {...seq(T.install)}>
      <Fade><Install /></Fade>
    </Sequence>
    <Sequence {...seq(T.features)}>
      <Fade><Features /></Fade>
    </Sequence>
    <Sequence {...seq(T.outro)}>
      <Fade outF={1}><Outro /></Fade>
    </Sequence>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition id="Promo" component={Promo} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
);
