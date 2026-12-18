// Datos editables. Fuentes al pie de cada escena.
// S&P 500: cierre 2025, cierres de fin de mes 2026 y último dato (17/12).
// Fuentes: historyofmarket.com, macrotrends.net, portfolio-terminal.com (consultadas el 18/12/2026).
export const SP500 = [
  {m: "'25", v: 6845.5},
  {m: 'E', v: 6939.03},
  {m: 'F', v: 6878.88},
  {m: 'M', v: 6528.52},
  {m: 'A', v: 7209.01},
  {m: 'M', v: 7580.06},
  {m: 'J', v: 7499.36},
  {m: 'J', v: 7489.72},
  {m: 'A', v: 7686.14},
  {m: 'S', v: 7651.54},
  {m: 'O', v: 7580.07},
  {m: 'N', v: 7344.73},
  {m: '17D', v: 7196.6},
];
export const SP500_MIN = 3; // marzo
export const SP500_RECORD = {v: 7818.93, date: '6 de octubre'};
export const SP500_YTD = '+5,1%';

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
