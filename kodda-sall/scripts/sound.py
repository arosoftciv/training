"""Original procedural sound design + mix for "Kodda Sall : l'histoire derrière son arrestation".
All music/SFX are synthesised here (no third-party samples).
Output: public/audio/mix.wav (voice + music + sfx, music ducked under voice)."""
import json, subprocess, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
INTRO = 1.2             # opening thumbnail
OFFSET = INTRO + 0.4    # voice starts after the opening thumbnail
# cues authored on the first take; warp maps them word-by-word onto the current narration
WARP = np.array(json.load(open('src/warp.json')))
def V(x):
    if x >= WARP[-1, 0]: return WARP[-1, 1] + (x - WARP[-1, 0]) + OFFSET
    return float(np.interp(x, WARP[:, 0], WARP[:, 1])) + OFFSET
VIG0 = V(187.9) + 0.2
VIG1 = VIG0 + 8.5
TOTAL = np.ceil((VIG1 + 6.0) * 30) / 30
VOICE_FILE = 'public/audio/vo_brian.mp3'
N = int(SR * TOTAL)
rng = np.random.default_rng(7)

# scene starts in VOICE time (from word timestamps) -> video time
SC = [0] + [V(s) for s in [15.7, 33.9, 52.0, 69.7, 92.1, 110.0, 128.6, 144.2, 160.4, 179.1]]
VO_END = V(187.82) + 0.3

def t_arr(d): return np.arange(int(SR * d)) / SR
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def midi(m): return 440 * 2 ** ((m - 69) / 12)

def env_adsr(n, a=0.01, r=0.3):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e

music = np.zeros((N, 2)); sfx = np.zeros((N, 2))

def add(buf, start, sig, gain=1.0, pan=0.0):
    i = int(start * SR)
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        sig = np.stack([sig * l, sig * r], 1) * 1.414
    j = min(N, i + len(sig))
    if j > i: buf[i:j] += sig[: j - i] * gain

def pad(notes, dur, bright=1200, detune=0.004, fade=2.0):
    t = t_arr(dur); s = np.zeros_like(t)
    for m in notes:
        f = midi(m)
        for d in (-detune, 0, detune):
            ph = rng.uniform(0, 1)
            s += 2 * ((t * f * (1 + d) + ph) % 1) - 1    # saw
    s = lp(s, bright, 2) / (len(notes) * 3)
    e = np.ones_like(t); nf = int(fade * SR)
    e[:nf] = np.linspace(0, 1, nf) ** 2; e[-nf:] *= np.linspace(1, 0, nf) ** 2
    slow = 1 + 0.15 * np.sin(2 * np.pi * 0.13 * t)
    L = s * e * slow; R = np.roll(L, int(0.011 * SR))
    return np.stack([L, R], 1)

def sub_drone(m, dur, fade=2.0):
    t = t_arr(dur); f = midi(m)
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)
    e = np.ones_like(t); nf = int(fade * SR)
    e[:nf] = np.linspace(0, 1, nf); e[-nf:] *= np.linspace(1, 0, nf)
    return s * e * 0.5

def thump(f0=55, d=0.5):
    t = t_arr(d); f = f0 * (1 + 2.5 * np.exp(-t * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)

def tick(d=0.04):
    t = t_arr(d); return hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 160) * 0.5

def pluck(m, d=1.2, bright=3000):
    t = t_arr(d); f = midi(m)
    s = (2 * ((t * f) % 1) - 1) * np.exp(-t * 4)
    return lp(s, bright) * env_adsr(len(t), 0.003, 0.2)

def piano(m, d=3.0):
    t = t_arr(d); f = midi(m); s = np.zeros_like(t)
    for k, a in ((1, 1), (2, .45), (3, .2), (4, .1)):
        s += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.6 + k * .8))
    return s * env_adsr(len(t), 0.004, 0.4) * 0.5

def bell(m, d=5.0):
    t = t_arr(d); f = midi(m); s = np.zeros_like(t)
    for k, a in ((1, 1), (2.76, .5), (5.4, .25), (8.93, .12)):
        s += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (0.9 + k * .3))
    return s * 0.35

