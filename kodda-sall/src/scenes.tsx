import React, {useMemo} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, Sequence} from 'remotion';
import {geoOrthographic, geoPath, geoMercator, geoGraticule10} from 'd3-geo';
import {feature} from 'topojson-client';
import world110 from 'world-atlas/countries-110m.json';
import world50 from 'world-atlas/countries-50m.json';
import {
  C, F, S, v, useT, prog, lin, win, mix, rand, backOut, noise1,
  VIG0, VIG1, Bg, Particles, Kinetic, Tag, FlagEmblem, FlagFlat, Candle, Soldier, Scales, Icon, PhotoCard,
} from './lib';

const W = 1080;
const countries110: any = (feature(world110 as any, (world110 as any).objects.countries) as any).features;
const countries50: any = (feature(world50 as any, (world50 as any).objects.countries) as any).features;
const WEST = ['Mauritania', 'Senegal', 'Mali', 'Morocco', 'Algeria', 'W. Sahara', 'Gambia', 'Guinea-Bissau', 'Guinea',
  'Sierra Leone', 'Liberia', "Côte d'Ivoire", 'Burkina Faso', 'Ghana', 'Togo', 'Benin', 'Niger', 'Nigeria'];
const west50 = countries50.filter((f: any) => WEST.includes(f.properties.name));
const MAUR = countries50.find((f: any) => f.properties.name === 'Mauritania');
const NKC: [number, number] = [-15.98, 18.09];

/* ============================================================ 1. HOOK */
export const Scene1: React.FC = () => {
  const t = useT();
  const [a, b] = [S[0], S[1]];
  const rw = lin(t, b - 1.2, b); // rewind progress
  const push = mix(1.12, 1.24, lin(t, 0, b));
  const blur = mix(14, 0, prog(t, 1.25, 2.3));
  const shake = rw > 0 ? (rand(Math.floor(t * 30)) - 0.5) * 30 * rw : 0;
  const year = Math.round(mix(2026, 1990, prog(t, b - 1.1, b - 0.1)));
  const ui = [
    {x: 70, y: 300, t0: 1.6, el: <div style={chip}>{Icon.heart(34)} <b>Réactions</b></div>},
    {x: 690, y: 380, t0: 2.4, el: <div style={chip}>{Icon.play(30)} <b>1,8 M vues*</b></div>},
    {x: 60, y: 900, t0: 3.2, el: <div style={chip}>{Icon.bubble(30)} <b>#28novembre</b></div>},
    {x: 660, y: 980, t0: 4.0, el: <div style={chip}>{Icon.share(30)} <b>Partagé</b></div>},
    {x: 120, y: 560, t0: 4.8, el: <div style={{...chip, background: 'rgba(208,28,31,0.85)'}}>{Icon.bell(28)} <b>Convoqué par la police</b></div>},
  ];
  return (
    <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
      <Bg top="#0a1222" glow="rgba(80,140,255,0.12)" />
      <Particles n={30} color="#9cc3ff" opacity={0.35} />
      {/* portrait */}
      <div style={{position: 'absolute', left: 540 - 330, top: 210, width: 660, height: 860, borderRadius: 28, overflow: 'hidden',
        boxShadow: '0 40px 120px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.1)', filter: `blur(${blur}px) saturate(${1 - rw})`,
        transform: `scale(${1 - rw * 0.15}) rotate(${-rw * 4}deg)`}}>
        <Img src={staticFile('img/kodda_30.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, objectPosition: '50% 30%'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65))'}} />
      </div>
      <div style={{position: 'absolute', left: 230, top: 1030, opacity: win(t, 1.0, b - 1.3)}}>
        <Tag color="#9cc3ff">Image extraite de sa vidéo · TikTok</Tag>
      </div>
      {ui.map((u, i) => {
        const p = prog(t, u.t0, u.t0 + 0.6, backOut);
        const fl = Math.sin(t * 1.2 + i) * 8;
        return <div key={i} style={{position: 'absolute', left: u.x, top: u.y + fl, opacity: p * (1 - rw), transform: `scale(${p})`}}>{u.el}</div>;
      })}
      {/* kinetic words, synced to the voice */}
      <Kinetic text="KODDA SALL" t0={v(0.5)} t1={v(3.5)} size={190} y={1090} />
      <Kinetic text="MAURITANIE" t0={v(3.55)} t1={v(5.0)} size={190} y={1090} color={C.gold} />
      <Kinetic text="INTERPELLÉ" t0={v(5.05)} t1={v(10.7)} size={200} y={1090} color={C.red} />
      <Kinetic text="POURQUOI ?" t0={v(10.8)} t1={v(13.8)} size={190} y={1090} />
      <Kinetic text="36 ANS PLUS TÔT" t0={v(13.85)} t1={b} size={150} y={1095} color={C.gold} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.sans, fontSize: 17, color: '#aab', opacity: win(t, 2.6, b - 1.5)}}>
        * vues de la vidéo selon FRANCE 24 Afrique
      </div>
      {/* rewind */}
      {rw > 0 && (
        <AbsoluteFill style={{background: `rgba(10,10,20,${0.5 * rw})`}}>
          <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 6px)', opacity: rw}} />
          {new Array(6).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, top: ((rand(i + Math.floor(t * 20)) * 1920) | 0), height: 6 + rand(i) * 30,
              background: 'rgba(255,255,255,0.12)', transform: `translateX(${(rand(i * 3 + Math.floor(t * 30)) - 0.5) * 200}px)`}} />
          ))}
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: F.cond, fontSize: 330, color: C.white,
            textShadow: `${-8 * rw}px 0 rgba(255,0,60,0.8), ${8 * rw}px 0 rgba(0,220,255,0.8)`, letterSpacing: 10}}>{year}</div>
          <div style={{position: 'absolute', left: 70, top: 170, fontFamily: F.type, fontSize: 52, color: C.white, opacity: Math.floor(t * 4) % 2 ? 1 : 0.4}}>◀◀ REW</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
const chip: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', borderRadius: 40,
  background: 'rgba(20,24,34,0.82)', color: '#fff', fontFamily: F.sans, fontSize: 30, backdropFilter: 'blur(8px)',
  border: '1.5px solid rgba(255,255,255,0.15)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'};

