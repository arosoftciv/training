import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, FontFaces, Grain, Vignette, FlagFlat, Candle, Tag} from './lib';

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: '#050505', overflow: 'hidden'}}>
    <FontFaces />
    {/* split backdrop: independence / memory */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: 'linear-gradient(180deg, #04532f, #01200f)'}} />
    <div style={{position: 'absolute', right: 0, top: 0, width: 540, height: 1920, background: 'linear-gradient(180deg, #1a0b0b, #030101)'}} />
    <div style={{position: 'absolute', left: 30, top: 150, opacity: 0.35, transform: 'rotate(-6deg)'}}><FlagFlat w={430} /></div>
    <div style={{position: 'absolute', right: 70, top: 120, display: 'flex', gap: 34, opacity: 0.85}}>
      {[0, 1, 2].map((i) => <Candle key={i} t={i * 1.3} seed={i} h={110 + i * 35} />)}
    </div>
    {/* portrait */}
    <div style={{position: 'absolute', left: 90, top: 420, width: 900, height: 820, borderRadius: 30, overflow: 'hidden',
      boxShadow: '0 50px 140px rgba(0,0,0,0.85), 0 0 0 3px rgba(242,193,78,0.6)'}}>
      <Img src={staticFile('img/kodda_f24.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', filter: 'contrast(1.08) saturate(0.9)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.75))'}} />
      <div style={{position: 'absolute', left: 22, bottom: 18}}><Tag color="#ddd" style={{fontSize: 17}}>Photo : FRANCE 24 Afrique</Tag></div>
    </div>
    <div style={{position: 'absolute', left: 538, top: 0, width: 4, height: 420, background: C.gold, boxShadow: `0 0 30px ${C.gold}`}} />
    {/* title */}
    <div style={{position: 'absolute', left: 60, right: 60, top: 1270, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: F.sans, fontWeight: 900, fontSize: 34, letterSpacing: 6, padding: '8px 20px'}}>MAURITANIE · DÉCRYPTAGE</div>
      <div style={{fontFamily: F.cond, fontSize: 230, color: '#fff', lineHeight: 0.88, marginTop: 22, textShadow: '0 10px 50px rgba(0,0,0,0.7)'}}>KODDA SALL</div>
      <div style={{fontFamily: F.cond, fontSize: 92, color: C.gold, lineHeight: 0.95, marginTop: 8}}>L'HISTOIRE DERRIÈRE<br />SON ARRESTATION</div>
      <div style={{fontFamily: F.serif, fontStyle: 'italic', fontWeight: 700, fontSize: 46, color: '#efe6d2', marginTop: 24}}>28 novembre : une date, deux mémoires</div>
    </div>
    <Img src={staticFile('img/arosoft_logo.svg')} style={{position: 'absolute', top: 54, right: 44, width: 220}} />
    <Vignette strength={0.55} />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
