import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Logo} from '../logo';
import {CARTA, GIFTS, MERCADO, NOSOTROS, WISHES} from '../v14/content';
import {Bauble, BG, BG_DEEP, BG_NIGHT, BODY, Bokeh, Fireworks, Gift, ShootingStar, BrandBar, bt, Cam, Confetti, Garland, HAND, Header, Holly, P, prog, punch, SANS, Snow, SnowGround, Sparkles, Twinkles, Xmas} from './fx';

const Base: React.FC<{bg: string; dark?: boolean; header?: boolean; children: React.ReactNode}> = ({bg, dark = true, header = false, children}) => (
  <AbsoluteFill style={{background: bg, fontFamily: SANS, color: dark ? '#fff' : P.ink, fontFeatureSettings: '"lnum" 1, "tnum" 1', overflow: 'hidden'}}>
    {children}
    {header && <Header dark={dark} />}
    <BrandBar />
  </AbsoluteFill>
);

/* ============ 1. Hook (16 tiempos) — estilo v11: palabras centradas, cortes limpios de color + Navidad ============ */
const WORDS = [
  {w: '2026', at: 0, bg: BG_DEEP, fg: P.green, dot: true},
  {w: 'UN', at: 4, bg: P.ink, fg: '#fff'},
  {w: 'AÑO', at: 6, bg: P.marine, fg: '#fff'},
  {w: 'QUE', at: 8, bg: P.white, fg: P.ink},
  {w: 'NO', at: 10, bg: P.green, fg: '#fff'},
  {w: 'DIO', at: 11, bg: P.ink, fg: '#fff'},
  {w: 'RESPIRO', at: 12, bg: P.marine, fg: '#fff', dot: true},
];

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const idx = WORDS.reduce((a, w, i) => (f >= bt(w.at) ? i : a), 0);
  const w = WORDS[idx];
  const lf = f - bt(w.at);
  const s = interpolate(lf, [0, 9], [1.12, 1], {extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const o = interpolate(lf, [0, 4], [0, 1], {extrapolateRight: 'clamp'});
  const digits = idx === 0 ? Math.min(4, Math.floor(lf / bt(1)) + 1) : 4;
  const light = w.bg === P.white;
  const size = w.w.length > 5 ? 178 : 270;
  return (
    <Base bg={w.bg} dark={!light}>
      {/* brillo central como en la v11 */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, ${light ? 'rgba(76,193,132,0.10)' : 'rgba(120,180,255,0.28)'} 0%, rgba(0,0,0,0) 55%)`}} />
      <Bokeh seed="hk" opacity={light ? 0.18 : 0.4} />
      <Snow n={55} />
      <Twinkles n={14} seed="hk" maxY={1500} />
      <ShootingStar at={bt(4.5)} y={300} />
      <Fireworks shots={[[220, 520, bt(12) - 26, '#FF6B6B'], [860, 430, bt(12) - 20, '#6EE7A8'], [540, 300, bt(13) - 26, '#FFFFFF', 0.8], [180, 1250, bt(14) - 26, '#8FC8FF', 0.8], [900, 1300, bt(14.5) - 26, '#FF6B6B', 0.8]]} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontSize: size, fontWeight: 800, letterSpacing: -4, lineHeight: 1, color: w.fg, transform: `scale(${s})`, opacity: o, textShadow: light ? 'none' : '0 0 60px rgba(255,255,255,0.18)'}}>
          {idx === 0 ? w.w.slice(0, digits) : w.w}
          {w.dot && <span style={{color: idx === 0 ? '#fff' : P.green}}>.</span>}
        </div>
      </AbsoluteFill>
      <Garland lit={0} />
      <Bauble x={150} y={170} r={40} color="#D7263D" at={bt(4)} string={80} />
      <Bauble x={930} y={170} r={34} color={light ? P.green : '#FFFFFF'} at={bt(6)} string={120} />
      <Bauble x={830} y={120} r={24} color="#D7263D" at={bt(8)} string={50} />
      <Holly x={80} y={1720} s={1.1} rot={-15} at={bt(8)} />
      <Holly x={1000} y={1720} s={1.1} rot={200} at={bt(10)} />
      <div style={{position: 'absolute', left: 70, right: 70, bottom: 140, display: 'flex', gap: 12}}>
        {WORDS.slice(1).map((x, i) => (
          <div key={i} style={{flex: 1, height: 5, borderRadius: 3, background: light ? 'rgba(13,59,114,0.15)' : 'rgba(255,255,255,0.25)', overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${prog(f, bt(x.at), 10) * 100}%`, background: light ? P.ink : '#fff'}} />
          </div>
        ))}
      </div>
    </Base>
  );
};