/* ============================================================ 2. QUI EST KODDA SALL */
export const Scene2: React.FC = () => {
  const t = useT();
  const [a, b] = [S[1], S[2]];
  const serious = prog(t, v(26.9), v(28.6));
  const lt = t - a;
  const rx = Math.sin(lt * 0.35) * 5, ry = Math.sin(lt * 0.25 + 1) * 7;
  const cnt = prog(t, v(25.5), v(26.6));
  const icons = [Icon.note, Icon.heart, Icon.play, Icon.bubble, Icon.share];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(160deg, ${serious < 1 ? '#3b1d5e' : '#000'}, #0d0a18)`, opacity: 1 - serious}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #0c111c, #040507)', opacity: serious}} />
      {/* depth: blurred backplate */}
      <Img src={staticFile('img/kodda_f24.jpg')} style={{position: 'absolute', left: -200, top: 0, width: 1480, height: 1300, objectFit: 'cover',
        filter: `blur(40px) saturate(${1.4 - serious}) brightness(${0.55 - serious * 0.2})`, transform: `translate(${-ry * 6}px, ${rx * 4}px) scale(1.1)`}} />
      <Particles n={26} color={serious > 0.5 ? '#c8c8c8' : '#ff9de2'} opacity={0.4 - serious * 0.15} />
      {/* foreground portrait with 3D parallax */}
      <div style={{position: 'absolute', left: 140, top: 210, width: 800, height: 700, perspective: 1400}}>
        <div style={{width: '100%', height: '100%', transform: `rotateX(${rx}deg) rotateY(${ry}deg) scale(${mix(0.92, 1.02, prog(t, a, a + 1.2))})`,
          borderRadius: 26, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.7)', opacity: prog(t, a, a + 0.6)}}>
          <Img src={staticFile('img/kodda_f24.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%',
            filter: `grayscale(${serious * 0.85}) contrast(${1 + serious * 0.15})`, transform: `translate(${ry * 2}px, ${rx * 2}px) scale(1.06)`}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 150, top: 925, opacity: prog(t, a + 0.6, a + 1.2)}}>
        <Tag color="#ddd">Photo : capture FRANCE 24 Afrique</Tag>
      </div>
      {/* playful orbiting icons */}
      {icons.map((ic, i) => {
        const ang = lt * 0.6 + (i * Math.PI * 2) / icons.length;
        const x = 540 + Math.cos(ang) * 470 - 40, y = 560 + Math.sin(ang) * 380 - 40;
        const p = prog(t, a + 0.8 + i * 0.25, a + 1.4 + i * 0.25, backOut) * (1 - serious);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 84, height: 84, borderRadius: 24,
          background: ['#ff2d6f', '#ff4d6d', '#7c4dff', '#00c2a8', '#ffb300'][i], display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${p}) rotate(${Math.sin(lt + i) * 12}deg)`, boxShadow: '0 12px 30px rgba(0,0,0,0.4)'}}>{ic(46)}</div>;
      })}
      {/* lower third */}
      <div style={{position: 'absolute', left: 70, top: 1010, opacity: win(t, v(16.3), v(26.8))}}>
        <div style={{fontFamily: F.cond, fontSize: 120, color: C.white, lineHeight: 0.9, transform: `translateX(${(1 - prog(t, v(16.3), v(17))) * -80}px)`}}>KODDA SALL</div>
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 34, color: C.gold, marginTop: 10, opacity: prog(t, v(17.2), v(17.8))}}>
          Humoriste · Créateur de contenus · Mauritanie</div>
      </div>
      {/* audience counter */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center',
        opacity: win(t, v(25.4), v(28.2)), transform: `scale(${mix(0.8, 1, prog(t, v(25.4), v(25.9), backOut))})`}}>
        <div style={{...chip, fontSize: 40, padding: '18px 34px', background: 'rgba(255,45,111,0.9)'}}>
          {Icon.note(40)} <b>Des millions d'abonnés</b>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 215, textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: '#eee', opacity: win(t, v(25.8), v(28.2))}}>
        selon la presse
      </div>
      {/* tone shift */}
      <Kinetic text="VEILLE DU 28 NOVEMBRE 2026" t0={v(27.5)} t1={b + 0.2} size={92} y={1050} color={C.white} />
    </AbsoluteFill>
  );
};

/* ============================================================ 3. LA VIDÉO */
export const Scene3: React.FC = () => {
  const t = useT();
  const [a, b] = [S[2], S[3]];
  const split = prog(t, v(42.8), v(43.9));
  const lt = t - a;
  const phoneScale = mix(1, 0.42, split);
  const phoneY = mix(150, 60, split);
  return (
    <AbsoluteFill>
      <Bg top="#0b0f18" glow="rgba(242,193,78,0.07)" />
      {/* split universes */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 540 * split, height: 1920, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: 'linear-gradient(180deg, #036b3b, #01361e)'}}>
          <Particles n={36} color={C.flagGold} speed={1.6} opacity={0.7} />
          <div style={{position: 'absolute', left: 70, top: 560, opacity: prog(t, v(43.2), v(44))}}>
            <FlagEmblem w={400} red t={t} />
          </div>
          <div style={{position: 'absolute', left: 0, width: 540, top: 880, textAlign: 'center', fontFamily: F.cond, fontSize: 92, color: C.flagGold, lineHeight: 0.95}}>FÊTE<br />NATIONALE</div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 0, top: 0, width: 540 * split, height: 1920, overflow: 'hidden'}}>
        <div style={{position: 'absolute', right: 0, top: 0, width: 540, height: 1920, background: 'linear-gradient(180deg, #14090b, #050304)'}}>
          <div style={{position: 'absolute', left: 140, top: 520, display: 'flex', gap: 44}}>
            {[0, 1, 2].map((i) => <Candle key={i} t={t} seed={i * 3} h={150 + i * 30} on={prog(t, v(44.2) + i * 0.3, v(44.8) + i * 0.3)} />)}
          </div>
          <div style={{position: 'absolute', left: 0, width: 540, top: 880, textAlign: 'center', fontFamily: F.cond, fontSize: 92, color: '#e9d9c0', lineHeight: 0.95,
            opacity: prog(t, v(45.4), v(46.2))}}>JOUR<br />DE DEUIL</div>
        </div>
      </div>
      {split > 0 && <div style={{position: 'absolute', left: 538, top: 0, width: 4, height: 1920 * split, background: C.gold, boxShadow: `0 0 30px ${C.gold}`}} />}
      {/* phone in 3D perspective */}
      <div style={{position: 'absolute', left: 540 - 270, top: phoneY, width: 540, height: 1000, perspective: 1600,
        transform: `scale(${phoneScale})`, transformOrigin: '50% 0%'}}>
        <div style={{width: '100%', height: '100%', borderRadius: 64, background: '#0a0a0a', padding: 18, boxSizing: 'border-box',
          boxShadow: '0 50px 120px rgba(0,0,0,0.8), inset 0 0 0 3px #333',
          transform: `rotateY(${mix(-24, -8, prog(t, a, a + 2.5)) * (1 - split) + Math.sin(lt * 0.5) * 3}deg) rotateX(${mix(10, 4, prog(t, a, a + 2.5))}deg) translateY(${(1 - prog(t, a, a + 0.9)) * 300}px)`,
          opacity: prog(t, a, a + 0.5)}}>
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: '#000'}}>
            <Img src={staticFile('img/kodda_30.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(26px) brightness(0.6)'}} />
            <Sequence from={Math.round(a * 30) - 15} layout="none">
              <div style={{position: 'absolute', left: 0, top: 250, width: '100%', height: 470, overflow: 'hidden'}}>
                <OffthreadVideo src={staticFile('src/kodda_video.mp4')} muted startFrom={30 * 8}
                  style={{position: 'absolute', left: 0, top: -88, width: '100%', height: 'auto'}} />
              </div>
            </Sequence>
            <div style={{position: 'absolute', left: 130, top: 16, width: 240, height: 34, borderRadius: 20, background: '#000'}} />
            <div style={{position: 'absolute', right: 18, top: 560, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center'}}>
              {Icon.heart(56, '#fff')}{Icon.bubble(50)}{Icon.share(50)}
            </div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', opacity: win(t, a + 0.8, v(42.8))}}>
        <Tag color="#7fe0ff">Extrait authentique · vidéo de Kodda Sall</Tag>
      </div>
      {/* views stat */}
      <div style={{position: 'absolute', right: 40, top: 760, opacity: win(t, v(35.5), v(42.6)), transform: `translateX(${(1 - prog(t, v(35.5), v(36.2))) * 200}px)`}}>
        <div style={{...chip, flexDirection: 'column', alignItems: 'flex-start', gap: 4, borderRadius: 18, padding: '18px 26px'}}>
          <span style={{fontFamily: F.cond, fontSize: 76, color: C.gold, lineHeight: 0.9}}>1,8 M+</span>
          <span style={{fontSize: 22, color: '#ccc'}}>vues · FRANCE 24 Afrique</span>
        </div>
      </div>
      <Kinetic text="28 NOVEMBRE" t0={v(38.5)} t1={v(42.7)} size={170} y={1090} color={C.white} />
      <Kinetic text="INAL" t0={v(50.9)} t1={b + 0.3} size={280} y={300} color={C.white} style={{textShadow: '0 0 60px rgba(0,0,0,1)'}} />
      {t > v(50.9) && <AbsoluteFill style={{background: `rgba(0,0,0,${0.55 * prog(t, v(50.9), v(51.5))})`}} />}
      <Kinetic text="INAL" t0={v(50.9)} t1={b + 0.3} size={280} y={460} color={C.white} />
    </AbsoluteFill>
  );
};

/* ============================================================ 4. INDÉPENDANCE */
export const Scene4: React.FC = () => {
  const t = useT();
  const [a, b] = [S[3], S[4]];
  const z = prog(t, a, a + 6.5, (x) => x * x * (3 - 2 * x));
  const proj = geoOrthographic().translate([540, 640]).clipAngle(90)
    .scale(mix(330, 2400, z)).rotate([mix(-20, 10.5, z) - Math.pow(1 - z, 3) * (t - a) * 6, mix(-5, -19.5, z), 0]);
  const path = geoPath(proj);
  const showDetail = z > 0.55;
  const tl = prog(t, v(64.6), v(69.4), (x) => x);
  const year = Math.round(mix(1960, 1990, tl));
  const cal = prog(t, v(52.1), v(52.9), backOut);
  return (
    <AbsoluteFill>
      <Bg top="#06101e" bottom="#020409" glow="rgba(60,130,255,0.15)" />
      <Particles n={60} color="#cfe3ff" opacity={0.35} speed={0.3} />
      <svg width={1080} height={1300} style={{position: 'absolute', top: 0, opacity: 1 - prog(t, v(57.3), v(58.2)) * 0.75}}>
        <defs>
          <radialGradient id="ocean" cx="40%" cy="35%"><stop offset="0" stopColor="#163a6b" /><stop offset="1" stopColor="#06142a" /></radialGradient>
        </defs>
        <path d={path({type: 'Sphere'} as any) || ''} fill="url(#ocean)" stroke="rgba(140,190,255,0.4)" strokeWidth={2} />
        <path d={path(geoGraticule10()) || ''} fill="none" stroke="rgba(140,190,255,0.12)" strokeWidth={1} />
        {(showDetail ? west50 : countries110).map((f: any, i: number) => {
          const m = f.properties.name === 'Mauritania';
          return <path key={i} d={path(f) || ''} fill={m ? (z > 0.8 ? C.green : '#2e7d5b') : '#33465f'} stroke="rgba(10,20,40,0.9)" strokeWidth={m ? 2.5 : 1}
            opacity={m ? 1 : mix(1, 0.55, z)} />;
        })}
        {z > 0.85 && (() => {
          const p = proj(NKC);
          return p ? <g opacity={prog(t, a + 5.6, a + 6.3)}>
            <circle cx={p[0]} cy={p[1]} r={12} fill={C.gold} />
            <circle cx={p[0]} cy={p[1]} r={12 + 30 * ((t * 0.8) % 1)} fill="none" stroke={C.gold} strokeWidth={3} opacity={1 - ((t * 0.8) % 1)} />
            <text x={p[0] + 24} y={p[1] + 10} fill="#fff" fontFamily="InterX" fontWeight={700} fontSize={34}>Nouakchott</text>
          </g> : null;
        })()}
      </svg>
      <Kinetic text="MAURITANIE" t0={a + 4.6} t1={v(58.0)} size={130} y={170} color={C.white} />
      {/* calendar */}
      <div style={{position: 'absolute', left: 60, top: 860, width: 300, opacity: win(t, v(52.1), v(57.6)), transform: `scale(${cal}) rotate(${-4 + 4 * cal}deg)`, transformOrigin: '0 0'}}>
        <div style={{background: C.red, borderRadius: '18px 18px 0 0', padding: '12px 0', textAlign: 'center', fontFamily: F.sans, fontWeight: 800, color: '#fff', fontSize: 34, letterSpacing: 4}}>NOVEMBRE</div>
        <div style={{background: C.paper, borderRadius: '0 0 18px 18px', textAlign: 'center', paddingBottom: 14, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 170, color: '#1b1b1b', lineHeight: 1.05}}>28</div>
          <div style={{fontFamily: F.serif, fontWeight: 700, fontSize: 52, color: '#5a1d1d', marginTop: -8}}>1960</div>
        </div>
      </div>
      {/* 1960 flag + archive frame */}
      <div style={{position: 'absolute', left: 300, top: 300, opacity: win(t, v(57.4), v(64.6)),
        transform: `translateY(${(1 - prog(t, v(57.4), v(58.3))) * 80}px)`}}>
        <div style={{padding: 22, background: '#e9dfc6', borderRadius: 4, boxShadow: '0 30px 80px rgba(0,0,0,0.7)', transform: 'rotate(2.5deg)', filter: 'sepia(0.25)'}}>
          <FlagEmblem w={620} t={t} wave={0.9} />
          <div style={{fontFamily: F.type, fontSize: 30, color: '#3b2b1b', marginTop: 16}}>28.11.1960 — Indépendance</div>
        </div>
        <div style={{marginTop: 26, marginLeft: 20}}><Tag>Illustration · drapeau de 1960</Tag></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1010, textAlign: 'center', opacity: win(t, v(58.2), v(64.4))}}>
        <div style={{fontFamily: F.cond, fontSize: 104, color: C.flagGold, lineHeight: 1}}>SOUVERAINETÉ NATIONALE</div>
      </div>
      {/* timeline 1960 -> 1990 */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 1180, opacity: prog(t, v(62.0), v(62.8)) * (1 - prog(t, b - 0.3, b))}}>
        <div style={{position: 'relative', height: 4, background: 'rgba(255,255,255,0.2)'}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${tl * 100}%`, background: C.gold, boxShadow: `0 0 16px ${C.gold}`}} />
          {[1960, 1970, 1980, 1990].map((y, i) => (
            <div key={y} style={{position: 'absolute', left: `${i * 33.33}%`, top: -14, transform: 'translateX(-50%)', textAlign: 'center'}}>
              <div style={{width: 32, height: 32, borderRadius: 32, background: tl >= i / 3 ? C.gold : '#333', border: '3px solid #0a0a0a', margin: '0 auto'}} />
              <div style={{fontFamily: F.sans, fontWeight: 700, color: tl >= i / 3 ? '#fff' : '#777', fontSize: 28, marginTop: 6}}>{y}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: F.cond, fontSize: 300, color: C.white,
        opacity: prog(t, v(64.7), v(65.3)) * (1 - prog(t, b - 0.4, b)), letterSpacing: 8, textShadow: '0 10px 60px rgba(0,0,0,0.8)'}}>{year}</div>
    </AbsoluteFill>
  );
};

/* ============================================================ 5. INAL */
export const Scene5: React.FC = () => {
  const t = useT();
  const [a, b] = [S[4], S[5]];
  const dim = prog(t, a, a + 2.0);
  const sold = (i: number) => prog(t, v(75.7) + i * 0.07, v(76.2) + i * 0.07);
  const toCandle = prog(t, v(81.8), v(83.6));
  const cols = 7;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${dim > 0.5 ? '#07070a' : '#0c121c'}, #000)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 55%, rgba(255,170,80,${0.16 * toCandle}), transparent 70%)`}} />
      <Particles n={22} color="#ffcf8a" opacity={0.25 * toCandle + 0.05} speed={0.4} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', opacity: win(t, v(70.0), b, 1.0, 0.6)}}>
        <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 104, color: '#efe6d2', letterSpacing: 2}}>28 NOVEMBRE 1990</div>
        <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: 32, color: '#b8b0a0', marginTop: 8, opacity: prog(t, v(79.3), v(80.2))}}>
          Inal · nuit du 27 au 28 novembre 1990</div>
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 520, opacity: win(t, v(72.3), v(75.6)), transform: `translateY(${(1 - prog(t, v(72.3), v(73))) * 40}px)`}}>
        <div style={{border: '1.5px solid rgba(239,230,210,0.35)', padding: '30px 34px', borderRadius: 10, background: 'rgba(20,18,16,0.7)', textAlign: 'center'}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: '#b8b0a0', letterSpacing: 4}}>SOUS LE RÉGIME DU PRÉSIDENT</div>
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 66, color: '#efe6d2', marginTop: 8}}>Maaouiya Ould Taya</div>
          <div style={{fontFamily: F.sans, fontSize: 28, color: '#b8b0a0', marginTop: 6}}>au pouvoir de 1984 à 2005</div>
        </div>
      </div>
      {/* 28 silhouettes -> 28 candles */}
      <div style={{position: 'absolute', left: 90, top: 400, width: 900, transform: `scale(${mix(1, 0.7, prog(t, v(82.6), v(83.8)))})`, transformOrigin: '50% 0%'}}>
        {new Array(28).fill(0).map((_, i) => {
          const c = i % cols, r = Math.floor(i / cols);
          const x = c * 128 + (r % 2) * 20, y = r * 190;
          const s = sold(i);
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 100, height: 180}}>
              <div style={{position: 'absolute', left: 15, top: 0, opacity: s * (1 - toCandle), transform: `translateY(${(1 - s) * 20}px)`}}>
                <Soldier size={70} color="#6f7787" />
              </div>
              <div style={{position: 'absolute', left: 33, top: 10, opacity: toCandle}}>
                <Candle t={t} seed={i * 1.7} h={70 + rand(i) * 30} on={prog(t, v(81.8) + i * 0.04, v(82.6) + i * 0.04)} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', justifyContent: 'center', opacity: win(t, v(75.9), b)}}>
        <Tag color="#c9c2b3">Représentation symbolique · 28 victimes</Tag>
      </div>
      {/* period keywords */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1050, display: 'flex', justifyContent: 'center', gap: 26}}>
        {[['ARRESTATIONS', 87.2], ['DISPARITIONS', 88.1], ['VIOLENCES', 88.9]].map(([w, s]: any) => {
          const p = prog(t, v(s), v(s) + 0.6);
          return <div key={w} style={{fontFamily: F.cond, fontSize: 76, color: '#efe6d2', opacity: p * (1 - prog(t, b - 0.4, b)),
            transform: `translateY(${(1 - p) * 40}px)`, letterSpacing: mix(14, 3, p)}}>{w}</div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 975, textAlign: 'center', fontFamily: F.serif, fontStyle: 'italic', fontWeight: 700, fontSize: 40, color: '#c9b79a',
        opacity: win(t, v(83.4), b)}}>graves violations des droits humains</div>
    </AbsoluteFill>
  );
};

