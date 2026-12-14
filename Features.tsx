import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Phone} from './Phone';
import {C, FONT} from './theme';
import home from './shot-home.jpg';

const CHIPS = [
  'আল কুরআন', 'তাফসীর সমগ্র', 'হাদিস সমগ্র', 'ইসলামী বিশ্বকোষ',
  'ইসলামী বই', 'লেখকভিত্তিক বই', 'বিষয়ভিত্তিক বই', 'অনলাইন বই',
];

export const Features: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pIn = spring({frame: f, fps, config: {damping: 20, stiffness: 70}});
  const head = spring({frame: f - 4, fps, config: {damping: 18}});
  const chipsOut = interpolate(f, [64, 74], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const msg = spring({frame: f - 76, fps, config: {damping: 18}});
  const scroll = interpolate(f, [0, 135], [0, -46]);

  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 90, top: 120, width: 700}}>
        <div style={{opacity: head, transform: `translateX(${(1 - head) * -60}px)`, color: C.white, fontSize: 40, fontWeight: 700, lineHeight: 1.4}}>
          <span style={{color: C.gold}}>আল কুরআন, হাদিস,</span> ইসলামী বিশ্বকোষ ব্লগ ও ইসলামী বইয়ের সমাহার।
        </div>
        <div style={{position: 'relative', marginTop: 34, height: 300}}>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, opacity: chipsOut}}>
            {CHIPS.map((c, i) => {
              const p = spring({frame: f - 14 - i * 5, fps, config: {damping: 14}});
              return (
                <div
                  key={c}
                  style={{
                    opacity: p, transform: `scale(${0.7 + 0.3 * p})`, padding: '10px 22px', borderRadius: 40, fontSize: 28, fontWeight: 500,
                    color: C.white, background: 'rgba(3,130,123,.55)', border: `2px solid ${C.gold}`,
                  }}
                >
                  {c}
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: 'absolute', left: 0, top: 0, width: 660, opacity: msg, transform: `translateY(${(1 - msg) * 30}px)`,
              color: C.gold, fontSize: 40, fontWeight: 700, lineHeight: 1.5,
            }}
          >
            ইলমে দ্বিন অর্জনের নিয়্যতে নিজে পড়ুন ও অন্যকে পড়ার জন্যেই উৎসাহিত করুন।
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 120, top: 15}}>
        <Phone
          rotateY={interpolate(pIn, [0, 1], [-45, -14]) + interpolate(f, [0, 135], [0, 8])}
          rotateX={interpolate(pIn, [0, 1], [12, 3])}
          y={interpolate(pIn, [0, 1], [300, 0])}
        >
          <div style={{width: '100%', height: '100%', background: C.paper, overflow: 'hidden'}}>
            <Img src={home} style={{width: '100%', display: 'block', transform: `translateY(${scroll}px)`}} />
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};