/* ============ 2. Frases (16 tiempos) ============ */
const PHRASES: {at: number; a: string; b: string; hl?: string}[] = [
  {at: 0, a: 'No todo fue', b: 'color de rosa.', hl: P.red},
  {at: 3, a: 'Hubo días', b: 'en rojo.', hl: P.red},
  {at: 6, a: 'Noches largas', b: 'mirando pantallas.'},
  {at: 9, a: 'Decisiones', b: 'que pesaban.'},
  {at: 12, a: 'Pero nunca', b: 'dejamos de estar.', hl: P.green},
];

export const Frases: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Base bg={BG}>
      <Sparkles seed="fr" />
      <Bokeh seed="fr" />
      <Fireworks shots={[[800, 470, bt(12.5) - 26, '#6EE7A8', 0.8], [280, 400, bt(13.5) - 26, '#FF6B6B', 0.7]]} />
      <Xmas ground />
      <Cam hits={PHRASES.map((p) => bt(p.at))} shakeAmp={5}>
        {PHRASES.map((p, i) => {
          const start = bt(p.at);
          const end = i < PHRASES.length - 1 ? bt(PHRASES[i + 1].at) : 1e9;
          if (f < start - 1 || f > end + 6) return null;
          const a = punch(f, start, 12);
          const b = punch(f, start + 6, 12);
          const hl = prog(f, start + 10, 12);
          const out = prog(f, end - 6, 8);
          return (
            <div key={i} style={{position: 'absolute', left: 70, right: 40, top: 740, opacity: 1 - out, transform: `translateX(${-out * 120}px)`}}>
              <div style={{fontSize: 98, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, transform: `scale(${a})`, transformOrigin: 'left center', opacity: Math.min(1, a)}}>{p.a}</div>
              <div style={{position: 'relative', display: 'inline-block', marginTop: 6, transform: `scale(${b})`, transformOrigin: 'left center', opacity: Math.min(1, b)}}>
                {p.hl && <div style={{position: 'absolute', left: -18, right: -18, top: 14, bottom: 4, background: p.hl, borderRadius: 60, transform: `scaleX(${hl})`, transformOrigin: 'left'}} />}
                <div style={{position: 'relative', fontSize: 98, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, color: p.hl ? '#fff' : P.mint}}>{p.b}</div>
              </div>
            </div>
          );
        })}
      </Cam>
    </Base>
  );
};

/* ============ 3/4. Placas de datos (16 tiempos c/u) ============ */
type Row = {label: string; sub: string; value: number; dec?: number; pre?: string; suf?: string; good?: boolean};
const fmt = (n: number, dec = 0) => n.toLocaleString('es-AR', {minimumFractionDigits: dec, maximumFractionDigits: dec});

