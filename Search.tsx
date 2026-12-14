import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Phone} from './Phone';
import {APP_SHORT, C, FONT} from './theme';
import logo from './logo.jpg';

const graphemes = (s: string): string[] =>
  Array.from(new (Intl as any).Segmenter('bn', {granularity: 'grapheme'}).segment(s), (x: any) => x.segment as string);

export const Search: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pIn = spring({frame: f, fps, config: {damping: 18, stiffness: 80}});
  const tIn = spring({frame: f - 6, fps, config: {damping: 18}});
  const chars = graphemes(APP_SHORT);
  const shown = Math.max(0, Math.min(chars.length, Math.floor((f - 24) / 2.2)));
  const typed = chars.slice(0, shown).join('');
  const caret = Math.floor(f / 10) % 2 === 0;
  const resIn = spring({frame: f - 24 - Math.ceil(chars.length * 2.2) - 4, fps, config: {damping: 16}});

  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 90, top: 250, width: 620, opacity: tIn, transform: `translateX(${(1 - tIn) * -60}px)`}}>
        <div style={{color: C.white, fontSize: 54, fontWeight: 700}}>
          প্লে স্টোরে <span style={{color: C.gold}}>সার্চ করুন</span>
        </div>
        <div style={{color: C.gold, fontSize: 44, fontWeight: 700, marginTop: 16, lineHeight: 1.3}}>{APP_SHORT} S2</div>
      </div>
      <div style={{position: 'absolute', right: 150, top: 15}}>
        <Phone
          rotateY={interpolate(pIn, [0, 1], [-50, -12])}
          rotateX={interpolate(pIn, [0, 1], [10, 3])}
          y={interpolate(pIn, [0, 1], [300, 0])}
        >
          <div style={{background: '#fff', width: '100%', height: '100%', padding: 16, boxSizing: 'border-box'}}>
            <div style={{height: 14}} />
            <div
              style={{
                background: '#f1f3f4', borderRadius: 30, padding: '14px 18px', fontSize: 19,
                color: '#202124', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 2px 8px rgba(0,0,0,.12)',
              }}
            >
              <span style={{fontSize: 20}}>🔍</span>
              <span style={{fontWeight: 500}}>
                {typed}
                <span style={{opacity: caret ? 1 : 0, color: C.teal}}>|</span>
              </span>
            </div>
            <div
              style={{
                marginTop: 26, opacity: resIn, transform: `translateY(${(1 - resIn) * 40}px)`,
                display: 'flex', gap: 14, alignItems: 'center',
              }}
            >
              <Img src={logo} style={{width: 76, height: 76, borderRadius: 18, objectFit: 'cover', boxShadow: '0 2px 8px rgba(0,0,0,.25)'}} />
              <div>
                <div style={{fontSize: 18, fontWeight: 700, color: '#202124', lineHeight: 1.25}}>ইসলামী বিশ্বকোষ ও আল হাদিস S2</div>
                <div style={{fontSize: 15, color: C.teal, fontWeight: 500}}>App Seba</div>
              </div>
            </div>
            <div
              style={{
                marginTop: 22, opacity: resIn, background: C.teal, color: '#fff', borderRadius: 24,
                textAlign: 'center', padding: '12px 0', fontSize: 20, fontWeight: 700,
              }}
            >
              Install
            </div>
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};
