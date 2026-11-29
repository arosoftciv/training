import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {S, useT, prog, FontFaces, Grain, Vignette, Logo, Captions, LowerShade, SourceLine} from './lib';
import {SCENES, SOURCES} from './scenes';

const XF = 0.35; // crossfade half-width (s)

export const Main: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <FontFaces />
      {SCENES.map((Sc, i) => {
        const a = S[i], b = S[i + 1];
        if (t < a - XF || t > b + XF) return null;
        const fin = i === 0 ? 1 : prog(t, a - XF, a + XF, (x) => x);
        const fout = i === SCENES.length - 1 ? 1 : 1 - prog(t, b - XF, b + XF, (x) => x);
        return <AbsoluteFill key={i} style={{opacity: Math.min(fin, fout)}}><Sc /></AbsoluteFill>;
      })}
      <LowerShade />
      <Vignette strength={0.6} />
      <Grain opacity={0.09} />
      {SOURCES.map((s, i) => (s ? <SourceLine key={i} text={s} a={S[i]} b={S[i + 1]} /> : null))}
      <Captions />
      <Logo />
      <Audio src={staticFile('audio/mix.wav')} />
    </AbsoluteFill>
  );
};
