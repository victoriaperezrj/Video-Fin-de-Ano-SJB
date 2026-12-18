// Datos editables. Fuentes al pie de cada escena.
// S&P 500: cierres de fin de mes 2026 (historyofmarket.com / macrotrends.net).
export const SP500 = [
  {m: 'Ene', v: 6939.03},
  {m: 'Feb', v: 6878.88},
  {m: 'Mar', v: 6528.52},
  {m: 'Abr', v: 7209.01},
  {m: 'May', v: 7580.06},
  {m: 'Jun', v: 7499.36},
  {m: 'Jul', v: 7489.72},
  {m: 'Ago', v: 7686.14},
  {m: 'Sep', v: 7651.54},
  {m: 'Oct', v: 7580.07},
  {m: 'Nov', v: 7344.73},
];
export const SP500_DRAWDOWN = '−11,8%';

// Riesgo país (pb). Hitos reportados por Rava/Perfil, iProfesional, Chequeado, Infobae.
// x = día del año (0..365)
export const RIESGO = [
  {x: 4, v: 553, label: '553', note: '5 ene'},
  {x: 191, v: 402, label: '402', note: '10 jul · mínimo en 8 años'},
  {x: 243, v: 512, label: '', note: ''},
  {x: 273, v: 607, label: '', note: ''},
  {x: 304, v: 787, label: '', note: ''},
  {x: 328, v: 1100, label: '+1.000', note: 'fines de nov'},
  {x: 351, v: 816, label: '816', note: '17 dic'},
];

export const SJB = [
  {n: 600, pre: '+', label: 'cuentas que confían en nosotros'},
  {n: 40, pre: '+', label: 'PyMEs acompañadas'},
  {n: 20, pre: '+', label: 'años de trayectoria'},
  {n: 2, pre: '', label: 'sedes: San Juan y San Luis'},
];
