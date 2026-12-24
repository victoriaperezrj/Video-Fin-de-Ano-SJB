# Video Fin de Año SJB 2026

## v19 (actual) — `SJBFiestasV19`
- 35 s exactos: 21 compases a 144 BPM. Frases en dos pantallas, placas con menos texto, sin nieve.
- Música `scripts/music_v19.py`. Render: `renders/SJB-Fiestas-2026-v20.mp4` (v20 = v19 con riesgo país 794 pb al 24/12).

## v18 — `SJBFiestasV18`
- Fondos más luminosos, luz y viñeta, luces desenfocadas, fuegos artificiales, estrellas fugaces, copos con forma, regalos con moño.
- Tipografía: Montserrat (títulos) + Dancing Script (manuscrita).
- Sedes: San Luis y Villa Mercedes.
- Música `scripts/music_v18.py`: menos épica, más campanas, cascabeles y pizzicato.
- Encode final: dos pasadas a 3,15 Mbps (27,7 MB, por debajo de 30 MB), contraste +6 %, saturación +10 %, nitidez suave.

## v17 — `SJBFiestasV17`
- Colores medidos del Instagram de SJB: azul profundo con degradé a verde azulado, tipografía blanca, píldoras verdes, tarjetas blancas.
- Intro limpia al estilo v11 (palabras centradas, cortes de color), con nieve y luces.
- Navidad en todas las escenas: guirnalda de luces, bolas colgantes, acebo, nieve, estrellas.
- Música: `scripts/music_v17.py`, arreglo orquestal propio de villancicos de dominio público
  (God Rest Ye Merry Gentlemen, Jingle Bells, Adeste Fideles, Joy to the World).
- Render: `renders/SJB-Fiestas-2026-v17.mp4`.

Video vertical (1080×1920, 60 fps, 54 s) de fin de año para SJB Finanzas Expertas, sede San Luis.

## Versión vigente: v15 → `renders/SJB-Fiestas-2026-v15.mp4`
Composición `SJBFiestasV15` (60 fps, 66 s): base blanca con azul y verde SJB, cortinas de color entre escenas,
golpes de zoom, sacudidas y pulso al ritmo, confeti y nieve. El arbolito lleva adornos y luces, y las 8 fotos del equipo
cuelgan todas iguales en una guirnalda abajo (`public/team/`).
Música original con instrumentos sampleados: `python3 scripts/music_v15.py` (FluidSynth + FluidR3_GM, licencia MIT).

## Versión anterior: v14 → `renders/SJB-Fiestas-2026-v14.mp4`
Reconstruida entera en Remotion (composición `SJBFiestasV14`, 60 fps, 68 s):
paleta crema + marino + verde (menos azul, sin amarillo), placas de datos en lugar de gráficos,
carta de agradecimiento, arbolito al final con los nombres (sin fotos) y saludo de 2027.
Música original a 124 BPM: `python3 scripts/music_v14.py` (requiere numpy y scipy).
Textos y datos: `src/v14/content.ts`. Render:
`npx remotion render SJBFiestasV14 out/raw-v14.mp4 --codec=h264 --crf=16` y después ffmpeg (crf 22, aac 192k, faststart).

## Versión anterior: v13 → `renders/SJB-Fiestas-2026-v13.mp4`
Es la v11 (intro, números, arbolito con el equipo, carta y música originales), con los dos gráficos rehechos en Remotion:
- Riesgo país 2026, con las frases de la v11 sobre el gráfico.
- S&P 500 2026, con los datos verificados al 17/12 (+5,1% en el año, récord 7.819 el 6/10).

Para reconstruirla: `npm install && scripts/build-hybrid.sh renders/SJB-Fiestas-2026-v11.mp4 v14`

## Archivos
- Datos y textos: `src/data.ts`
- Colores del manual de marca (#022E68, #0C3D75, #126EDE, #41C27B) y tipografía (Open Sans): `src/theme.ts`
- v12 (versión rehecha desde cero, descartada como base): composición `SJB2026`, `renders/sjb-fin-de-ano-2026-v12.mp4`
