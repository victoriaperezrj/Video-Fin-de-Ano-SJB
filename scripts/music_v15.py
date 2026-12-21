"""Música original v15: pop navideño arriba, 128 BPM, Re mayor. Composición propia (sin material de terceros).

Escribe public/music-v15.mid y lo hace sonar con FluidSynth + FluidR3_GM (banco de sonidos con licencia MIT):
    python3 scripts/music_v15.py
Requiere: pip install mido; apt install fluidsynth fluid-soundfont-gm; ffmpeg.

Compases (1 compás = 1,875 s), sincronizados con src/v15/Video.tsx:
  0-3   hook                -> batería + golpes de bronces en cada palabra
  4-7   frases              -> piano y cuerdas, groove liviano, redoble al final
  8-15  placas de datos     -> estribillo completo (glockenspiel + bronces + cascabeles)
  16-19 "aprendimos algo"   -> emotivo: piano, cuerdas, coro
  20-25 carta               -> crece de a poco, redoble al final
  26-29 arbolito            -> estribillo completo
  30-33 2027                -> estribillo final y golpe de cierre (compás 32)
"""
import subprocess
from pathlib import Path

import mido

ROOT = Path(__file__).resolve().parent.parent
BPM = 128
TPB = 480
BARS = 34

# notas
N = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}


def nt(name, octave):
    return 12 * (octave + 1) + N[name]


CH_TONES = {  # acordes (fundamental, tríada) en Re mayor
    'D': ('D', ['D', 'F#', 'A']), 'A': ('A', ['A', 'C#', 'E']), 'Bm': ('B', ['B', 'D', 'F#']),
    'G': ('G', ['G', 'B', 'D']), 'F#m': ('F#', ['F#', 'A', 'C#']), 'Em': ('E', ['E', 'G', 'B']),
}
CHORUS = ['D', 'A', 'Bm', 'G']
VERSE = ['G', 'A', 'F#m', 'Bm']
EMO = ['G', 'D', 'Em', 'A']

PLAN = (
    [('hook', c) for c in CHORUS]
    + [('verse', c) for c in VERSE]
    + [('chorus', c) for c in CHORUS * 2]
    + [('emo', c) for c in EMO]
    + [('build', c) for c in VERSE + ['G', 'A']]
    + [('chorus', c) for c in CHORUS]
    + [('final', c) for c in ['D', 'A', 'G', 'D']]
)
assert len(PLAN) == BARS

# Melodía del estribillo (tiempo dentro del compás, nota, duración en tiempos), 4 compases
MELODY = [
    [(0, ('F#', 5), 1), (1, ('A', 5), 1), (2, ('B', 5), 0.5), (2.5, ('A', 5), 0.5), (3, ('F#', 5), 1)],
    [(0, ('E', 5), 1.5), (1.5, ('C#', 5), 0.5), (2, ('E', 5), 1), (3, ('A', 5), 1)],
    [(0, ('F#', 5), 1), (1, ('D', 5), 0.5), (1.5, ('F#', 5), 0.5), (2, ('B', 5), 1.5), (3.5, ('A', 5), 0.5)],
    [(0, ('G', 5), 1), (1, ('B', 5), 1), (2, ('D', 6), 1), (3, ('C#', 6), 1)],
]
FINAL_MELODY = [
    [(0, ('F#', 5), 1), (1, ('A', 5), 1), (2, ('D', 6), 2)],
    [(0, ('E', 5), 1), (1, ('C#', 6), 1), (2, ('E', 6), 2)],
    [(0, ('D', 6), 1), (1, ('B', 5), 1), (2, ('G', 5), 1), (3, ('A', 5), 1)],
    [(0, ('D', 6), 4)],
]