def whoosh(d=1.4, up=True):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n)
    seg = 512
    for i in range(0, n, seg):
        p = i / n; p = p if up else 1 - p
        fc = 300 + 5000 * p ** 2
        out[i:i + seg] = bp(x[i:i + seg + 2048], fc * 0.6, min(fc * 1.6, 20000))[:len(out[i:i + seg])]
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
    return out * e * 0.6

def rewind(d=1.8):
    """tape-rewind: descending chirpy warble + filtered noise sweep"""
    t = t_arr(d); n = len(t)
    f = 1800 * np.exp(-t * 1.4) + 120 + 300 * np.sin(2 * np.pi * 11 * t) * (1 - t / d)
    ch = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25
    ch = bp(ch, 200, 6000)
    nz = whoosh(d, up=False)
    e = np.minimum(1, t * 6) * np.linspace(1, 0.2, n)
    return (ch * e * 0.5 + nz * 0.8)

def riser(d=3.0):
    t = t_arr(d); f = 80 * 2 ** (t / d * 3)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * whoosh(d, True)
    return s * (t / d) ** 2 * 0.5

def impact(d=3.0):
    t = t_arr(d)
    s = thump(45, d) * 1.2 + lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 6) * 0.5
    return s

def gavel():
    t = t_arr(0.6)
    s = bp(rng.standard_normal(len(t)), 300, 2500) * np.exp(-t * 35) + thump(90, 0.6) * 0.8
    return s

def shutter():
    t = t_arr(0.12); return hp(rng.standard_normal(len(t)), 1500) * np.exp(-t * 60) * 0.4

def pop(m=84):
    t = t_arr(0.18); return np.sin(2 * np.pi * midi(m) * (1 + 0.5 * np.exp(-t * 40)) * t) * np.exp(-t * 28) * 0.4

# ---------------------------------------------------------------- MUSIC CUES
# Key: D minor, release/independence in F major / D major colours.
S = SC
# 0. Opening thumbnail: hit, then whoosh into the hook
add(sfx, 0.0, impact(2.5), 0.55)
add(sfx, INTRO - 0.6, whoosh(1.0, True), 0.45)
# 1. Hook: intriguing drone + clock ticks + riser, rewind at the end
add(music, 0, pad([38, 45, 50, 53], S[1] - 0 + 1, bright=700), 0.55)
add(music, 0, sub_drone(26, S[1] + 1), 0.5)
for k in np.arange(0.5, S[1] - 1.5, 0.5):
    add(sfx, k, tick(), 0.35 if int(k * 2) % 2 == 0 else 0.22, pan=0.3)
add(sfx, OFFSET, impact(), 0.5)
add(sfx, S[1] - 3.6, riser(3.0), 0.5)
add(sfx, S[1] - 1.7, rewind(2.0), 0.75)
# 2. Who is Kodda: playful plucks that darken
arp = [62, 65, 69, 72, 69, 65]
for i, k in enumerate(np.arange(S[1] + 0.2, S[2] - 2.0, 0.25)):
    m = arp[i % len(arp)] - (3 if k > (S[1] + S[2]) / 2 + 2 else 0)
    add(music, k, pluck(m, 0.6), 0.22, pan=0.25 * np.sin(i))
add(music, S[1], pad([50, 53, 57], S[2] - S[1] + 1.5, bright=900), 0.35)
add(sfx, S[2] - 1.0, whoosh(1.2, True), 0.4)
# 3. The video: heartbeat pulse, tension
add(music, S[2], pad([38, 45, 48, 53], S[3] - S[2] + 1.5, bright=650), 0.5)
add(music, S[2], sub_drone(26, S[3] - S[2] + 1), 0.45)
for k in np.arange(S[2] + 0.5, S[3] - 0.8, 60 / 76):
    add(sfx, k, thump(50, 0.4), 0.45); add(sfx, k + 0.22, thump(46, 0.35), 0.25)
add(sfx, S[3] - 1.3, whoosh(1.4), 0.45)
# 4. Independence 1960: warm major pad, soft timpani rolls
add(music, S[3], pad([41, 48, 53, 57, 60], S[4] - S[3] + 1, bright=1600), 0.45)
for i, k in enumerate(np.arange(S[3] + 0.3, S[4] - 4, 2.0)):
    add(music, k, piano([65, 69, 72, 77][i % 4], 3), 0.25, pan=0.2)
