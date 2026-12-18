import React from 'react';
import {C} from './theme';
import {interpolate, useVideoConfig} from 'remotion';
import {fmt, Kicker, p, Rise, Scene, Source, useF} from './ui';
import {RIESGO, SJB, SP500, SP500_MIN, SP500_RECORD, SP500_YTD} from './data';

/* ---------------- 1. Intro ---------------- */
export const Intro: React.FC = () => {
  const f = useF();
  // Línea verde con la forma real del S&P 500 2026, como firma visual.
  const W = 1080;
  const vals = SP500.map((d) => d.v);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * W, 1790 - ((v - lo) / (hi - lo)) * 240]);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  const draw = p(f, 8, 110);
  const big = p(f, 95, 30);
  return (
    <Scene bg={`linear-gradient(170deg, ${C.blue} 0%, #0F5BD6 100%)`} fadeIn={1} fadeOut={14}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 13}).map((_, i) => (
          <line key={i} x1={0} x2={1080} y1={180 + i * 130} y2={180 + i * 130} stroke="#fff" strokeOpacity={0.07} strokeWidth={2} />
        ))}
        <path d={`${d} L1080,1920 L0,1920 Z`} fill="#0B4FC0" opacity={0.35 * draw} />
        <path d={d} fill="none" stroke={C.green} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      </svg>
      <div style={{position: 'absolute', left: 90, top: 300, color: '#fff'}}>
        <Rise at={14} style={{fontSize: 200, fontWeight: 800, letterSpacing: -4, lineHeight: 1}}>SJB</Rise>
        <Rise at={24} style={{fontSize: 52, fontWeight: 300, marginTop: 6}}>Finanzas Expertas</Rise>
        <Rise at={34} style={{fontSize: 26, fontWeight: 700, letterSpacing: 6, marginTop: 26, color: C.green}}>SEDE SAN LUIS</Rise>
      </div>
      <div style={{position: 'absolute', left: 80, top: 860, color: '#fff', opacity: big, transform: `translateY(${(1 - big) * 40}px)`}}>
        <div style={{fontSize: 330, fontWeight: 800, letterSpacing: -12, lineHeight: 1}}>2026</div>
        <div style={{width: 520 * p(f, 112, 30), height: 8, background: C.green, marginTop: 10}} />
        <Rise at={125} style={{fontSize: 54, fontWeight: 400, marginTop: 34}}>
          Un año, en números.
        </Rise>
      </div>
    </Scene>
  );
};

/* ---------------- 2. Título ---------------- */
export const Title: React.FC = () => (
  <Scene bg={C.paper}>
    <div style={{position: 'absolute', left: 90, right: 90, top: 720}}>
      <Kicker at={4} color={C.blue}>MERCADOS 2026</Kicker>
      <Rise at={12} style={{fontSize: 96, fontWeight: 700, color: C.ink, lineHeight: 1.12, marginTop: 40}}>
        Un año que pidió
      </Rise>
      <Rise at={22} style={{fontSize: 96, fontWeight: 700, color: C.blue, lineHeight: 1.12}}>
        cabeza fría.
      </Rise>
    </div>
  </Scene>
);

