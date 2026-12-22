"""Música v19 (35 s): navideña (menos épica que la v17: más campanas, cascabeles y pizzicato), 144 BPM. Arreglo orquestal propio de villancicos de DOMINIO PÚBLICO:
  - "God Rest Ye Merry Gentlemen" (tradicional inglés, s. XVIII)       -> hook y frases (Re menor, tensión)
  - "Jingle Bells" (J. Pierpont, 1857)                                 -> placas de datos (Re mayor, alegría)
  - "Adeste Fideles" (tradicional, s. XVIII)                           -> "aprendimos" y carta (fe)
  - "Joy to the World" (G. F. Handel / L. Mason, 1839)                 -> arbolito y cierre
Las melodías son de dominio público; el arreglo, la orquestación y la grabación son propios.
Suena con FluidSynth + FluidR3_GM (licencia MIT). Sin grabaciones ni arreglos de terceros.

    python3 scripts/music_v19.py

Compases (1 compás = 1,667 s), sincronizados con src/v19/Video.tsx:
  0-1 hook · 2-4 frases · 5-8 placas · 9-10 aprendimos · 11-14 carta · 15-17 arbolito · 18-20 cierre
"""
import subprocess
from pathlib import Path

import mido

ROOT = Path(__file__).resolve().parent.parent
BPM = 144
TPB = 480
BARS = 21
NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
FLAT = {'Bb': 'A#', 'Eb': 'D#'}


def nt(s):
    """'F#5' -> número MIDI"""
    name, octv = s[:-1], int(s[-1])
    name = FLAT.get(name, name)
    return 12 * (octv + 1) + NAMES.index(name)


CHORDS = {
    'Dm': ['D', 'F', 'A'], 'Bb': ['Bb', 'D', 'F'], 'Gm': ['G', 'Bb', 'D'], 'A': ['A', 'C#', 'E'], 'C': ['C', 'E', 'G'],
    'D': ['D', 'F#', 'A'], 'G': ['G', 'B', 'D'], 'Bm': ['B', 'D', 'F#'], 'Em': ['E', 'G', 'B'], 'F': ['F', 'A', 'C'],
}

# ---- melodías (tiempo, nota, duración) por compás ----
GOD_REST = [
    [(0, 'D5', 1), (1, 'A5', 1), (2, 'A5', 1), (3, 'G5', 1)],
    [(0, 'F5', 1), (1, 'E5', 1), (2, 'D5', 1), (3, 'C5', 1)],
    [(0, 'D5', 1), (1, 'E5', 1), (2, 'F5', 1), (3, 'G5', 1)],
    [(0, 'A5', 4)],
]
GOD_REST_CH = [[(0, 'Dm')], [(0, 'Bb'), (2, 'Dm'), (3, 'C')], [(0, 'Dm'), (2, 'Gm')], [(0, 'A')]]

JINGLE = [
    [(0, 'F#5', 1), (1, 'F#5', 1), (2, 'F#5', 2)],
    [(0, 'F#5', 1), (1, 'F#5', 1), (2, 'F#5', 2)],
    [(0, 'F#5', 1), (1, 'A5', 1), (2, 'D5', 1.5), (3.5, 'E5', 0.5)],
    [(0, 'F#5', 4)],
    [(0, 'G5', 1), (1, 'G5', 1), (2, 'G5', 1), (3, 'G5', 1)],
    [(0, 'G5', 1), (1, 'F#5', 1), (2, 'F#5', 1), (3, 'F#5', 0.5), (3.5, 'F#5', 0.5)],
    [(0, 'A5', 1), (1, 'A5', 1), (2, 'G5', 1), (3, 'E5', 1)],
    [(0, 'D5', 4)],
]
JINGLE_CH = [[(0, 'D')], [(0, 'D')], [(0, 'D')], [(0, 'D')], [(0, 'G')], [(0, 'D')], [(0, 'A')], [(0, 'D')]]