const Placa: React.FC<{kicker: string; title: string; rows: Row[]; note: string; stamp: string; caption: string; accent: string}> = ({kicker, title, rows, note, stamp, caption, accent}) => {
  const f = useCurrentFrame();
  const enter = prog(f, 0, 18);
  const stampAt = bt(10.5);
  const st = interpolate(f - stampAt, [0, 6], [2.2, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hits = rows.map((_, i) => bt(2 + i * 2)).concat([stampAt + 6]);
  return (
    <Base bg={BG}>
      {/* patrón de "+" en movimiento */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 60}).map((_, i) => {
          const x = (i % 6) * 200 + 60 + ((f * 0.6) % 200);
          const y = Math.floor(i / 6) * 200 + 40;
          return <text key={i} x={x - 100} y={y} fontSize={40} fontWeight={800} fill="#fff" opacity={0.07}>+</text>;
        })}
      </svg>
      <Cam beatPulse={0.01} hits={hits} shakeAmp={9}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 230, borderRadius: 32, overflow: 'hidden', background: '#fff', color: P.ink, boxShadow: '0 40px 90px rgba(0,10,30,0.45)', transform: `translateY(${(1 - enter) * 500}px) rotate(${(1 - enter) * -6}deg)`}}>
          <div style={{background: accent === P.ink ? `linear-gradient(120deg, ${P.ink}, ${P.marine})` : `linear-gradient(120deg, ${P.teal}, ${P.sea})`, color: '#fff', padding: '52px 56px 46px'}}>
            <div style={{display: 'inline-block', background: P.green, borderRadius: 40, padding: '8px 22px', fontSize: 22, fontWeight: 800, letterSpacing: 3}}>{kicker}</div>
            <div style={{fontSize: 60, fontWeight: 900, letterSpacing: -1, marginTop: 18, lineHeight: 1.05, paddingRight: 160, textTransform: 'uppercase'}}>{title}</div>
          </div>
          <div style={{padding: '8px 56px 40px'}}>
            {rows.map((r, i) => {
              const at = bt(2 + i * 2);
              const t = punch(f, at, 12);
              const c = prog(f, at, bt(1.2));
              return (
                <div key={r.label} style={{borderBottom: i < rows.length - 1 ? '2px solid #E8EEF6' : 'none', padding: '34px 0', display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, t * 1.5), transform: `translateX(${(1 - Math.min(1, t)) * 90}px)`}}>
                  <div style={{flex: 1}}>
                    <div style={{fontSize: 32, fontWeight: 800}}>{r.label}</div>
                    <div style={{fontFamily: BODY, fontSize: 24, color: P.muted, marginTop: 4}}>{r.sub}</div>
                  </div>
                  <div style={{fontSize: 80, fontWeight: 900, letterSpacing: -2, color: r.good ? P.greenDeep : P.ink, whiteSpace: 'nowrap', transform: `scale(${t})`, transformOrigin: 'right center'}}>
                    {r.pre}
                    {fmt(r.value * c, r.dec)}
                    {r.suf && <span style={{fontSize: 42}}>{r.suf}</span>}
                  </div>
                </div>
              );
            })}
            <div style={{fontFamily: BODY, fontSize: 20, lineHeight: 1.45, color: P.muted, marginTop: 10, opacity: prog(f, bt(10), 14)}}>{note}</div>
          </div>
          {/* sello */}
          <div style={{position: 'absolute', right: 40, top: 40, width: 150, height: 150, borderRadius: '50%', border: '6px solid #fff', color: '#fff', display: f >= stampAt ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', transform: `rotate(-14deg) scale(${st})`, fontWeight: 800}}>
            <div style={{fontSize: 42, letterSpacing: -1}}>{stamp}</div>
            <div style={{fontSize: 12, letterSpacing: 1.5}}>SJB SAN LUIS</div><div style={{fontSize: 10, letterSpacing: 1}}>V. MERCEDES</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 60, right: 60, top: 1600, textAlign: 'center', fontFamily: HAND, fontSize: 68, fontWeight: 700, color: accent === P.ink ? '#fff' : P.mint, textShadow: '0 4px 18px rgba(0,0,0,0.25)', transform: `rotate(-3deg) scale(${punch(f, bt(12), 14)})`}}>
          {caption}
        </div>
      </Cam>
      <Xmas baubles={false} />
      <Holly x={48} y={222} s={0.7} rot={-25} at={10} />
      <Confetti at={stampAt} n={60} x={860} y={330} seed={`p${stamp}`} />
    </Base>
  );
};

export const PlacaMercado: React.FC = () => <Placa {...MERCADO} accent={P.ink} />;
export const PlacaNosotros: React.FC = () => <Placa {...NOSOTROS} accent={P.green} />;