/* ---------------- 3. S&P 500 ---------------- */
export const Sp500: React.FC<{wipe?: boolean}> = ({wipe}) => {
  const f = useF();
  const X0 = 190, X1 = 990, Y0 = 640, Y1 = 1260;
  const lo = 6400, hi = 7800;
  const n = SP500.length - 1;
  const x = (i: number) => X0 + (i / n) * (X1 - X0);
  const y = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const d = SP500.map((q, i) => `${i ? 'L' : 'M'}${x(i)},${y(q.v)}`).join(' ');
  const draw = p(f, 34, 130);
  const seen = (i: number) => draw >= i / n - 0.001;
  const at = (i: number) => 34 + 130 * (i / n);
  const base = y(SP500[0].v);
  const last = SP500[n];
  return (
    <Scene bg={C.white} fadeOut={wipe ? 0 : 10}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 180}}>
        <Kicker at={2} color={C.green}>MERCADO GLOBAL</Kicker>
        <Rise at={10} style={{fontSize: 84, fontWeight: 700, color: C.ink, marginTop: 30}}>S&amp;P 500 en 2026</Rise>
        <Rise at={18} style={{fontSize: 34, color: C.gray, marginTop: 8}}>Cierre de cada mes, en puntos</Rise>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[6400, 6800, 7200, 7600].map((g, i) => (
          <g key={g} opacity={p(f, 16 + i * 3, 20)}>
            <line x1={X0} x2={X1} y1={y(g)} y2={y(g)} stroke={C.rule} strokeWidth={2} />
            <text x={X0 - 22} y={y(g) + 9} textAnchor="end" fontSize={26} fill={C.light}>{fmt(g)}</text>
          </g>
        ))}
        <g opacity={p(f, 26, 16)}>
          <line x1={X0} x2={X1} y1={base} y2={base} stroke={C.light} strokeWidth={2} strokeDasharray="8 10" />
          <text x={X1} y={base - 14} textAnchor="end" fontSize={22} fill={C.light}>así arrancamos el año</text>
        </g>
        {SP500.map((q, i) => (
          <text key={i} x={x(i)} y={Y1 + 52} textAnchor="middle" fontSize={24} fill={C.light} opacity={p(f, 20 + i, 16)}>
            {q.m}
          </text>
        ))}
        <path d={d} fill="none" stroke={C.blue} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        {SP500.map((q, i) => (seen(i) ? <circle key={i} cx={x(i)} cy={y(q.v)} r={i === SP500_MIN || i === n ? 12 : 7} fill={i === SP500_MIN ? C.gray : C.blue} stroke="#fff" strokeWidth={4} /> : null))}
        {seen(SP500_MIN) && (
          <g opacity={p(f, at(SP500_MIN), 18)}>
            <text x={x(SP500_MIN) + 30} y={y(SP500[SP500_MIN].v) - 4} fontSize={30} fontWeight={700} fill={C.ink}>{fmt(SP500[SP500_MIN].v)}</text>
            <text x={x(SP500_MIN) + 30} y={y(SP500[SP500_MIN].v) + 28} fontSize={24} fill={C.gray}>el piso · marzo</text>
          </g>
        )}
        {seen(n) && (
          <g opacity={p(f, at(n), 18)}>
            <text x={x(n)} y={y(last.v) + 56} textAnchor="end" fontSize={30} fontWeight={700} fill={C.blue}>{fmt(last.v)}</text>
            <text x={x(n)} y={y(last.v) + 88} textAnchor="end" fontSize={24} fill={C.gray}>17 de diciembre</text>
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1400, display: 'flex', borderTop: `2px solid ${C.rule}`}}>
        {[
          {t: `Récord histórico · ${SP500_RECORD.date}`, v: fmt(SP500_RECORD.v), c: C.ink, at: 168},
          {t: 'En el año, al 17 de diciembre', v: SP500_YTD, c: C.blue, at: 180},
        ].map((s) => (
          <Rise key={s.t} at={s.at} style={{flex: 1, paddingTop: 30}}>
            <div style={{fontSize: 26, color: C.gray}}>{s.t}</div>
            <div style={{fontSize: 92, fontWeight: 700, color: s.c, marginTop: 2}}>{s.v}</div>
          </Rise>
        ))}
      </div>
      <Rise at={198} style={{position: 'absolute', left: 80, right: 80, top: 1640, fontSize: 50, fontWeight: 600, color: C.ink}}>
        Cayó, se levantó <span style={{color: C.green}}>y cerró arriba.</span>
      </Rise>
      <Source at={205}>
        Cierres mensuales y dato al 17/12. Fuentes: historyofmarket.com, macrotrends.net, portfolio-terminal.com. Rendimientos pasados no garantizan rendimientos futuros.
      </Source>
      {wipe && <Wipe band="#F29B09" to="#083C74" />}
    </Scene>
  );
};

// Cortina de color que sube, igual a las transiciones de la v11.
export const Wipe: React.FC<{band: string; to: string; frames?: number}> = ({band, to, frames = 7}) => {
  const f = useF();
  const {durationInFrames, fps} = useVideoConfig();
  const end = (durationInFrames * 30) / fps;
  const u = interpolate(f, [end - frames, end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (u <= 0) return null;
  const H = 1920;
  const top = H * (1 - u * 1.45);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: top + H * 0.45, height: H, background: to}} />
      <div style={{position: 'absolute', left: 0, right: 0, top, height: H * 0.45, background: band}} />
    </>
  );
};

