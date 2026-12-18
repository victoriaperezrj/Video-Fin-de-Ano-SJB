"""Música original del video (sin samples). Genera public/music.wav (56 s, 44.1 kHz, estéreo).

Arco: intro cálida con campanas -> mercado estable -> riesgo país en menor -> subida -> cierre navideño.
Uso: python3 scripts/music.py
"""
import wave
from pathlib import Path

import numpy as np

SR = 44100
DUR = 56.0
BPM = 90
BEAT = 60 / BPM
BAR = 4 * BEAT
N = int(SR * DUR)
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(7)


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    L[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan))
    R[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))


def piano(midi, dur=2.5, vel=0.3):
    t = np.arange(int(SR * dur)) / SR
    f = hz(midi)
    s = sum(a * np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k * k)) * np.exp(-t * (1.6 + 0.9 * k))
            for k, a in [(1, 1.0), (2, 0.45), (3, 0.22), (4, 0.1), (5, 0.05)])
    att = np.minimum(1, t / 0.006)
    return s * att * vel


def bell(midi, dur=3.0, vel=0.18):
    t = np.arange(int(SR * dur)) / SR
    f = hz(midi)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d)
            for r, a, d in [(1, 1, 1.2), (2.01, 0.5, 2.2), (2.76, 0.35, 3.0), (5.4, 0.15, 5.0)])
    return s * np.minimum(1, t / 0.002) * vel


def pad(midis, dur, vel=0.05):
    t = np.arange(int(SR * dur)) / SR
    env = np.minimum(1, t / 0.8) * np.minimum(1, (dur - t) / 0.8)
    s = np.zeros_like(t)
    for m in midis:
        for det in (-0.12, 0.12):
            s += np.sin(2 * np.pi * hz(m + det) * t) + 0.25 * np.sin(2 * np.pi * hz(m + det) * 2 * t)
    return s * env * vel / len(midis)


def soft_kick(vel=0.25):
    t = np.arange(int(SR * 0.35)) / SR
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) * vel


def shaker(vel=0.03):
    t = np.arange(int(SR * 0.08)) / SR
    return rng.standard_normal(len(t)) * np.exp(-t * 60) * vel


# Acordes (MIDI). Do mayor.
CH = {
    'C': [48, 55, 60, 64, 67], 'Am': [45, 52, 57, 60, 64], 'F': [41, 48, 53, 57, 60],
    'G': [43, 50, 55, 59, 62], 'Em': [40, 47, 52, 55, 59], 'E': [40, 47, 52, 56, 59],
    'Dm': [38, 45, 50, 53, 57],
}
# 21 compases de 2,667 s = 56 s
prog = ['C', 'Am', 'F', 'G',            # intro + título
        'C', 'G', 'Am', 'F',            # S&P 500
        'Am', 'Em', 'F', 'E',           # riesgo país (tensión)
        'F', 'G', 'Am', 'G',            # SJB en números (subida)
        'C', 'F', 'G', 'C', 'C']        # gracias + Navidad
section = ['intro'] * 4 + ['market'] * 4 + ['risk'] * 4 + ['build'] * 4 + ['xmas'] * 5

for b, (name, sec) in enumerate(zip(prog, section)):
    t0 = b * BAR
    ch = CH[name]
    add(pad(ch[1:], BAR + 0.6, vel=0.07 if sec != 'risk' else 0.09), t0)
    add(piano(ch[0] - 12 if sec == 'risk' else ch[0], 3.0, 0.32), t0, pan=-0.2)
    if sec in ('intro', 'xmas'):
        # Arpegio de campanas arriba
        for k, off in enumerate([0, 1, 2, 3, 2, 1]):
            note = ch[2 + (off % 3)] + 12
            add(bell(note, 2.5, 0.12 if sec == 'intro' else 0.15), t0 + k * BEAT * 2 / 3, pan=0.35 * (1 if k % 2 else -1))
    elif sec == 'market':
        for k in range(8):
            add(piano(ch[1 + (k % 4)] + 12, 1.6, 0.14), t0 + k * BEAT / 2, pan=0.25)
    elif sec == 'risk':
        for k in [0, 1.5, 2, 3.5]:
            add(piano(ch[2 + int(k) % 3] + 12, 2.2, 0.12), t0 + k * BEAT, pan=0.3)
    elif sec == 'build':
        for k in range(16):
            add(piano(ch[1 + (k % 4)] + 12, 1.2, 0.08 + 0.006 * (b - 12) * 4), t0 + k * BEAT / 4, pan=0.2)
        for k in range(4):
            add(soft_kick(0.18 + 0.03 * (b - 12)), t0 + k * BEAT)
    if sec in ('market', 'build', 'xmas') and b < 20:
        for k in range(8):
            add(shaker(0.025 if sec != 'xmas' else 0.04), t0 + k * BEAT / 2 + BEAT / 4, pan=0.5)

# Melodía de cierre (campanas) sobre los últimos compases
mel = [(16, 0, 76), (16, 1, 74), (16, 2, 72), (16, 3, 74), (17, 0, 77), (17, 2, 76), (17, 3, 74),
       (18, 0, 74), (18, 1, 76), (18, 2, 79), (19, 0, 84), (19, 2, 79), (20, 0, 84)]
for bar_i, beat_i, m in mel:
    add(bell(m, 4.0, 0.2), bar_i * BAR + beat_i * BEAT, pan=0.1)

# Reverb simple (respuesta al impulso de ruido con decaimiento)
ir_len = int(SR * 2.2)
tt = np.arange(ir_len) / SR
for ch_i, sig in enumerate((L, R)):
    ir = rng.standard_normal(ir_len) * np.exp(-tt * 3.2)
    ir[0] = 0
    ir /= np.sqrt(np.sum(ir ** 2))
    nfft = 1 << int(np.ceil(np.log2(N + ir_len)))
    wet = np.fft.irfft(np.fft.rfft(sig, nfft) * np.fft.rfft(ir, nfft), nfft)[:N]
    out = sig * 0.8 + wet * 0.35
    if ch_i == 0:
        L = out
    else:
        R = out

# Fade final y normalización
fade = np.ones(N)
fl = int(SR * 3)
fade[-fl:] = np.linspace(1, 0, fl) ** 1.5
L *= fade
R *= fade
peak = max(np.abs(L).max(), np.abs(R).max())
L, R = L / peak * 0.85, R / peak * 0.85
pcm = (np.stack([L, R], axis=1) * 32767).astype('<i2')
out = Path(__file__).resolve().parent.parent / 'public' / 'music.wav'
with wave.open(str(out), 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('ok', out, f'{DUR}s')
