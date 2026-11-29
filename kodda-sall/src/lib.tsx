import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import wordsRaw from './words.json';
import warpRaw from './warp.json';

export const FPS = 30;
export const INTRO = 1.2; // opening thumbnail (s)
export const OFF = INTRO + 0.4; // voice offset in the video (s)
// Cues were authored against the first narration take; warp.json maps those
// timestamps word-by-word onto the current take (Brian), so every cue follows its word.
const WARP: number[][] = warpRaw as number[][];
export const warp = (x: number) => {
  if (x <= WARP[0][0]) return x;
  const last = WARP[WARP.length - 1];
  if (x >= last[0]) return last[1] + (x - last[0]);
  let lo = 0, hi = WARP.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (WARP[m][0] <= x) lo = m; else hi = m; }
  const [x0, y0] = WARP[lo], [x1, y1] = WARP[hi];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
};
export const v = (oldVoiceSec: number) => warp(oldVoiceSec) + OFF; // authored voice time -> video time
export const VIG0 = v(187.9) + 0.2;           // recap thumbnail starts after the last word
export const VIG1 = VIG0 + 8.5;                // then credits
export const TOTAL = Math.ceil((VIG1 + 6.0) * 30) / 30;
// scene starts (video seconds)
export const S = [0, ...[15.7, 33.9, 52.0, 69.7, 92.1, 110.0, 128.6, 144.2, 160.4, 179.1].map(v), VIG0, TOTAL];

export const C = {
  ink: '#06080c',
  ink2: '#0d1320',
  paper: '#efe6d2',
  gold: '#F2C14E',
  amber: '#E8963A',
  green: '#00A95C',
  greenDeep: '#006233',
  flagGold: '#FFC400',
  red: '#D01C1F',
  mourn: '#8E1B22',
  white: '#F7F5F0',
  grey: '#9aa3b2',
};
export const F = {
  sans: 'InterX, Inter, sans-serif',
  serif: 'PlayfairX, serif',
  cond: 'BebasX, sans-serif',
  type: 'ElitX, monospace',
};

export const FontFaces: React.FC = () => (
  <style>{`
@font-face{font-family:InterX;src:url(${staticFile('fonts/Inter-Regular.otf')});font-weight:400}
@font-face{font-family:InterX;src:url(${staticFile('fonts/Inter-Medium.otf')});font-weight:500}
@font-face{font-family:InterX;src:url(${staticFile('fonts/Inter-SemiBold.otf')});font-weight:600}
@font-face{font-family:InterX;src:url(${staticFile('fonts/Inter-Bold.otf')});font-weight:700}
@font-face{font-family:InterX;src:url(${staticFile('fonts/Inter-ExtraBold.otf')});font-weight:800}
@font-face{font-family:InterX;src:url(${staticFile('fonts/Inter-Black.otf')});font-weight:900}
@font-face{font-family:PlayfairX;src:url(${staticFile('fonts/Playfair-700.ttf')});font-weight:700}
@font-face{font-family:PlayfairX;src:url(${staticFile('fonts/Playfair-900.ttf')});font-weight:900}
@font-face{font-family:PlayfairX;src:url(${staticFile('fonts/Playfair-700i.ttf')});font-weight:700;font-style:italic}
@font-face{font-family:BebasX;src:url(${staticFile('fonts/BebasNeue.ttf')})}
@font-face{font-family:ElitX;src:url(${staticFile('fonts/SpecialElite.ttf')})}
`}</style>
);

/** absolute video time in seconds */
export const useT = () => useCurrentFrame() / FPS;

const smooth = Easing.bezier(0.22, 1, 0.36, 1);
/** 0..1 eased progress between t0 and t1 */
export const prog = (t: number, t0: number, t1: number, ease = smooth) =>
  interpolate(t, [t0, t1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const lin = (t: number, t0: number, t1: number) =>
  interpolate(t, [t0, t1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
/** in/out window: fades in at a, out at b */
export const win = (t: number, a: number, b: number, fi = 0.4, fo = 0.4) =>
  Math.min(prog(t, a, a + fi), 1 - prog(t, b - fo, b));
export const backOut = Easing.out(Easing.back(1.7));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const noise1 = (t: number, s = 0) =>
  Math.sin(t * 1.7 + s) * 0.5 + Math.sin(t * 3.1 + s * 2.3) * 0.3 + Math.sin(t * 7.3 + s * 0.7) * 0.2;

/* --------------------------------------------------------------- atmosphere */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
  const f = useCurrentFrame();
  const i = f % 6;
  const ox = Math.floor(rand(f) * 300), oy = Math.floor(rand(f + 9) * 300);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: -320, backgroundImage: `url(${staticFile(`img/grain${i}.png`)})`,
        backgroundSize: '512px 512px', transform: `translate(${ox}px,${oy}px)`}} />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill style={{pointerEvents: 'none',
    background: `radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,${strength}) 100%)`}} />
);

export const Particles: React.FC<{n?: number; color?: string; speed?: number; opacity?: number}> = ({n = 40, color = C.gold, speed = 1, opacity = 0.55}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(n).fill(0).map((_, i) => {
        const x = rand(i) * 1080 + Math.sin(t * 0.3 + i) * 30;
        const y = ((rand(i + 50) * 2100 - t * (18 + rand(i + 7) * 40) * speed) % 2100 + 2100) % 2100 - 90;
        const sz = 2 + rand(i + 3) * 5;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.8 + rand(i) * 2) + i));
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: '50%',
          background: color, opacity: opacity * tw, boxShadow: `0 0 ${sz * 4}px ${color}`, filter: sz > 5 ? 'blur(1.5px)' : undefined}} />;
      })}
    </AbsoluteFill>
  );
};