/* ---------------- 4. Riesgo país ---------------- */
export const Riesgo: React.FC = () => {
  const f = useF();
  const X0 = 170, X1 = 990, Y0 = 620, Y1 = 1300;
  const lo = 300, hi = 1200;
  const x = (d: number) => X0 + (d / 365) * (X1 - X0);
  const y = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const path = (arr: typeof RIESGO) => arr.map((q, i) => `${i ? 'L' : 'M'}${x(q.x)},${y(q.v)}`).join(' ');
  const a = p(f, 40, 50); // tramo ene→jul (sin datos intermedios: punteado)
  const b = p(f, 90, 100);
  const PINK = '#FF0060';
  const months = 'EFMAMJJASOND'.split('');
  const mark = (i: number, color: string, above: boolean, at: number) => {
    const q = RIESGO[i];
    const o = p(f, at, 16);
    return (
      <g opacity={o}>
        <circle cx={x(q.x)} cy={y(q.v)} r={12} fill={color} stroke={C.navy} strokeWidth={4} />
        <text x={x(q.x)} y={y(q.v) + (above ? -54 : 62)} textAnchor={i === 0 ? 'start' : i === RIESGO.length - 1 ? 'end' : 'middle'} fontSize={34} fontWeight={700} fill={color}>
          {q.label}
        </text>
        <text x={x(q.x)} y={y(q.v) + (above ? -22 : 96)} textAnchor={i === 0 ? 'start' : i === RIESGO.length - 1 ? 'end' : 'middle'} fontSize={23} fill="#fff" fillOpacity={0.7}>
          {q.note}
        </text>
      </g>
    );
  };
  return (
    <Scene bg={C.navy}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 190}}>
        <Kicker at={2} color={C.green}>ARGENTINA</Kicker>
        <Rise at={10} style={{fontSize: 80, fontWeight: 700, color: '#fff', marginTop: 30, lineHeight: 1.12}}>
          No todo fue<br />
          <span style={{color: PINK}}>color de rosa.</span>
        </Rise>
        <Rise at={20} style={{fontSize: 34, color: '#fff', opacity: 0.65, marginTop: 10}}>Riesgo país, en puntos básicos</Rise>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[400, 700, 1000].map((g) => (
          <g key={g} opacity={p(f, 24, 20)}>
            <line x1={X0} x2={X1} y1={y(g)} y2={y(g)} stroke="#fff" strokeOpacity={0.14} strokeWidth={2} />
            <text x={X0 - 22} y={y(g) + 9} textAnchor="end" fontSize={26} fill="#fff" fillOpacity={0.45}>{fmt(g)}</text>
          </g>
        ))}
        {months.map((m, i) => (
          <text key={i} x={x(i * 30.4 + 15)} y={Y1 + 56} textAnchor="middle" fontSize={24} fill="#fff" fillOpacity={0.45 * p(f, 26, 16)}>{m}</text>
        ))}
        <path d={path(RIESGO.slice(0, 2))} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" opacity={0.75} pathLength={1} style={{clipPath: `inset(0 ${(1 - a) * 100}% 0 0)`}} />
        <path d={path(RIESGO.slice(1))} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - b} />
        {mark(0, '#fff', true, 34)}
        {mark(1, C.green, false, 86)}
        {mark(5, PINK, true, 170)}
        {mark(6, '#fff', false, 190)}
      </svg>
      <Rise at={205} style={{position: 'absolute', left: 80, right: 80, top: 1480, fontSize: 52, fontWeight: 600, color: '#fff', lineHeight: 1.25}}>
        La volatilidad se atraviesa
        <br />
        <span style={{color: C.green}}>con estrategia.</span>
      </Rise>
      <Source at={215} color="rgba(255,255,255,0.45)">
        Fuentes: Rava/Perfil, iProfesional, Chequeado e Infobae. El tramo punteado une hitos sin datos intermedios.
      </Source>
    </Scene>
  );
};