add(sfx, S[3] + 0.3, impact(2.5), 0.35)
add(sfx, S[4] - 2.6, riser(2.4), 0.35)          # timeline advancing to 1990
add(sfx, S[4] - 0.5, whoosh(1.0, False), 0.4)
# 5. Inal: sober, sparse low piano, single bell for the 28 candles
add(music, S[4], pad([38, 45, 50], S[5] - S[4] + 1, bright=450, fade=3), 0.42)
mel = [62, 60, 57, 58, 57, 53, 55, 57]
for i, k in enumerate(np.arange(S[4] + 1.0, S[5] - 2, 2.6)):
    add(music, k, piano(mel[i % len(mel)] - 12, 4), 0.28)
add(sfx, S[4] + 1.0, bell(74, 6), 0.18)
add(sfx, S[4] + 10.5, bell(69, 6), 0.16)
# 6. Amnesty law: low strings + gavel on folder close
add(music, S[5], pad([34, 41, 46, 50], S[6] - S[5] + 1, bright=600), 0.5)
add(music, S[5], sub_drone(22, S[6] - S[5] + 1), 0.4)
for i, k in enumerate(np.arange(S[5] + 0.5, S[6] - 3, 1.4)):
    add(sfx, k, shutter(), 0.25, pan=-0.3)          # paper / stamp texture
add(sfx, V(104.5), gavel(), 0.75)
add(sfx, S[6] - 1.8, rewind(2.0), 0.6)           # fast travel back to 2026 (reverse of rewind)
# 7. Arrest: tension pulse 100 bpm + ticking
add(music, S[6], pad([38, 44, 50, 53], S[7] - S[6] + 1, bright=800), 0.45)
for i, k in enumerate(np.arange(S[6] + 0.4, S[7], 0.6)):
    add(sfx, k, thump(55, 0.35), 0.4 if i % 2 == 0 else 0.25)
    add(sfx, k + 0.3, tick(), 0.25, pan=-0.4)
add(sfx, S[6] + 0.3, impact(), 0.45)
for k in (S[6] + 13.0, S[6] + 13.6, S[6] + 14.2):
    add(sfx, k, pop(88), 0.5)                     # map pings
# 8. Mobilisation: pulse with more energy
add(music, S[7], pad([41, 48, 50, 57], S[8] - S[7] + 1, bright=1100), 0.42)
for i, k in enumerate(np.arange(S[7] + 0.2, S[8] - 0.5, 0.5)):
    add(sfx, k, thump(52, 0.3), 0.35); add(music, k + 0.25, pluck([62, 69, 65, 72][i % 4], 0.4, 2200), 0.12)
for k in np.arange(S[7] + 0.5, S[7] + 6, 0.55):
    add(sfx, k, pop(84 + int(rng.integers(0, 6))), 0.25, pan=rng.uniform(-.6, .6))
# 9. Release: bright, airy
add(sfx, S[8], impact(2.0), 0.35)
add(music, S[8], pad([50, 57, 62, 66, 69], S[9] - S[8] + 1, bright=2500), 0.42)
for i, k in enumerate(np.arange(S[8] + 0.6, S[9] - 1, 1.0)):
    add(music, k, piano([74, 78, 81, 78][i % 4], 2.5), 0.2, pan=0.3)
# 10. Two memories: reflective, piano motif over pad (D minor -> F major)
add(music, S[9], pad([38, 45, 50, 53], (S[10] - S[9]) / 2 + 1, bright=900), 0.4)
add(music, S[9] + (S[10] - S[9]) / 2, pad([41, 48, 53, 57], (S[10] - S[9]) / 2 + 1.5, bright=1300), 0.4)
mot = [69, 65, 62, 64, 65, 69, 72, 69]
for i, k in enumerate(np.arange(S[9] + 0.5, S[10] - 1, 1.5)):
    add(music, k, piano(mot[i % len(mot)], 3.5), 0.24)
