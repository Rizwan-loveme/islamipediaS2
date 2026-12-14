import {loadFont} from '@remotion/google-fonts/HindSiliguri';

export const {fontFamily: FONT} = loadFont('normal', {
  weights: ['500', '700'],
  subsets: ['bengali', 'latin'],
});

export const FPS = 30;
export const W = 1280;
export const H = 720;
export const SEC = (s: number) => Math.round(s * FPS);

// Colors taken from the app
export const C = {
  teal: '#03827b',
  tealDark: '#02302d',
  tealDeep: '#011b1a',
  gold: '#e6c872',
  paper: '#ecf0f3',
  white: '#ffffff',
  playBlue: '#9abff4',
};

// Timeline (seconds) – total 19s, same as reference video
export const T = {
  hook: [0, 4.5],
  search: [4.5, 9.4],
  install: [9.4, 13.0],
  features: [13.0, 17.5],
  outro: [17.5, 19.0],
} as const;
export const TOTAL = SEC(19);

export const APP_NAME = 'ইসলামী বিশ্বকোষ ও আল হাদিস S2';
export const APP_SHORT = 'ইসলামী বিশ্বকোষ ও আল হাদিস';
export const SITE = 'islamipedia.vercel.app';