# canales y programas General MIDI
CH = {'piano': 0, 'strings': 1, 'brass': 2, 'glock': 3, 'bass': 4, 'choir': 5, 'celesta': 6, 'drums': 9}
PROG = {'piano': 0, 'strings': 48, 'brass': 61, 'glock': 9, 'bass': 33, 'choir': 52, 'celesta': 8}
KICK, SNARE, CLAP, HAT, OHAT, CRASH, TAMB, RIDE = 36, 38, 39, 42, 46, 49, 54, 51

events = []  # (tick, type, channel, note, velocity)


def tick(bar, beat):
    return int(round((bar * 4 + beat) * TPB))


def note(ch, n, bar, beat, dur, vel):
    events.append((tick(bar, beat), 'on', CH[ch], n, vel))
    events.append((tick(bar, beat + dur) - 5, 'off', CH[ch], n, 0))


def drum(n, bar, beat, vel):
    events.append((tick(bar, beat), 'on', 9, n, vel))
    events.append((tick(bar, beat) + 60, 'off', 9, n, 0))


for b, (sec, chord) in enumerate(PLAN):
    root, tri = CH_TONES[chord]
    r2 = nt(root, 2)
    tones4 = [nt(t, 4) for t in tri]
    if tones4[1] < tones4[0]:
        tones4[1] += 12
    if tones4[2] < tones4[1]:
        tones4[2] += 12
    big = sec in ('hook', 'chorus', 'final')
    rel = b % 4

    # ---- batería ----
    if big:
        for k in range(4):
            drum(KICK, b, k, 112)
        for k in (1, 3):
            drum(SNARE, b, k, 105)
            drum(CLAP, b, k, 90)
        for k in range(8):
            drum(OHAT if k % 2 else HAT, b, k * 0.5, 80 if k % 2 else 60)
            drum(TAMB, b, k * 0.5 + 0.25, 70)  # "cascabeles"
            drum(TAMB, b, k * 0.5, 55)
        if rel == 0:
            drum(CRASH, b, 0, 110)
    elif sec == 'verse':
        for k in (0, 2.5):
            drum(KICK, b, k, 95)
        drum(CLAP, b, 1, 80)
        drum(CLAP, b, 3, 80)
        for k in range(8):
            drum(HAT, b, k * 0.5, 55)
        if b == 7:  # redoble hacia el estribillo
            for k in range(16):
                drum(SNARE, b, 2 + k * 0.125, 50 + k * 4)
    elif sec == 'emo':
        drum(KICK, b, 0, 80)
        drum(SNARE, b, 2, 60)
        drum(RIDE, b, 0, 50)
        drum(RIDE, b, 2, 50)
    elif sec == 'build':
        step = b - 20
        for k in range(4):
            drum(KICK, b, k, 80 + step * 5)
        drum(CLAP, b, 1, 75)
        drum(CLAP, b, 3, 75)
        for k in range(8):
            drum(TAMB, b, k * 0.5 + 0.25, 50 + step * 4)
        if b == 25:
            for k in range(16):
                drum(SNARE, b, 2 + k * 0.125, 55 + k * 4)
    # ---- bajo ----
    if big or sec == 'build':
        pattern = [(0, r2), (0.5, r2), (1, r2 + 12), (1.5, r2), (2, r2 + 7), (2.5, r2), (3, r2 + 12), (3.5, r2 + 7)]
        for beat, n in pattern:
            note('bass', n, b, beat, 0.45, 100 if big else 85)
    elif sec == 'verse':
        for beat in (0, 1.5, 2, 3.5):
            note('bass', r2, b, beat, 0.45, 88)
    else:
        note('bass', r2, b, 0, 3.8, 80)
    # ---- piano: acordes en contratiempo (arriba) o arpegio (emotivo) ----
    if sec in ('emo',):
        for k, n in enumerate([tones4[0] - 12, tones4[0], tones4[1], tones4[2], tones4[1], tones4[0], tones4[1], tones4[2]]):
            note('piano', n, b, k * 0.5, 0.9, 78)
    else:
        for beat in (0.5, 1.5, 2.5, 3.5) if (big or sec == 'build') else (0, 1.5, 3):
            for n in tones4:
                note('piano', n, b, beat, 0.4, 82 if big else 72)
    # ---- cuerdas ----
    if sec != 'hook':
        for n in tones4:
            note('strings', n - 12, b, 0, 3.95, 70 if sec in ('emo', 'build') else 60)
    # ---- coro en lo emotivo y el final ----
    if sec in ('emo', 'final') or (sec == 'build' and b >= 23):
        for n in tones4:
            note('choir', n, b, 0, 3.95, 62)
    # ---- bronces: golpes en el hook, contracantos en el estribillo ----
    if sec == 'hook':
        for beat in ((0, 2) if b == 0 else (0, 2, 3.5)):
            for n in tones4:
                note('brass', n, b, beat, 0.35, 105)
    elif big:
        for beat in (0, 2.5):
            for n in tones4:
                note('brass', n, b, beat, 0.4, 88)
    # ---- melodía (glockenspiel + celesta, bronces doblando en el final) ----
    if sec in ('chorus', 'final'):
        mel = FINAL_MELODY[rel] if sec == 'final' else MELODY[rel]
        for beat, (nn, octv), dur in mel:
            n = nt(nn, octv)
            note('glock', n, b, beat, dur, 110)
            note('celesta', n - 12, b, beat, dur, 70)
            if sec == 'final':
                note('brass', n - 12, b, beat, dur, 92)
    if sec == 'build' and b >= 22:
        for k in range(4):
            note('celesta', tones4[k % 3] + 12, b, k + 0.5, 0.5, 70)