export const Bg: React.FC<{top?: string; bottom?: string; glow?: string}> = ({top = '#0b1424', bottom = C.ink, glow = 'rgba(242,193,78,0.10)'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 35%, ${glow}, transparent 70%), linear-gradient(180deg, ${top}, ${bottom})`}} />
);

/* ---------------------------------------------------------------- UI bits */
export const Logo: React.FC = () => (
  <>
    {/* protected corner: soft dark halo under the logo so nothing behind competes with it */}
    <div style={{position: 'absolute', top: 0, right: 0, width: 300, height: 220, pointerEvents: 'none',
      background: 'radial-gradient(ellipse 60% 55% at 72% 38%, rgba(4,6,12,0.62), rgba(4,6,12,0) 72%)', zIndex: 9998}} />
    <Img src={staticFile('img/arosoft_logo.png')} style={{position: 'absolute', top: 46, right: 40, width: 128, zIndex: 9999,
      filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))'}} />
  </>
);

export const Tag: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties; o?: number}> = ({children, color = C.gold, style, o = 1}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 6,
    background: 'rgba(6,8,12,0.72)', border: `1.5px solid ${color}`, color, fontFamily: F.sans, fontWeight: 700,
    fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', opacity: o, backdropFilter: 'blur(6px)', ...style}}>
    <span style={{width: 9, height: 9, borderRadius: 9, background: color}} />{children}
  </div>
);

export const SourceLine: React.FC<{text: string; a: number; b: number}> = ({text, a, b}) => {
  const t = useT();
  const o = win(t, a + 0.6, b, 0.6, 0.4);
  return (
    <div style={{position: 'absolute', left: 54, right: 54, top: 1612, opacity: o * 0.85, fontFamily: F.sans, fontSize: 21,
      color: '#cfd5df', letterSpacing: 0.4, display: 'flex', gap: 12, alignItems: 'center'}}>
      <span style={{color: C.gold, fontWeight: 800, letterSpacing: 2}}>SOURCES</span>
      <span style={{width: 26, height: 1.5, background: C.gold, opacity: 0.7}} />
      <span style={{fontWeight: 500}}>{text}</span>
    </div>
  );
};

/** Kinetic word: masked rise + tracking settle */
export const Kinetic: React.FC<{text: string; t0: number; t1?: number; size?: number; color?: string; font?: string; y?: number; weight?: number; style?: React.CSSProperties; track?: number}> = (
  {text, t0, t1 = 999, size = 150, color = C.white, font = F.cond, y = 0, weight = 400, style, track = 6}) => {
  const t = useT();
  const p = prog(t, t0, t0 + 0.7);
  const out = prog(t, t1 - 0.35, t1);
  if (t < t0 - 0.05 || t > t1 + 0.05) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', overflow: 'hidden', ...style}}>
      <div style={{fontFamily: font, fontSize: size, color, fontWeight: weight, lineHeight: 1,
        letterSpacing: mix(track * 4, track, p), transform: `translateY(${mix(size * 0.9, 0, p) - out * size * 0.6}px)`,
        opacity: (1 - out) * Math.min(1, p * 1.6), textShadow: '0 6px 30px rgba(0,0,0,0.6)', whiteSpace: 'nowrap', padding: '0 10px'}}>
        {text}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- captions */
type W = {t: string; s: number; e: number};
const WORDS: W[] = (wordsRaw as W[]).map((w) => ({...w, s: w.s + OFF, e: w.e + OFF}));
type Chunk = {words: W[]; s: number; e: number};
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: W[] = [];
  const flush = () => { if (cur.length) out.push({words: cur, s: cur[0].s, e: cur[cur.length - 1].e}); cur = []; };
  WORDS.forEach((w, i) => {
    const len = cur.map((x) => x.t).join(' ').length;
    const prev = cur[cur.length - 1];
    if (cur.length && (len + w.t.length > 24 || (prev && w.s - prev.e > 0.45))) flush();
    cur.push(w);
    if (/[.?!;:]$/.test(w.t) || (/,$/.test(w.t) && cur.length >= 2)) flush();
  });
  flush();
  for (let i = 0; i < out.length; i++) {
    const next = out[i + 1];
    out[i].e = next ? Math.min(next.s, out[i].e + 0.6) : out[i].e + 0.8;
  }
  return out;
})();

export const Captions: React.FC = () => {
  const t = useT();
  const c = CHUNKS.find((k) => t >= k.s - 0.05 && t < k.e);
  if (!c || t > VIG0 - 0.2) return null;
  const p = prog(t, c.s - 0.05, c.s + 0.2, backOut);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1330, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 22px', maxWidth: 960,
        transform: `translateY(${(1 - p) * 24}px) scale(${0.94 + 0.06 * p})`, opacity: Math.min(1, p * 1.4)}}>
        {c.words.map((w, i) => {
          const active = t >= w.s - 0.03 && t < w.e + 0.08;
          const said = t >= w.s - 0.03;
          return (
            <span key={i} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 64, lineHeight: 1.18,
              color: active ? C.gold : said ? C.white : 'rgba(247,245,240,0.62)',
              transform: active ? 'scale(1.04)' : 'scale(1)', display: 'inline-block',
              textShadow: '0 4px 0 rgba(0,0,0,0.55), 0 0 24px rgba(0,0,0,0.85), 0 0 3px #000'}}>{w.t}</span>
          );
        })}
      </div>
    </div>
  );
};

/** dark band behind captions/sources for legibility */
export const LowerShade: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: 1 - prog(useT(), VIG0 - 0.4, VIG0 + 0.2), background: 'linear-gradient(180deg, transparent 58%, rgba(4,6,10,0.78) 70%, rgba(4,6,10,0.9) 86%, rgba(4,6,10,0.95) 100%)'}} />
);

/* ------------------------------------------------------------ flags & icons */
export const FlagEmblem: React.FC<{w: number; red?: boolean; wave?: number; t?: number}> = ({w, red = false, wave = 1, t = 0}) => {
  const h = w * 2 / 3;
  const strips = 28;
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      {new Array(strips).fill(0).map((_, i) => {
        const x = i / strips;
        const ph = Math.sin(x * 6.0 - t * 3.2) * wave;
        return (
          <div key={i} style={{position: 'absolute', left: (w / strips) * i, top: ph * h * 0.035 * (0.3 + x), width: w / strips + 1, height: h,
            overflow: 'hidden', filter: `brightness(${1 + ph * 0.16 * (0.3 + x)})`}}>
            <div style={{position: 'absolute', left: -(w / strips) * i, top: 0, width: w, height: h}}>
              <FlagFlat w={w} red={red} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const FlagFlat: React.FC<{w: number; red?: boolean}> = ({w, red}) => {
  const h = w * 2 / 3;
  return (
    <svg width={w} height={h} viewBox="0 0 300 200" style={{display: 'block'}}>
      <defs>
        <mask id={`cres${red ? 'r' : 'g'}`}>
          <rect width="300" height="200" fill="black" />
          <circle cx="150" cy="96" r="62" fill="white" />
          <circle cx="150" cy="70" r="62" fill="black" />
        </mask>
      </defs>
      <rect width="300" height="200" fill={C.greenDeep} />
      {red && <rect width="300" height="40" fill={C.red} />}
      {red && <rect y="160" width="300" height="40" fill={C.red} />}
      <rect width="300" height="200" fill={C.flagGold} mask={`url(#cres${red ? 'r' : 'g'})`} />
      <polygon fill={C.flagGold} transform="translate(150,82) scale(1.05)"
        points="0,-24 5.6,-7.7 22.8,-7.4 9.1,2.9 14.1,19.4 0,9.5 -14.1,19.4 -9.1,2.9 -22.8,-7.4 -5.6,-7.7" />
    </svg>
  );
};