/* ============================================================ 6. LOI D'AMNISTIE */
export const Scene6: React.FC = () => {
  const t = useT();
  const [a, b] = [S[5], S[6]];
  const docIn = prog(t, a, a + 1.4);
  const zoom = prog(t, v(92.6), v(93.6)) * (1 - prog(t, v(96.2), v(97.0)));
  const zoom2 = prog(t, v(93.9), v(94.6)) * (1 - prog(t, v(96.2), v(97.0)));
  const close = prog(t, v(104.0), v(104.6), (x) => x * x);
  const lamp = 0.9 + noise1(t, 2) * 0.03;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #120d09, #070504)'}} />
      {/* desk */}
      <div style={{position: 'absolute', left: -100, right: -100, top: 760, height: 1300, background: 'linear-gradient(180deg, #3a2618, #1a100a)',
        transform: 'perspective(900px) rotateX(55deg)', transformOrigin: '50% 0%',
        backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 3px, transparent 3px 70px)'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at 50% 40%, rgba(255,214,150,${0.22 * lamp}), transparent 70%)`}} />
      {/* document */}
      <div style={{position: 'absolute', left: 140, top: 190, width: 800, height: 1040, perspective: 1600,
        transform: `scale(${1 + zoom * 0.5 + zoom2 * 0.25}) translate(${zoom * 40}px, ${zoom * 220 + zoom2 * -40}px)`, transformOrigin: '50% 30%'}}>
        <div style={{position: 'absolute', inset: 0, background: '#f1e9d6', borderRadius: 4, padding: '70px 70px', boxSizing: 'border-box',
          boxShadow: '0 40px 90px rgba(0,0,0,0.75)', transform: `rotateX(${mix(60, 6, docIn)}deg) rotateZ(${mix(-8, -1.5, docIn)}deg) translateY(${(1 - docIn) * 300}px)`,
          opacity: docIn, color: '#1e1a14', fontFamily: F.serif,
          backgroundImage: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.4), transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(120,90,40,0.18), transparent 60%)'}}>
          <div style={{textAlign: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: 3}}>RÉPUBLIQUE ISLAMIQUE DE MAURITANIE</div>
          <div style={{textAlign: 'center', fontFamily: F.serif, fontStyle: 'italic', fontSize: 24, marginTop: 6}}>Honneur – Fraternité – Justice</div>
          <div style={{height: 2, background: '#1e1a14', margin: '34px 120px'}} />
          <div style={{textAlign: 'center', fontWeight: 900, fontSize: 64, lineHeight: 1.1,
            background: zoom > 0.1 ? `linear-gradient(transparent 60%, rgba(242,193,78,${0.7 * zoom}) 60%)` : undefined}}>LOI N° 93-23</div>
          <div style={{textAlign: 'center', fontWeight: 700, fontSize: 46, marginTop: 10,
            background: zoom2 > 0.1 ? `linear-gradient(transparent 60%, rgba(242,193,78,${0.7 * zoom2}) 60%)` : undefined}}>du 14 juin 1993</div>
          <div style={{textAlign: 'center', fontStyle: 'italic', fontSize: 40, marginTop: 14}}>portant amnistie</div>
          <div style={{marginTop: 50}}>
            {new Array(13).fill(0).map((_, i) => (
              <div key={i} style={{height: 14, borderRadius: 7, background: 'rgba(30,26,20,0.18)', margin: '22px 0', width: `${70 + rand(i + 2) * 30}%`, filter: 'blur(1.2px)'}} />
            ))}
          </div>
        </div>
        {/* folder closing */}
        <div style={{position: 'absolute', left: -30, top: -30, width: 860, height: 1100, perspective: 2000, pointerEvents: 'none'}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #8a6a3a, #6b4f28)', borderRadius: 10,
            transform: `rotateY(${mix(-178, 0, close)}deg)`, transformOrigin: '0% 50%', opacity: close > 0.01 ? 1 : 0,
            boxShadow: '0 30px 80px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', backfaceVisibility: 'hidden'}}>
            <div style={{fontFamily: F.type, fontSize: 52, color: '#2b1d0c', border: '4px solid #2b1d0c', padding: '18px 34px', transform: 'rotate(-4deg)', opacity: 0.85 * (1 - prog(t, v(105.6), v(106.2)))}}>
              DOSSIER INAL · 1990</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 178, opacity: win(t, a + 1.2, b)}}>
        <Tag>Reconstitution graphique · ne reproduit pas le texte officiel</Tag>
      </div>
      {/* scales */}
      <div style={{position: 'absolute', left: 540 - 170, top: 360, opacity: win(t, v(96.5), v(103.9)),
        transform: `scale(${prog(t, v(96.5), v(97.2), backOut)})`, filter: `drop-shadow(0 0 30px rgba(242,193,78,0.5))`}}>
        <div style={{position: 'absolute', inset: -60, background: 'rgba(10,6,4,0.45)', borderRadius: 200, filter: 'blur(40px)'}} />
        <Scales size={340} tilt={Math.sin((t - v(96.5)) * 1.6) * 7 * (1 - prog(t, v(100), v(103))) + 12 * prog(t, v(100), v(103))} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: win(t, v(97.4), v(103.9))}}>
        <div style={{display: 'inline-block', background: 'rgba(10,6,4,0.8)', padding: '14px 26px', borderRadius: 10, fontFamily: F.sans, fontWeight: 600, fontSize: 34, color: '#f1e9d6'}}>
          Protège des membres des forces armées<br />et de sécurité contre certaines poursuites</div>
      </div>
      {t > v(106.0) && <AbsoluteFill style={{background: `rgba(0,0,0,${0.8 * prog(t, v(106.0), v(106.6))})`}} />}
      {[['VÉRITÉ', 106.6], ['JUSTICE', 107.5], ['RÉPARATION', 108.4]].map(([w, s], i) => (
        <Kinetic key={w as string} text={w as string} t0={v(s as number)} t1={b} size={124} y={420 + i * 150} color={i === 1 ? C.gold : C.white} />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center', opacity: win(t, v(107.0), b)}}>
        <Tag color="#f1e9d6">Revendications des familles</Tag>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================ 7. INTERPELLATION */
const westProj = () => geoMercator().fitExtent([[60, 230], [1020, 1180]], {type: 'FeatureCollection', features: west50.filter((f: any) =>
  !['Algeria', 'Niger', 'Nigeria', 'Morocco'].includes(f.properties.name))} as any);
const CITIES: {n: string; c: [number, number]; t: number}[] = [
  {n: 'Nouakchott', c: [-15.98, 18.09], t: 122.5},
  {n: 'Dakar', c: [-17.45, 14.69], t: 126.3},
  {n: 'Bamako', c: [-8.0, 12.64], t: 126.6},
  {n: 'Conakry', c: [-13.68, 9.64], t: 126.9},
  {n: 'Abidjan', c: [-4.02, 5.35], t: 127.2},
  {n: 'Cotonou', c: [2.42, 6.37], t: 127.5},
];
export const Scene7: React.FC = () => {
  const t = useT();
  const [a, b] = [S[6], S[7]];
  const ff = prog(t, a, v(111.7), (x) => x * x);
  const yr = Math.round(mix(1993, 2026, ff));
  const mapOn = prog(t, v(121.8), v(122.6));
  const proj = useMemo(westProj, []);
  const path = geoPath(proj);
  return (
    <AbsoluteFill>
      <Bg top="#0d0f17" glow="rgba(208,28,31,0.12)" />
      {/* fast forward */}
      {t < v(112.4) && (
        <AbsoluteFill style={{opacity: 1 - prog(t, v(111.8), v(112.4))}}>
          {new Array(26).fill(0).map((_, i) => (
            <div key={i} style={{position: 'absolute', top: rand(i) * 1920, left: 0, width: 1080, height: 2 + rand(i + 1) * 4,
              background: `rgba(255,255,255,${0.1 + rand(i + 2) * 0.25})`, transform: `translateX(${((t * 3000 + rand(i) * 2000) % 2400) - 1200}px) scaleX(${0.3 + ff})`}} />
          ))}
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: F.cond, fontSize: 320, color: '#fff',
            textShadow: `-10px 0 rgba(255,0,60,0.7), 10px 0 rgba(0,220,255,0.7)`}}>{yr}</div>
          <div style={{position: 'absolute', right: 70, top: 200, fontFamily: F.type, fontSize: 52, color: C.white}}>FF ▶▶</div>
        </AbsoluteFill>
      )}
      {/* date + photo */}
      <div style={{opacity: win(t, v(112.2), v(122.2), 0.5, 0.6)}}>
        <div style={{position: 'absolute', left: 60, top: 150, fontFamily: F.sans, fontWeight: 800, color: C.red, fontSize: 30, letterSpacing: 5}}>VENDREDI</div>
        <div style={{position: 'absolute', left: 56, top: 186, fontFamily: F.cond, fontSize: 150, color: C.white, lineHeight: 1}}>
          27 NOV. 2026</div>
        <div style={{position: 'absolute', left: 60, top: 400, transform: `rotate(-3deg) translateY(${(1 - prog(t, v(114.4), v(115.2))) * 60}px)`, opacity: prog(t, v(114.4), v(115.2))}}>
          <div style={{background: '#f4f1ea', padding: '18px 18px 70px', boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
            <Img src={staticFile('img/kodda_5.jpg')} style={{width: 470, height: 540, objectFit: 'cover', objectPosition: '50% 25%', filter: 'grayscale(0.4) contrast(1.1)'}} />
            <div style={{fontFamily: F.type, fontSize: 30, color: '#222', marginTop: 12}}>Kodda Sall</div>
          </div>
        </div>
        {[['CONVOQUÉ', 115.5, '#f0a500'], ['GARDE À VUE', 116.5, C.red]].map(([w, s, col], i) => (
          <div key={i} style={{position: 'absolute', left: 560, top: 470 + i * 130, opacity: prog(t, v(s as number), v(s as number) + 0.3),
            transform: `scale(${mix(1.8, 1, prog(t, v(s as number), v(s as number) + 0.3, backOut))}) rotate(${i ? 3 : -2}deg)`,
            fontFamily: F.cond, fontSize: 92, color: col as string, border: `6px solid ${col}`, padding: '4px 22px', borderRadius: 8, letterSpacing: 3}}>{w}</div>
        ))}
        <div style={{position: 'absolute', left: 560, right: 50, top: 750, fontFamily: F.sans, fontWeight: 600, fontSize: 32, color: '#e6e6e6', lineHeight: 1.3,
          opacity: prog(t, v(118.2), v(118.9))}}>Brigade chargée de la lutte contre la cybercriminalité</div>
        <div style={{position: 'absolute', left: 560, top: 880, width: 440, transform: `rotate(2deg) translateX(${(1 - prog(t, v(119.3), v(120))) * 300}px)`, opacity: prog(t, v(119.3), v(120))}}>
          <Img src={staticFile('img/f24_card.jpg')} style={{width: 440, borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.7)'}} />
          <div style={{fontFamily: F.sans, fontSize: 19, color: '#bbb', marginTop: 8}}>Capture · FRANCE 24 Afrique (TikTok)</div>
        </div>
      </div>
      {/* propagation map */}
      {mapOn > 0 && (
        <AbsoluteFill style={{opacity: mapOn}}>
          <svg width={1080} height={1300}>
            {west50.map((f: any, i: number) => {
              const m = f.properties.name === 'Mauritania';
              return <path key={i} d={path(f) || ''} fill={m ? '#1f6b47' : '#1c2433'} stroke="#3a4a63" strokeWidth={1.5} />;
            })}
            {CITIES.map((c, i) => {
              const p = proj(c.c)!; const o = proj(NKC)!;
              const pr = prog(t, v(c.t), v(c.t) + 0.6);
              const pulse = (t * 0.9 + i * 0.2) % 1;
              return (
                <g key={c.n} opacity={pr}>
                  {i > 0 && <path d={`M${o[0]},${o[1]} Q${(o[0] + p[0]) / 2 + 80},${(o[1] + p[1]) / 2 - 60} ${p[0]},${p[1]}`} fill="none" stroke={C.gold} strokeWidth={3}
                    strokeDasharray="1200" strokeDashoffset={1200 * (1 - pr)} opacity={0.75} />}
                  <circle cx={p[0]} cy={p[1]} r={10} fill={i ? C.gold : C.red} />
                  <circle cx={p[0]} cy={p[1]} r={10 + pulse * 40} fill="none" stroke={i ? C.gold : C.red} strokeWidth={3} opacity={1 - pulse} />
                  <text x={p[0] + 18} y={p[1] - 12} fill="#fff" fontFamily="InterX" fontWeight={700} fontSize={30}>{c.n}</text>
                </g>
              );
            })}
          </svg>
          <div style={{position: 'absolute', left: 40, right: 40, top: 180, textAlign: 'center', fontFamily: F.cond, fontSize: 90, color: C.white, lineHeight: 1}}>
            UNE AFFAIRE QUI DÉPASSE LES FRONTIÈRES</div>
          <div style={{position: 'absolute', right: 50, top: 300, opacity: prog(t, v(127.0), v(127.6))}}>
            <div style={{...chip, fontSize: 24}}>→ Paris : FRANCE 24 · RFI</div>
          </div>
          <div style={{position: 'absolute', left: 50, right: 50, top: 1150, display: 'flex', flexWrap: 'wrap', gap: 10, opacity: prog(t, v(123.5), v(124.3))}}>
            {['FRANCE 24 Afrique', 'RFI / Cridem', 'Info Plus', 'Guinee360', 'Benin Web TV', 'Afriksoir', 'Sunugal24'].map((m) => (
              <div key={m} style={{fontFamily: F.sans, fontWeight: 700, fontSize: 20, color: '#dfe6f2', padding: '6px 12px', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 6, background: 'rgba(0,0,0,0.5)'}}>{m}</div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================ 8. MOBILISATION */
export const Scene8: React.FC = () => {
  const t = useT();
  const [a, b] = [S[7], S[8]];
  const lt = t - a;
  const scroll = lt * 26;
  const proj = useMemo(() => geoMercator().fitExtent([[640, 820], [1030, 1230]], MAUR), []);
  const path = geoPath(proj);
  const tags = ['#KoddaSall', '#Inal', '#28novembre', '#Mauritanie', '#LibérezKodda', '#Justice'];
  return (
    <AbsoluteFill>
      <Bg top="#0b1220" glow="rgba(0,169,92,0.12)" />
      {/* hashtag stream */}
      {tags.map((h, i) => {
        const x = ((i * 260 + lt * (60 + i * 12)) % 1500) - 300;
        return <div key={h} style={{position: 'absolute', left: x, top: 190 + (i % 3) * 60, fontFamily: F.sans, fontWeight: 800, fontSize: 40,
          color: i % 2 ? C.gold : '#7fd6a8', opacity: 0.7 * prog(t, a + i * 0.15, a + 0.6 + i * 0.15)}}>{h}</div>;
      })}
      {/* category chips */}
      {[['Internautes', 130.4, Icon.bubble], ['Artistes', 131.4, Icon.note], ['Défenseurs des droits humains', 132.5, Icon.heart]].map(([w, s, ic]: any, i) => (
        <div key={w} style={{position: 'absolute', left: 60, top: 380 + i * 96, opacity: win(t, v(s), v(135.8)),
          transform: `translateX(${(1 - prog(t, v(s), v(s) + 0.5, backOut)) * -300}px)`}}>
          <div style={{...chip, fontSize: 34}}>{ic(32, '#fff')} <b>{w}</b></div>
        </div>
      ))}
      <Kinetic text="LIBÉRATION" t0={v(134.2)} t1={v(136.0)} size={150} y={700} color={C.gold} />
      {/* crowd video card */}
      <div style={{position: 'absolute', left: 50, top: 700, width: 560, opacity: prog(t, v(135.9), v(136.6)),
        transform: `translateY(${(1 - prog(t, v(135.9), v(136.6))) * 120 - Math.max(0, lt - 8) * 4}px) rotate(-1.5deg)`}}>
        <div style={{borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', height: 520}}>
          <Img src={staticFile('img/crowd.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + lt * 0.01})`}} />
        </div>
        <div style={{fontFamily: F.sans, fontSize: 20, color: '#cbd2dc', marginTop: 10, lineHeight: 1.35}}>
          Capture d'une vidéo TikTok (Ribé officiel) publiée le 28/11/2026</div>
        <div style={{marginTop: 8}}><Tag color="#ffb3b3" style={{fontSize: 18}}>Lieu et date de tournage non vérifiés</Tag></div>
      </div>
      {/* Mauritania map */}
      <svg width={1080} height={1300} style={{position: 'absolute', top: 0, opacity: prog(t, v(136.2), v(137))}}>
        <path d={path(MAUR) || ''} fill="#1f6b47" stroke={C.gold} strokeWidth={3} />
        {(() => {
          const p = proj(NKC)!; const pulse = (t * 0.9) % 1;
          return <g><circle cx={p[0]} cy={p[1]} r={9} fill={C.red} />
            <circle cx={p[0]} cy={p[1]} r={9 + pulse * 46} fill="none" stroke={C.red} strokeWidth={3} opacity={1 - pulse} />
            <circle cx={p[0]} cy={p[1]} r={9 + ((pulse + 0.5) % 1) * 46} fill="none" stroke={C.red} strokeWidth={2} opacity={1 - ((pulse + 0.5) % 1)} /></g>;
        })()}
      </svg>
      <div style={{position: 'absolute', left: 650, top: 700, width: 380, fontFamily: F.sans, color: '#fff', opacity: prog(t, v(136.6), v(137.4))}}>
        <div style={{fontFamily: F.cond, fontSize: 64, lineHeight: 1}}>RASSEMBLEMENTS</div>
        <div style={{fontSize: 24, color: '#d8d8d8', marginTop: 6}}>signalés à Nouakchott (presse)</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1235, display: 'flex', justifyContent: 'center', opacity: win(t, v(140.3), b)}}>
        <Tag color="#f1e9d6">+ revendications des familles des victimes d'Inal</Tag>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================ 9. LIBÉRATION */
export const Scene9: React.FC = () => {
  const t = useT();
  const [a, b] = [S[8], S[9]];
  const lt = t - a;
  const light = prog(t, a, a + 2.5);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${light > 0.5 ? '#3a2a12' : '#121212'}, #0b0906)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 50% at 50% 20%, rgba(255,214,140,${0.35 * light}), transparent 70%)`}} />
      <Particles n={40} color="#ffe2a6" opacity={0.5 * light} speed={0.6} />
      {/* gallery */}
      <PhotoCard src="img/release_diallo.jpg" w={560} h={700} pos="50% 30%"
        style={{left: 40, top: 350, transform: `rotate(-3deg) translateY(${-lt * 5}px)`, opacity: prog(t, a + 0.3, a + 1)}}
        credit="Avec le député Khaly Diallo, 28/11/2026 · capture TikTok (l'invisible)" />
      <PhotoCard src="img/release_haynah.jpg" w={430} h={560} pos="65% 30%"
        style={{left: 610, top: 410, transform: `rotate(3deg) translateY(${-lt * 3}px)`, opacity: prog(t, a + 0.9, a + 1.6)}}
        credit="Capture TikTok (Haynah TV)" />
      <div style={{position: 'absolute', left: 610, top: 990, opacity: win(t, a + 1.6, v(151.0))}}>
        <Tag color="#ffcf8a" style={{fontSize: 17}}>Images non vérifiées indépendamment</Tag>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 172, textAlign: 'center', opacity: win(t, v(144.4), b, 0.5, 0.4)}}>
        <div style={{fontFamily: F.cond, fontSize: 150, color: '#fff', lineHeight: 0.9, transform: `scale(${mix(1.3, 1, prog(t, v(144.4), v(145.1), backOut))})`,
          textShadow: '0 10px 50px rgba(0,0,0,0.6)'}}>KODDA SALL <span style={{color: C.gold}}>LIBÉRÉ</span></div>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: '#ffe6b8', letterSpacing: 4, marginTop: 8, opacity: prog(t, v(144.9), v(145.6))}}>SAMEDI 28 NOVEMBRE 2026</div>
      </div>
      {/* statement */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 1010, opacity: win(t, v(150.8), v(156.0)),
        transform: `translateY(${(1 - prog(t, v(150.8), v(151.5))) * 60}px)`}}>
        <div style={{background: 'rgba(12,10,8,0.85)', borderLeft: `6px solid ${C.gold}`, padding: '22px 28px', borderRadius: 8}}>
          <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 22, color: C.gold, letterSpacing: 3}}>SA DÉCLARATION · RAPPORTÉE PAR LA PRESSE</div>
          <div style={{fontFamily: F.serif, fontStyle: 'italic', fontWeight: 700, fontSize: 38, color: '#fff', marginTop: 10, lineHeight: 1.25}}>
            « un message pour la paix pour tout le peuple mauritanien »</div>
        </div>
      </div>
      {/* legal caution */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 1000, opacity: win(t, v(156.2), b, 0.5, 0.3),
        transform: `translateY(${(1 - prog(t, v(156.2), v(156.8))) * 60}px)`}}>
        <div style={{background: 'rgba(12,10,8,0.88)', border: '2px solid rgba(255,207,138,0.6)', padding: '20px 26px', borderRadius: 10,
          fontFamily: F.sans, color: '#f3ecdf', fontSize: 28, lineHeight: 1.35}}>
          <b style={{color: C.gold}}>⚖ À CONFIRMER</b> — Les motifs juridiques exacts de l'interpellation n'ont pas été rendus publics. La libération ne signifie pas nécessairement la fin de la procédure.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================ 10. DEUX MÉMOIRES */
export const Scene10: React.FC = () => {
  const t = useT();
  const [a, b] = [S[9], S[10]];
  const open = prog(t, a, a + 1.2);
  const merge = prog(t, v(174.6), v(176.4));
  const leftW = 540 * (1 - merge);
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      {/* left: 1960 */}
      <div style={{position: 'absolute', left: 0, top: 0, width: leftW, height: 1920, overflow: 'hidden', opacity: open,
        transform: `translateY(${(1 - open) * -80}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: 'linear-gradient(180deg, #04532f, #012213)'}}>
          <Particles n={25} color={C.flagGold} opacity={0.5} speed={0.7} />
          <div style={{position: 'absolute', left: 30, top: 185, fontFamily: F.cond, fontSize: 150, color: C.flagGold, lineHeight: 0.9}}>1960</div>
          <div style={{position: 'absolute', left: 34, top: 325, fontFamily: F.sans, fontWeight: 800, fontSize: 42, color: '#fff', letterSpacing: 2}}>INDÉPENDANCE</div>
          <div style={{position: 'absolute', left: 40, top: 430, opacity: prog(t, v(163.0), v(163.8))}}><FlagEmblem w={460} t={t} /></div>
          <div style={{position: 'absolute', left: 40, top: 780, width: 460, fontFamily: F.serif, fontStyle: 'italic', fontSize: 36, color: '#d7f0e1', lineHeight: 1.3,
            opacity: prog(t, v(164.2), v(165.2))}}>Souveraineté nationale</div>
          <div style={{position: 'absolute', left: 40, top: 1180}}><Tag color={C.flagGold} style={{fontSize: 17}}>Illustration</Tag></div>
        </div>
      </div>
      {/* right: 1990 */}
      <div style={{position: 'absolute', right: 0, top: 0, width: leftW, height: 1920, overflow: 'hidden', opacity: open,
        transform: `translateY(${(1 - open) * 80}px)`}}>
        <div style={{position: 'absolute', right: 0, top: 0, width: 540, height: 1920, background: 'linear-gradient(180deg, #160b0b, #040202)'}}>
          <div style={{position: 'absolute', right: 30, top: 185, fontFamily: F.cond, fontSize: 150, color: '#e9d9c0', lineHeight: 0.9}}>1990</div>
          <div style={{position: 'absolute', right: 34, top: 325, fontFamily: F.sans, fontWeight: 800, fontSize: 42, color: '#fff', letterSpacing: 2}}>MÉMOIRE D'INAL</div>
          <div style={{position: 'absolute', left: 60, top: 470, display: 'flex', gap: 28, flexWrap: 'wrap', width: 440}}>
            {new Array(7).fill(0).map((_, i) => <Candle key={i} t={t} seed={i * 2.2} h={60 + (i % 3) * 25} on={prog(t, v(168.0) + i * 0.15, v(168.6) + i * 0.15)} />)}
          </div>
          <div style={{position: 'absolute', right: 40, top: 860, width: 460, textAlign: 'right', fontFamily: F.serif, fontStyle: 'italic', fontSize: 36, color: '#f0dcc4', lineHeight: 1.3,
            opacity: prog(t, v(170.8), v(171.8))}}>Une quête de justice depuis 36 ans</div>
          <div style={{position: 'absolute', right: 40, top: 1180}}><Tag color="#e9d9c0" style={{fontSize: 17}}>Illustration</Tag></div>
        </div>
      </div>
      {merge < 1 && <div style={{position: 'absolute', left: 538, top: 0, width: 4, height: 1920 * open, background: C.gold, boxShadow: `0 0 30px ${C.gold}`, opacity: 1 - merge}} />}
      {/* merge around the current flag */}
      {merge > 0 && (
        <AbsoluteFill style={{opacity: merge}}>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 45% at 50% 40%, rgba(242,193,78,0.22), #050505 75%)'}} />
          <div style={{position: 'absolute', left: 140, top: 300, transform: `scale(${mix(0.7, 1, merge)})`}}>
            <FlagEmblem w={800} red t={t} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 870, display: 'flex', justifyContent: 'center'}}><Tag style={{fontSize: 18}}>Drapeau actuel (depuis 2017)</Tag></div>
          <div style={{position: 'absolute', left: 70, right: 70, top: 980, textAlign: 'center', fontFamily: F.serif, fontStyle: 'italic', fontWeight: 700, fontSize: 56, color: '#fff', lineHeight: 1.2}}>
            Deux mémoires,<br />un même récit national ?</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================ 11. CONCLUSION */
export const Scene11: React.FC = () => {
  const t = useT();
  const [a, b] = [S[10], S[11]];
  const click = v(182.3);
  const subbed = t > click + 0.15;
  const cursor = prog(t, v(181.6), click);
  return (
    <AbsoluteFill>
      <Bg top="#0c1220" glow="rgba(242,193,78,0.14)" />
      <Particles n={40} color={C.gold} opacity={0.45} speed={0.5} />
      <div>
        {['COMPRENDRE', 'VÉRIFIER', "S'INFORMER"].map((w, i) => (
          <Kinetic key={w} text={w} t0={v(179.4) + i * 0.75} size={150} y={190 + i * 165} color={i === 1 ? C.gold : C.white} />
        ))}
        {/* subscribe button */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center',
          transform: `scale(${prog(t, v(181.3), v(181.9), backOut) * (t > click && t < click + 0.25 ? 0.92 : 1)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '30px 60px', borderRadius: 60,
            background: subbed ? '#2a2f3a' : '#e5212b', color: '#fff', fontFamily: F.sans, fontWeight: 900, fontSize: 52, letterSpacing: 2,
            boxShadow: subbed ? 'none' : '0 20px 60px rgba(229,33,43,0.5)'}}>
            {subbed ? '✓ ABONNÉ' : "S'ABONNER"}
            {subbed && <span style={{transform: `rotate(${Math.sin((t - click) * 18) * 18 * Math.max(0, 1 - (t - click))}deg)`}}>{Icon.bell(48)}</span>}
          </div>
        </div>
        <div style={{position: 'absolute', left: mix(900, 640, cursor), top: mix(1100, 830, cursor), opacity: cursor * (1 - prog(t, click + 0.6, click + 1))}}>
          <svg width="70" height="70" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z" fill="#fff" stroke="#000" strokeWidth="1" /></svg>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1010, display: 'flex', justifyContent: 'center', opacity: prog(t, v(183.2), v(184))}}>
          <Img src={staticFile('img/arosoft_logo.png')} style={{width: 300}} />
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', fontFamily: F.sans, fontWeight: 600, fontSize: 30, color: '#cfd5df',
          opacity: prog(t, v(183.6), v(184.4))}}>L'actualité africaine : les faits, le contexte, l'histoire</div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================ 12. VIGNETTE RÉCAP + GÉNÉRIQUE */
const ROWS = [919, 1039, 1154, 1269, 1384]; // timeline rows in the 1080x1920 thumbnail
export const Scene12: React.FC = () => {
  const t = useT();
  const a = VIG0;
  const inP = prog(t, a, a + 1.1);
  const kb = lin(t, a + 1.0, VIG1);
  const credits = prog(t, VIG1 - 0.2, VIG1 + 0.7);
  const scale = mix(1.18, 1.0, inP) + kb * 0.07;
  const oy = 0;
  const sweep = prog(t, a + 0.3, a + 1.4);
  return (
    <AbsoluteFill>
      <Bg top="#0c1220" glow="rgba(242,193,78,0.14)" />
      <Particles n={40} color={C.gold} opacity={0.45} speed={0.5} />
      <AbsoluteFill style={{opacity: 1 - credits, transform: `scale(${scale})`, transformOrigin: `50% ${oy}%`, filter: `blur(${(1 - inP) * 12}px)`}}>
        <Img src={staticFile('img/vignette.jpg')} style={{width: 1080, height: 1920}} />
        {/* light sweep */}
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 260, left: mix(-300, 1200, sweep), opacity: sweep < 1 ? 0.5 : 0,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)', transform: 'skewX(-18deg)'}} />
        {/* timeline rows light up one by one */}
        {ROWS.map((y, i) => {
          const s0 = a + 1.6 + i * 0.95;
          const on = prog(t, s0, s0 + 0.35) * (1 - prog(t, s0 + 0.95, s0 + 1.3));
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: 130, top: y - 52, width: 860, height: 104, borderRadius: 14, opacity: on,
                border: `3px solid ${C.gold}`, boxShadow: `0 0 34px rgba(242,193,78,0.75), inset 0 0 24px rgba(242,193,78,0.25)`}} />
              <div style={{position: 'absolute', left: 270 - 13, top: y - 13, width: 26, height: 26, borderRadius: 26, background: C.gold,
                opacity: on, boxShadow: `0 0 24px ${C.gold}`, transform: `scale(${1 + on * 0.4})`}} />
            </React.Fragment>
          );
        })}
        <div style={{position: 'absolute', left: 36, top: 1474, opacity: prog(t, a + 1.2, a + 1.8)}}>
          <Tag color="#ffd9a0" style={{fontSize: 16, padding: '6px 12px'}}>Image d'illustration · authenticité non établie</Tag>
        </div>
      </AbsoluteFill>
      {/* credits / sources */}
      {credits > 0 && (
        <AbsoluteFill style={{opacity: credits, padding: '170px 70px', boxSizing: 'border-box', fontFamily: F.sans, color: '#e8ecf2'}}>
          <div style={{fontFamily: F.cond, fontSize: 96, color: C.gold}}>SOURCES</div>
          <div style={{fontSize: 27, lineHeight: 1.55, marginTop: 10}}>
            {['RFI, repris par Cridem — libération de Kodda Sall', 'FRANCE 24 Afrique — convocation, audience de la vidéo', 'Info Plus — interpellation et libération',
              'DËKBI — contexte historique du massacre d\'Inal', 'Nations unies — communication sur les violations des droits humains',
              'UPR Info — témoignage de l\'Alliance des orphelins de Mauritanie', 'Afriksoir · Guinee360 · Benin Web TV · Sunugal24 · Afreeque',
              'Captures TikTok : @diaspomedia, Ribé officiel, l\'invisible, Haynah TV', 'Vignette récapitulative : visuel AroSoft'].map((s, i) => (
              <div key={i} style={{opacity: prog(t, VIG1 + 0.2 + i * 0.12, VIG1 + 0.7 + i * 0.12)}}>• {s}</div>
            ))}
          </div>
          <div style={{marginTop: 30, fontSize: 23, color: '#aeb6c2', lineHeight: 1.5}}>
            Illustrations et reconstitutions identifiées comme telles. Motif juridique de l'interpellation non confirmé.
            Informations actualisées au 29 novembre 2026.</div>
          <div style={{marginTop: 36, display: 'flex', alignItems: 'center', gap: 20}}>
            <span style={{fontSize: 24, color: '#aeb6c2'}}>Réalisation</span>
            <Img src={staticFile('img/arosoft_logo.png')} style={{width: 170}} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12];
export const SOURCES = [
  'Extrait vidéo : TikTok (@diaspomedia) · Audience : FRANCE 24 Afrique',
  'Photo : capture FRANCE 24 Afrique · Audience : selon la presse',
  'Extrait : vidéo de Kodda Sall reprise par @diaspomedia · FRANCE 24 Afrique',
  'Indépendance : 28 novembre 1960 · Cartographie : Natural Earth',
  'DËKBI · Nations unies (HCDH) · UPR Info',
  'Loi n° 93-23 du 14 juin 1993 portant amnistie · Nations unies · UPR Info',
  'FRANCE 24 Afrique · RFI / Cridem · Info Plus',
  'RFI / Cridem · Guinee360 · Afriksoir · TikTok (Ribé officiel)',
  'RFI / Cridem · Info Plus · Afriksoir · TikTok (l\'invisible, Haynah TV)',
  'DËKBI · UPR Info · Illustrations',
  '',
  '',
];
