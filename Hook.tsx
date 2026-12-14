import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Phone} from './Phone';
import {APP_SHORT, C, FONT} from './theme';
import home from './shot-home.jpg';
import logo from './logo.jpg';

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pIn = spring({frame: f, fps, config: {damping: 16, stiffness: 70}});
  const t1 = spring({frame: f - 14, fps, config: {damping: 18}});
  const t2 = spring({frame: f - 30, fps, config: {damping: 18}});
  const t3 = spring({frame: f - 50, fps, config: {damping: 18}});
  const sway = Math.sin(f / 22) * 5;

  const line = (p: number): React.CSSProperties => ({
    opacity: p,
    transform: `translateX(${(1 - p) * -60}px)`,
  });

  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 90, top: 150, width: 640}}>
        <Img src={logo} style={{width: 120, height: 100, objectFit: 'cover', borderRadius: 22, ...line(t1)}} />
        <div style={{...line(t1), marginTop: 28, color: C.white, fontSize: 58, fontWeight: 700, lineHeight: 1.25}}>
          {APP_SHORT}
        </div>
        <div style={{...line(t2), color: C.gold, fontSize: 64, fontWeight: 700, marginTop: 6}}>S2</div>
        <div style={{...line(t3), color: C.white, fontSize: 44, fontWeight: 500, marginTop: 26}}>
          এখন <span style={{color: C.gold, fontWeight: 700}}>Google Play-তে</span>
        </div>
      </div>
      <div style={{position: 'absolute', right: 150, top: 15}}>
        <Phone
          src={home}
          rotateY={interpolate(pIn, [0, 1], [-70, -16]) + sway}
          rotateX={interpolate(pIn, [0, 1], [18, 4])}
          y={interpolate(pIn, [0, 1], [500, 0])}
          scale={interpolate(pIn, [0, 1], [0.7, 1])}
        />
      </div>
    </AbsoluteFill>
  );
};
