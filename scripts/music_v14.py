"""Música original v14 (sin samples ni material de terceros): pop navideño arriba, 124 BPM, Do mayor.

Genera public/music-v14.wav. La estructura por compases está sincronizada con src/v14/timeline.ts:
  0-3   hook "2026. Un año que no dio respiro."   -> golpes con todo
  4-7   frases ("No todo fue color de rosa"...)   -> break filtrado, sube al final
  8-15  placas de datos                           -> drop completo
  16-19 "Este año aprendimos algo"                -> más liviano, piano
  20-25 carta de agradecimiento                   -> groove suave, sube al final
  26-29 arbolito + Feliz Navidad                  -> drop con cascabeles y campanas
  30-33 2027 + logo                               -> drop final y golpe de cierre
Uso: python3 scripts/music_v14.py
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
BPM = 124
BEAT = 60 / BPM
BAR = 4 * BEAT
BARS = 34
N = int(SR * (BARS * BAR + 3.0))
L = np.zeros(N)
R = np.zeros(N)
SC = np.ones(N)  # envolvente de sidechain (bombeo)
rng = np.random.default_rng(2027)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def t_of(bar, beat=0.0):
    return bar * BAR + beat * BEAT


def add(sig, t0, pan=0.0, gain=1.0, bus=None):
    i = int(round(t0 * SR))
    if i >= N or i < 0:
        return
    sig = sig[: N - i] * gain
    tgt = bus if bus is not None else (L, R)
    tgt[0][i:i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan))
    tgt[1][i:i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))


def lp(x, fc, order=2):
    return sosfilt(butter(order, min(fc, SR * 0.45), 'low', fs=SR, output='sos'), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'high', fs=SR, output='sos'), x)


def tt(dur):
    return np.arange(int(SR * dur)) / SR


def saw(f, t):
    return 2 * ((f * t) % 1.0) - 1


# ---------- instrumentos ----------
def kick(vel=1.0):
    t = tt(0.4)
    f = 48 + 110 * np.exp(-t * 38)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    click = rng.standard_normal(len(t)) * np.exp(-t * 400) * 0.15
    return np.tanh((body + click) * 1.6) * 0.55 * vel


def clap(vel=1.0):
    t = tt(0.3)
    n = rng.standard_normal(len(t))
    env = np.zeros_like(t)
    for d in (0, 0.011, 0.022):
        env += np.where(t >= d, np.exp(-(t - d) * 60), 0)
    env += np.exp(-t * 18) * 0.4
    return hp(lp(n * env, 2600), 700) * 0.4 * vel


def hat(vel=1.0, open_=False):
    t = tt(0.25 if open_ else 0.06)
    return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * (14 if open_ else 70)) * 0.12 * vel


def jingle(vel=1.0):
    # cascabeles: ráfaga de parciales metálicos agudos
    t = tt(0.18)
    s = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in (5100, 6300, 7400, 8900))
    s += rng.standard_normal(len(t)) * 0.6
    return hp(s, 4000) * np.exp(-t * 28) * 0.05 * vel


def bass(m, dur, vel=1.0):
    t = tt(dur)
    f = hz(m)
    s = saw(f, t) * 0.6 + np.sin(2 * np.pi * f * t)
    env = np.minimum(1, t / 0.005) * np.exp(-t * 3)
    return np.tanh(lp(s, 520) * 1.4) * env * 0.32 * vel


def supersaw(ms, dur, cutoff, vel=1.0):
    t = tt(dur)
    s = np.zeros_like(t)
    for m in ms:
        for det in (-0.11, -0.04, 0.04, 0.11):
            s += saw(hz(m + det), t + rng.uniform(0, 1))
    env = np.minimum(1, t / 0.01) * np.minimum(1, (dur - t) / 0.05)
    return lp(s / (4 * len(ms)), cutoff) * env * 0.5 * vel


def pluck(m, vel=1.0):
    t = tt(0.5)
    s = saw(hz(m), t) * 0.7 + saw(hz(m + 12.03), t) * 0.3
    s = lp(s, 3200) * np.exp(-t * 9)
    return s * 0.22 * vel


def bell(m, dur=2.5, vel=1.0):
    t = tt(dur)
    f = hz(m)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d)
            for r, a, d in [(1, 1, 1.4), (2.0, 0.5, 2.4), (3.01, 0.3, 3.5), (4.2, 0.15, 5.5)])
    return s * np.minimum(1, t / 0.002) * 0.16 * vel


def piano(m, dur=2.0, vel=1.0):
    t = tt(dur)
    f = hz(m)
    s = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.4 + 1.0 * k))
            for k, a in [(1, 1.0), (2, 0.5), (3, 0.25), (4, 0.12)])
    return s * np.minimum(1, t / 0.004) * 0.3 * vel


def riser(dur):
    t = tt(dur)
    n = rng.standard_normal(len(t))
    out = np.zeros_like(t)
    seg = int(SR * 0.05)
    for i in range(0, len(t), seg):
        fc = 400 + 9000 * (i / len(t)) ** 2
        out[i:i + seg] = hp(n[i:i + seg], 200)[: len(out[i:i + seg])] * (i / len(t))
        out[i:i + seg] = lp(out[i:i + seg], fc)
    return out * 0.16


def impact():
    t = tt(2.5)
    boom = np.sin(2 * np.pi * np.cumsum(40 + 60 * np.exp(-t * 8)) / SR) * np.exp(-t * 2.2)
    noise = lp(rng.standard_normal(len(t)), 1800) * np.exp(-t * 3) * 0.4
    return np.tanh((boom + noise) * 1.3) * 0.6


# ---------- armonía ----------
PROG = [('C', 48), ('G', 43), ('A', 45), ('F', 41)]  # I - V - vi - IV
CHORD = {'C': [60, 64, 67, 72], 'G': [59, 62, 67, 71], 'A': [57, 60, 64, 69], 'F': [57, 60, 65, 69]}
MEL = {  # melodía de campanas (compás relativo, tiempo, nota)
    0: [(0, 76), (1, 79), (2, 84), (3, 83)], 1: [(0, 79), (2, 74), (3, 76)],
    2: [(0, 76), (1, 81), (2, 79), (3, 76)], 3: [(0, 77), (2, 76), (3, 74)],
}

drop = set(range(8, 16)) | set(range(26, 34))
light = set(range(16, 20))
groove = set(range(20, 26))
brk = set(range(4, 8))
hook = set(range(0, 4))

for b in range(BARS):
    name, root = PROG[b % 4]
    ch = CHORD[name]
    t0 = t_of(b)
    full = b in drop
    # bombo + sidechain
    if b in hook or full or b in groove or b in light:
        hits = [0, 1, 2, 3] if (full or b in hook or b in groove) else [0, 2]
        for k in hits:
            add(kick(1.0 if full or b in hook else 0.75), t_of(b, k))
            i = int(t_of(b, k) * SR)
            dur = int(BEAT * 0.75 * SR)
            env = 0.35 + 0.65 * np.minimum(1, np.arange(dur) / dur) ** 0.6
            SC[i:i + dur] = np.minimum(SC[i:i + dur], env[: len(SC[i:i + dur])])
    # palmas en 2 y 4
    if full or b in hook or b in groove:
        for k in (1, 3):
            add(clap(1.0 if full else 0.7), t_of(b, k), pan=0.05)
    # hats en contratiempo
    if full or b in groove or b in hook:
        for k in range(4):
            add(hat(0.9), t_of(b, k + 0.5), pan=0.3)
            if full:
                add(hat(0.5), t_of(b, k + 0.25), pan=-0.3)
                add(hat(0.5), t_of(b, k + 0.75), pan=-0.3)
    # cascabeles en las partes navideñas
    if b >= 26 or b in range(12, 16):
        for k in range(8):
            add(jingle(1.0 if k % 2 else 0.6), t_of(b, k * 0.5 + 0.25), pan=0.45)
    # bajo en contratiempo (corcheas)
    if full or b in hook or b in groove:
        for k in range(8):
            if k % 2 == 1 or full:
                add(bass(root + (12 if k in (3, 7) and full else 0), BEAT * 0.45), t_of(b, k * 0.5), pan=0)
    elif b in light:
        add(bass(root, BAR * 0.9, 0.7), t0)
    # acordes
    if full or b in hook:
        add(supersaw(ch, BAR, 5200 if full else 3800, 1.0), t0, bus=None)
    elif b in brk:
        cut = 600 + 2600 * ((b - 4) / 3) ** 2
        add(supersaw(ch, BAR, cut, 0.9), t0)
    elif b in groove:
        add(supersaw(ch, BAR, 2400, 0.6), t0)
    if b in light or b in brk:
        for k, n in enumerate([ch[0] - 12, ch[1], ch[2], ch[3]]):
            add(piano(n, 2.4, 0.9), t_of(b, k * 0.5), pan=-0.15)
    # plucks arpegiados
    if full or b in groove:
        for k in range(8):
            add(pluck(ch[[0, 1, 2, 3, 2, 1, 2, 3][k]] + 12, 0.9 if full else 0.6), t_of(b, k * 0.5), pan=0.25 * (1 if k % 2 else -1))
    # campanas (melodía) en partes navideñas y final
    if b >= 26 or b in range(12, 16):
        for beat_i, m in MEL[b % 4]:
            add(bell(m, 2.0, 1.0), t_of(b, beat_i), pan=-0.1)
    # golpes del hook: un acento en cada cambio de palabra (cada 2 tiempos, desde el tiempo 4)
    if b in hook:
        add(bell(84, 1.2, 0.7), t_of(b, 0), pan=0.2)

# builds
add(riser(BAR), t_of(7))
for k in range(8):
    add(clap(0.3 + 0.1 * k), t_of(7, 2 + k * 0.25))
add(riser(BAR), t_of(25))
add(impact(), t_of(8))
add(impact(), t_of(26))
add(impact(), t_of(32))
for n in CHORD['C']:
    add(piano(n, 4.0, 1.0), t_of(32), pan=0.1)
add(bell(84, 4.0, 1.2), t_of(32))

# sidechain sobre todo lo que no es bombo: aproximación aplicando SC a la mezcla y volviendo a sumar bombos limpios
mixL, mixR = L * SC, R * SC
# reverb corta
ir_len = int(SR * 1.4)
tt_ir = np.arange(ir_len) / SR
outs = []
for sig in (mixL, mixR):
    ir = rng.standard_normal(ir_len) * np.exp(-tt_ir * 4.5)
    ir[0] = 0
    ir /= np.sqrt(np.sum(ir ** 2))
    nfft = 1 << int(np.ceil(np.log2(N + ir_len)))
    wet = np.fft.irfft(np.fft.rfft(sig, nfft) * np.fft.rfft(ir, nfft), nfft)[:N]
    outs.append(sig + lp(wet, 6000) * 0.18)
L, R = outs
# recorte final (dejar sonar el cierre 3 s)
end = int(SR * (BARS * BAR + 3.0))
fade = np.ones(N)
fl = int(SR * 2.0)
fade[end - fl:end] = np.linspace(1, 0, fl) ** 2
L, R = L * fade, R * fade
# limitador suave
mix = np.stack([L, R], 1)
mix = np.tanh(mix / np.abs(mix).max() * 1.6) / np.tanh(1.6) * 0.9
pcm = (mix * 32767).astype('<i2')
out = Path(__file__).resolve().parent.parent / 'public' / 'music-v14.wav'
with wave.open(str(out), 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('ok', out, f'{N / SR:.2f}s', f'bar={BAR:.4f}s')