export const Candle: React.FC<{t: number; seed: number; h?: number; on?: number}> = ({t, seed, h = 120, on = 1}) => {
  const fl = 1 + noise1(t * 3, seed) * 0.12;
  const sway = noise1(t * 2.2, seed + 4) * 4;
  return (
    <div style={{position: 'relative', width: 34, height: h + 70}}>
      <div style={{position: 'absolute', left: 17 - 70, top: -10, width: 140, height: 140, borderRadius: '50%', opacity: 0.55 * on * fl,
        background: 'radial-gradient(circle, rgba(255,190,90,0.55), rgba(255,140,40,0.0) 65%)'}} />
      <div style={{position: 'absolute', left: 8, top: 18, width: 18, height: 42 * fl, borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
        background: 'radial-gradient(ellipse at 50% 75%, #fffbe8 0%, #ffd56b 35%, #ff9a2e 70%, rgba(255,90,20,0) 100%)',
        transform: `translateX(${sway}px) scaleY(${on})`, transformOrigin: '50% 100%', opacity: on, filter: 'blur(0.6px)'}} />
      <div style={{position: 'absolute', left: 16, top: 58, width: 2, height: 10, background: '#2a2018'}} />
      <div style={{position: 'absolute', left: 0, top: 66, width: 34, height: h, borderRadius: '4px 4px 2px 2px',
        background: 'linear-gradient(90deg, #cdbf9f, #f4ead2 40%, #e6d8b6 70%, #b9a985)'}} />
    </div>
  );
};

