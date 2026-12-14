import React from 'react';
import {Img} from 'remotion';

type Props = {
  src?: string;
  children?: React.ReactNode;
  rotateY?: number;
  rotateX?: number;
  scale?: number;
  x?: number;
  y?: number;
  opacity?: number;
};

export const Phone: React.FC<Props> = ({
  src,
  children,
  rotateY = 0,
  rotateX = 0,
  scale = 1,
  x = 0,
  y = 0,
  opacity = 1,
}) => (
  <div style={{perspective: 1600, opacity}}>
    <div
      style={{
        width: 330,
        height: 690,
        borderRadius: 46,
        background: '#0b0b0d',
        padding: 10,
        boxSizing: 'border-box',
        boxShadow: '0 40px 90px rgba(0,0,0,.55), 0 0 0 2px #2a2a2e inset, 0 0 80px rgba(230,200,114,.18)',
        transform: `translate(${x}px, ${y}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
        transformStyle: 'preserve-3d',
      }}
    >
      <div style={{width: '100%', height: '100%', borderRadius: 36, overflow: 'hidden', background: '#ecf0f3', position: 'relative'}}>
        {src ? <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} /> : children}
      </div>
    </div>
  </div>
);
