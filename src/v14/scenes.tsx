import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Logo} from '../logo';
import {Base, beats, BEAT, HAND, In, K, prog, SANS} from './kit';
import {CARTA, MERCADO, NOSOTROS, TEAM, WISHES, GIFTS} from './content';

/* ============ 1. Hook: "2026. Un año que no dio respiro." (16 tiempos) ============ */
const WORDS: {w: string; at: number; bg: string; fg: string; accent?: string; size: number}[] = [
  {w: '2026', at: 0, bg: K.cream, fg: K.ink, accent: K.green, size: 300},
  {w: 'UN', at: 4, bg: K.ink, fg: K.cream, size: 300},
  {w: 'AÑO', at: 6, bg: K.cream, fg: K.ink, size: 300},
  {w: 'QUE', at: 8, bg: K.green, fg: K.ink, size: 300},
  {w: 'NO DIO', at: 10, bg: K.cream, fg: K.ink, size: 230},
  {w: 'RESPIRO', at: 12, bg: K.ink, fg: K.cream, accent: K.green, size: 200},
];

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const idx = WORDS.reduce((a, w, i) => (f >= beats(w.at) ? i : a), 0);
  const w = WORDS[idx];
  const lf = f - beats(w.at);
  const s = interpolate(lf, [0, 7], [1.1, 1], {extrapolateRight: 'clamp'});
  const o = interpolate(lf, [0, 3], [0, 1], {extrapolateRight: 'clamp'});
  const dark = w.bg === K.ink;
  // "2026." escribe sus dígitos uno por uno en los primeros 4 tiempos
  const digits = idx === 0 ? Math.min(4, Math.floor(lf / (BEAT * 0.75)) + 1) : 4;
  return (
    <Base bg={w.bg} dark={dark} header={false} grain={0.08}>
      <AbsoluteFill style={{justifyContent: 'center', paddingLeft: 80}}>
        <div style={{fontSize: w.size, fontWeight: 800, letterSpacing: -8, lineHeight: 0.95, color: w.fg, transform: `scale(${s})`, transformOrigin: 'left center', opacity: o}}>
          {idx === 0 ? w.w.slice(0, digits) : w.w}
          {w.accent && <span style={{color: w.accent}}>.</span>}
        </div>
      </AbsoluteFill>
      {/* barra de progreso de las palabras, como en la v11 */}
      <div style={{position: 'absolute', left: 80, right: 80, bottom: 150, display: 'flex', gap: 12}}>
        {WORDS.slice(1).map((x, i) => (
          <div key={i} style={{flex: 1, height: 5, borderRadius: 3, background: dark ? 'rgba(246,241,231,0.25)' : 'rgba(2,46,104,0.15)'}}>
            <div style={{height: '100%', borderRadius: 3, width: f >= beats(x.at) ? '100%' : '0%', background: dark ? K.cream : K.ink}} />
          </div>
        ))}
      </div>
    </Base>
  );
};

/* ============ 2. Frases (16 tiempos) ============ */
const PHRASES: {at: number; a: string; b: React.ReactNode}[] = [
  {at: 0, a: 'No todo fue', b: <span style={{color: K.red}}>color de rosa.</span>},
  {at: 3, a: 'Hubo días', b: <>en <span style={{color: K.red}}>rojo.</span></>},
  {at: 6, a: 'Noches largas', b: 'mirando pantallas.'},
  {at: 9, a: 'Decisiones', b: 'que pesaban.'},
  {at: 12, a: 'Pero nunca', b: <span style={{color: K.greenDeep}}>dejamos de estar.</span>},
];

export const Frases: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Base>
      {PHRASES.map((p, i) => {
        const start = beats(p.at);
        const end = i < PHRASES.length - 1 ? beats(PHRASES[i + 1].at) : 1e9;
        const tin = prog(f, start, 16);
        const tout = prog(f, end - 8, 10);
        if (f < start - 1 || f > end + 4) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 80, right: 60, top: 760, opacity: tin * (1 - tout), transform: `translateY(${(1 - tin) * 40 - tout * 40}px)`}}>
            <div style={{fontSize: 104, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2}}>{p.a}</div>
            <div style={{fontSize: 104, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2}}>{p.b}</div>
          </div>
        );
      })}
      <In at={beats(12.5)} style={{position: 'absolute', left: 84, top: 1080, fontFamily: HAND, fontSize: 64, fontWeight: 600, color: K.greenDeep, transform: 'rotate(-3deg)'}}>
        ni un solo día.
      </In>
    </Base>
  );
};

