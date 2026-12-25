// El campus: la entrada principal de la universidad. Suelo en y = 884.
// Se ve entero en el patio y, a menor tamaño, en las ventanas, el amanecer y las escenas de Inicio.
// estudiantes de fondo: nunca los protagonistas, para que nadie salga dos veces
const otro = (n, ropa, pantalon, mas = {}) => ({ ...GENTE[n], ropa, pantalon, silla: 0, ...mas })
Object.assign(GENTE, {
  e1: otro('vale', '#3f9a86', '#35548c', { tipo: 'largo' }),
  e2: otro('teo', '#d98a4a', '#46406e', { piel: '#b87a50' }),
  e3: otro('noa', '#7a66c0', '#3c4a80', { tipo: 'bob' }),
  e4: otro('luis', '#d8cbb8', '#42506e', { gafas: 0, piel: '#7d4b32' }),
  e5: otro('iris', '#4a86b8', '#54476f', { tipo: 'mono', pelo: '#1d1620', piel: '#b9774f' }),
  e6: otro('luis', '#b8485e', '#35548c', { piel: '#c98d63' }),
})
const letrero = (x, y, t, txt, k = '#fff3d6', som = '#3a2550') => {
  c.save()
  c.letterSpacing = '4px'
  letra(txt, x + t * 0.05, y + t * 0.07, t, { c: som })
  letra(txt, x, y, t, { c: k })
  c.restore()
}
// escudo universitario: libro abierto
const emblema = (x, y, s, k = '#2f7f96') =>
  con(
    () => {
      const p = 'M-50,-56H50V6Q50,46 0,66Q-50,46 -50,6Z'
      F(p, lg(0, -56, 0, 66, k, mez2(k, -0.35)))
      R(p, '#fbe3bc', 9)
      F('M0,-18Q-18,-32 -34,-24V14Q-16,8 0,22Q16,8 34,14V-24Q18,-32 0,-18Z', '#fff3d6')
      R('M0,-18V20', k, 5)
    },
    { x, y, s },
  )
const TONOS = ['#c8506a', '#2f9aa0', '#e0a03a', '#6f55b8', '#4a9a6c', '#e8d8b8']
// ventana de un aula con su pizarra, de la biblioteca con sus estantes o a oscuras
const interior = (x, y, w2, h, tipo, sem = 1) => {
  c.save()
  const q = caja(x, y, w2, h, 2)
  c.clip(q)
  const r = rnd(sem + 11)
  if (tipo == 'no') F(q, lg(0, y, 0, y + h, '#5a5794', '#7d5c92'))
  else {
    F(q, lg(0, y, 0, y + h, '#ffeab4', '#f3b272'))
    if (tipo == 'libros') {
      for (let j = 0; j < 2; j++) {
        const Y = y + h * (0.1 + j * 0.45),
          al = h * 0.34
        let X = x + 6
        while (X < x + w2 - 8) {
          const b = 6 + r() * 7,
            z = al * (0.65 + r() * 0.35)
          if (r() > 0.14)
            F(caja(X, Y + al - z, b, z, 1), ['#a5344a', '#2a7f8f', '#6a4a8f', '#c9803a', '#33507f'][(r() * 5) | 0])
          X += b + 1.5
        }
        F(caja(x, Y + al, w2, 5, 0), '#8a5444')
      }
    } else if (tipo == 'aula') {
      F(caja(x + w2 * 0.2, y + h * 0.16, w2 * 0.6, h * 0.42, 2), '#8a5444')
      F(caja(x + w2 * 0.2 + 4, y + h * 0.16 + 4, w2 * 0.6 - 8, h * 0.42 - 8, 1), '#2a6e60')
      R(
        `M${x + w2 * 0.28},${y + h * 0.3}h${w2 * 0.26}M${x + w2 * 0.28},${y + h * 0.41}h${w2 * 0.16}`,
        'rgba(255,255,255,.75)',
        3,
      )
      const n = Math.max(2, Math.round(w2 / 42))
      for (let i = 0; i < n; i++) {
        const X = x + ((i + 0.5) * w2) / n
        F(circ(X, y + h * 0.78, h * 0.085), '#33203c')
        F(caja(X - h * 0.13, y + h * 0.86, h * 0.26, h * 0.3, h * 0.1), TONOS[(r() * 5) | 0])
      }
    }
  }
  F(`M${x + w2 * 0.12},${y}h${w2 * 0.14}l${-h * 0.5},${h}h${-w2 * 0.14}Z`, 'rgba(255,255,255,.16)')
  c.restore()
}
const alumno = (n, x, y, s, o = {}) => {
  const { m = '#c8506a', ...z } = o
  F(circ(x, y, 95 * s, 16 * s), 'rgba(25,15,45,.35)')
  if (m) {
    F(caja(x - 112 * s, y - 590 * s, 224 * s, 250 * s, 60 * s), mez2(m, -0.15))
    F(caja(x - 136 * s, y - 470 * s, 272 * s, 110 * s, 40 * s), mez2(m, -0.35))
  }
  per(n, x, y - 738 * s, s, {
    pie: 1,
    pose: 'abajo',
    boca: 'r',
    som: 0.2,
    luz: [x < 960 ? 1 : -1, '255,190,110', 0.5],
    ...z,
  })
}
const palmera = (x, y, s, sem = 1) =>
  con(
    () => {
      const g = lg(-14, 0, 14, 0, '#b88a72', '#6e4656')
      F('M-15,0C-8,-120 -4,-260 4,-392H20C16,-260 12,-120 17,0Z', g)
      for (let i = 1; i < 11; i++) R(`M${-12 + i * 1.6},${-i * 35}q12,7 ${24 - i * 0.7},0`, 'rgba(60,30,50,.35)', 3)
      for (const [a, l, k] of [
        [-168, 150, 0],
        [-12, 150, 0],
        [-205, 138, 1],
        [25, 138, 1],
        [-140, 158, 1],
        [-40, 158, 1],
        [-112, 140, 0],
        [-68, 140, 0],
        [-225, 105, 0],
        [45, 105, 0],
      ])
        con(
          () => {
            F(
              `M0,0Q${l * 0.5},-46 ${l},22Q${l * 0.55},-4 0,14Z`,
              lg(0, 0, l, 0, k ? '#3f9a74' : '#2f7d68', k ? '#79bf86' : '#4a9f7c'),
            )
            R(`M4,2Q${l * 0.5},-30 ${l * 0.92},14`, 'rgba(20,60,50,.35)', 3)
          },
          { x: 12, y: -394, r: (a * PI) / 180 },
        )
      F(circ(4, -384, 11), '#a5683f')
      F(circ(24, -382, 11), '#8a5434')
    },
    { x, y, s },
  )
