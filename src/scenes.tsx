import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {fmt, Kicker, p, Rise, Scene, Source} from './ui';
import {RIESGO, SJB, SP500, SP500_DRAWDOWN} from './data';

/* ---------------- 1. Intro ---------------- */
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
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
export const Sp500: React.FC = () => {
  const f = useCurrentFrame();
  const X0 = 190, X1 = 990, Y0 = 600, Y1 = 1280;
  const lo = 6400, hi = 7800;
  const x = (i: number) => X0 + (i / (SP500.length - 1)) * (X1 - X0);
  const y = (v: number) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0);
  const d = SP500.map((q, i) => `${i ? 'L' : 'M'}${x(i)},${y(q.v)}`).join(' ');
  const draw = p(f, 40, 150);
  const iMin = 2, iMax = 7;
  const seen = (i: number) => draw >= i / (SP500.length - 1) - 0.001;
  return (
    <Scene bg={C.white}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 190}}>
        <Kicker at={2} color={C.green}>MERCADO GLOBAL</Kicker>
        <Rise at={10} style={{fontSize: 84, fontWeight: 700, color: C.ink, marginTop: 30}}>S&amp;P 500 en 2026</Rise>
        <Rise at={18} style={{fontSize: 34, color: C.gray, marginTop: 8}}>Cierre de cada mes, en puntos</Rise>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[6400, 6800, 7200, 7600].map((g, i) => (
          <g key={g} opacity={p(f, 20 + i * 3, 20)}>
            <line x1={X0} x2={X1} y1={y(g)} y2={y(g)} stroke={C.rule} strokeWidth={2} />
            <text x={X0 - 22} y={y(g) + 9} textAnchor="end" fontSize={26} fill={C.light}>{fmt(g)}</text>
          </g>
        ))}
        {SP500.map((q, i) => (
          <text key={q.m} x={x(i)} y={Y1 + 52} textAnchor="middle" fontSize={24} fill={C.light} opacity={p(f, 24 + i, 16)}>
            {q.m}
          </text>
        ))}
        <path d={d} fill="none" stroke={C.blue} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        {SP500.map((q, i) => (seen(i) ? <circle key={i} cx={x(i)} cy={y(q.v)} r={i === iMin || i === iMax ? 12 : 7} fill={i === iMin ? C.gray : C.blue} stroke="#fff" strokeWidth={4} /> : null))}
        {seen(iMin) && (
          <g opacity={p(f, 40 + 150 * (iMin / 10), 18)}>
            <text x={x(iMin) + 30} y={y(SP500[iMin].v) - 4} textAnchor="start" fontSize={30} fontWeight={700} fill={C.ink}>{fmt(SP500[iMin].v)}</text>
            <text x={x(iMin) + 30} y={y(SP500[iMin].v) + 28} textAnchor="start" fontSize={24} fill={C.gray}>mínimo · marzo</text>
          </g>
        )}
        {seen(iMax) && (
          <g opacity={p(f, 40 + 150 * (iMax / 10), 18)}>
            <text x={x(iMax)} y={y(SP500[iMax].v) - 62} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.blue}>{fmt(SP500[iMax].v)}</text>
            <text x={x(iMax)} y={y(SP500[iMax].v) - 30} textAnchor="middle" fontSize={24} fill={C.gray}>máximo · agosto</text>
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1450, display: 'flex', borderTop: `2px solid ${C.rule}`}}>
        {[
          {t: 'Caída máxima en el año', v: SP500_DRAWDOWN, c: C.ink, at: 200},
          {t: 'Variación al 15 de diciembre', v: '+0,7%', c: C.blue, at: 215},
        ].map((s) => (
          <Rise key={s.t} at={s.at} style={{flex: 1, paddingTop: 34}}>
            <div style={{fontSize: 26, color: C.gray}}>{s.t}</div>
            <div style={{fontSize: 96, fontWeight: 700, color: s.c, marginTop: 4}}>{s.v}</div>
          </Rise>
        ))}
      </div>
      <Source at={225}>
        Fuente: historyofmarket.com y macrotrends.net. Rendimientos pasados no garantizan rendimientos futuros.
      </Source>
    </Scene>
  );
};

/* ---------------- 4. Riesgo país ---------------- */
export const Riesgo: React.FC = () => {
  const f = useCurrentFrame();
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
  const f = useCurrentFrame();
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
  const f = useCurrentFrame();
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