/* ============ 5. Aprendimos (16 tiempos) ============ */
export const Aprendimos: React.FC = () => {
  const f = useCurrentFrame();
  const lines: [string, number, string?][] = [
    ['los números', 3],
    ['importan,', 4],
    ['pero las personas', 7],
    ['importan más.', 8, P.green],
  ];
  return (
    <Base bg={BG_NIGHT}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 30% 62%, rgba(76,193,132,${0.22 + 0.08 * Math.sin(f / 20)}) 0%, rgba(76,193,132,0) 55%)`}} />
      <Sparkles seed="ap" color={P.green} n={40} />
      <Twinkles n={20} seed="ap2" />
      <Bokeh seed="ap" opacity={0.3} />
      <ShootingStar at={bt(9)} y={250} />
      <Xmas holly={false} snow={30} />
      <Cam push={0.05}>
        <div style={{position: 'absolute', left: 70, right: 70, top: 600}}>
          <div style={{fontFamily: HAND, fontSize: 80, fontWeight: 700, color: P.mint, opacity: prog(f, bt(0.5), 14)}}>Este año aprendimos algo:</div>
          {lines.map(([t, at, c], i) => {
            const k = punch(f, bt(at), 14);
            return (
              <div key={t} style={{fontSize: 90, fontWeight: 800, letterSpacing: -2, lineHeight: 1.12, marginTop: i === 2 ? 44 : i === 0 ? 30 : 0, color: c ?? '#fff', transform: `scale(${k})`, transformOrigin: 'left center', opacity: Math.min(1, k)}}>
                {t}
              </div>
            );
          })}
        </div>
      </Cam>
    </Base>
  );
};

/* ============ 6. Carta (24 tiempos) ============ */
export const Carta: React.FC = () => {
  const f = useCurrentFrame();
  const top = 600;
  const lh = 98;
  return (
    <Base bg={BG_DEEP}>
      <Sparkles seed="ca" n={20} />
      <Xmas baubles={false} holly={false} snow={40} />
      <Cam push={0.06}>
        <div style={{position: 'absolute', left: 36, right: 36, top: 470, height: 1110, background: '#fff', borderRadius: 28, boxShadow: '0 40px 90px rgba(0,10,30,0.45)'}} />
        <svg width={1080} height={1920} style={{position: 'absolute', clipPath: 'inset(470px 36px 340px 36px round 28px)'}}>
          {Array.from({length: 11}).map((_, i) => (
            <line key={i} x1={0} x2={1080} y1={top + 24 + i * lh} y2={top + 24 + i * lh} stroke="#DCE7F5" strokeWidth={2} />
          ))}
          <line x1={120} x2={120} y1={0} y2={1920} stroke="#F2A9AD" strokeWidth={2} />
        </svg>
        {CARTA.map((line, i) => {
          const t = prog(f, bt(1 + i * 2.4), bt(2.1), (x) => x);
          return (
            <div key={i} style={{position: 'absolute', left: 160, top: top + i * lh - 62, fontFamily: HAND, fontSize: 64, fontWeight: 700, color: P.ink, whiteSpace: 'nowrap', clipPath: `inset(-20px ${(1 - t) * 100}% -20px -10px)`}}>
              {line}
            </div>
          );
        })}
        {/* corazón al final */}
        <div style={{position: 'absolute', left: 160, top: top + CARTA.length * lh + 10, fontSize: 90, color: P.red, transform: `scale(${punch(f, bt(19), 14)})`, transformOrigin: 'left center'}}>♥</div>
      </Cam>
      <Holly x={985} y={500} s={1.15} rot={160} at={bt(1)} />
      <Holly x={95} y={1555} s={0.9} rot={-10} at={bt(2)} />
    </Base>
  );
};

/* ============ 7. Arbolito (16 tiempos) ============ */
const TEAM = [
  {n: 'Nicolás', img: 'nicolas'}, {n: 'Victoria', img: 'victoria'}, {n: 'Fernando', img: 'fernando'}, {n: 'Nabil', img: 'nabil'},
  {n: 'Daniel', img: 'daniel'}, {n: 'César', img: 'cesar'}, {n: 'Federico', img: 'federico'}, {n: 'Josué', img: 'josue'},
];

export const Arbolito: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 540;
  const layers = [
    {y: 1300, w: 820, h: 330, c: P.greenDeep},
    {y: 1100, w: 660, h: 310, c: '#2A9D60'},
    {y: 900, w: 500, h: 280, c: P.green},
    {y: 720, w: 340, h: 240, c: '#62D294'},
  ];
  const triW = (yy: number) => {
    // ancho del árbol a una altura dada (para ubicar adornos y luces adentro)
    for (const l of layers) {
      if (yy <= l.y && yy >= l.y - l.h) return (l.w * (yy - (l.y - l.h))) / l.h;
    }
    return 0;
  };
  const grow = (i: number) => punch(f, bt(i * 0.5), 12);
  const starT = punch(f, bt(2.2), 14);
  // adornos (bolas) dentro del árbol
  const balls: {x: number; y: number; r: number; c: string; at: number}[] = [];
  let bi = 0;
  for (let yy = 600; yy <= 1275; yy += 45) {
    const w = triW(yy) * 0.8;
    const n = Math.max(1, Math.floor(w / 78));
    for (let k = 0; k < n; k++) {
      const u = n === 1 ? 0.5 : k / (n - 1);
      const jitter = (random(`bj${bi}`) - 0.5) * 36;
      balls.push({x: cx - w / 2 + u * w + jitter, y: yy + (random(`bk${bi}`) - 0.5) * 24, r: 10 + random(`br${bi}`) * 8, c: [P.red, '#fff', P.blue, '#C9E8FF', P.red][bi % 5], at: bt(2.5 + (bi % 16) * 0.18)});
      bi++;
    }
  }
  // tiras de luces (guirnaldas con focos que titilan)
  const garlands = [[1270, 0.95], [1180, 0.95], [1060, 0.95], [970, 0.95], [870, 0.95], [790, 0.95], [690, 0.95]] as const;
  return (
    <Base bg={`linear-gradient(180deg, #06121E 0%, #0B3470 55%, #17507E 100%)`}>
      <Twinkles n={26} seed="ar" maxY={700} />
      <Bokeh seed="ar" opacity={0.3} />
      <ShootingStar at={bt(1)} y={180} />
      <ShootingStar at={bt(11)} y={320} />
      <Fireworks shots={[[170, 560, bt(8) - 26, '#FF6B6B', 0.75], [910, 520, bt(8.5) - 26, '#6EE7A8', 0.75], [540, 300, bt(10) - 26, '#FFFFFF', 0.9], [150, 760, bt(12) - 26, '#8FC8FF', 0.7], [930, 740, bt(13) - 26, '#FF6B6B', 0.7], [540, 260, bt(14) - 26, '#6EE7A8', 0.9]]} />
      <Snow />
      <SnowGround y={1830} />
      <Cam beatPulse={0.012} hits={[0, bt(2.2), bt(8)]} shakeAmp={6}>
        <div style={{position: 'absolute', left: 30, right: 30, top: 70, textAlign: 'center', textShadow: '0 6px 30px rgba(0,0,0,0.35)'}}>
          <div style={{fontFamily: HAND, fontSize: 132, fontWeight: 700, lineHeight: 1, transform: `scale(${punch(f, bt(8), 14)})`}}>¡Feliz Navidad</div>
          <div style={{fontFamily: HAND, fontSize: 100, fontWeight: 700, lineHeight: 1.05, color: P.green, transform: `scale(${punch(f, bt(8.5), 14)})`}}>y felices fiestas!</div>
          <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: P.mint, marginTop: 10, opacity: prog(f, bt(9.5), 14)}}>les desea todo el equipo de SJB<br />San Luis y Villa Mercedes</div>
        </div>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <rect x={cx - 36} y={1300} width={72} height={70 * prog(f, 0, 10)} fill="#8B6B4A" rx={6} />
          {layers.map((l, i) => {
            const g = grow(i);
            const h = l.h * g;
            return <polygon key={i} points={`${cx},${l.y - h} ${cx + (l.w / 2) * g},${l.y} ${cx - (l.w / 2) * g},${l.y}`} fill={l.c} />;
          })}
          {garlands.map(([yy, k], gi) => {
            const w = triW(yy) * k;
            const t = prog(f, bt(2 + gi * 0.25), 16);
            const x1 = cx - w / 2, x2 = cx + w / 2;
            const dots = Array.from({length: Math.max(5, Math.round(w / 45))});
            return (
              <g key={gi} opacity={t}>
                <path d={`M${x1},${yy - 30} Q${cx},${yy + 30} ${x2},${yy - 50}`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={4} />
                {dots.map((_, di) => {
                  const u = di / (dots.length - 1);
                  const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2;
                  const py = (1 - u) * (1 - u) * (yy - 30) + 2 * (1 - u) * u * (yy + 30) + u * u * (yy - 50);
                  const on = Math.sin(f / 7 + di * 1.7 + gi) > -0.2;
                  const col = ['#FFFFFF', '#FF8A8F', '#9FD0FF', '#A8F0C6'][(di + gi) % 4];
                  return <circle key={di} cx={px} cy={py} r={on ? 9 : 6} fill={col} opacity={on ? 1 : 0.45} style={{filter: on ? 'drop-shadow(0 0 8px rgba(255,255,255,0.9))' : undefined}} />;
                })}
              </g>
            );
          })}
          {balls.map((b, i) => {
            const t = punch(f, b.at, 10);
            return <circle key={i} cx={b.x} cy={b.y} r={b.r * t} fill={b.c} stroke="rgba(0,0,0,0.08)" strokeWidth={2} />;
          })}
          {/* estrella con destello */}
          <g transform={`translate(${cx},${492}) scale(${starT}) rotate(${(1 - Math.min(1, starT)) * 60})`}>
            {Array.from({length: 8}).map((_, i) => (
              <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 4) * 95} y2={Math.sin((i * Math.PI) / 4) * 95} stroke={P.red} strokeOpacity={0.25 + 0.2 * Math.sin(f / 6 + i)} strokeWidth={5} strokeLinecap="round" />
            ))}
            <polygon points="0,-60 17,-19 60,-19 25,8 38,52 0,26 -38,52 -25,8 -60,-19 -17,-19" fill={P.red} />
          </g>
        </svg>
        {/* fotos: todas iguales, colgando juntas en una guirnalda abajo */}
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <path d="M40,1335 Q540,1405 1040,1335" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} opacity={prog(f, bt(4), 14)} />
        </svg>
        {TEAM.map((m, i) => {
          const u = (i + 0.5) / TEAM.length;
          const x = 40 + u * 1000;
          const yRope = 1335 + 4 * 70 * u * (1 - u);
          const t = punch(f, bt(4.5 + i * 0.35), 12);
          const sway = Math.sin(f / 22 + i) * 3;
          return (
            <div key={m.n} style={{position: 'absolute', left: x - 56, top: yRope, width: 112, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `rotate(${sway}deg) scale(${t})`, transformOrigin: 'top center'}}>
              <div style={{width: 3, height: 22, background: '#fff', opacity: 0.6}} />
              <div style={{width: 12, height: 10, background: '#C8D3E2', borderRadius: 3}} />
              <div style={{width: 104, height: 104, borderRadius: '50%', overflow: 'hidden', border: `5px solid ${[P.red, P.green, P.blue][i % 3]}`, boxShadow: '0 0 18px rgba(255,255,255,0.35)', background: '#fff'}}>
                <Img src={staticFile(`team/${m.img}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.22)'}} />
              </div>
              <div style={{marginTop: 6, fontSize: 21, fontWeight: 800, color: P.ink, background: '#fff', borderRadius: 14, padding: '2px 10px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)'}}>{m.n}</div>
            </div>
          );
        })}
        {/* deseos */}
        {WISHES.map((w, i) => {
          const left = i % 2 === 0;
          const t = punch(f, bt(6 + i * 0.6), 12);
          return (
            <div key={w} style={{position: 'absolute', [left ? 'left' : 'right']: 36, top: 560 + Math.floor(i / 2) * 150 + (left ? 0 : 60), fontFamily: HAND, fontSize: 42, fontWeight: 700, color: left ? P.green : P.mint, transform: `scale(${t}) rotate(${left ? -5 : 5}deg)`, maxWidth: 175, lineHeight: 1, textAlign: left ? 'left' : 'right'}}>
              {w}
            </div>
          );
        })}
        {/* regalos del mercado */}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
          {GIFTS.map((g, i) => {
            const st = [
              {w: 150, h: 104, box: '#D7263D', ribbon: '#FFFFFF'},
              {w: 140, h: 136, box: '#1C62BE', ribbon: '#FF6B6B'},
              {w: 158, h: 92, box: '#2FA866', ribbon: '#FFFFFF'},
              {w: 140, h: 122, box: '#FFFFFF', ribbon: '#D7263D'},
              {w: 150, h: 108, box: '#276F75', ribbon: '#B9F0CF'},
            ][i];
            return <Gift key={g} {...st} label={g} at={bt(1.5 + i * 0.3)} />;
          })}
        </div>
      </Cam>
      <Confetti at={bt(8)} n={90} x={540} y={420} seed="tree" />
    </Base>
  );
};

/* ============ 8. 2027 (16 tiempos + cola) ============ */
export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const flipAt = bt(8);
  const flip = prog(f, flipAt, 12);
  const lines: [string, number, string?][] = [
    ['que el 2027 venga', 2],
    ['lleno de salud', 3],
    ['y bendiciones.', 4, P.green],
  ];
  return (
    <Base bg={BG}>
      <Sparkles seed="ci" n={34} />
      <Bokeh seed="ci" />
      <Fireworks shots={[[200, 820, bt(8) - 26, '#FF6B6B', 0.9], [880, 780, bt(8) - 22, '#6EE7A8', 0.9], [540, 700, bt(9) - 26, '#FFFFFF', 1.1], [160, 1350, bt(10) - 26, '#8FC8FF', 0.8], [920, 1380, bt(10.5) - 26, '#FF6B6B', 0.8], [300, 260, bt(12) - 26, '#6EE7A8', 0.8], [800, 240, bt(12.5) - 26, '#FFFFFF', 0.8], [540, 780, bt(14) - 26, '#FF6B6B', 1.1], [200, 700, bt(15) - 26, '#6EE7A8', 0.9], [880, 650, bt(15.5) - 26, '#8FC8FF', 0.9]]} />
      <Xmas ground />
      <Cam beatPulse={0.012} hits={[flipAt, bt(12)]} shakeAmp={18}>
        <div style={{position: 'absolute', left: 70, right: 70, top: 300}}>
          <div style={{fontFamily: HAND, fontSize: 84, fontWeight: 700, color: P.mint, opacity: prog(f, bt(0.3), 12)}}>Y para lo que viene…</div>
          {lines.map(([t, at, c]) => {
            const k = punch(f, bt(at), 12);
            return (
              <div key={t} style={{fontSize: 80, fontWeight: 900, letterSpacing: -2, lineHeight: 1.1, color: c ?? '#fff', textTransform: 'uppercase', textShadow: '0 6px 24px rgba(0,0,0,0.25)', transform: `scale(${k})`, transformOrigin: 'left center', opacity: Math.min(1, k)}}>
                {t}
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 930, textAlign: 'center', transform: `scale(${punch(f, bt(6), 14)})`}}>
          <div style={{display: 'inline-flex', fontSize: 290, fontWeight: 900, letterSpacing: -10, lineHeight: 1, color: '#fff', textShadow: '0 0 60px rgba(255,255,255,0.35)'}}>
            <span>202</span>
            <span style={{position: 'relative', display: 'inline-block', width: '0.6em', height: '1em', overflow: 'hidden'}}>
              <span style={{position: 'absolute', left: 0, top: `${-flip * 100}%`}}>6</span>
              <span style={{position: 'absolute', left: 0, top: `${(1 - flip) * 100}%`, color: P.green}}>7</span>
            </span>
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${punch(f, bt(10), 14)})`}}>
          <Logo width={340} color="#fff" />
          <div style={{marginTop: 26, background: P.green, color: '#fff', boxShadow: '0 10px 30px rgba(76,193,132,0.45)', fontSize: 30, fontWeight: 800, letterSpacing: 2, padding: '14px 34px', borderRadius: 40}}>
            ¡POR UN GRAN 2027!
          </div>
          <div style={{marginTop: 18, fontSize: 24, fontWeight: 700, letterSpacing: 4, color: 'rgba(255,255,255,0.8)'}}>SEDES SAN LUIS · VILLA MERCEDES</div>
        </div>
      </Cam>
      <Confetti at={flipAt} n={170} x={540} y={1060} seed="fin" />
      <Confetti at={bt(12)} n={120} x={540} y={-40} seed="fin2" />
    </Base>
  );
};