const seto = (x, y, w2) => {
  const q = F(caja(x, y - 40, w2, 44, [20, 20, 4, 4]), lg(0, y - 40, 0, y, '#5fae7c', '#28625a'))
  mancha(q, 0.5)
}
const sombraCaja = (x, y, w2, h) => F(caja(x, y, w2, h, 0), 'rgba(40,22,60,.28)')
// bloque moderno: losas claras y ventanas corridas
const bloque = (x, y, w2, pisos, alto, tipo, o = {}) => {
  const H2 = pisos * alto,
    top = y - H2,
    n = o.n || Math.round(w2 / 130)
  F(caja(x, top, w2, H2, 0), lg(x, 0, x + w2, 0, o.c1 || '#e9d6d0', o.c2 || '#b9929f'))
  for (let j = 0; j < pisos; j++) {
    const Y = top + j * alto + 24,
      hh = alto - 34
    if (o.pb && j == pisos - 1) continue
    for (let i = 0; i < n; i++) {
      const X = x + 18 + (i * (w2 - 36)) / n,
        ww = (w2 - 36) / n
      const t = typeof tipo == 'function' ? tipo(i, j) : tipo
      interior(X + 3, Y, ww - 6, hh, t, i * 7 + j * 3 + (o.sem || 0))
      F(caja(X - 3, Y, 6, hh, 0), o.m || '#4a3f74')
    }
    F(caja(x + w2 - 21, Y, 6, hh, 0), o.m || '#4a3f74')
    F(caja(x - 12, top + (j + 1) * alto - 8, w2 + 24, 16, 2), o.l || '#fbeee0')
    sombraCaja(x, top + (j + 1) * alto + 8, w2, 9)
  }
  F(caja(x - 18, top - 10, w2 + 36, 24, 3), o.l || '#fbeee0')
  sombraCaja(x, top + 14, w2, 10)
}
const facultades = () => {
  // facultades a los lados de la avenida
  bloque(-60, 850, 500, 3, 112, (i, j) => ((i + j * 2) % 5 == 3 ? 'no' : 'aula'), {
    c1: '#d8a591',
    c2: '#9f6a80',
    n: 4,
  })
  bloque(1480, 850, 500, 3, 112, 'libros', { c1: '#a9c9cf', c2: '#6485a4', n: 4, m: '#3a5a80' })
}
const rectorado = () => {
  // edificio principal al fondo
  bloque(640, 800, 640, 3, 98, (i, j) => ((i * 3 + j) % 7 == 5 ? 'no' : 'aula'), { n: 6, c1: '#f3dcc0', c2: '#c79a94' })
  F(caja(880, 470, 160, 330, 0), lg(880, 0, 1040, 0, '#fbeee0', '#d3a8a0'))
  emblema(960, 560, 0.9)
  F(caja(905, 660, 110, 140, 0), '#5a3a5c')
  F(caja(913, 668, 45, 132, 0), '#fff0c4')
  F(caja(962, 668, 45, 132, 0), '#fff0c4')
  F('M540,796H1380V890H540Z', '#5c9a70')
  F('M890,798H1030L1330,884H590Z', '#e6c0a2')
  for (const [x, y, s] of [
    [830, 812, 0.6],
    [1090, 812, 0.6],
    [720, 846, 0.84],
    [1200, 846, 0.84],
  ])
    palmera(x, y, s)
}
const portal = () => {
  // portal
  for (const x of [420, 1360]) {
    F(caja(x, 300, 140, 584, 0), lg(x, 0, x + 140, 0, '#fbe6c8', '#c4958c'))
    F(caja(x + 26, 420, 88, 300, 4), x < 900 ? '#2f7f96' : '#a8455a')
    emblema(x + 70, 500, 0.62, x < 900 ? '#246f80' : '#8a3449')
    for (let i = 0; i < 4; i++) F(caja(x + 44, 580 + i * 28, i == 3 ? 34 : 52, 8, 3), 'rgba(255,240,210,.75)')
    F(caja(x - 14, 850, 168, 34, 2), '#8f6474')
  }
  const v = caja(360, 214, 1200, 136, 6)
  somb(() => F(v, '#000'), 26, 12)
  F(v, lg(0, 214, 0, 350, '#a8455a', '#7c2f4c'))
  mancha(v, 0.4)
  F(caja(346, 202, 1228, 18, 3), '#fbeee0')
  F(caja(346, 344, 1228, 16, 3), '#fbeee0')
  letrero(960, 284, 104, 'UNIVERSIDAD', '#fff3d6', '#4a1a38')
}
const verja = () => {
  // verja
  for (const [a, b] of [
    [-300, 420],
    [1500, 2220],
  ]) {
    F(caja(a, 846, b - a, 38, 0), lg(0, 846, 0, 884, '#e6c0a2', '#a57a80'))
    for (let x = a + 12; x < b; x += 30) R(`M${x},846V752`, '#3a2550', 6)
    R(`M${a},770H${b}`, '#3a2550', 7)
  }
}
const campusEntero = () => {
  facultades()
  rectorado()
  portal()
  verja()
}
const jardin = () => {
  const g = caja(-300, 884, W + 600, 600, 0)
  F(g, lg(0, 884, 0, 1100, '#6cb87a', '#2f7560'))
  mancha(g, 0.6, 2)
  const q = new Path2D('M560,884H1360L1660,1400H260Z')
  F(q, lg(0, 884, 0, 1100, '#e6c0a2', '#8f6474'))
  mancha(q, 0.35, 2)
}
const frente = () => {
  jardin()
  palmera(250, 905, 1.42)
  palmera(1690, 905, 1.42)
  palmera(20, 915, 1.6)
  palmera(1910, 915, 1.6)
  seto(-300, 902, 660)
  seto(1560, 902, 660)
}
const estudiantes = () => {
  alumno('e1', 640, 930, 0.21, { m: '#e0a03a', mira: 0.8 })
  alumno('e2', 735, 936, 0.21, { m: '#2f9aa0', mira: -0.5, pose: 'altoD' })
  alumno('e3', 1170, 930, 0.21, { m: '#6f55b8', mira: 0.6 })
  alumno('e4', 1265, 936, 0.21, { m: '#c8506a', mira: -0.8 })
  alumno('e5', 890, 872, 0.13, { m: '#c8506a' })
  alumno('e6', 1035, 868, 0.13, { m: '#2f9aa0' })
}
const nubes = (l) => {
  for (const [x, y, s] of l)
    con(
      () => {
        for (const [a, b, r] of [
          [-92, 8, 44],
          [-34, -22, 60],
          [38, -14, 54],
          [98, 12, 38],
        ])
          F(circ(a, b, r), '#f3f9fe')
        F(caja(-136, 6, 272, 46, 23), '#f3f9fe')
      },
      { x, y, s },
    )
}
const cieloDia = () => {
  const q = TODO()
  F(q, lg(0, 0, 0, 900, '#2f78d0', '#5fa8e8', '#a9d8f4', '#eaf5ee'))
  mancha(q, 0.2, 3)
  // a los lados: el centro es para las palabras
  nubes([
    [130, 185, 0.8],
    [1790, 165, 0.85],
  ])
}
const atardecer = () => {
  const q = TODO()
  F(q, lg(0, 0, 0, 900, '#2b3a86', '#7d5b9e', '#f29a78', '#ffd08e'))
  mancha(q, 0.35, 3)
  for (const [x, y, k] of [
    [300, 190, 1],
    [1240, 150, 0.8],
    [1790, 260, 1.1],
  ])
    F(circ(x, y, 150 * k, 13 * k), 'rgba(255,214,190,.35)')
}
// siempre en el mismo instante: el fondo se dibuja una vez por tramo y no puede cambiar de un tramo a otro
const quieto = (fn) => {
  const antes = T
  T = 1.6
  fn()
  T = antes
}
const entrada = (tarde) => {
  if (tarde) atardecer()
  else cieloDia()
  campusEntero()
  frente()
  quieto(estudiantes)
}
// el campus visto por una ventana, ya dentro de la universidad: el edificio principal si es ancha,
// las facultades si es estrecha y, con portal, también la entrada
const vistaCampus = (x, y, w2, h, conPortal) => {
  const s = h / 800
  con(
    () => {
      cieloDia()
      if (conPortal) campusEntero()
      else {
        facultades()
        rectorado()
      }
      frente()
    },
    { x: x + w2 / 2 - (w2 < h ? 170 : 960) * s, y: y + h - 950 * s, s },
  )
}