# golpe final en el compás 32 y última nota larga
drum(CRASH, 32, 0, 127)
drum(KICK, 32, 0, 127)
for n in [nt('D', 3), nt('A', 3), nt('D', 4), nt('F#', 4), nt('A', 4)]:
    note('strings', n, 33, 0, 7, 80)
    note('brass', n, 33, 0, 2.5, 95)
drum(CRASH, 33, 0, 120)

mid = mido.MidiFile(ticks_per_beat=TPB)
tr = mido.MidiTrack()
mid.tracks.append(tr)
tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(BPM), time=0))
for name, ch in CH.items():
    if name != 'drums':
        tr.append(mido.Message('program_change', channel=ch, program=PROG[name], time=0))
        tr.append(mido.Message('control_change', channel=ch, control=91, value=50, time=0))  # reverb
mix = {'piano': 92, 'strings': 85, 'brass': 92, 'glock': 105, 'bass': 110, 'choir': 70, 'celesta': 70}
for name, v in mix.items():
    tr.append(mido.Message('control_change', channel=CH[name], control=7, value=v, time=0))
tr.append(mido.Message('control_change', channel=9, control=7, value=112, time=0))
last = 0
for t, kind, ch, n, vel in sorted(events, key=lambda e: (e[0], e[1] == 'on')):
    t = max(t, 0)
    tr.append(mido.Message('note_on' if kind == 'on' else 'note_off', channel=ch, note=n, velocity=vel, time=t - last))
    last = t
mid_path = ROOT / 'public' / 'music-v15.mid'
mid.save(mid_path)

raw = ROOT / 'out' / 'music-v15-raw.wav'
raw.parent.mkdir(exist_ok=True)
subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', '44100', '-F', str(raw), '/usr/share/sounds/sf2/FluidR3_GM.sf2', str(mid_path)], check=True, capture_output=True)
out = ROOT / 'public' / 'music-v15.wav'
# mastering: compresión suave, brillo y volumen para redes (-14 LUFS)
subprocess.run([
    'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(raw),
    '-af', 'highpass=f=30,acompressor=threshold=-18dB:ratio=3:attack=10:release=120,'
           'treble=g=2:f=8000,bass=g=2:f=90,loudnorm=I=-14:TP=-1.2:LRA=9,atrim=0:66.5,afade=t=out:st=64.5:d=2',
    '-ar', '44100', str(out)], check=True)
print('ok', out)