/* ---------------- 5. SJB en números ---------------- */
export const Numeros: React.FC = () => {
  const f = useF();
  return (
    <Scene bg={C.white}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 200}}>
        <Kicker at={2} color={C.blue}>SJB EN 2026</Kicker>
        <Rise at={10} style={{fontSize: 80, fontWeight: 700, color: C.ink, marginTop: 30, lineHeight: 1.12}}>
          Lo que construimos
          <br />
          con ustedes.
        </Rise>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 640}}>
        {SJB.map((s, i) => {
          const at = 34 + i * 28;
          const t = p(f, at, 46);
          return (
            <div key={s.label} style={{borderTop: `2px solid ${C.rule}`, padding: '30px 0 34px', display: 'flex', alignItems: 'baseline', gap: 36, opacity: p(f, at, 14)}}>
              <div style={{width: 330, fontSize: 132, fontWeight: 800, color: i % 2 ? C.green : C.blue, letterSpacing: -3, lineHeight: 1}}>
                {s.pre}
                {fmt(Math.round(s.n * t))}
              </div>
              <Rise at={at + 8} style={{fontSize: 36, color: C.gray, lineHeight: 1.25, flex: 1}}>{s.label}</Rise>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------------- 6. Gracias ---------------- */
export const Gracias: React.FC = () => {
  const lines = [
    {t: 'Gracias a cada cliente', c: '#fff'},
    {t: 'que nos confió', c: '#fff'},
    {t: 'sus decisiones.', c: '#fff'},
    {t: 'Y a un equipo que', c: C.green},
    {t: 'estuvo todos los días.', c: C.green},
  ];
  return (
    <Scene bg={C.blue}>
      <div style={{position: 'absolute', left: 90, right: 90, top: 640}}>
        {lines.map((l, i) => (
          <Rise key={l.t} at={8 + i * 14 + (i > 2 ? 18 : 0)} style={{fontSize: 76, fontWeight: 700, color: l.c, lineHeight: 1.18}}>
            {l.t}
          </Rise>
        ))}
        <Rise at={110} style={{fontSize: 28, fontWeight: 700, letterSpacing: 5, color: '#fff', opacity: 0.75, marginTop: 70}}>
          EQUIPO SJB · SEDE SAN LUIS
        </Rise>
      </div>
    </Scene>
  );
};

/* ---------------- 7. Navidad y cierre ---------------- */
export const Cierre: React.FC = () => {
  const f = useF();
  const rows = 9;
  const cx = 540;
  const baseY = 1060;
  const bars = Array.from({length: rows}).map((_, i) => ({w: 600 - i * 62, y: baseY - i * 54}));
  const ornaments = [
    [0, -0.32], [1, 0.28], [2, -0.12], [3, 0.36], [4, -0.3], [5, 0.1], [6, -0.18], [7, 0.22],
  ];
  const starT = p(f, 8 + rows * 7 + 10, 20);
  return (
    <Scene bg={C.navy} fadeOut={20}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={cx - 28} y={baseY + 40} width={56} height={60 * p(f, 4, 16)} fill="#fff" opacity={0.35} />
        {bars.map((b, i) => {
          const t = p(f, 8 + i * 7, 26);
          return <rect key={i} x={cx - (b.w * t) / 2} y={b.y} width={b.w * t} height={38} rx={4} fill={C.green} opacity={0.75 + (i / rows) * 0.25} />;
        })}
        {ornaments.map(([r, k], i) => {
          const b = bars[r];
          const o = p(f, 80 + i * 4, 12);
          return <circle key={i} cx={cx + b.w * k} cy={b.y + 19} r={9 * o} fill={i % 2 ? '#fff' : C.blue} />;
        })}
        <g transform={`translate(${cx}, ${baseY - rows * 54 - 20}) scale(${starT})`}>
          <polygon points="0,-46 13,-14 46,-14 19,7 29,40 0,20 -29,40 -19,7 -46,-14 -13,-14" fill="#fff" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', color: '#fff'}}>
        <Rise at={100} style={{fontSize: 110, fontWeight: 700, letterSpacing: -2}}>Felices fiestas</Rise>
        <Rise at={116} style={{fontSize: 58, fontWeight: 600, color: C.green, marginTop: 6}}>y que 2027 rinda.</Rise>
      </div>
      <Rise at={150} style={{position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center', color: '#fff'}}>
        <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -1}}>
          SJB <span style={{fontWeight: 300}}>Finanzas Expertas</span>
        </div>
        <div style={{fontSize: 28, opacity: 0.7, marginTop: 10, letterSpacing: 2}}>sjb.com.ar</div>
      </Rise>
    </Scene>
  );
};


/* ---------- Riesgo país (versión híbrida: frases de la v11 + gráfico v12) ---------- */
const LINES: {at: number; node: React.ReactNode}[] = [
  {at: 0, node: <>No todo fue<br /><span style={{color: '#FF5A6E'}}>color de rosa.</span></>},
  {at: 50, node: <>Hubo días<br />en <span style={{color: '#FF5A6E'}}>rojo.</span></>},
  {at: 95, node: <>Noches largas<br />mirando pantallas.</>},
  {at: 140, node: <>Decisiones<br />que pesaban.</>},
  {at: 185, node: <>Pero nunca<br /><span style={{color: C.green}}>dejamos de estar.</span></>},
];

export const RiesgoV11: React.FC = () => {
  const f = useF();
  const X0 = 170, X1 = 990, Y0 = 720, Y1 = 1520;
  const lo = 300, hi = 1200;
  const x = (d: number) => X0 + (d / 365) * (X1 - X0);
  const y = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const path = (arr: typeof RIESGO) => arr.map((q, i) => `${i ? 'L' : 'M'}${x(q.x)},${y(q.v)}`).join(' ');
  const a = p(f, 24, 40);
  const b = p(f, 64, 110);
  const PINK = '#FF5A6E';
  const months = 'EFMAMJJASOND'.split('');
  const mark = (i: number, color: string, above: boolean, at: number) => {
    const q = RIESGO[i];
    const anchor = i === 0 ? 'start' : i === RIESGO.length - 1 ? 'end' : 'middle';
    return (
      <g opacity={p(f, at, 14)}>
        <circle cx={x(q.x)} cy={y(q.v)} r={12} fill={color} stroke={C.navy} strokeWidth={4} />
        <text x={x(q.x)} y={y(q.v) + (above ? -54 : 62)} textAnchor={anchor} fontSize={34} fontWeight={700} fill={color}>{q.label}</text>
        <text x={x(q.x)} y={y(q.v) + (above ? -22 : 96)} textAnchor={anchor} fontSize={23} fill="#fff" fillOpacity={0.7}>{q.note}</text>
      </g>
    );
  };
  return (
    <Scene bg={C.navy} fadeIn={1} fadeOut={8}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 170}}>
        <Kicker at={2} color={C.green}>RIESGO PAÍS 2026 · PUNTOS BÁSICOS</Kicker>
        <div style={{position: 'relative', height: 220, marginTop: 34}}>
          {LINES.map((l, i) => {
            const next = LINES[i + 1]?.at ?? 1e9;
            const o = Math.min(p(f, l.at + 4, 14), 1 - p(f, next - 6, 8));
            const t = p(f, l.at + 4, 18);
            return (
              <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${(1 - t) * 24}px)`, fontSize: 80, fontWeight: 700, color: '#fff', lineHeight: 1.12}}>
                {l.node}
              </div>
            );
          })}
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[400, 700, 1000].map((g) => (
          <g key={g} opacity={p(f, 14, 20)}>
            <line x1={X0} x2={X1} y1={y(g)} y2={y(g)} stroke="#fff" strokeOpacity={0.14} strokeWidth={2} />
            <text x={X0 - 22} y={y(g) + 9} textAnchor="end" fontSize={26} fill="#fff" fillOpacity={0.45}>{fmt(g)}</text>
          </g>
        ))}
        {months.map((m, i) => (
          <text key={i} x={x(i * 30.4 + 15)} y={Y1 + 56} textAnchor="middle" fontSize={24} fill="#fff" fillOpacity={0.45 * p(f, 16, 16)}>{m}</text>
        ))}
        <path d={path(RIESGO.slice(0, 2))} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" opacity={0.75} style={{clipPath: `inset(0 ${(1 - a) * 100}% 0 0)`}} />
        <path d={path(RIESGO.slice(1))} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - b} />
        {mark(0, '#fff', true, 22)}
        {mark(1, C.green, false, 62)}
        {mark(5, PINK, true, 150)}
        {mark(6, '#fff', false, 168)}
      </svg>
      <Source at={180} color="rgba(255,255,255,0.45)">
        Fuentes: Rava/Perfil, iProfesional, Chequeado e Infobae. El tramo punteado une hitos sin datos intermedios.
      </Source>
    </Scene>
  );
};
