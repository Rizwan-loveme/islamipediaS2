import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Phone} from './Phone';
import {C, FONT} from './theme';
import install from './shot-install.jpg';
import home from './shot-home.jpg';

const S = 310 / 720; // screenshot scale inside the phone screen

export const Install: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pIn = spring({frame: f, fps, config: {damping: 18, stiffness: 80}});
  const tIn = spring({frame: f - 4, fps, config: {damping: 18}});
  const t2 = spring({frame: f - 80, fps, config: {damping: 18}});

  const tap = f - 30; // tap moment (matches the click sound at 10.4s)
  const ripple = interpolate(tap, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const progress = interpolate(f, [36, 78], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const phase = f < 36 ? 'install' : f < 80 ? 'progress' : 'open';
  const pressed = tap >= 0 && tap < 6 ? 0.96 : 1;
  const toHome = interpolate(f, [90, 102], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const bx = 43 * S, by = 271 * S, bw = 635 * S, bh = 70 * S;

  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 90, top: 250, width: 620, opacity: tIn, transform: `translateX(${(1 - tIn) * -60}px)`}}>
        <div style={{color: C.white, fontSize: 62, fontWeight: 700}}>
          চাপুন <span style={{color: C.gold}}>Install</span>
        </div>
        <div style={{color: C.white, fontSize: 44, fontWeight: 500, marginTop: 18, opacity: t2, transform: `translateY(${(1 - t2) * 24}px)`}}>
          তারপর <span style={{color: C.gold, fontWeight: 700}}>ওপেন</span> করুন
        </div>
      </div>
      <div style={{position: 'absolute', right: 150, top: 15}}>
        <Phone
          rotateY={interpolate(pIn, [0, 1], [-40, -14])}
          rotateX={interpolate(pIn, [0, 1], [8, 3])}
          y={interpolate(pIn, [0, 1], [260, 0])}
        >
          <div style={{width: '100%', height: '100%', background: '#131313', position: 'relative'}}>
            <Img src={install} style={{width: '100%', display: 'block'}} />
            <div
              style={{
                position: 'absolute', left: bx, top: by, width: bw, height: bh, borderRadius: bh / 2,
                overflow: 'hidden', transform: `scale(${pressed})`,
                background: phase === 'progress' ? '#2b3340' : C.playBlue,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#0b2a5a', fontSize: 15, fontWeight: 700,
              }}
            >
              {phase === 'progress' && (
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${progress * 100}%`, background: C.playBlue}} />
              )}
              <span style={{position: 'relative'}}>{phase === 'install' ? 'Install' : phase === 'progress' ? `${Math.round(progress * 100)}%` : 'Open'}</span>
            </div>
            {tap >= 0 && tap < 14 && (
              <div
                style={{
                  position: 'absolute', left: bx + bw / 2 - 40, top: by + bh / 2 - 40, width: 80, height: 80, borderRadius: 40,
                  background: 'rgba(255,255,255,.55)', transform: `scale(${0.3 + ripple * 1.6})`, opacity: 1 - ripple,
                }}
              />
            )}
            <Img src={home} style={{position: 'absolute', left: 0, top: 0, width: '100%', opacity: toHome}} />
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};
