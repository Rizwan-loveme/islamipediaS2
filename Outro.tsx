import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Phone} from './Phone';
import {APP_SHORT, C, FONT, SITE} from './theme';
import home from './shot-home.jpg';
import logo from './logo.jpg';
import badge from './playbadge.png';

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pIn = spring({frame: f, fps, config: {damping: 18, stiffness: 120}});
  const s = (d: number) => spring({frame: f - d, fps, config: {damping: 16, stiffness: 120}});
  const a = s(2), b = s(8), c = s(14), d = s(20);
  const row = (p: number): React.CSSProperties => ({opacity: p, transform: `translateX(${(1 - p) * 50}px)`});

  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 150, top: 25}}>
        <Phone
          src={home}
          scale={0.92}
          rotateY={interpolate(pIn, [0, 1], [-30, -8])}
          y={interpolate(pIn, [0, 1], [120, 0])}
          opacity={pIn}
        />
      </div>
      <div style={{position: 'absolute', left: 600, top: 120, width: 620}}>
        <Img src={logo} style={{...row(a), width: 110, height: 90, objectFit: 'cover', borderRadius: 20}} />
        <div style={{...row(a), color: C.white, fontSize: 46, fontWeight: 700, lineHeight: 1.25, marginTop: 18}}>
          {APP_SHORT} <span style={{color: C.gold}}>S2</span>
        </div>
        <div style={{...row(b), color: C.white, fontSize: 36, fontWeight: 500, marginTop: 10}}>এখন</div>
        <div style={{...row(b), color: C.gold, fontSize: 70, fontWeight: 700, lineHeight: 1.1}}>Google Play-তে</div>
        <Img src={badge} style={{...row(c), width: 290, marginTop: 14, marginLeft: -18}} />
        <div style={{...row(d), color: C.white, fontSize: 32, fontWeight: 500, marginTop: 6}}>
          {SITE}
        </div>
      </div>
    </AbsoluteFill>
  );
};
