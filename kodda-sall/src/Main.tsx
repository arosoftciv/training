import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Img, staticFile as sf} from 'remotion';
import {INTRO, Tag} from './lib';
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
      {/* opening thumbnail (first frame of the video) */}
      {t < INTRO + 0.45 && (
        <AbsoluteFill style={{opacity: 1 - prog(t, INTRO - 0.05, INTRO + 0.4), transform: `scale(${1 + prog(t, INTRO - 0.05, INTRO + 0.4) * 0.12})`}}>
          <Img src={sf('img/vignette.jpg')} style={{width: 1080, height: 1920}} />
          <div style={{position: 'absolute', left: 36, top: 1474}}>
            <Tag color="#ffd9a0" style={{fontSize: 16, padding: '6px 12px'}}>Image d'illustration · authenticité non établie</Tag>
          </div>
        </AbsoluteFill>
      )}
      <Logo />
      <Audio src={staticFile('audio/mix.wav')} />
    </AbsoluteFill>
  );
};