add(sfx, S[10] - 1.2, whoosh(1.2), 0.35)
# 11. Conclusion: resolve + hits on the 3 words and subscribe
add(music, S[10], pad([41, 48, 53, 57, 60, 65], TOTAL - S[10], bright=2200, fade=2.5), 0.45)
for k in (S[10] + 0.3, S[10] + 1.6, S[10] + 2.9):
    add(sfx, k, thump(60, 0.5), 0.5)
add(sfx, V(182.4), pop(91), 0.6)            # subscribe click
add(sfx, V(182.6), pop(96), 0.4)
# recap thumbnail: whoosh in, row ticks, then credits hit
add(sfx, VIG0 - 0.5, whoosh(1.2, True), 0.5)
add(sfx, VIG0 + 0.1, impact(3), 0.45)
for i in range(5):
    add(sfx, VIG0 + 1.6 + i * 0.95, pop(84 + i * 2), 0.45)
add(music, VIG0, pad([53, 57, 60, 65], VIG1 - VIG0 + 1.5, bright=2600, fade=1.5), 0.35)
add(sfx, VIG1, impact(4), 0.4)

# ---------------------------------------------------------------- REVERB
def reverb(x, dur=2.4, mix=0.25):
    n = int(dur * SR); t = np.arange(n) / SR
    out = np.zeros_like(x)
    for c in range(2):
        ir = rng.standard_normal(n) * np.exp(-t * 3.2); ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
        out[:, c] = fftconvolve(x[:, c], ir)[: len(x)]
    return x * (1 - mix) + out * mix * 1.6
music = reverb(music, 3.0, 0.35); sfx = reverb(sfx, 1.6, 0.18)

# ---------------------------------------------------------------- VOICE + DUCKING
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', VOICE_FILE, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                     capture_output=True, check=True).stdout
vo = np.frombuffer(raw, np.float32).astype(np.float64)
vo = hp(vo, 70)
vo /= np.max(np.abs(vo)) + 1e-9
voice = np.zeros(N); i0 = int(OFFSET * SR); voice[i0:i0 + len(vo)] = vo[: N - i0]
# envelope follower -> duck music by up to ~11 dB while voice is active
env = np.abs(voice); win = int(0.25 * SR)
env = np.convolve(env, np.ones(win) / win, 'same')
env = np.minimum(1, env / 0.05)
att = np.zeros_like(env); a_up, a_dn = np.exp(-1 / (0.06 * SR)), np.exp(-1 / (0.5 * SR))
# fast attack / slow release smoothing (vectorised-ish in chunks)
prev = 0.0
step = 64
for i in range(0, N, step):
    v = env[i:i + step].max()
    prev = v + (prev - v) * (a_up ** step if v > prev else a_dn ** step)
    att[i:i + step] = prev
duck = 1 - 0.72 * att                       # ~ -11 dB
music *= duck[:, None]; sfx *= (1 - 0.45 * att)[:, None]

def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
v_out = voice * 0.55
sp = att > 0.5                                   # voice-active samples
v_rms = rms(v_out[sp])
music *= (v_rms * 10 ** (-19 / 20)) / rms(music[sp])   # music ~19 dB under the voice while it speaks
sfx *= (v_rms * 10 ** (-21 / 20)) / rms(sfx[sp])
print('voice rms dB %.1f | music under voice %.1f | music in pauses %.1f | sfx %.1f' % (
    20 * np.log10(v_rms), 20 * np.log10(rms(music[sp])), 20 * np.log10(rms(music[~sp][: int(188 * SR)])), 20 * np.log10(rms(sfx[sp]))))
lift = 1 + 1.0 * np.clip((np.arange(N) / SR - VO_END) / 1.5, 0, 1)   # +6 dB once the narration is over
music *= lift[:, None]; sfx *= lift[:, None]
mix = np.stack([v_out, v_out], 1) + music + sfx
# fade out
nf = int(3.0 * SR); mix[-nf:] *= np.linspace(1, 0, nf)[:, None]
mix /= np.max(np.abs(mix)) * 1.05
pcm = (mix * 32767).astype(np.int16)
import wave
with wave.open('public/audio/mix_raw.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'public/audio/mix_raw.wav', '-af',
                'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', str(SR), 'public/audio/mix.wav'], check=True)
print('ok', TOTAL)
