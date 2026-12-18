#!/usr/bin/env bash
# Arma la versión híbrida: intro y cierre de la v11 + gráficos nuevos (riesgo país y S&P 500).
# Uso: scripts/build-hybrid.sh RUTA/SJB-Fiestas-2026-v11.mp4 vN
set -euo pipefail
V11="$1"; VER="${2:-v13}"
B="${REMOTION_BROWSER:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}"
mkdir -p out renders
for c in V11Riesgo V11Sp500; do
  npx remotion render src/index.ts "$c" "out/$c.mp4" --browser-executable="$B" --codec=h264 --crf=16 --concurrency=4 --muted
done
# Cortes de la v11 a 60 fps: intro = cuadros 0-361 (termina la cortina rosa),
# riesgo país = 362-845, S&P 500 = 846-1381 (incluye la cortina naranja), resto desde 1382.
ffmpeg -hide_banner -loglevel error -y -i "$V11" -i out/V11Riesgo.mp4 -i out/V11Sp500.mp4 -filter_complex "\
[0:v]trim=start_frame=0:end_frame=362,setpts=PTS-STARTPTS,format=yuv420p[a];\
[1:v]fps=60,format=yuv420p,setsar=1[b];\
[2:v]fps=60,format=yuv420p,setsar=1[c];\
[0:v]trim=start_frame=1382,setpts=PTS-STARTPTS,format=yuv420p[d];\
[a][b][c][d]concat=n=4:v=1:a=0[v]" -map "[v]" -map 0:a -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "renders/SJB-Fiestas-2026-$VER.mp4"
ls -lh "renders/SJB-Fiestas-2026-$VER.mp4"