ADESTE = [  # "O come, all ye | faithful | joyful and tri- | umphant"
    [(0, 'D5', 2), (2, 'A4', 1), (3, 'D5', 1)],
    [(0, 'E5', 2), (2, 'A4', 2)],
    [(0, 'F#5', 1), (1, 'E5', 1), (2, 'F#5', 1), (3, 'G5', 1)],
    [(0, 'F#5', 2), (2, 'E5', 2)],
]
ADESTE_CH = [[(0, 'D')], [(0, 'A')], [(0, 'D'), (3, 'G')], [(0, 'D'), (2, 'A')]]

JOY = [
    [(0, 'D6', 1.5), (1.5, 'C#6', 0.5), (2, 'B5', 1.5), (3.5, 'A5', 0.5)],
    [(0, 'G5', 1.5), (1.5, 'F#5', 0.5), (2, 'E5', 1), (3, 'D5', 1)],
    [(0, 'A5', 1), (1, 'B5', 1), (2, 'B5', 1), (3, 'C#6', 1)],
    [(0, 'C#6', 1), (1, 'D6', 3)],
]
JOY_CH = [[(0, 'D'), (2, 'G')], [(0, 'G'), (2, 'A'), (3, 'D')], [(0, 'D'), (1, 'G'), (3, 'A')], [(0, 'A'), (1, 'D')]]

# ---- plan por compás: (sección, melodía, acordes) ----
PLAN = [('hook', None, [(0, 'Dm')]), ('hook', None, [(0, 'Bb'), (2, 'A')])]
PLAN += [('frases', GOD_REST[i], GOD_REST_CH[i]) for i in range(3)]
PLAN += [('jingle', JINGLE[i], JINGLE_CH[i]) for i in range(4)]
PLAN += [('soft', ADESTE[i], ADESTE_CH[i]) for i in range(2)]
PLAN += [('carta', ADESTE[i], ADESTE_CH[i]) for i in range(4)]
PLAN += [('joy', JOY[i], JOY_CH[i]) for i in range(3)]
PLAN += [('final', JOY[3], JOY_CH[3]), ('end', None, [(0, 'D')]), ('ring', None, [(0, 'D')])]
assert len(PLAN) == BARS, len(PLAN)

CH = {'strings': 0, 'brass': 1, 'horn': 2, 'choir': 3, 'glock': 4, 'bells': 5, 'timp': 6, 'bass': 7, 'harp': 8, 'celesta': 10, 'lowstr': 11, 'drums': 9}
PROG = {'strings': 48, 'brass': 61, 'horn': 60, 'choir': 52, 'glock': 9, 'bells': 14, 'timp': 47, 'bass': 43, 'harp': 46, 'celesta': 8, 'lowstr': 45}
KICK, BD, SNARE, TOM_L, TOM_M, TOM_H, CRASH, TAMB, RIDE, CHINA = 36, 35, 38, 41, 45, 48, 49, 54, 51, 49
TRI, CLAP = 81, 39

events = []


def T(bar, beat):
    return int(round((bar * 4 + beat) * TPB))


def note(ch, n, bar, beat, dur, vel):
    vel = max(1, min(127, int(vel)))
    events.append((T(bar, beat), 'on', CH[ch], n, vel))
    events.append((T(bar, beat + dur) - 5, 'off', CH[ch], n, 0))


def drum(n, bar, beat, vel):
    vel = max(1, min(127, int(vel)))
    events.append((T(bar, beat), 'on', 9, n, vel))
    events.append((T(bar, beat) + 60, 'off', 9, n, 0))


def voicing(name, octv=4):
    tones = [nt(t + str(octv)) for t in CHORDS[name]]
    for k in (1, 2):
        while tones[k] <= tones[k - 1]:
            tones[k] += 12
    return tones


def chord_at(chs, beat):
    cur = chs[0][1]
    for b, c in chs:
        if beat >= b:
            cur = c
    return cur