export const Soldier: React.FC<{size?: number; color?: string}> = ({size = 70, color = '#7b8494'}) => (
  <svg width={size} height={size * 2} viewBox="0 0 50 100">
    <rect x="15" y="4" width="20" height="7" rx="2" fill={color} />
    <rect x="12" y="10" width="26" height="3" rx="1.5" fill={color} />
    <circle cx="25" cy="20" r="8" fill={color} />
    <path d="M10 32 Q25 26 40 32 L42 62 L36 62 L35 98 L27 98 L25 66 L23 98 L15 98 L14 62 L8 62 Z" fill={color} />
  </svg>
);

export const Scales: React.FC<{size: number; tilt: number; color?: string}> = ({size, tilt, color = C.gold}) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <rect x="96" y="40" width="8" height="130" fill={color} />
    <rect x="60" y="168" width="80" height="10" rx="4" fill={color} />
    <circle cx="100" cy="36" r="9" fill={color} />
    <g transform={`rotate(${tilt} 100 50)`}>
      <rect x="20" y="46" width="160" height="7" rx="3" fill={color} />
      <g transform={`rotate(${-tilt} 30 50)`}>
        <line x1="30" y1="50" x2="12" y2="110" stroke={color} strokeWidth="2.5" />
        <line x1="30" y1="50" x2="48" y2="110" stroke={color} strokeWidth="2.5" />
        <path d="M6 110 Q30 135 54 110 Z" fill={color} />
      </g>
      <g transform={`rotate(${-tilt} 170 50)`}>
        <line x1="170" y1="50" x2="152" y2="110" stroke={color} strokeWidth="2.5" />
        <line x1="170" y1="50" x2="188" y2="110" stroke={color} strokeWidth="2.5" />
        <path d="M146 110 Q170 135 194 110 Z" fill={color} />
      </g>
    </g>
  </svg>
);

export const Icon = {
  heart: (s: number, c = '#ff4d6d') => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M12 21s-7.5-4.6-10-9.2C.3 8.3 2.4 4 6.4 4c2.2 0 3.6 1.2 4.6 2.6.9-1.4 2.4-2.6 4.6-2.6 4 0 6.1 4.3 4.4 7.8C19.5 16.4 12 21 12 21z" /></svg>),
  bubble: (s: number, c = '#fff') => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /></svg>),
  share: (s: number, c = '#fff') => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M14 5l7 7-7 7v-4c-5 0-8.5 1.5-11 5 1-5 4-10 11-11V5z" /></svg>),
  play: (s: number, c = '#fff') => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M7 4l13 8-13 8z" /></svg>),
  note: (s: number, c = '#fff') => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M16 3c.4 2.4 2 4 4.5 4.3v3.1c-1.7 0-3.2-.5-4.5-1.4V15a6 6 0 1 1-6-6v3.2A2.8 2.8 0 1 0 12.8 15V3H16z" /></svg>),
  bell: (s: number, c = '#fff') => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3a1.5 1.5 0 0 0-3 0v1.2A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2z" /></svg>),
  pin: (s: number, c = C.red) => (<svg width={s} height={s} viewBox="0 0 24 24"><path fill={c} d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>),
};

/** framed photo card with caption tag */
export const PhotoCard: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties; credit?: string; pos?: string; imgStyle?: React.CSSProperties}> = ({src, w, h, style, credit, pos = 'center', imgStyle}) => (
  <div style={{position: 'absolute', width: w, height: h, borderRadius: 18, overflow: 'hidden', background: '#111',
    boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 2px rgba(255,255,255,0.08)', ...style}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, ...imgStyle}} />
    {credit && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '28px 16px 12px', fontFamily: F.sans, fontSize: 19, fontWeight: 600,
      color: '#e8e8e8', background: 'linear-gradient(transparent, rgba(0,0,0,0.85))', letterSpacing: 0.3}}>{credit}</div>}
  </div>
);

export const useDims = () => useVideoConfig();