/* ============ 3/4. Placas de datos (16 tiempos cada una) ============ */
type Row = {label: string; sub: string; value: number; dec?: number; pre?: string; suf?: string; good?: boolean};

const fmt = (n: number, dec = 0) => n.toLocaleString('es-AR', {minimumFractionDigits: dec, maximumFractionDigits: dec});

const Placa: React.FC<{kicker: string; title: string; rows: Row[]; note: string; stamp: string; caption: string}> = ({kicker, title, rows, note, stamp, caption}) => {
  const f = useCurrentFrame();
  const card = prog(f, 0, 20);
  const stampT = prog(f, beats(11), 8, (x) => x);
  const stampS = interpolate(stampT, [0, 1], [1.6, 1]);
  return (
    <Base>
      <div
        style={{
          position: 'absolute', left: 70, right: 70, top: 250, background: K.paper, borderRadius: 28,
          border: `2px solid ${K.line}`, boxShadow: '0 30px 60px rgba(60,45,20,0.10), 0 4px 10px rgba(60,45,20,0.06)',
          padding: '64px 60px 50px', opacity: card, transform: `translateY(${(1 - card) * 60}px)`,
        }}
      >
        <div style={{fontSize: 24, fontWeight: 700, letterSpacing: 5, color: K.greenDeep}}>{kicker}</div>
        <div style={{fontSize: 68, fontWeight: 800, letterSpacing: -1.5, marginTop: 14, lineHeight: 1.08, paddingRight: 170}}>{title}</div>
        <div style={{marginTop: 34}}>
          {rows.map((r, i) => {
            const at = beats(2 + i * 2);
            const t = prog(f, at, 14);
            const c = prog(f, at, beats(1.5));
            return (
              <div key={r.label} style={{borderTop: `2px dashed ${K.line}`, padding: '36px 0', display: 'flex', alignItems: 'center', gap: 24, opacity: t, transform: `translateX(${(1 - t) * 40}px)`}}>
                <div style={{flex: 1}}>
                  <div style={{fontSize: 36, fontWeight: 700, color: K.ink}}>{r.label}</div>
                  <div style={{fontSize: 25, color: K.muted, marginTop: 4}}>{r.sub}</div>
                </div>
                <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -2, color: r.good ? K.greenDeep : K.ink, whiteSpace: 'nowrap'}}>
                  {r.pre}
                  {fmt(r.value * c, r.dec)}
                  {r.suf && <span style={{fontSize: 40, fontWeight: 700}}>{r.suf}</span>}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{borderTop: `2px solid ${K.line}`, paddingTop: 24, fontSize: 21, lineHeight: 1.45, color: K.muted, opacity: prog(f, beats(10), 16)}}>{note}</div>
        {/* sello */}
        <div
          style={{
            position: 'absolute', right: 46, top: 40, width: 150, height: 150, borderRadius: '50%', border: `5px solid ${K.green}`,
            color: K.green, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
            transform: `rotate(-12deg) scale(${stampS})`, opacity: stampT * 0.9, fontWeight: 800,
          }}
        >
          <div style={{fontSize: 40, letterSpacing: -1}}>{stamp}</div>
          <div style={{fontSize: 12, letterSpacing: 1.5}}>SJB SAN LUIS</div>
        </div>
      </div>
      <In at={beats(12)} style={{position: 'absolute', left: 90, right: 90, top: 1560, fontFamily: HAND, fontSize: 66, fontWeight: 600, color: K.greenDeep, transform: 'rotate(-2deg)', textAlign: 'center'}}>
        {caption}
      </In>
    </Base>
  );
};

export const PlacaMercado: React.FC = () => <Placa {...MERCADO} />;
export const PlacaNosotros: React.FC = () => <Placa {...NOSOTROS} />;

/* ============ 5. "Este año aprendimos algo" (16 tiempos) — única escena azul ============ */
export const Aprendimos: React.FC = () => (
  <Base bg={K.ink} dark>
    <div style={{position: 'absolute', left: 80, right: 80, top: 640}}>
      <In at={beats(0.5)} style={{fontFamily: HAND, fontSize: 70, fontWeight: 600, color: K.green}}>Este año aprendimos algo:</In>
      <In at={beats(3)} style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, marginTop: 40}}>los números</In>
      <In at={beats(4)} style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1}}>importan,</In>
      <In at={beats(7)} style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, marginTop: 40}}>pero las personas</In>
      <In at={beats(8)} style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, color: K.green}}>importan más.</In>
    </div>
  </Base>
);