def sleigh(bar, vel=70, sixteenth=True):
    step = 0.25 if sixteenth else 0.5
    k = 0.0
    while k < 4:
        drum(TAMB, bar, k, vel if (k * 2) % 1 == 0 else vel - 18)
        k += step


def roll(bar, start, length, v0, v1, inst=SNARE):
    n = int(length / 0.125)
    for k in range(n):
        drum(inst, bar, start + k * 0.125, v0 + (v1 - v0) * k / max(1, n - 1))


HOOK_HITS = [0, 2, 3, 4, 5, 6]  # tiempos de las palabras del hook (src/v19/scenes.tsx)

for b, (sec, mel, chs) in enumerate(PLAN):
    root = CHORDS[chs[0][1]][0]
    # bajos y cuerdas por tramo de acorde
    segs = [(beat, c) for beat, c in chs] + [(4, None)]
    for (s0, c), (s1, _) in zip(segs, segs[1:]):
        r = nt(CHORDS[c][0] + '2')
        v3 = voicing(c, 4)
        dur = s1 - s0
        if sec in ('soft',):
            note('strings', v3[0] - 12, b, s0, dur - 0.05, 55)
            for n in v3:
                note('strings', n, b, s0, dur - 0.05, 48)
            note('bass', r, b, s0, dur - 0.05, 60)
        elif sec == 'ring':
            pass
        else:
            big = sec in ('jingle', 'joy', 'final', 'end')
            for n in v3:
                note('strings', n, b, s0, dur - 0.05, 72 if big else 64)
            note('choir', v3[0], b, s0, dur - 0.05, 70 if sec != 'hook' else 58)
            note('choir', v3[2], b, s0, dur - 0.05, 66 if sec != 'hook' else 54)
            if sec in ('joy', 'final', 'carta', 'end'):
                note('choir', v3[1] + 12, b, s0, dur - 0.05, 62)
            # ostinato de cuerdas graves en corcheas (motor épico)
            if sec in ('hook', 'frases', 'jingle', 'build', 'joy', 'final'):
                k = s0
                while k < s1 - 0.01:
                    n = [r + 12, r + 19, r + 24, r + 19][int(k * 2) % 4]
                    note('lowstr', n, b, k, 0.4, 92 if big else 84)
                    k += 0.5
            note('bass', r, b, s0, dur - 0.05, 95)

    # ---- percusión y golpes por sección ----
    if sec == 'hook':
        sleigh(b, 58, sixteenth=False)
        for h in HOOK_HITS:
            if b * 4 <= h < b * 4 + 4:
                beat = h - b * 4
                c = chord_at(chs, beat)
                drum(BD, b, beat, 95)
                drum(TRI, b, beat, 100)
                if h in (0, 4, 6):
                    drum(CRASH, b, beat, 80)
                note('timp', nt(CHORDS[c][0] + '2'), b, beat, 1, 85)
                for n in voicing(c, 4):
                    note('lowstr', n, b, beat, 0.5, 105)
                    note('horn', n - 12, b, beat, 1.5, 70)
                    note('glock', n + 12, b, beat, 1, 105)
                note('bells', nt(CHORDS[c][0] + '5'), b, beat, 2, 110)
        if b == 0:  # los dígitos de "2026" en los tiempos 1, 2 y 3
            for beat in (0.5, 1, 1.5):
                drum(TRI, b, beat, 80)
                note('timp', nt('D2'), b, beat, 0.5, 70)
                note('glock', nt('A5') + int((beat - 0.5) * 4), b, beat, 0.5, 100)
        if b == 1:
            roll(b, 2.5, 1.5, 50, 110)
            roll(b, 2.5, 1.5, 40, 90, TAMB)
    elif sec == 'frases':
        sleigh(b, 62)
        for k in (0, 2):
            drum(KICK, b, k, 95)
        for k in (1, 3):
            drum(SNARE, b, k, 72)
            drum(CLAP, b, k, 70)
        note('timp', nt(root + '2'), b, 0, 1, 80)
        if b == 2:
            drum(CRASH, b, 0, 112)
        if b == 4:
            roll(b, 2, 2, 55, 118)
            roll(b, 2, 2, 40, 95, TAMB)
    elif sec in ('jingle', 'joy', 'final'):
        sleigh(b, 92)
        for k in range(4):
            drum(KICK, b, k, 100)
        for k in (1, 3):
            drum(SNARE, b, k, 82)
            drum(CLAP, b, k, 80)
        drum(TRI, b, 0, 90)
        drum(TRI, b, 2, 70)
        if b in (5, 15) or sec == 'final':
            drum(CRASH, b, 0, 100)
            note('timp', nt(root + '2'), b, 0, 1, 85)
        # arpegio de campanita (brillo navideño)
        c = chord_at(chs, 0)
        v = voicing(c, 6)
        for k, n in enumerate([v[0], v[1], v[2], v[1]] * 2):
            note('celesta', n, b, k * 0.5 + 0.25, 0.4, 72)
        if b in (17,):
            roll(b, 3, 1, 60, 110)
        # campanas tubulares en cada compás (sabor navideño)
        note('bells', nt(root + '5'), b, 0, 2, 100)
        if sec != 'jingle':
            note('bells', nt(root + '5') + 7, b, 2, 2, 85)
    elif sec == 'soft':
        # arpa en arpegio + celesta, sin batería: respiro emotivo
        c = chord_at(chs, 0)
        v = voicing(c, 4)
        arp = [v[0] - 12, v[0], v[1], v[2], v[0] + 12, v[2], v[1], v[0]]
        for k, n in enumerate(arp):
            note('harp', n, b, k * 0.5, 1.2, 72)
        sleigh(b, 30, sixteenth=False)
        if b == 10:
            roll(b, 2, 2, 30, 80, RIDE)
    elif sec == 'carta':
        step = b - 11
        drum(BD, b, 0, 95 + step * 6)
        drum(BD, b, 2, 85 + step * 6)
        drum(SNARE, b, 2, 70 + step * 8)
        note('timp', nt(root + '2'), b, 0, 1, 90 + step * 8)
        sleigh(b, 45 + step * 6, sixteenth=False)
        if b == 11:
            drum(CRASH, b, 0, 95)
    elif sec == 'build':
        sleigh(b, 75)
        for k in range(4):
            drum(KICK, b, k, 92)
            note('timp', nt(root + '2'), b, k, 0.5, 70 + k * 5)
        if b == 25:
            roll(b, 0, 4, 60, 125)
            roll(b, 0, 4, 40, 100, TAMB)
    elif sec == 'end':
        drum(CRASH, b, 0, 127)
        drum(TRI, b, 0, 110)
        drum(KICK, b, 0, 110)
        sleigh(b, 80)
        roll(b, 2, 2, 40, 100, RIDE)
        for k in range(0, 8):
            note('timp', nt('D2'), b, 2 + k * 0.25, 0.25, 70 + k * 7)
        for n in [nt('D2'), nt('A2'), nt('D3'), nt('F#3'), nt('A3'), nt('D4'), nt('F#4'), nt('A4'), nt('D5')]:
            note('strings', n, b, 0, 7.5, 92)
            note('brass', n, b, 0, 2, 82)
            note('horn', n, b, 0, 7.5, 90)
            note('choir', n, b, 0, 7.5, 80)
        for k, n in enumerate(['D6', 'A5', 'F#5', 'D5', 'A5', 'D6']):
            note('bells', nt(n), b, k * 0.5, 2.5, 105)
    elif sec == 'ring':
        drum(CRASH, b, 0, 120)
        drum(BD, b, 0, 125)
        note('timp', nt('D2'), b, 0, 2, 127)
        for k, n in enumerate(['D5', 'F#5', 'A5', 'D6']):
            note('glock', nt(n), b, k * 0.25, 2, 105)
        note('bells', nt('D5'), b, 0, 4, 115)

    # ---- melodía ----
    if mel:
        for beat, n, dur in mel:
            m = nt(n)
            if sec == 'frases':
                note('horn', m - 12, b, beat, dur, 96)
                note('celesta', m + 12, b, beat, dur, 80)
                note('strings', m, b, beat, dur, 96)
            elif sec in ('jingle',):
                note('brass', m, b, beat, dur, 78)
                note('glock', m + 12, b, beat, dur, 120)
                note('celesta', m, b, beat, dur, 95)
                note('strings', m, b, beat, dur, 92)
            elif sec == 'soft':
                note('celesta', m, b, beat, dur, 96)
                note('glock', m + 12, b, beat, dur, 55)
            elif sec == 'carta':
                note('strings', m, b, beat, dur, 98)
                note('horn', m - 12, b, beat, dur, 95)
                note('choir', m, b, beat, dur, 80)
                note('celesta', m + 12, b, beat, dur, 60)
            elif sec == 'build':
                note('strings', m, b, beat, dur, 100)
                note('brass', m - 12, b, beat, dur, 100)
            elif sec in ('joy', 'final'):
                note('brass', m - 12, b, beat, dur, 80)
                note('horn', m - 12, b, beat, dur, 88)
                note('strings', m, b, beat, dur, 100)
                note('glock', m, b, beat, dur, 112)
                note('choir', m - 12, b, beat, dur, 85)
                note('bells', m, b, beat, dur, 70)

mid = mido.MidiFile(ticks_per_beat=TPB)
tr = mido.MidiTrack()
mid.tracks.append(tr)
tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(BPM), time=0))
mix = {'strings': 96, 'brass': 72, 'horn': 84, 'choir': 82, 'glock': 104, 'bells': 96, 'timp': 80, 'bass': 92, 'harp': 100, 'celesta': 104, 'lowstr': 96}
for name, ch in CH.items():
    if name == 'drums':
        continue
    tr.append(mido.Message('program_change', channel=ch, program=PROG[name], time=0))
    tr.append(mido.Message('control_change', channel=ch, control=91, value=72, time=0))  # reverb de sala grande
    tr.append(mido.Message('control_change', channel=ch, control=7, value=mix[name], time=0))
tr.append(mido.Message('control_change', channel=9, control=7, value=104, time=0))
tr.append(mido.Message('control_change', channel=9, control=91, value=55, time=0))
last = 0
for t, kind, ch, n, vel in sorted(events, key=lambda e: (e[0], e[1] == 'on')):
    t = max(t, 0)
    tr.append(mido.Message('note_on' if kind == 'on' else 'note_off', channel=ch, note=n, velocity=vel, time=t - last))
    last = t
mid_path = ROOT / 'public' / 'music-v19.mid'
mid.save(mid_path)

raw = ROOT / 'out' / 'music-v19-raw.wav'
raw.parent.mkdir(exist_ok=True)
subprocess.run(['fluidsynth', '-ni', '-g', '0.6', '-r', '44100', '-R', '1', '-F', str(raw), '/usr/share/sounds/sf2/FluidR3_GM.sf2', str(mid_path)], check=True, capture_output=True)
out = ROOT / 'public' / 'music-v19.wav'
subprocess.run([
    'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(raw),
    '-af', 'highpass=f=28,aecho=0.8:0.6:60|110:0.18|0.12,acompressor=threshold=-16dB:ratio=3:attack=12:release=150,'
           'treble=g=2.5:f=7000,bass=g=3:f=70,loudnorm=I=-14:TP=-1.2:LRA=10,atrim=0:35,afade=t=out:st=33.6:d=1.4',
    '-ar', '44100', str(out)], check=True)
print('ok', out)