/* ============ 6. Carta (24 tiempos) ============ */
export const Carta: React.FC = () => {
  const f = useCurrentFrame();
  const top = 620;
  const lh = 96;
  return (
    <Base bg={K.paper} grain={0.05}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 18}).map((_, i) => (
          <line key={i} x1={0} x2={1080} y1={top + 22 + i * lh} y2={top + 22 + i * lh} stroke="#D9E3EE" strokeWidth={2} />
        ))}
        <line x1={120} x2={120} y1={0} y2={1920} stroke="#E9A7A9" strokeWidth={2} />
      </svg>
      {CARTA.map((line, i) => {
        const at = beats(1 + i * 2.4);
        const t = prog(f, at, beats(2.2), (x) => x);
        return (
          <div key={i} style={{position: 'absolute', left: 160, top: top + i * lh - 60, fontFamily: HAND, fontSize: 76, fontWeight: 600, color: K.ink, whiteSpace: 'nowrap', clipPath: `inset(-20px ${(1 - t) * 100}% -20px -10px)`}}>
            {line}
          </div>
        );
      })}
    </Base>
  );
};

/* ============ 7. Arbolito + Feliz Navidad (16 tiempos) ============ */
export const Arbolito: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 540;
  const layers = [
    {y: 1350, w: 660, h: 330, c: K.greenDeep},
    {y: 1130, w: 540, h: 300, c: K.greenMid},
    {y: 930, w: 420, h: 270, c: K.green},
    {y: 750, w: 290, h: 230, c: '#5CCF8F'},
  ];
  const grow = (i: number) => prog(f, beats(i * 0.5), 18);
  const starT = prog(f, beats(2.2), 12);
  // Nombres: chicos, en etiquetas colgando (sin fotos)
  const slots: [number, number][] = [
    [540, 830], [480, 1000], [605, 1010], [420, 1170], [540, 1195], [660, 1165], [460, 1275], [625, 1285],
  ];
  return (
    <Base>
      <div style={{position: 'absolute', left: 60, right: 60, top: 170, textAlign: 'center'}}>
        <In at={beats(6)} style={{fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05}}>¡Feliz Navidad</In>
        <In at={beats(6.6)} style={{fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05}}>y felices fiestas!</In>
        <In at={beats(8)} style={{fontFamily: HAND, fontSize: 58, fontWeight: 600, color: K.greenDeep, marginTop: 10}}>les desea todo el equipo de SJB San Luis</In>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={cx - 34} y={1350} width={68} height={70 * prog(f, 0, 12)} fill="#8B6B4A" />
        {layers.map((l, i) => {
          const g = grow(i);
          const h = l.h * g;
          return <polygon key={i} points={`${cx},${l.y - h} ${cx + (l.w / 2) * g},${l.y} ${cx - (l.w / 2) * g},${l.y}`} fill={l.c} />;
        })}
        {/* guirnalda */}
        {[[330, 1300, 750, 1215], [380, 1090, 700, 1025], [430, 900, 650, 855]].map(([x1, y1, x2, y2], i) => {
          const t = prog(f, beats(2.5 + i * 0.5), 20);
          return (
            <path key={i} d={`M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + 60} ${x2},${y2}`} fill="none" stroke={K.cream} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} opacity={0.85} />
          );
        })}
        <g transform={`translate(${cx},${500}) scale(${starT}) rotate(${(1 - starT) * 40})`}>
          <polygon points="0,-58 16,-18 58,-18 24,8 37,50 0,25 -37,50 -24,8 -58,-18 -16,-18" fill={K.red} />
        </g>
      </svg>
      {TEAM.map((name, i) => {
        const [x, y] = slots[i];
        const t = prog(f, beats(3.5 + i * 0.4), 10);
        return (
          <div key={name} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, 0) scale(${0.6 + 0.4 * t})`, opacity: t, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{width: 22, height: 22, borderRadius: '50%', background: i % 3 === 0 ? K.red : K.cream, border: `3px solid ${K.cream}`}} />
            <div style={{marginTop: 4, background: K.paper, color: K.ink, fontSize: 22, fontWeight: 700, padding: '3px 12px', borderRadius: 20, boxShadow: '0 2px 6px rgba(0,0,0,0.12)'}}>{name}</div>
          </div>
        );
      })}
      {WISHES.map((w, i) => {
        const left = i % 2 === 0;
        const t = prog(f, beats(5 + i * 0.7), 16);
        return (
          <div key={w} style={{position: 'absolute', [left ? 'left' : 'right']: 46, top: 640 + Math.floor(i / 2) * 175 + (left ? 0 : 60), fontFamily: HAND, fontSize: 44, fontWeight: 600, color: left ? K.greenDeep : K.inkSoft, opacity: t, transform: `translateY(${(1 - t) * 20}px) rotate(${left ? -4 : 4}deg)`, maxWidth: 190, lineHeight: 1, textAlign: left ? 'left' : 'right'}}>
            {w}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 60, right: 60, top: 1480, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        {GIFTS.map((g, i) => {
          const t = prog(f, beats(1.5 + i * 0.35), 14);
          const colors = [K.red, K.ink, K.green, K.paper, K.greenDeep];
          const ribbon = [K.cream, K.green, K.ink, K.red, K.cream];
          const h = [110, 140, 100, 130, 115][i];
          return (
            <div key={g} style={{width: 168, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t, transform: `translateY(${(1 - t) * 50}px)`}}>
              <div style={{fontSize: 22, fontWeight: 800, color: K.ink, marginBottom: 8, whiteSpace: 'nowrap'}}>
                <span style={{color: K.greenDeep}}>▲ </span>
                {g}
              </div>
              <div style={{width: 150, height: h, background: colors[i], borderRadius: 10, position: 'relative', border: i === 3 ? `2px solid ${K.line}` : 'none', boxShadow: '0 8px 16px rgba(60,45,20,0.12)'}}>
                <div style={{position: 'absolute', left: 63, width: 24, top: 0, bottom: 0, background: ribbon[i]}} />
                <div style={{position: 'absolute', top: 26, height: 20, left: 0, right: 0, background: ribbon[i]}} />
              </div>
            </div>
          );
        })}
      </div>
    </Base>
  );
};

/* ============ 8. 2027 + logo (16 tiempos + cola) ============ */
export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const flip = prog(f, beats(8), 14);
  const logo = prog(f, beats(10), 20);
  return (
    <Base>
      <div style={{position: 'absolute', left: 80, right: 80, top: 330}}>
        <In at={beats(0.3)} style={{fontFamily: HAND, fontSize: 70, fontWeight: 600, color: K.greenDeep}}>Y para lo que viene…</In>
        <In at={beats(2)} style={{fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, marginTop: 24}}>que el 2027 venga</In>
        <In at={beats(3)} style={{fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1}}>lleno de salud</In>
        <In at={beats(4)} style={{fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1, color: K.greenDeep}}>y bendiciones.</In>
      </div>
      {/* 2026 -> 2027 */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', opacity: prog(f, beats(6), 14)}}>
        <div style={{display: 'inline-flex', fontSize: 280, fontWeight: 800, letterSpacing: -10, lineHeight: 1}}>
          <span>202</span>
          <span style={{position: 'relative', display: 'inline-block', width: '0.6em', height: '1em', overflow: 'hidden'}}>
            <span style={{position: 'absolute', left: 0, top: `${-flip * 100}%`}}>6</span>
            <span style={{position: 'absolute', left: 0, top: `${(1 - flip) * 100}%`, color: K.green}}>7</span>
          </span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: logo, transform: `translateY(${(1 - logo) * 30}px)`}}>
        <Logo width={330} color={K.ink} />
        <div style={{marginTop: 24, background: K.ink, color: K.cream, fontSize: 26, fontWeight: 700, letterSpacing: 3, padding: '12px 30px', borderRadius: 40}}>
          SEDE SAN LUIS · ¡POR UN GRAN 2027!
        </div>
      </div>
    </Base>
  );
};

