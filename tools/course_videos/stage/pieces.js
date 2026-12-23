// Imágenes de las actividades: un dibujo por pieza, con los personajes y lugares de los videos.
// La clave es curso/actividad-pieza. Cada dibujo cuenta lo que dice su tarjeta, sin delatar si es la respuesta correcta.
const g = (n, x, y, s, o) => per(n, x, y, s, o)
const foto = (x, y, s, o = {}) =>
  con(
    () => {
      const q = caja(-190, -140, 380, 280, 18)
      somb(() => F(q, '#000'))
      F(q, '#fff6e2')
      const z = caja(-170, -120, 340, 220, 10)
      c.save()
      c.clip(z)
      F(z, lg(0, -120, 0, 100, '#6a86d8', '#f2a27c'))
      F(circ(0, 130, 300, 70), '#3f8a68')
      for (const [i, k] of [
        [-1, '#e39a27'],
        [1, '#c8506a'],
        [0, '#28a6a8'],
      ]) {
        F(circ(i * 88, -18, 34), ['#a5673f', '#7d4b32', '#c08a5c'][i + 1])
        F(`M${i * 88 - 36},-20A36,36 0 0 1 ${i * 88 + 36},-20Q${i * 88},-34 ${i * 88 - 36},-20Z`, '#1d1620')
        F(caja(i * 88 - 48, 22, 96, 120, 36), k)
        R(`M${i * 88 - 10},-6q10,10 20,0`, '#4a1c18', 5)
      }
      c.restore()
      o.fn && o.fn()
    },
    { x, y, s, r: o.r || 0, a: o.a ?? 1 },
  )
const flecha = (x0, y0, x1, y1, k = '#ffd27a', w = 26) => {
  const a = Math.atan2(y1 - y0, x1 - x0)
  R(`M${x0},${y0}L${x1 - cos(a) * 30},${y1 - sin(a) * 30}`, k, w)
  con(() => F('M34,0L-34,-48V48Z', k), { x: x1, y: y1, r: a })
}
const disco = (x, y, r, i, k, o = {}) => {
  if (o.luz) luz(x, y, r * 2, o.luz, 0.5)
  somb(() => F(circ(x, y, r), '#000'), 22, 10)
  const q = F(circ(x, y, r), lg(0, y - r, 0, y + r, mez2(k, 0.14), mez2(k, -0.3)))
  mancha(q, 0.3)
  R(circ(x, y, r), 'rgba(255,255,255,.3)', 5)
  ic(i, x, y, r / 68, o.ki || '#fff', k)
}
const foquito = (x, y, s) =>
  con(
    () => {
      luz(0, 0, 330, '255,200,110', 0.8)
      F(circ(0, 0, 92), rg(0, -10, 100, '#fff3cf', '#ffc85e'))
      F('M-50,72H50L36,118H-36Z', '#ffc85e')
      F(caja(-36, 114, 72, 44, 10), '#5a6596')
      R('M-30,20L-14,-18L0,16L14,-18L30,20', '#b4602c', 9)
    },
    { x, y, s },
  )
const papel = (x, y, s, i, k, o = {}) =>
  hoja(x, y, s, {
    n: 0,
    w: 320,
    h: 400,
    ...o,
    fn: () => {
      ic(i, 0, -70, 1.7, k, '#fff6e2')
      for (const j of [0, 1]) R(`M-100,${70 + j * 52}H${j ? 40 : 100}`, '#8a7a92', 14)
    },
  })
// mensajes sin texto: [lado, color, icono]
const chat = (x, y, s, l, o = {}) =>
  telf(
    x,
    y,
    s,
    () =>
      l.forEach(([d, k, i], j) => {
        const Y = -120 + j * 82
        F(caja(d < 0 ? -84 : -34, Y - 33, 118, 66, [22, 22, d < 0 ? 22 : 5, d < 0 ? 5 : 22]), k)
        ic(i, d < 0 ? -25 : 25, Y, 0.48, '#fff', k)
      }),
    o,
  )
const casilla = (x, y, w2, h, i, k, on) => {
  F(caja(x - w2 / 2, y - h / 2, w2, h, 22), 'rgba(255,255,255,.13)')
  ic(i, x - w2 / 2 + 70, y, 0.95, '#ffe2b0', '#2b3a86')
  R(`M${x - w2 / 2 + 150},${y}h${w2 - 320}`, 'rgba(255,255,255,.55)', 16)
  F(circ(x + w2 / 2 - 70, y, 42), k)
  if (on) ic(on, x + w2 / 2 - 70, y, 0.72, '#fff', k)
}
const tablero = (x, y, s, filas) =>
  con(
    () => {
      const h = filas.length * 180 + 60,
        q = caja(-310, -h / 2, 620, h, 34)
      somb(() => F(q, '#000'))
      F(q, lg(0, -h / 2, 0, h / 2, '#2b3a86', '#1d2450'))
      filas.forEach(([i, k, on], j) => casilla(0, -h / 2 + 120 + j * 180, 540, 150, i, k, on))
    },
    { x, y, s },
  )
const direccion = (y, a, b, c2, k = '#e0405f') => {
  F(caja(-210, y - 34, 420, 68, 34), '#f4eee2')
  const t = 38,
    w1 = mide(a, 700, t),
    w2 = mide(b, 700, t),
    w3 = mide(c2, 700, t),
    x = -(w1 + w2 + w3) / 2
  letra(a, x, y + 2, t, { al: 'left', c: '#2a2350' })
  letra(b, x + w1, y + 2, t, { al: 'left', c: k })
  letra(c2, x + w1 + w2, y + 2, t, { al: 'left', c: '#2a2350' })
}
const boton = (y, k = '#e0405f', w2 = 210) => {
  F(caja(-w2 / 2, y - 32, w2, 64, 32), k)
  R(`M${-w2 / 2 + 50},${y}h${w2 - 100}`, '#fff', 11)
}
const cursor = (x, y, s = 1) =>
  con(
    () => {
      const q = 'M0,0V74L20,56L34,88L50,80L36,50H62Z'
      F(q, '#fff')
      R(q, '#1c1430', 6)
    },
    { x, y, s },
  )
const codigo = (x, y, s, k = '#7a4ac0') =>
  hoja(x, y, s, {
    n: 0,
    w: 280,
    h: 380,
    fn: () => [0, 1, 2, 3].forEach((i) => R(`M-90,${-120 + i * 80}h64m36,0h64`, k, 20)),
  })
const micro = (x, y, s) =>
  con(
    () => {
      R('M0,0V260', '#8f97b8', 20)
      F(caja(-90, 250, 180, 26, 13), '#5a6596')
      F(caja(-46, -150, 92, 170, 46), lg(-46, 0, 46, 0, '#e6eaf6', '#8f97b8'))
      R('M-40,-100H40M-40,-70H40M-40,-40H40', 'rgba(30,30,70,.3)', 8)
    },
    { x, y, s },
  )
const nube = (x, y, s, i, k = '#7a4ac0') =>
  con(
    () => {
      for (const [a, b, r] of [
        [-90, 10, 74],
        [0, -40, 98],
        [94, 8, 78],
        [10, 40, 90],
      ])
        F(circ(a, b, r), '#fff6e6')
      F(circ(-120, 130, 24), '#fff6e6')
      F(circ(-160, 180, 13), '#fff6e6')
      ic(i, 0, 0, 1.35, k, '#fff6e6')
    },
    { x, y, s },
  )
const cara = (n, k, o = {}) => {
  L.lejos(k)
  luz(960, 400, 700, '255,190,110', 0.35)
  g(n, 960, 440, 2.5, { pose: 'abajo', boca: 's', baja: 0, ...o })
}
const gente3 = (l, y, s, o) => l.forEach(([n, x]) => g(n, x, y, s, { boca: 's', ...o }))
// Los cuatro faroles de «El camino»: HomeWelcome.tsx coloca encima los números de cada parte
const FAROLES = [
  [860, 985, 1.05],
  [1420, 985, 0.95],
  [1050, 890, 0.75],
  [1470, 850, 0.62],
]
// La universidad de las escenas de Inicio
function campus() {
  edificio(1180, 770, 760, 210, { c1: '#c99a90', c2: '#7e5478' })
  torre(1240, 790, 1.15)
  F(caja(1380, 520, 470, 260, 0), lg(0, 520, 0, 780, '#f0cfa2', '#b67a70'))
  F('M1350,522L1615,390L1880,522Z', lg(0, 390, 0, 522, '#f6dcb0', '#d9a688'))
  R('M1350,522L1615,390L1880,522Z', '#b04c40', 10)
  for (const x of [1400, 1480, 1720, 1800]) F(caja(x, 548, 28, 232, 2), lg(x, 0, x + 28, 0, '#fbe3bc', '#c08d80'))
  F(caja(1545, 590, 140, 190, [70, 70, 0, 0]), lg(0, 590, 0, 780, '#fff0ea', '#f0a2a0'))
  luz(1615, 700, 330, '255,196,190', 0.7)
  F(caja(1340, 776, 550, 16, 3), '#e3bd98')
}
// El camino de los cursos. HomePanel.tsx coloca las paradas sobre este mismo trazo
const RUTA =
  'M-120,890C120,890 220,740 460,740S760,870 960,840S1230,700 1430,740S1691,740 1691,585'
const PIEZAS = {
  'autoridad/matching-1': () => {
    L.oficina()
    g('ana', 360, 430, 1.5, { pose: 'pecho', mira: 0.8 })
    g('profe', 1570, 420, 1.5, { pose: 'diceI', mira: -0.8, boca: 'r' })
    mesa(930, '#8a4b35')
    hoja(960, 560, 1.45, {
      t: 'Rúbrica',
      tt: 54,
      n: 0,
      w: 400,
      h: 480,
      fn: () =>
        [0, 1, 2].forEach((i) => {
          F(circ(-132, -70 + i * 108, 32), ['#2f9e78', '#2f9e78', '#e5a13a'][i])
          con(() => R('M-14,2L-4,13L16,-11', '#fff', 9), { x: -132, y: -70 + i * 108 })
          R(`M-72,${-84 + i * 108}H150M-72,${-54 + i * 108}H70`, '#8a7a92', 13)
        }),
    })
  },
  'autoridad/matching-2': () => {
    L.aula()
    g('profe', 1500, 430, 1.5, { pose: 'ofrece', mira: -0.8, boca: 's' })
    g('ana', 500, 470, 1.6, { pose: 'altoD', mira: 0.7, boca: 'r' })
    globo(990, 330, 1.7, '', { w: 230, h: 200, d: -1, fn: () => ic('duda', 0, 0, 1.7, '#7a4ac0') })
  },
  'autoridad/matching-3': () => {
    L.aula({ k: 0.5 })
    osc(0.25)
    g('teo', 1180, 420, 1.05, { boca: 'h', mira: -0.6, pose: 'abajo' })
    g('iris', 1440, 440, 1.05, { boca: 'h', mira: -0.8, pose: 'abajo' })
    g('noa', 1700, 430, 1.05, { boca: 't', cej: 0.6, mira: -0.8, pose: 'abajo' })
    g('profe', 330, 400, 1.5, { pose: 'apuntaD', cej: -1.4, mira: 0.9, boca: 'h' })
    foco(1000, 0.55, '255,150,150', 1060)
    g('ana', 1000, 560, 1.5, { pose: 'cruz', cej: 1.2, mira: 0.7, boca: 't', inc: 0.1 })
    con(() => {
      globo(690, 230, 1.35, '', { w: 230, h: 180, d: -1, c: '#e8506a', fn: () => ic('persona', 0, 0, 1.5, '#fff') })
    })
  },
  'autoridad/matching-4': () => {
    L.oficina({ k: 0.5 })
    osc(0.18, '60,10,40')
    g('ana', 390, 470, 1.55, { pose: 'pecho', cej: 1.2, mira: 0.8, boca: 't' })
    g('profe', 1560, 410, 1.55, { pose: 'cruz', cej: -1.3, mira: -0.8, boca: 's' })
    mesa(940, '#7a3f3a')
    hoja(980, 560, 1.35, { t: 'Notas', tt: 54, n: 3, w: 380, h: 440, gr: 13, dy: 70 })
    cand(1000, 900, 1.05, 1, { c: '#e8506a' })
  },
  'pares/toolkit-1': () => {
    L.patio()
    g('mateo', 520, 450, 1.6, { pose: 'para', mira: 0.8, cej: -0.5, boca: 's' })
    telf(
      1190,
      560,
      2.1,
      () => {
        foto(0, -60, 0.44)
        F(caja(-80, 70, 160, 58, 29), '#5a6596')
        flecha(-34, 99, 34, 99, '#fff', 12)
      },
      { r: 0.06 },
    )
    con(
      () => {
        F(circ(0, 0, 124), lg(0, -124, 0, 124, '#ff6b7d', '#b82848'))
        R(circ(0, 0, 124), '#fff', 13)
        ic('mano', -6, 0, 1.55, '#fff', '#d63a58')
      },
      { x: 1470, y: 790 },
    )
  },
  'pares/toolkit-2': () => {
    L.patio()
    g('lia', 1210, 500, 1.6, { pose: 'mesa', mira: -0.6, boca: 't', cej: 0.5 })
    g('mateo', 690, 500, 1.6, { pose: 'dice', mira: 0.7, boca: 's' })
    globo(960, 235, 1.35, '', { w: 260, h: 170, d: -1, fn: () => con(() => puntos('#7a4ac0', 0), { s: 1.4 }) })
  },
  'pares/toolkit-3': () => {
    L.sala({ k: 0.8 })
    osc(0.22)
    g('mateo', 400, 440, 1.6, { pose: 'ofrece', mira: 0.8, boca: 's' })
    g('lia', 1530, 470, 1.55, { pose: 'piensa', mira: -0.7, boca: 's' })
    disco(850, 300, 118, 'globo', '#2f8b96')
    disco(1130, 300, 118, 'hoja', '#d98a2c')
    disco(850, 590, 118, 'corazon', '#c8506a')
    disco(1130, 590, 118, 'reloj', '#6a4ac0')
  },
  'pares/toolkit-4': () => {
    L.pasillo({ sin: [2, 3, 4] })
    puerta(1330, 850, 1, { w: 330, h: 610 })
    ic('globo', 1495, 520, 1.8, '#c9603c', '#ffd79a')
    g('mateo', 560, 420, 1.2, { pose: 'abrazaD', mira: 0.7, boca: 's', paso: 1 })
    g('lia', 960, 430, 1.2, { pose: 'dice', mira: 0.8, boca: 's', paso: 1 })
  },
  'pares/toolkit-5': () => {
    L.biblio()
    osc(0.2)
    const P = [
      [960, 250, '#c8506a'],
      [1560, 270, '#3a6ab0'],
      [1640, 740, '#d8803a'],
      [1010, 800, '#2f7a5c'],
    ]
    for (const [x, y] of P) R(`M1290,520L${x},${y}`, '#e8506a', 9)
    for (const [x, y, k] of P) disco(x, y, 104, 'persona', k)
    g('mateo', 440, 450, 1.6, { pose: 'apuntaD', mira: 0.8, cej: -0.6, boca: 'h' })
    lupa(1290, 520, 1.6, () => {
      ic('globo', 0, 0, 1.5, '#7a4ac0', '#fff')
    })
  },
  'digital/guided-1': () => {
    L.cafe()
    osc(0.15)
    g('killa', 400, 440, 1.6, { pose: 'piensa', mira: 0.8, boca: 's' })
    telf(950, 540, 1.75, () => foto(0, -20, 0.46), { r: -0.04 })
    flecha(1180, 540, 1320, 540)
    disco(1590, 540, 215, 'mega', '#c8506a', { luz: '255,120,140' })
  },
  'digital/guided-2': () => {
    L.patio({ k: 0.6 })
    osc(0.3)
    luz(440, 560, 620, '255,200,120', 0.5)
    g('teo', 240, 520, 1.2, { boca: 'r', mira: 0.5 })
    g('iris', 650, 520, 1.2, { boca: 'r', mira: -0.3 })
    g('killa', 445, 560, 1.35, { boca: 's', mira: 0.7, pose: 'tel' })
    for (const [x, y] of [
      [1330, 440],
      [1560, 410],
      [1790, 440],
      [1440, 560],
      [1680, 560],
    ])
      silueta(x, y, 1.25, { k: y > 500 ? '#232650' : '#34386e' })
    foto(1010, 420, 1, { r: 0.05 })
    flecha(900, 680, 1130, 680)
    ic('duda', 1560, 250, 1.7, '#ffd27a')
  },
  'digital/guided-3': () => {
    L.lab({ k: 0.8 })
    osc(0.2)
    g('noa', 1580, 440, 1.55, { pose: 'para', mira: -0.8, cej: 0.4, boca: 'h' })
    g('killa', 360, 450, 1.55, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    mesa(930, '#3f4a7a')
    laptop(970, 920, 1.55, () => {
      foto(-50, 0, 0.72, { a: 0.45 })
      R('M-190,-108L90,108', '#e8506a', 14)
      disco(160, 60, 58, 'recarga', '#2f9e78')
    })
  },
  'digital/guided-4': () => {
    L.patio()
    escd(1230, 540, 1.75, { fn: () => foto(0, -10, 0.72) })
    g('killa', 560, 460, 1.6, { pose: 'dice', mira: 0.7, boca: 'r' })
    disco(940, 850, 88, 'globo', '#c8506a')
    disco(1230, 930, 88, 'grupo', '#d98a2c')
    disco(1520, 850, 88, 'recarga', '#6a4ac0')
  },
  'diversidad/classification-1': () => {
    L.aula()
    g('teo', 1690, 480, 1.35, { pose: 'cruz', mira: -0.7, boca: 's' })
    g('noa', 1010, 450, 1.55, { pose: 'dice', mira: 0.4, boca: 'h' })
    g('sam', 370, 470, 1.6, { pose: 'ofrece', mira: 0.8, boca: 's' })
    globo(1350, 235, 1.4, '', { w: 300, h: 190, d: -1, fn: () => ic('mic', 0, 0, 1.4, '#c8506a') })
  },
  'diversidad/classification-2': () => {
    L.aula()
    foquito(960, 380, 1.55)
    cartel(960, 740, 1.9, 'Noa', { i: 'persona', c1: '#c8506a', c2: '#8a2f4a', ki: '#ffe2b0' })
    g('sam', 370, 470, 1.6, { pose: 'apuntaD', mira: 0.8, boca: 'r' })
    g('noa', 1560, 470, 1.6, { pose: 'pecho', mira: -0.6, boca: 'r' })
  },
  'diversidad/classification-3': () => {
    L.sala({ k: 0.6 })
    osc(0.25)
    g('noa', 1660, 440, 1.4, { pose: 'cruz', mira: -0.8, cej: 1.2, boca: 't' })
    g('sam', 420, 440, 1.6, { pose: 'dice', mira: 0.8, boca: 'h' })
    con(
      () => {
        const q = caja(-190, -240, 380, 480, 22)
        somb(() => F(q, '#000'))
        F(q, lg(0, -240, 0, 240, '#c8506a', '#7a2745'))
        F(caja(-190, -240, 46, 480, [22, 0, 0, 22]), '#5a1c36')
        ic('persona', 24, -40, 2, '#ffe2b0', '#a83c5a')
        R('M-60,130H110M-60,172H60', '#ffe2b0', 14)
      },
      { x: 1080, y: 400, r: 0.08 },
    )
    for (const [x, k] of [
      [760, '#20224a'],
      [1060, '#282b58'],
      [1360, '#20224a'],
    ])
      silueta(x, 860, 1.4, { k })
  },
  'diversidad/classification-4': () => {
    L.pasillo()
    osc(0.25)
    g('noa', 1600, 480, 1.5, { pose: 'para', mira: -0.8, cej: 0.9, boca: 'h' })
    g('sam', 390, 450, 1.6, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    R('M1010,330V1080', '#7a4a3c', 38)
    for (const [y, k, d] of [
      [330, '#2f8b96', 1],
      [500, '#d98a2c', -1],
      [670, '#6a4ac0', 1],
    ])
      con(
        () => {
          const q = 'M-190,-62H150L216,0L150,62H-190Z'
          somb(() => F(q, '#000'))
          F(q, k)
          mancha(new Path2D(q), 0.4)
        },
        { x: 1010, y, s: 1, sx: d },
      )
    luz(1010, 330, 260, '255,220,140', 0.5)
    ic('pin', 960, 330, 0.9, '#fff', '#2f8b96')
  },
  'prevencion/safety_plan-1': () => {
    L.biblio()
    osc(0.15)
    g('diego', 430, 460, 1.6, { pose: 'ofrece', mira: 0.7, boca: 's', nosilla: 0 })
    cand(1370, 900, 1.75, 1, { c: '#2f9e8a' })
    ;[
      ['#ffd257', -0.35],
      ['#ff9aa8', 0],
      ['#7dd3fc', 0.35],
    ].forEach(([k, r], i) => llave(850, 300 + i * 220, 1.7, 1.57 + r, k))
  },
  'prevencion/safety_plan-2': () => {
    L.lab()
    osc(0.2)
    g('diego', 370, 450, 1.55, { pose: 'tel', mira: 0.7, boca: 's' })
    mesa(930, '#3f4a7a')
    laptop(1010, 920, 1.3, () => {
      ic('candado', 0, -36, 1.9, '#ffd27a', '#26356f')
      for (let i = 0; i < 4; i++) F(circ(-78 + i * 52, 90, 17), '#58e0a6')
    })
    telf(
      1470,
      610,
      1.35,
      () => {
        F(circ(0, -20, 74), '#2f9e78')
        ic('check', 0, -20, 1.4, '#fff')
      },
      { r: 0.05 },
    )
    hoja(1750, 700, 0.95, {
      n: 0,
      w: 260,
      h: 380,
      r: 0.08,
      fn: () => [0, 1, 2, 3].forEach((i) => R(`M-84,${-120 + i * 80}h60m34,0h60`, '#7a4ac0', 20)),
    })
  },
  'prevencion/safety_plan-3': () => {
    L.sala()
    osc(0.15)
    g('diego', 430, 460, 1.6, { pose: 'dice', mira: 0.7, boca: 's' })
    sobre(1010, 420, 1.35, 0, { sello: '#2f9e78', si: 'check' })
    telf(
      1480,
      480,
      1.35,
      () => {
        ic('tel', 0, -30, 1.6, '#ffd27a')
        listo(0, 120, -9, 0.75)
      },
      { r: 0.07 },
    )
    caj(1120, 1040, 1.25, 'Copia', 1, { c: '#6a4ac0' })
  },
  'prevencion/safety_plan-4': () => {
    L.oficina()
    osc(0.15)
    cal(860, 440, 1.75, 'Cada mes', '1', { c: '#2f8b96' })
    con(
      () => {
        const q = caja(-300, -330, 600, 660, 34)
        somb(() => F(q, '#000'))
        F(q, lg(0, -330, 0, 330, '#2b3a86', '#1d2450'))
        ;[
          ['laptop', 1],
          ['tel', 1],
          ['laptop', 0],
        ].forEach(([i, ok], j) => {
          const y = -200 + j * 200
          F(caja(-260, y - 80, 520, 160, 22), ok ? 'rgba(255,255,255,.12)' : 'rgba(232,80,106,.32)')
          ic(i, -170, y, 1.1, '#ffe2b0', '#2b3a86')
          R(`M-80,${y}H60`, 'rgba(255,255,255,.55)', 16)
          F(circ(180, y, 46), ok ? '#2f9e78' : '#e0405f')
          ic(ok ? 'check' : 'cruz', 180, y, 0.85, '#fff')
        })
      },
      { x: 1480, y: 530 },
    )
    g('diego', 370, 460, 1.55, { pose: 'apuntaD', mira: 0.8, boca: 's' })
  },
  'autoridad/guided-1': () => {
    L.aula()
    g('rosa', 380, 420, 1.5, { pose: 'apuntaD', mira: 0.8, cej: -0.8, boca: 'h' })
    hoja(960, 430, 1.05, { n: 5, w: 340, h: 420, gr: 13, dy: 62, fn: () => R(circ(20, 40, 120, 66), '#e0405f', 14) })
    g('teo', 1310, 460, 1.1, { mira: -0.6, boca: 't' })
    g('ana', 1600, 540, 1.45, { pose: 'pecho', mira: -0.8, cej: 1, boca: 't' })
  },
  'autoridad/guided-2': () => {
    L.oficina()
    osc(0.15)
    g('profe', 400, 420, 1.55, { pose: 'dice', mira: 0.8, cej: -0.8, boca: 'h' })
    g('ana', 1560, 470, 1.55, { pose: 'piensa', mira: -0.8, cej: 1, boca: 't' })
    mesa(950, '#7a3f3a')
    sobre(980, 480, 1.45, 0, { sello: '#e5a13a', si: 'corazon' })
    R('M720,690L1240,690', '#c9d0ea', 22)
    for (let i = 0; i < 7; i++) R(circ(740 + i * 80, 690, 40, 24), i % 2 ? '#8f97b8' : '#c9d0ea', 14)
  },
  'autoridad/guided-3': () => {
    L.aula({ k: 0.4 })
    osc(0.3)
    cal(560, 460, 1.35, 'Lun', '1', { c: '#8a7a92' })
    cal(960, 460, 1.35, 'Lun', '8', { c: '#c8506a' })
    cal(1360, 460, 1.35, 'Lun', '15', { c: '#e0405f' })
    g('ana', 1650, 640, 1.35, { pose: 'cruz', mira: 0.8, cej: 1.2, boca: 't', inc: 0.08 })
    for (const [x, k] of [
      [560, 1],
      [960, 0.66],
      [1360, 0.33],
    ]) {
      F(caja(x - 150, 740, 300, 38, 19), 'rgba(255,255,255,.2)')
      F(caja(x - 150, 740, 300 * k, 38, 19), '#ffc95e')
    }
  },
  'autoridad/guided-4': () => {
    L.biblio()
    g('ana', 440, 460, 1.6, { pose: 'dice', mira: 0.7, boca: 'r' })
    escd(1230, 540, 1.7, { i: 'hoja', c: '#c9603c', lz: '255,190,120' })
    disco(900, 830, 92, 'duda', '#7a4ac0')
    disco(1560, 830, 92, 'grupo', '#2f8b96')
  },
  'autoridad/decision-1': () => {
    L.pasillo({ sin: [2, 3, 4] })
    osc(0.15)
    puerta(1180, 850, 1, { w: 380, h: 620, fn: () => silueta(1370, 440, 1.05, { k: '#4a2a4c' }) })
    g('ana', 560, 430, 1.45, { pose: 'apuntaD', mira: 0.9, cej: -0.9, boca: 'h' })
  },
  'autoridad/decision-2': () => {
    L.biblio()
    g('ana', 420, 460, 1.55, { pose: 'mesa', mira: 0.6, boca: 's' })
    g('iris', 1590, 460, 1.5, { pose: 'ofrece', mira: -0.7, boca: 's' })
    mesa(930, '#8a4b35')
    hoja(1000, 600, 1.4, {
      n: 0,
      w: 420,
      h: 440,
      fn: () =>
        [
          ['calend', '#c8506a'],
          ['pin', '#2f8b96'],
          ['globo', '#7a4ac0'],
        ].forEach(([i, k], j) => {
          ic(i, -140, -130 + j * 130, 0.85, k, '#fff6e2')
          R(`M-60,${-130 + j * 130}H${150 - j * 30}`, '#8a7a92', 15)
        }),
    })
    lapiz(1190, 700, 1.7)
  },
  'autoridad/decision-3': () => {
    L.patio({ k: 0.6 })
    osc(0.3)
    g('ana', 400, 460, 1.55, { pose: 'tel', mira: 0.7, cej: 0.5, boca: 's' })
    telf(970, 540, 1.8, () => {
      F(caja(-78, -130, 156, 170, 16), '#fff6e2')
      ic('globo', 0, -48, 1.05, '#c8506a', '#fff6e2')
      F(circ(0, 110, 42), '#c8506a')
      ic('mega', 0, 110, 0.55, '#fff', '#c8506a')
    })
    for (const [x, y, i, k] of [
      [1330, 250, 'ojo', '#d98a2c'],
      [1650, 330, 'globo', '#6a4ac0'],
      [1370, 560, 'ojo', '#2f8b96'],
      [1690, 660, 'ojo', '#c8506a'],
      [1390, 860, 'globo', '#3a6ab0'],
    ])
      disco(x, y, 92, i, k)
  },
  'autoridad/decision-4': () => {
    L.oficina()
    g('ana', 480, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    g('rosa', 1500, 460, 1.55, { pose: 'ofrece', mira: -0.8, boca: 's' })
    mesa(950, '#8a4b35')
    papel(990, 600, 1.3, 'calend', '#c9603c')
  },
  'autoridad/practice-1': () => cara('profe', 'oficina', { cej: -0.5, boca: 'h' }),
  'autoridad/practice-2': () => {
    L.pasillo()
    osc(0.1)
    g('ana', 560, 450, 1.6, { pose: 'para', mira: 0.7, boca: 's' })
    disco(1290, 510, 250, 'reloj', '#c9603c', { luz: '255,190,120' })
  },
  'autoridad/classification-1': () => {
    L.oficina()
    osc(0.15)
    g('rosa', 380, 460, 1.5, { pose: 'dice', mira: 0.7, boca: 's' })
    cand(1040, 860, 1.35, 1)
    disco(1500, 330, 105, 'ojo', '#7a4ac0')
    disco(1640, 600, 105, 'ojo', '#2f8b96')
    disco(1500, 860, 105, 'ojo', '#c8506a')
  },
  'autoridad/classification-2': () => {
    L.oficina()
    g('rosa', 420, 450, 1.55, { pose: 'mesa', mira: 0.7, boca: 's' })
    mesa(930, '#8a4b35')
    con(
      () => {
        somb(() => F(caja(-320, -140, 640, 370, 26), '#000'))
        F('M-330,-200Q-330,-240 -290,-240H-110L-60,-180H290Q330,-180 330,-140V240H-330Z', '#d98a2c')
        F(caja(-290, -140, 580, 330, 8), '#fff6e2')
        F(caja(-330, -70, 660, 310, 20), lg(0, -70, 0, 240, '#f0b050', '#b8702a'))
        ic('persona', -150, 80, 1.3, '#fff6e2', '#d98a2c')
        R('M-40,40H220M-40,120H140', '#fff6e2', 20)
      },
      { x: 1180, y: 610 },
    )
  },
  'autoridad/classification-3': () => {
    L.pasillo({ sin: [0, 1, 2, 3, 4] })
    ;[
      [820, '#2f8b96', 'globo'],
      [1160, '#d98a2c', 'grupo'],
      [1500, '#7a4ac0', 'hoja'],
    ].forEach(([x, k, i]) => {
      puerta(x, 850, 0, { w: 270, h: 540, c: k })
      disco(x + 135, 470, 84, i, k)
    })
    g('ana', 420, 460, 1.55, { pose: 'piensa', mira: 0.8, boca: 's' })
  },
  'autoridad/classification-4': () => {
    L.patio()
    g('ana', 420, 460, 1.55, { pose: 'piensa', mira: 0.8, boca: 's' })
    gente3(
      [
        ['iris', 1000],
        ['teo', 1330],
        ['rosa', 1660],
      ],
      520,
      1.2,
      { mira: -0.6 },
    )
    for (const x of [1000, 1330, 1660]) F(`M${x - 34},300h68l-34,48Z`, '#ffd27a')
  },
  'autoridad/toolkit-1': () => {
    L.patio()
    luz(1400, 600, 700, '255,200,120', 0.4)
    puerta(120, 900, 1, {
      w: 330,
      h: 640,
      l1: '#6a4260',
      l2: '#4a2a4c',
      lz: '120,90,160',
      fn: () => silueta(285, 520, 0.95, { k: '#2a1a3c' }),
    })
    g('ana', 1000, 440, 1.5, { pose: 'pecho', mira: 0.8, ojos: 'c', boca: 's', paso: 1 })
    disco(1510, 480, 150, 'corazon', '#c8506a')
  },
  'autoridad/toolkit-2': () => {
    L.biblio()
    g('ana', 330, 460, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
    papel(820, 540, 1.25, 'lupa', '#2f8b96', { r: -0.04 })
    papel(1240, 540, 1.25, 'globo', '#d98a2c')
    papel(1660, 540, 1.25, 'corazon', '#c8506a', { r: 0.04 })
  },
  'autoridad/toolkit-3': () => {
    L.oficina()
    g('ana', 400, 470, 1.55, { pose: 'dice', mira: 0.8, boca: 'h' })
    g('rosa', 1560, 450, 1.55, { pose: 'mesa', mira: -0.8, boca: 's' })
    mesa(950, '#8a4b35')
    globo(960, 380, 1.75, '', {
      w: 330,
      h: 230,
      d: -1,
      fn: () => {
        ic('candado', -70, 0, 1.25, '#c9603c', '#fff6e6')
        ic('duda', 80, 0, 1.25, '#7a4ac0')
      },
    })
  },
  'autoridad/toolkit-4': () => {
    L.cafe()
    g('ana', 560, 450, 1.55, { pose: 'dice', mira: 0.8, boca: 'h' })
    g('iris', 1370, 450, 1.55, { pose: 'piensa', mira: -0.8, boca: 's' })
    mesa(940, '#8a4b35')
    globo(960, 240, 1.3, '', { w: 260, h: 170, d: -1, fn: () => ic('corazon', 0, 0, 1.2, '#c8506a') })
  },
  'autoridad/toolkit-5': () => {
    L.aula({ k: 0.6 })
    osc(0.25)
    g('ana', 400, 450, 1.55, { pose: 'tel', mira: 0.7, boca: 's' })
    laptop(1130, 820, 1.5, () => {
      F(caja(-150, -105, 180, 200, 14), '#fff6e2')
      ic('globo', -60, -10, 1.1, '#c8506a', '#fff6e2')
      ;[0, 1, 2].forEach((i) => {
        F(circ(80, -76 + i * 70, 24), ['#d98a2c', '#2f8b96', '#7a4ac0'][i])
        R(`M122,${-76 + i * 70}H200`, 'rgba(255,255,255,.6)', 13)
      })
    })
    for (const x of [820, 1130, 1440]) silueta(x, 960, 1.1, { k: '#1c1e44' })
  },
  'autoridad/completion-1': () => {
    L.pasillo({ sin: [2, 3, 4] })
    puerta(1210, 850, 1, { w: 360, h: 600, t: 'Orientación' })
    g('rosa', 1390, 520, 1.0, { pose: 'ofrece', mira: -0.6, boca: 'r' })
    g('ana', 620, 440, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
  },
  'autoridad/completion-2': () => {
    L.oficina()
    g('ana', 420, 460, 1.55, { pose: 'pecho', mira: 0.7, boca: 'r' })
    g('rosa', 1540, 460, 1.55, { pose: 'ofrece', mira: -0.7, boca: 'r' })
    mesa(950, '#8a4b35')
    disco(780, 470, 112, 'globo', '#2f8b96')
    disco(980, 700, 112, 'candado', '#c9603c')
    disco(1180, 470, 112, 'check', '#2f9e78')
  },
  'autoridad/safety_plan-1': () => {
    L.patio()
    g('ana', 660, 450, 1.65, { pose: 'pecho', ojos: 'c', boca: 's' })
    for (const i of [0, 1, 2])
      con(() => R(`M${1050 + i * 40},${380 + i * 130}q90,-60 180,0t180,0t180,0`, '#fff0d0', 20), { a: 0.85 - i * 0.18 })
  },
  'autoridad/safety_plan-2': () => {
    L.biblio()
    g('ana', 400, 450, 1.55, { pose: 'mesa', mira: 0.7, boca: 's' })
    mesa(930, '#8a4b35')
    papel(960, 540, 1.25, 'calend', '#c8506a', { r: -0.05 })
    papel(1330, 560, 1.25, 'globo', '#7a4ac0', { r: 0.03 })
    cand(1670, 910, 0.95, 1)
  },
  'autoridad/safety_plan-3': () => {
    L.oficina()
    g('rosa', 1550, 450, 1.55, { pose: 'ofrece', mira: -0.8, boca: 'h' })
    g('ana', 400, 470, 1.55, { pose: 'altoD', mira: 0.8, boca: 's' })
    mesa(960, '#8a4b35')
    disco(860, 340, 108, 'candado', '#c9603c')
    disco(1110, 340, 108, 'hoja', '#d98a2c')
    disco(985, 610, 120, 'duda', '#7a4ac0')
  },
  'autoridad/safety_plan-4': () => {
    L.pasillo({ sin: [2, 3, 4] })
    puerta(1330, 850, 1, { w: 340, h: 620 })
    ic('escudo', 1500, 510, 2, '#c9603c', '#ffd79a')
    g('ana', 560, 420, 1.25, { pose: 'abajo', mira: 0.8, boca: 's', paso: 1 })
    g('iris', 930, 430, 1.25, { pose: 'dice', mira: 0.7, boca: 's', paso: 1 })
  },
  'pares/guided-1': () => {
    L.sala()
    g('mateo', 420, 450, 1.5, { pose: 'ofrece', mira: 0.8, boca: 'h' })
    g('vale', 1520, 450, 1.5, { pose: 'ofrece', mira: -0.8, boca: 's' })
    mesa(940, '#5a6a8a')
    papel(810, 560, 1.15, 'laptop', '#2f8b96', { r: -0.04 })
    papel(1130, 560, 1.15, 'mic', '#d98a2c', { r: 0.04 })
  },
  'pares/guided-2': () => {
    L.pasillo()
    osc(0.25)
    gente3(
      [
        ['vale', 1160],
        ['teo', 1440],
        ['noa', 1720],
      ],
      460,
      1.2,
      { mira: 0.4, boca: 'r' },
    )
    F(circ(1440, 230, 92), '#fff6e6')
    ic('calend', 1440, 230, 1.15, '#1f8a66', '#fff6e6')
    g('mateo', 460, 470, 1.6, { pose: 'tel', mira: 0.8, cej: 1.1, boca: 't' })
    con(
      () => {
        F(circ(0, 0, 96), '#5a6596')
        ic('silencio', 0, 0, 1.05, '#fff', '#5a6596')
      },
      { x: 830, y: 330 },
    )
  },
  'pares/guided-3': () => {
    L.sala({ k: 0.6 })
    osc(0.3)
    g('mateo', 420, 470, 1.6, { pose: 'tel', mira: 0.8, cej: 1.2, boca: 't' })
    telf(1020, 540, 1.85, () => {
      foto(0, -90, 0.4)
      F(caja(-80, 20, 160, 64, 32), '#2f9e78')
      ic('check', 0, 52, 0.6, '#fff')
      F(caja(-80, 104, 160, 64, 32), '#5a6596')
      ic('cruz', 0, 136, 0.55, '#fff')
    })
    puerta(1430, 900, 0.75, { w: 300, h: 600, c: '#8a3a4c', lz: '255,110,120', l1: '#ffb0a0', l2: '#d85a6a' })
    ic('grupo', 1610, 560, 1.3, '#8a2f4a', '#ffb0a0')
  },
  'pares/guided-4': () => {
    L.patio()
    g('mateo', 330, 470, 1.4, { pose: 'dice', mira: 0.7, boca: 'r' })
    g('lia', 1600, 470, 1.4, { pose: 'ofrece', mira: -0.7, boca: 'r' })
    disco(960, 540, 230, 'grupo', '#1f8a66', { luz: '110,230,180' })
  },
  'pares/decision-1': () => {
    L.sala({ k: 0.6 })
    osc(0.25)
    g('mateo', 520, 480, 1.55, { pose: 'pecho', mira: 0.7, cej: 1.1, boca: 't', inc: 0.06 })
    gente3(
      [
        ['vale', 1120],
        ['teo', 1420],
        ['noa', 1720],
      ],
      460,
      1.2,
      { mira: -0.6, boca: 'r' },
    )
    foto(820, 300, 0.85, { r: -0.06 })
  },
  'pares/decision-2': () => {
    L.biblio()
    g('mateo', 420, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 'h' })
    g('luis', 1540, 460, 1.55, { pose: 'piensa', mira: -0.8, boca: 's' })
    mesa(940, '#5a6a8a')
    con(
      () => {
        F('M-250,-150H-90L-50,-100H250V190H-250Z', '#1f8a66')
        foto(0, -40, 0.72)
        F(caja(-250, 20, 500, 180, 16), lg(0, 20, 0, 200, '#3fb488', '#1f7a5c'))
        ic('candado', 0, 110, 1.05, '#fff', '#2f9e78')
      },
      { x: 980, y: 660, s: 1.25 },
    )
  },
  'pares/decision-3': () => {
    L.patio({ k: 0.5 })
    osc(0.3, '50,10,40')
    g('mateo', 420, 450, 1.6, { pose: 'apuntaD', mira: 0.8, cej: -1.3, boca: 'h' })
    foto(1040, 340, 0.85, { r: -0.1 })
    papel(1380, 420, 0.95, 'candado', '#c8506a', { r: 0.1 })
    papel(1100, 740, 0.95, 'globo', '#7a4ac0', { r: 0.06 })
    foto(1500, 800, 0.85, { r: 0.08 })
    ic('mega', 760, 330, 1.6, '#ffd27a')
  },
  'pares/decision-4': () => {
    L.patio()
    g('mateo', 700, 460, 1.55, { pose: 'abrazaD', mira: 0.7, boca: 's' })
    g('luis', 1180, 460, 1.55, { pose: 'ofrece', mira: -0.7, boca: 's' })
    disco(940, 230, 110, 'escudo', '#1f8a66')
  },
  'pares/matching-1': () => {
    L.aula({ k: 0.6 })
    osc(0.25)
    g('mateo', 330, 500, 1.5, { pose: 'cruz', cej: 1.2, mira: 0.7, boca: 't' })
    for (const [x, s] of [
      [800, 0],
      [1200, 1],
      [1600, 2],
    ]) {
      cal(x, 380, 1.15, ['Sem 1', 'Sem 2', 'Sem 3'][s], '', { c: ['#d98a2c', '#c8506a', '#8a2f4a'][s] })
      risa(x, 430, 0.72)
    }
    R('M760,680Q1200,900 1620,690', '#ffd27a', 18)
    con(() => F('M34,0L-34,-48V48Z', '#ffd27a'), { x: 1630, y: 684, r: -0.6 })
  },
  'pares/matching-2': () => {
    L.sala({ k: 0.6 })
    osc(0.25)
    gente3(
      [
        ['vale', 260],
        ['teo', 540],
        ['noa', 820],
      ],
      470,
      1.25,
      { mira: 0.6, boca: 's', pose: 'cruz' },
    )
    disco(1140, 330, 122, 'globo', '#2f8b96')
    disco(1420, 330, 122, 'hoja', '#d98a2c')
    disco(1700, 330, 122, 'carpeta', '#7a4ac0')
    cand(1420, 930, 1.2, 1, { c: '#1f8a66' })
  },
  'pares/matching-3': () => {
    L.pasillo()
    osc(0.35)
    g('mateo', 960, 480, 1.6, { pose: 'pecho', cej: 1.2, mira: 0, boca: 't' })
    globo(1330, 300, 1.35, '', { w: 230, h: 170, d: -1, fn: () => ic('check', 0, 0, 1.3, '#1f8a66') })
    for (let i = 0; i < 9; i++) R(`M${420 + i * 135},130V1080`, i % 2 ? '#5a6596' : '#6f7bb0', 20)
    R('M380,140H1540', '#8f97b8', 26)
  },
  'pares/matching-4': () => {
    L.aula()
    osc(0.2)
    gente3(
      [
        ['vale', 260],
        ['teo', 560],
        ['iris', 860],
      ],
      460,
      1.15,
      { mira: 0.5, boca: 's' },
    )
    silla(1240, 1000, 2.4, '#8f97b8')
    luz(1240, 760, 380, '150,170,255', 0.5)
    con(() => g('mateo', 1650, 540, 1.35, { pose: 'cruz', cej: 1.1, mira: 0.9, boca: 't', inc: 0.08 }))
    ic('duda', 1240, 420, 1.7, '#ffd27a')
  },
  'pares/practice-1': () => cara('teo', 'sala', { boca: 'r' }),
  'pares/practice-2': () => {
    L.sala()
    osc(0.15)
    g('mateo', 520, 450, 1.6, { pose: 'para', mira: 0.8, cej: -0.4, boca: 's' })
    chat(1080, 540, 1.8, [
      [-1, '#c8506a', 'camara'],
      [1, '#1f8a66', 'mano'],
      [-1, '#5a6596', 'check'],
    ])
    disco(1540, 540, 150, 'escudo', '#1f8a66')
  },
  'pares/classification-1': () => {
    L.patio()
    g('lia', 1330, 460, 1.55, { pose: 'dice', mira: -0.7, cej: 0.5, boca: 'h' })
    g('mateo', 560, 460, 1.55, { pose: 'piensa', mira: 0.8, boca: 's' })
    globo(960, 240, 1.35, '', { w: 260, h: 170, d: 1, fn: () => con(() => puntos('#1f8a66', 0), { s: 1.4 }) })
  },
  'pares/classification-2': () => {
    L.cafe()
    osc(0.12)
    g('mateo', 420, 460, 1.6, { pose: 'ofrece', mira: 0.8, boca: 's' })
    for (const [x, i, k] of [
      [900, 'libro', '#d98a2c'],
      [1260, 'grupo', '#1f8a66'],
      [1620, 'reloj', '#7a4ac0'],
    ])
      ficha(x, 540, 1.08, i, '', { c: k, si: 1.8, h: 380 })
  },
  'pares/classification-3': () => {
    L.pasillo()
    osc(0.25)
    g('mateo', 380, 450, 1.55, { pose: 'tel', mira: 0.8, boca: 's' })
    foto(860, 540, 0.95)
    for (const [y, x] of [
      [260, 1540],
      [540, 1620],
      [820, 1540],
    ]) {
      flecha(1070, 540 + (y - 540) * 0.25, x - 190, y, '#ffd27a', 18)
      foto(x, y, 0.62)
    }
  },
  'pares/classification-4': () => {
    L.oficina()
    osc(0.15)
    g('mateo', 400, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 'h' })
    papel(900, 520, 1.25, 'mega', '#c9603c')
    puerta(1180, 1000, 0, { w: 70, h: 800, c: '#6a4a5c' })
    g('lia', 1580, 480, 1.5, { pose: 'pecho', mira: -0.8, cej: 0.8, boca: 's' })
    ic('duda', 1390, 240, 1.4, '#ffd27a')
  },
  'pares/completion-1': () => {
    L.biblio()
    g('mateo', 480, 450, 1.6, { pose: 'pecho', mira: 0.8, boca: 's' })
    g('lia', 1500, 520, 1.45, { pose: 'cruz', mira: 0.7, cej: 0.9, boca: 't' })
    globo(960, 300, 1.45, '', { w: 270, h: 180, d: -1, fn: () => ic('corazon', 0, 0, 1.25, '#c8506a') })
  },
  'pares/completion-2': () => {
    L.patio()
    g('mateo', 700, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 'r' })
    g('lia', 1250, 460, 1.55, { pose: 'pecho', mira: -0.7, boca: 'r' })
    corz(975, 250, 0.95)
  },
  'pares/safety_plan-1': () => {
    L.sala()
    osc(0.2)
    g('mateo', 420, 450, 1.55, { pose: 'para', mira: 0.8, boca: 's' })
    foto(960, 540, 1)
    for (const y of [330, 540, 750]) flecha(1170, 540 + (y - 540) * 0.4, 1330, y, '#8f97b8', 18)
    F(caja(1420, 190, 58, 700, 22), lg(1420, 0, 1478, 0, '#ff6b7d', '#b82848'))
    gente3([['teo', 1690]], 500, 1.2, { mira: -0.6 })
  },
  'pares/safety_plan-2': () => {
    L.cafe()
    g('mateo', 620, 450, 1.55, { pose: 'mesa', mira: 0.8, boca: 's' })
    g('lia', 1330, 450, 1.55, { pose: 'mesa', mira: -0.7, cej: 0.4, boca: 'h' })
    mesa(940, '#8a4b35')
    for (const x of [860, 1100]) {
      F(caja(x - 50, 850, 100, 96, 14), '#fff6e2')
      R(circ(x + 60, 895, 24), '#fff6e2', 12)
    }
    globo(1010, 260, 1.2, '', { w: 250, h: 160, d: 1, fn: () => con(() => puntos('#1f8a66', 0), { s: 1.3 }) })
  },
  'pares/safety_plan-3': () => {
    L.patio()
    g('mateo', 380, 460, 1.5, { pose: 'dice', mira: 0.8, boca: 'h' })
    g('lia', 1580, 480, 1.5, { pose: 'piensa', mira: -0.8, boca: 's' })
    globo(980, 400, 2.1, '', {
      w: 330,
      h: 290,
      d: -1,
      fn: () =>
        [
          ['globo', '#2f8b96', -75, -62],
          ['libro', '#d98a2c', 75, -62],
          ['grupo', '#1f8a66', -75, 62],
          ['reloj', '#7a4ac0', 75, 62],
        ].forEach(([i, k, x, y]) => ic(i, x, y, 0.95, k, '#fff6e6')),
    })
  },
  'pares/safety_plan-4': () => {
    L.patio()
    g('lia', 1010, 430, 1.35, { pose: 'apuntaD', mira: 0.9, boca: 's', paso: 1 })
    g('mateo', 610, 420, 1.35, { pose: 'abajo', mira: 0.8, boca: 's', paso: 1 })
    disco(1600, 420, 150, 'pin', '#1f8a66', { luz: '110,230,180' })
  },
  'digital/decision-1': () => {
    L.biblio()
    osc(0.2)
    g('killa', 420, 450, 1.6, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    telf(
      1040,
      540,
      1.85,
      () => {
        foto(0, -60, 0.44)
        boton(110, '#2f7fb8', 160)
      },
      { r: 0.04 },
    )
    cursor(1070, 740, 1.7)
    disco(1560, 370, 120, 'mega', '#c8506a')
    disco(1560, 700, 120, 'ojo', '#d98a2c')
  },
  'digital/decision-2': () => {
    L.patio()
    g('killa', 380, 460, 1.5, { pose: 'tel', mira: 0.8, boca: 'h' })
    g('iris', 1250, 480, 1.35, { mira: -0.6, boca: 's' })
    g('teo', 1630, 480, 1.35, { mira: -0.7, boca: 's' })
    foto(820, 340, 0.95, { r: -0.04 })
    ic('duda', 1250, 220, 1.35, '#ffd27a')
    ic('duda', 1630, 220, 1.35, '#ffd27a')
  },
  'digital/decision-3': () => {
    L.lab()
    osc(0.2)
    g('killa', 380, 450, 1.55, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    foto(1170, 500, 2, {
      fn: () => {
        F(caja(-120, 60, 240, 58, 8), '#14121f')
      },
    })
  },
  'digital/decision-4': () => {
    L.cafe()
    g('killa', 460, 450, 1.55, { pose: 'dice', mira: 0.8, boca: 'r' })
    g('teo', 1510, 460, 1.5, { pose: 'altoD', mira: -0.8, boca: 'r' })
    foto(980, 400, 1.15)
    disco(980, 750, 120, 'candado', '#2f7fb8')
  },
  'digital/matching-1': () => {
    L.patio()
    g('noa', 560, 460, 1.6, { pose: 'altoD', mira: 0.6, boca: 'r' })
    globo(1210, 430, 2.2, '', { w: 270, h: 200, d: -1, fn: () => ic('check', 0, 0, 1.8, '#2f9e78') })
  },
  'digital/matching-2': () => {
    L.oficina()
    osc(0.12)
    g('killa', 380, 450, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
    for (const [x, i, k] of [
      [860, 'camara', '#c8506a'],
      [1220, 'pin', '#d98a2c'],
      [1580, 'grupo', '#2f7fb8'],
    ])
      papel(x, 530, 1.15, i, k)
  },
  'digital/matching-3': () => {
    L.pasillo({ sin: [0, 1, 2, 3, 4] })
    puerta(420, 850, 1, { w: 300, h: 560 })
    puerta(1240, 850, 1, { w: 300, h: 560 })
    ic('check', 570, 520, 2, '#2f9e78')
    ic('cruz', 1390, 520, 2, '#c8506a')
    g('killa', 975, 440, 1.5, { pose: 'ofrece', mira: 0, boca: 's' })
  },
  'digital/matching-4': () => {
    L.sala()
    osc(0.15)
    g('noa', 440, 460, 1.55, { pose: 'para', mira: 0.8, boca: 's' })
    foto(1210, 520, 1.35)
    R('M1510,300A380,300 0 1 0 1590,560', '#7dd3fc', 28)
    con(() => F('M40,0L-34,-56V56Z', '#7dd3fc'), { x: 1518, y: 300, r: 0.75 })
  },
  'digital/practice-1': () => cara('noa', 'cafe', { cej: 0.4 }),
  'digital/practice-2': () => {
    L.cafe()
    g('killa', 480, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    g('noa', 1480, 460, 1.55, { pose: 'pecho', mira: -0.8, boca: 'r' })
    con(
      () => {
        R('M-150,-110H150', '#c9d0ea', 26)
        R('M-50,-120V-160H50V-120', '#c9d0ea', 20)
        F('M-125,-90H125L100,190H-100Z', lg(0, -90, 0, 190, '#7dd3fc', '#2f7fb8'))
        R('M-45,-40L-36,140M0,-40V140M45,-40L36,140', '#1d4a78', 14)
      },
      { x: 980, y: 720, s: 1.05 },
    )
    foto(980, 400, 0.72, { r: 0.18 })
  },
  'digital/classification-1': () => {
    L.lab()
    osc(0.2)
    g('killa', 380, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    tablero(1060, 540, 1.1, [
      ['laptop', '#2f9e78', 'check'],
      ['tel', '#2f9e78', 'check'],
      ['duda', '#e0405f', 'cruz'],
    ])
    silueta(1680, 460, 1.25, { k: '#1a1c3c' })
  },
  'digital/classification-2': () => {
    L.biblio()
    osc(0.15)
    g('killa', 380, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    telf(960, 540, 1.7, () => ic('persona', 0, -10, 1.6, '#7dd3fc', '#26356f'))
    for (const [y, i, k, on] of [
      [270, 'musica', '#d98a2c', 1],
      [540, 'balon', '#c8506a', 0],
      [810, 'camara', '#7a4ac0', 0],
    ]) {
      if (on) R(`M1160,${y}H1450`, '#7dd3fc', 14)
      else {
        R(`M1160,${y}H1240M1360,${y}H1450`, '#8f97b8', 14)
        ic('cruz', 1300, y, 0.8, '#ff9aa8')
      }
      ficha(1570, y, 0.72, i, '', { c: k, si: 1.5 })
    }
  },
  'digital/classification-3': () => {
    L.sala()
    osc(0.12)
    g('killa', 400, 450, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    sobre(1000, 540, 1.5, 0, { sello: '#2f7fb8', si: 'recarga' })
    telf(
      1540,
      540,
      1.55,
      () => {
        ic('tel', 0, -40, 1.5, '#ffd27a')
        F(circ(0, 100, 44), '#2f7fb8')
        ic('recarga', 0, 100, 0.6, '#fff')
      },
      { r: 0.05 },
    )
  },
  'digital/classification-4': () => {
    L.biblio()
    g('killa', 400, 450, 1.55, { pose: 'mesa', mira: 0.8, boca: 's' })
    mesa(940, '#3f4a7a')
    caj(1000, 960, 1.35, 'Códigos', 0, { c: '#2f7fb8', fn: () => codigo(0, -330, 0.72, '#2f7fb8') })
    telf(1600, 640, 1.2, () => ic('candado', 0, 0, 1.4, '#ffd27a'), { r: 0.08 })
  },
  'digital/toolkit-1': () => {
    L.lab()
    osc(0.15)
    g('killa', 420, 450, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    escd(1230, 530, 1.75, { c: '#2f7fb8', lz: '125,211,252', fn: () => sobre(0, 0, 0.8) })
  },
  'digital/toolkit-2': () => {
    L.sala()
    osc(0.2)
    g('killa', 380, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    tablero(1030, 540, 1.1, [
      ['laptop', '#2f9e78'],
      ['tel', '#8f97b8'],
      ['sobre', '#2f9e78'],
    ])
    llave(1600, 520, 3.3, 0.35)
  },
  'digital/toolkit-3': () => {
    L.biblio()
    g('killa', 400, 450, 1.55, { pose: 'mesa', mira: 0.8, boca: 's' })
    mesa(940, '#3f4a7a')
    papel(970, 540, 1.3, 'campana', '#d98a2c', { r: -0.04 })
    cal(1420, 560, 1.55, 'Fecha', '12', { c: '#2f7fb8' })
  },
  'digital/toolkit-4': () => {
    L.oficina()
    g('killa', 400, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 'h' })
    g('luis', 1540, 450, 1.55, { pose: 'ofrece', mira: -0.8, boca: 's' })
    mesa(950, '#8a4b35')
    escd(970, 560, 1.15, { c: '#2f7fb8', lz: '125,211,252', i: 'tel' })
  },
  'digital/toolkit-5': () => {
    L.cafe()
    osc(0.2)
    g('killa', 400, 450, 1.55, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    telf(1130, 540, 1.95, () => {
      F(caja(-80, -140, 160, 230, 18), '#fff6e2')
      ic('campana', 0, -80, 0.85, '#d98a2c', '#fff6e2')
      ic('enlace', 0, 20, 0.95, '#2f7fb8', '#fff6e2')
    })
    cursor(1150, 600, 1.8)
  },
  'digital/completion-1': () => {
    L.sala()
    osc(0.2)
    g('killa', 420, 450, 1.6, { pose: 'tel', mira: 0.8, cej: 0.9, boca: 't' })
    con(
      () => {
        somb(() => F(caja(-330, -230, 660, 460, 34), '#000'))
        F(caja(-330, -230, 660, 460, 34), lg(0, -230, 0, 230, '#2b3a86', '#1d2450'))
        F(circ(-190, -80, 74), '#24356f')
        ic('persona', -190, -80, 1.1, '#7dd3fc', '#24356f')
        for (const i of [0, 1, 2]) {
          F(caja(-70, -170 + i * 120, 340, 84, [26, 26, 26, 6]), 'rgba(255,255,255,.14)')
          ic('enlace', 0, -128 + i * 120, 0.62, '#ffb0a0')
          R(`M60,${-128 + i * 120}H220`, 'rgba(255,255,255,.5)', 13)
        }
        ic('alerta', -190, 110, 1.2, '#ffd27a', '#2b3a86')
      },
      { x: 1230, y: 530, s: 1.15 },
    )
  },
  'digital/completion-2': () => {
    L.patio()
    g('killa', 460, 450, 1.55, { pose: 'dice', mira: 0.8, boca: 'h' })
    gente3(
      [
        ['teo', 1220],
        ['noa', 1620],
      ],
      480,
      1.35,
      { mira: -0.7, boca: 's' },
    )
    globo(860, 270, 1.4, '', { w: 270, h: 180, d: -1, fn: () => ic('escudo', 0, 0, 1.3, '#2f7fb8') })
  },
  'digital/safety_plan-1': () => {
    L.lab()
    g('killa', 380, 450, 1.55, { pose: 'mesa', mira: 0.8, boca: 's' })
    mesa(930, '#3f4a7a')
    laptop(1010, 920, 1.5, () => sobre(0, 0, 0.95))
    escd(1590, 660, 0.95, { c: '#2f7fb8', lz: '125,211,252', i: 'candado' })
  },
  'digital/safety_plan-2': () => {
    L.biblio()
    osc(0.2)
    g('killa', 370, 450, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
    tablero(1010, 540, 1.05, [
      ['laptop', '#2f9e78', 'check'],
      ['tel', '#e0405f', 'cruz'],
      ['sobre', '#2f9e78', 'check'],
    ])
    telf(
      1590,
      540,
      1.45,
      () => {
        ic('candado', 0, -40, 1.5, '#ffd27a', '#26356f')
        for (let i = 0; i < 4; i++) F(circ(-57 + i * 38, 80, 13), '#58e0a6')
      },
      { r: 0.05 },
    )
  },
  'digital/safety_plan-3': () => {
    L.sala()
    osc(0.12)
    g('killa', 400, 450, 1.55, { pose: 'tel', mira: 0.8, boca: 's' })
    papel(930, 540, 1.15, 'camara', '#2f7fb8')
    disco(1270, 540, 104, 'mega', '#d98a2c')
    gente3(
      [
        ['teo', 1570],
        ['iris', 1800],
      ],
      480,
      1.1,
      { mira: -0.7 },
    )
  },
  'digital/safety_plan-4': () => {
    L.oficina()
    g('killa', 360, 460, 1.45, { pose: 'mesa', mira: 0.8, boca: 's' })
    g('noa', 760, 460, 1.4, { pose: 'mesa', mira: 0.8, boca: 's' })
    g('luis', 1600, 450, 1.5, { pose: 'diceI', mira: -0.8, boca: 'h' })
    mesa(950, '#8a4b35')
    escd(1200, 620, 0.95, { c: '#2f7fb8', lz: '125,211,252', i: 'check' })
  },
  'diversidad/guided-1': () => {
    L.lab()
    osc(0.12)
    g('iris', 380, 460, 1.55, { pose: 'piensa', mira: 0.8, cej: 0.8, boca: 't' })
    mesa(930, '#3f4a7a')
    laptop(1060, 920, 1.65, () => {
      F(caja(-130, -105, 260, 200, 12), '#8f97b8')
      F('M-130,95L-40,-20L30,60L70,20L130,95Z', '#5a6596')
      F(circ(70, -50, 24), '#e6eaf6')
    })
    con(
      () => {
        F(circ(0, 0, 104), '#5a6596')
        F('M-46,-18H-20L14,-46V46L-20,18H-46Z', '#fff')
        R('M34,-20L68,20M68,-20L34,20', '#ffb0a0', 13)
      },
      { x: 1640, y: 480 },
    )
  },
  'diversidad/guided-2': () => {
    L.sala()
    g('teo', 400, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 'h' })
    papel(930, 480, 1.1, 'balon', '#d98a2c', { r: 0.05 })
    g('lia', 1500, 460, 1.55, { pose: 'ofrece', mira: -0.8, cej: 0.7, boca: 't' })
    nube(1240, 230, 0.75, 'libro')
  },
  'diversidad/guided-3': () => {
    L.aula()
    g('noa', 400, 500, 1.5, { pose: 'pecho', mira: 0.8, cej: 1.1, boca: 't' })
    g('teo', 1380, 450, 1.55, { pose: 'altoD', mira: 0.4, boca: 'r' })
    foquito(1080, 330, 1.05)
    con(() => {
      c.setLineDash([26, 26])
      R('M500,300Q700,130 930,270', '#ffd27a', 16)
      c.setLineDash([])
    })
    con(() => F('M30,0L-28,-42V42Z', '#ffd27a'), { x: 945, y: 284, r: 0.7 })
  },
  'diversidad/guided-4': () => {
    L.patio()
    gente3(
      [
        ['sam', 400],
        ['lia', 1520],
      ],
      460,
      1.45,
      { boca: 'r', pose: 'ofrece' },
    )
    con(
      () => {
        F('M-420,240V60H-140V-60H140V-180H420V240Z', lg(0, -180, 0, 240, '#c9b0ea', '#7a4ac0'))
        F('M-420,240L420,-180V240Z', lg(0, -180, 0, 240, '#f6dcb0', '#d9a688'))
        R('M-420,240L420,-180', '#fff6e2', 18)
      },
      { x: 960, y: 760, s: 0.9 },
    )
    corz(960, 330, 0.9)
  },
  'diversidad/decision-1': () => {
    L.aula({ k: 0.5 })
    osc(0.2, '50,10,40')
    g('sam', 420, 450, 1.6, { pose: 'apuntaD', mira: 0.8, cej: -1.3, boca: 'h' })
    gente3(
      [
        ['teo', 1090],
        ['iris', 1390],
        ['luis', 1690],
      ],
      470,
      1.2,
      { mira: -0.6, boca: 't', cej: 0.6 },
    )
    for (const x of [1090, 1390, 1690]) {
      F(caja(x - 80, 720, 160, 76, 14), '#e8506a')
      R(`M${x - 46},758H${x + 46}`, '#fff', 14)
    }
  },
  'diversidad/decision-2': () => {
    L.sala()
    g('sam', 420, 460, 1.55, { pose: 'ofrece', mira: 0.8, boca: 'h' })
    g('noa', 1490, 450, 1.55, { pose: 'dice', mira: -0.6, boca: 's' })
    mesa(950, '#6a5a86')
    micro(990, 670, 1)
    flecha(790, 380, 1190, 380)
  },
  'diversidad/decision-3': () => {
    L.aula()
    osc(0.25)
    g('sam', 400, 440, 1.55, { pose: 'dice', mira: 0.8, boca: 'h' })
    globo(960, 380, 1.95, '', {
      w: 330,
      h: 230,
      d: -1,
      fn: () => {
        ic('persona', -75, 0, 1.3, '#c8506a', '#fff6e6')
        ic('corazon', 75, 0, 1.1, '#c8506a')
      },
    })
    g('noa', 1640, 480, 1.4, { pose: 'cabeza', mira: -0.8, cej: 1.2, boca: 't' })
    for (const x of [860, 1130, 1400]) silueta(x, 900, 1.2, { k: '#1c1e44' })
  },
  'diversidad/decision-4': () => {
    L.sala()
    gente3(
      [
        ['sam', 340],
        ['lia', 1580],
      ],
      460,
      1.45,
      { boca: 'r', pose: 'ofrece' },
    )
    g('noa', 960, 450, 1.55, { pose: 'altoD', boca: 'r' })
    mesa(950, '#6a5a86')
    foquito(700, 300, 0.8)
  },
  'diversidad/matching-1': () => {
    L.biblio()
    osc(0.12)
    g('iris', 400, 460, 1.55, { pose: 'mesa', mira: 0.8, cej: 0.9, boca: 't' })
    mesa(940, '#5a4a80')
    hoja(960, 540, 1.35, { n: 5, w: 340, h: 420, gr: 14, dy: 62, c: '#c9c0b0' })
    con(
      () => {
        R('M-120,40V-10A120,120 0 0 1 120,-10V40', '#5a6596', 30)
        F(caja(-160, 20, 72, 130, 30), '#7a4ac0')
        F(caja(88, 20, 72, 130, 30), '#7a4ac0')
        ic('duda', 0, 60, 1.1, '#ffd27a')
      },
      { x: 1510, y: 540, s: 1.35 },
    )
  },
  'diversidad/matching-2': () => {
    L.sala()
    osc(0.12)
    g('noa', 960, 500, 1.5, { pose: 'altoD', cej: 0.9, boca: 'h' })
    g('teo', 330, 450, 1.45, { pose: 'dice', mira: 0.7, boca: 'h' })
    g('luis', 1610, 450, 1.45, { pose: 'diceI', mira: -0.7, boca: 'h' })
    mesa(960, '#6a5a86')
    globo(610, 260, 1.4, '', {
      w: 260,
      h: 170,
      d: -1,
      c: '#e8b0c0',
      fn: () => R('M-80,-24H80M-80,24H40', '#8a2f4a', 17),
    })
    globo(1330, 260, 1.4, '', {
      w: 260,
      h: 170,
      d: 1,
      c: '#a9c3ea',
      fn: () => R('M-80,-24H80M-80,24H40', '#26356f', 17),
    })
  },
  'diversidad/matching-3': () => {
    L.patio()
    g('teo', 960, 430, 1.5, { pose: 'altoD', boca: 'r' })
    con(
      () => {
        F('M-90,-130H90V-20A90,90 0 0 1 -90,-20Z', '#ffc95e')
        R('M-90,-100H-140Q-140,-10 -74,0M90,-100H140Q140,-10 74,0', '#ffc95e', 20)
        F(caja(-16, 60, 32, 60, 4), '#d9963a')
        F(caja(-74, 116, 148, 38, 8), '#8a4b35')
      },
      { x: 1330, y: 340, s: 1.15 },
    )
    g('noa', 390, 530, 1.45, { pose: 'cruz', mira: 0.8, cej: 1.1, boca: 't' })
    nube(560, 250, 0.68, 'duda')
  },
  'diversidad/matching-4': () => {
    L.aula()
    g('vale', 380, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    g('diego', 1520, 480, 1.45, { pose: 'ofrece', mira: -0.8, cej: 0.8, boca: 't' })
    con(
      () => {
        somb(() => F(caja(-150, -100, 300, 200, 22), '#000'))
        F(caja(-150, -100, 300, 200, 22), '#f4c65a')
        F(circ(-105, 0, 18), '#4a2a4c')
        ic('nota', 40, 0, 1.35, '#7a4a1c', '#f4c65a')
      },
      { x: 960, y: 480, r: -0.08, s: 1.25 },
    )
  },
  'diversidad/practice-1': () => cara('lia', 'sala'),
  'diversidad/practice-2': () => {
    L.sala()
    g('sam', 330, 460, 1.4, { pose: 'ofrece', mira: 0.7, boca: 'r' })
    g('diego', 1590, 460, 1.4, { pose: 'ofrece', mira: -0.7, boca: 'r' })
    mesa(950, '#6a5a86')
    for (const [x, i, k] of [
      [700, 'mic', '#c8506a'],
      [960, 'lupa', '#2f8b96'],
      [1220, 'laptop', '#d98a2c'],
    ])
      ficha(x, 560, 0.8, i, '', { c: k, si: 1.6, h: 400 })
  },
  'diversidad/toolkit-1': () => {
    L.aula()
    g('sam', 460, 450, 1.55, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    micro(960, 560, 1.35)
    g('noa', 1480, 460, 1.55, { pose: 'diceI', mira: -0.4, boca: 'h' })
  },
  'diversidad/toolkit-2': () => {
    L.biblio()
    g('sam', 440, 450, 1.6, { pose: 'ofrece', mira: 0.8, boca: 's' })
    con(
      () => {
        somb(() => F(caja(-230, -290, 460, 580, 26), '#000'))
        F(caja(-230, -290, 460, 580, 26), lg(0, -290, 0, 290, '#8a5ac8', '#4a2a86'))
        F(caja(-230, -290, 56, 580, [26, 0, 0, 26]), '#3a1f6c')
        ic('persona', 28, -100, 2.1, '#ffe2b0', '#7a4ac0')
      },
      { x: 1230, y: 480 },
    )
    cand(1230, 930, 0.95, 1)
  },
  'diversidad/toolkit-3': () => {
    L.cafe()
    g('sam', 560, 450, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    g('noa', 1370, 450, 1.55, { pose: 'piensa', mira: -0.8, boca: 's' })
    mesa(940, '#8a4b35')
    globo(960, 260, 1.4, '', { w: 250, h: 180, d: -1, fn: () => ic('duda', 0, 0, 1.4, '#7a4ac0') })
  },
  'diversidad/toolkit-4': () => {
    L.patio()
    g('sam', 400, 460, 1.5, { pose: 'ofrece', mira: 0.8, boca: 'r' })
    g('noa', 1560, 460, 1.5, { pose: 'ofrece', mira: -0.8, boca: 'r' })
    disco(980, 300, 118, 'llave', '#d98a2c')
    disco(830, 580, 118, 'mic', '#c8506a')
    disco(1130, 580, 118, 'grupo', '#7a4ac0')
  },
  'diversidad/toolkit-5': () => {
    L.aula()
    g('teo', 380, 440, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 'h' })
    ficha(960, 440, 1.35, 'persona', '', { c: '#7a4ac0', si: 2, w: 330, h: 400 })
    g('noa', 1600, 470, 1.45, { pose: 'pecho', mira: -0.8, cej: 0.8, boca: 's' })
    for (const x of [740, 1010, 1280]) silueta(x, 900, 1.2, { k: '#1c1e44' })
  },
  'diversidad/completion-1': () => {
    L.aula()
    g('sam', 340, 450, 1.45, { pose: 'altoD', mira: 0.8, boca: 'h' })
    g('noa', 1010, 470, 1.4, { pose: 'pecho', mira: -0.4, cej: 0.6, boca: 's' })
    g('teo', 1590, 460, 1.4, { pose: 'dice', mira: 0.8, boca: 'h' })
    mesa(950, '#6a5a86')
    foquito(1010, 210, 0.72)
  },
  'diversidad/completion-2': () => {
    L.aula()
    foquito(960, 420, 1.7)
    g('noa', 420, 460, 1.55, { pose: 'altoD', mira: 0.8, boca: 'r' })
    g('sam', 1520, 460, 1.55, { pose: 'ofrece', mira: -0.8, boca: 'r' })
  },
  'diversidad/safety_plan-1': () => {
    L.sala()
    g('noa', 1480, 460, 1.5, { pose: 'dice', mira: -0.6, boca: 'h' })
    g('sam', 860, 460, 1.5, { pose: 'para', mira: -0.8, boca: 's' })
    g('teo', 290, 470, 1.4, { pose: 'cruz', mira: 0.8, boca: 's' })
    mesa(960, '#6a5a86')
    globo(1230, 230, 1.3, '', { w: 260, h: 170, d: 1, fn: () => ic('mic', 0, 0, 1.3, '#c8506a') })
  },
  'diversidad/safety_plan-2': () => {
    L.patio()
    g('sam', 560, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    g('noa', 1370, 460, 1.55, { pose: 'cruz', mira: -0.6, cej: 0.4, boca: 's' })
    globo(950, 260, 1.45, '', {
      w: 330,
      h: 180,
      d: -1,
      fn: () => {
        ic('globo', -75, 0, 1.05, '#7a4ac0', '#fff6e6')
        ic('reloj', 75, 0, 1.05, '#d98a2c', '#fff6e6')
      },
    })
  },
  'diversidad/safety_plan-3': () => {
    L.cafe()
    osc(0.12)
    g('noa', 420, 460, 1.55, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    for (const [x, y, i, k] of [
      [960, 330, 'grupo', '#c8506a'],
      [1340, 330, 'libro', '#2f8b96'],
      [960, 730, 'mega', '#d98a2c'],
      [1340, 730, 'mano', '#7a4ac0'],
    ])
      ficha(x, y, 1.12, i, '', { c: k, si: 1.7, w: 310, h: 310, sel: i == 'grupo' })
    g('sam', 1740, 520, 1.25, { mira: -0.8, boca: 's' })
  },
  'diversidad/safety_plan-4': () => {
    L.aula()
    g('noa', 960, 450, 1.55, { pose: 'altoD', boca: 'r' })
    gente3(
      [
        ['sam', 330],
        ['teo', 1600],
      ],
      480,
      1.35,
      { boca: 'r', pose: 'ofrece' },
    )
    cartel(960, 900, 1.6, 'Noa', { i: 'mic', c1: '#c8506a', c2: '#8a2f4a', ki: '#ffe2b0' })
    foquito(660, 320, 0.85)
  },
  'prevencion/guided-1': () => {
    L.lab()
    osc(0.15)
    g('diego', 330, 450, 1.45, { pose: 'piensa', mira: 0.8, cej: 0.5, boca: 's' })
    mesa(930, '#3f4a7a')
    laptop(1130, 920, 1.95, () => {
      ic('escudo', 0, -80, 1.05, '#c8506a')
      direccion(20, 'un', 'l', 'versidad')
    })
  },
  'prevencion/guided-2': () => {
    L.biblio()
    osc(0.2)
    g('diego', 380, 460, 1.55, { pose: 'cabeza', mira: 0.8, cej: 1.1, boca: 't' })
    con(
      () => {
        somb(() => F(caja(-300, -330, 600, 660, 34), '#000'))
        F(caja(-300, -330, 600, 660, 34), '#fff6e2')
        F(caja(-300, -330, 600, 130, [34, 34, 0, 0]), '#c8304f')
        ic('candado', 0, -265, 0.95, '#fff', '#c8304f')
        letra('10:00', 0, -70, 150, { c: '#c8304f' })
        R('M-190,60H190', '#8a7a92', 16)
        boton(200, '#e0405f', 320)
      },
      { x: 1180, y: 530, s: 1.15 },
    )
  },
  'prevencion/guided-3': () => {
    L.sala()
    osc(0.2)
    g('diego', 380, 460, 1.55, { pose: 'tel', mira: 0.8, cej: 0.7, boca: 's' })
    telf(1010, 540, 1.8, () => {
      F(caja(-80, -120, 160, 100, 20), '#2f9e78')
      for (let i = 0; i < 4; i++) F(circ(-48 + i * 32, -70, 11), '#fff')
      F(caja(-80, 20, 130, 90, [20, 20, 20, 5]), '#c8506a')
      ic('duda', -15, 64, 0.65, '#fff')
    })
    silueta(1580, 460, 1.7, { k: '#1a1c3c' })
    con(() => R('M1440,400A150,150 0 0 1 1720,400', '#8f97b8', 26))
    F(caja(1405, 390, 52, 100, 24), '#c8506a')
  },
  'prevencion/guided-4': () => {
    L.patio()
    g('diego', 520, 460, 1.6, { pose: 'dice', mira: 0.8, boca: 'r' })
    escd(1230, 540, 1.75, { c: '#c8506a', lz: '255,140,160', i: 'lupa' })
  },
  'prevencion/decision-1': () => {
    L.lab()
    osc(0.15)
    g('diego', 380, 450, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    mesa(930, '#3f4a7a')
    laptop(1130, 920, 1.8, () => {
      F(caja(-170, -115, 340, 230, 12), '#fff6e2')
      ic('escudo', 0, -60, 0.95, '#c8506a')
      R('M-110,10H110', '#8a7a92', 12)
      boton(70, '#c8506a', 200)
    })
    cursor(1150, 760, 1.6)
  },
  'prevencion/decision-2': () => {
    L.biblio()
    g('diego', 380, 450, 1.5, { pose: 'mesa', mira: 0.8, boca: 's' })
    mesa(930, '#3f4a7a')
    laptop(1020, 920, 1.7, () => {
      direccion(-80, '', 'universidad', '', '#2a2350')
      ic('casa', 0, 40, 1.2, '#ffd27a')
    })
    sobre(1660, 760, 0.75, 0, { c: '#a89c98', r: 0.1 })
  },
  'prevencion/decision-3': () => {
    L.cafe()
    osc(0.2)
    g('diego', 360, 450, 1.5, { pose: 'tel', mira: 0.8, boca: 's' })
    sobre(860, 540, 1.05, 0, { sello: '#c8506a', si: 'enlace' })
    for (const [n, x, y] of [
      ['teo', 1500, 240],
      ['iris', 1740, 480],
      ['noa', 1500, 720],
    ]) {
      con(() => {
        F(circ(x, y, 128), '#2b3a86')
        c.save()
        c.clip(circ(x, y, 120))
        g(n, x, y - 8, 1.05, { mira: -0.6 })
        c.restore()
        R(circ(x, y, 124), '#ffd27a', 9)
      })
      flecha(1060, 540 + (y - 540) * 0.25, x - 180, y, '#ffd27a', 17)
    }
  },
  'prevencion/decision-4': () => {
    L.oficina()
    g('diego', 420, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    g('luis', 1540, 450, 1.55, { pose: 'ofrece', mira: -0.8, boca: 's' })
    mesa(950, '#8a4b35')
    escd(980, 550, 1.15, { c: '#c8506a', lz: '255,140,160' })
  },
  'prevencion/matching-1': () => {
    L.sala()
    osc(0.25)
    sobre(960, 860, 2.1, 0)
    lupa(960, 440, 2.6, () => {
      letra('un', -52, 2, 62, { c: '#2a2350' })
      letra('l', -6, 2, 72, { c: '#e0405f' })
      letra('ve', 38, 2, 62, { c: '#2a2350' })
    })
    g('diego', 330, 450, 1.45, { pose: 'piensa', mira: 0.8, boca: 's' })
  },
  'prevencion/matching-2': () => {
    L.lab()
    osc(0.2)
    g('diego', 420, 460, 1.55, { pose: 'cabeza', mira: 0.8, cej: 1.1, boca: 't' })
    reloj(1100, 520, 3, 11.8, { m: '#e0405f' })
    cand(1590, 860, 1.15, 1, { c: '#e8506a' })
  },
  'prevencion/matching-3': () => {
    L.pasillo()
    osc(0.2)
    g('diego', 370, 460, 1.5, { pose: 'piensa', mira: 0.8, boca: 's' })
    con(
      () => {
        somb(() => F(caja(-210, -75, 420, 150, 75), '#000'))
        F(caja(-210, -75, 420, 150, 75), '#2f9e78')
        ic('escudo', -120, 0, 0.9, '#fff', '#2f9e78')
        R('M-50,0H140', '#fff', 20)
      },
      { x: 960, y: 360 },
    )
    R('M960,450C960,760 1100,800 1350,800', '#ffd27a', 20)
    flecha(1330, 800, 1410, 800, '#ffd27a', 20)
    disco(1580, 790, 160, 'alerta', '#c8304f')
  },
  'prevencion/matching-4': () => {
    L.cafe()
    osc(0.2)
    g('diego', 380, 460, 1.5, { pose: 'cruz', mira: 0.8, cej: 0.6, boca: 's' })
    globo(1180, 510, 2.4, '', {
      w: 400,
      h: 270,
      d: 1,
      fn: () => {
        ic('llave', -110, 0, 1.15, '#d98a2c')
        ic('tel', 0, 0, 1.15, '#2f8b96')
        ic('duda', 110, 0, 1.25, '#c8304f')
      },
    })
  },
  'prevencion/practice-1': () => cara('diego', 'lab'),
  'prevencion/practice-2': () => {
    L.oficina()
    osc(0.1)
    g('diego', 420, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 'r' })
    sobre(960, 560, 1.15, 0, { sello: '#c8304f', si: 'alerta' })
    flecha(1170, 560, 1310, 560)
    escd(1580, 550, 1.05, { c: '#c8506a', lz: '255,140,160' })
  },
  'prevencion/classification-1': () => {
    L.lab()
    osc(0.2)
    g('diego', 380, 460, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    con(() => laptop(1000, 760, 1.05, () => ic('reloj', 0, 0, 1.6, '#8f97b8')), { a: 0.75 })
    telf(1560, 560, 1.35, () => ic('reloj', 0, 0, 1.5, '#8f97b8'), { r: 0.06 })
    disco(1270, 840, 92, 'equis', '#5a6596')
  },
  'prevencion/classification-2': () => {
    L.sala()
    osc(0.15)
    g('diego', 380, 460, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    telf(1010, 540, 1.8, () =>
      [
        ['musica', '#d98a2c'],
        ['camara', '#2f8b96'],
        ['globo', '#7a4ac0'],
      ].forEach(([i, k], j) => {
        const x = j % 2 ? 48 : -48,
          y = -90 + ((j / 2) | 0) * 100
        F(caja(x - 40, y - 40, 80, 80, 20), k)
        ic(i, x, y, 0.55, '#fff', k)
      }),
    )
    for (const [x, y, i, k, r] of [
      [1420, 330, 'balon', '#c8506a', 0.2],
      [1660, 520, 'pin', '#3a6ab0', -0.15],
      [1430, 760, 'calend', '#8a5a34', 0.12],
    ])
      ficha(x, y, 0.62, i, '', { c: k, si: 1.6, r })
  },
  'prevencion/classification-3': () => {
    L.oficina()
    osc(0.12)
    g('diego', 380, 460, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
    sobre(980, 560, 1.4, 0, { sello: '#c8506a', si: 'persona' })
    telf(
      1500,
      540,
      1.5,
      () => {
        ic('tel', 0, -40, 1.5, '#ffd27a')
        F(circ(0, 100, 44), '#c8506a')
        ic('persona', 0, 100, 0.55, '#fff')
      },
      { r: 0.05 },
    )
  },
  'prevencion/classification-4': () => {
    L.biblio()
    osc(0.1)
    g('diego', 380, 460, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
    codigo(970, 530, 1.4, '#c8506a')
    R('M1215,300V800', 'rgba(255,255,255,.45)', 10)
    telf(1500, 540, 1.5, () => ic('candado', 0, 0, 1.5, '#ffd27a', '#26356f'))
  },
  'prevencion/toolkit-1': () => {
    L.lab()
    osc(0.15)
    g('diego', 380, 460, 1.5, { pose: 'dice', mira: 0.8, boca: 's' })
    con(
      () => {
        somb(() => F(caja(-380, -320, 760, 640, 40), '#000'))
        F(caja(-380, -320, 760, 640, 40), lg(0, -320, 0, 320, '#5a6596', '#2c3460'))
        F(caja(-330, -270, 660, 540, 24), '#1d2450')
        ;[
          ['#ffd257', -210],
          ['#ff9aa8', -70],
          ['#7dd3fc', 70],
          ['#6ee7b7', 210],
        ].forEach(([k, x]) => {
          R(`M${x},-250V-170`, '#8f97b8', 9)
          llave(x, -20, 2.1, 0, k)
        })
      },
      { x: 1210, y: 540 },
    )
  },
  'prevencion/toolkit-2': () => {
    L.biblio()
    osc(0.12)
    g('diego', 360, 460, 1.5, { pose: 'tel', mira: 0.8, boca: 's' })
    cand(900, 840, 1.2, 1, { c: '#c8506a', dig: 1 })
    R('M1110,600H1190M1150,560V640', '#ffd27a', 24)
    telf(1370, 560, 1.25, () => {
      ic('escudo', 0, -10, 1.7, '#58e0a6')
    })
    codigo(1700, 640, 0.95, '#c8506a')
  },
  'prevencion/toolkit-3': () => {
    L.patio()
    g('diego', 420, 460, 1.55, { pose: 'dice', mira: 0.8, boca: 's' })
    R('M1390,300A300,280 0 1 0 1530,600', '#ffd27a', 28)
    con(() => F('M40,0L-34,-56V56Z', '#ffd27a'), { x: 1400, y: 306, r: 0.6 })
    sobre(1120, 540, 0.85, 0)
    telf(1370, 550, 0.8, () => ic('tel', 0, 0, 1.5, '#ffd27a'))
  },
  'prevencion/toolkit-4': () => {
    L.sala()
    osc(0.15)
    g('diego', 360, 460, 1.5, { pose: 'apuntaD', mira: 0.8, boca: 's' })
    tablero(1010, 540, 1.05, [
      ['laptop', '#2f9e78'],
      ['tel', '#2f9e78'],
      ['laptop', '#8f97b8'],
    ])
    cal(1590, 540, 1.35, 'Cada mes', '1', { c: '#c8506a' })
  },
  'prevencion/toolkit-5': () => {
    L.cafe()
    osc(0.2)
    g('diego', 380, 460, 1.5, { pose: 'ofrece', mira: 0.8, boca: 's' })
    llave(830, 520, 3.2, 0)
    for (const [y, t] of [
      [260, '1'],
      [540, '2'],
      [820, '3'],
    ]) {
      flecha(960, 540 + (y - 540) * 0.25, 1230, y, '#ffd27a', 16)
      llave(1370, y, 1.75, 0)
      letra(t, 1500, y + 6, 130, { c: '#ffd257' })
    }
  },
  'prevencion/completion-1': () => {
    L.sala()
    osc(0.25)
    g('diego', 400, 460, 1.55, { pose: 'tel', mira: 0.8, cej: 0.9, boca: 't' })
    telf(1080, 540, 1.85, () => {
      ic('campana', 0, -120, 0.95, '#ffd27a')
      letra('¿Eres tú?', 0, -24, 32)
      F(caja(-80, 20, 160, 58, 29), '#5a6596')
      ic('check', 0, 49, 0.5, '#fff')
      F(caja(-80, 94, 160, 58, 29), '#5a6596')
      ic('cruz', 0, 123, 0.45, '#fff')
    })
    disco(1520, 330, 98, 'campana', '#c8506a')
    disco(1640, 590, 98, 'campana', '#d98a2c')
    disco(1500, 840, 98, 'campana', '#7a4ac0')
  },
  'prevencion/completion-2': () => {
    L.biblio()
    g('diego', 520, 460, 1.6, { pose: 'ofrece', mira: 0.8, boca: 'r' })
    cand(1250, 900, 1.75, 1, { c: '#c8506a', dig: 1 })
  },
  // Escenas de Inicio: no pertenecen a ningún curso
  'inicio/camino': () => {
    const q = TODO()
    F(q, lg(0, 0, 0, 820, '#1a2258', '#54408a', '#c4708a', '#f7a48e'))
    mancha(q, 0.35, 3)
    estrellas(70, 6, 360)
    luz(1560, 600, 700, '255,170,170', 0.45)
    for (const [x, y, k] of [
      [520, 300, 1],
      [1100, 200, 0.8],
      [1750, 330, 1],
    ])
      F(circ(x, y, 170 * k, 13 * k), 'rgba(255,205,190,.28)')
    F('M-300,760Q200,600 760,720T1500,640T2300,720V1500H-300Z', '#5a4a86')
    campus()
    const g = new Path2D('M-300,850Q400,760 1000,790T2300,770V1500H-300Z')
    F(g, lg(0, 770, 0, 1100, '#4f8a6c', '#1f4650'))
    mancha(g, 0.6, 2)
    F(
      'M1560,790H1672C1700,850 1420,850 1300,880C1120,925 1500,960 1330,1010C1180,1050 900,1060 820,1100H-60C160,1000 760,1000 900,950C1010,905 900,880 1140,845C1330,820 1560,830 1560,790Z',
      lg(0, 790, 0, 1090, '#f3cbbd', '#a07890'),
    )
    for (const [x, y, s] of [
      [1080, 800, 0.9],
      [1950, 810, 1.15],
      [60, 860, 1.3],
      [700, 820, 0.95],
    ])
      arbol(x, y, s)
    for (const [x, y, s] of FAROLES) {
      R(`M${x},${y}v${-230 * s}`, '#2c1c44', 11 * s)
      F(caja(x - 24 * s, y - 8 * s, 48 * s, 12 * s, 4), '#2c1c44')
      F(caja(x - 21 * s, y - 282 * s, 42 * s, 54 * s, 9 * s), '#f6ecff')
      F(`M${x - 30 * s},${y - 282 * s}h${60 * s}l${-30 * s},${-24 * s}Z`, '#2c1c44')
      luz(x, y - 255 * s, 230 * s, '205,170,255', 0.8)
    }
    for (const [n, x, p, m] of [
      ['diego', 330, 'dice', 0.6],
      ['sam', 455, 'altoD', 0.6],
      ['ana', 575, 'abajo', 0.5],
    ])
      per(n, x, 712, 0.44, { pie: 1, pose: p, boca: 'r', mira: m })
  },
  'inicio/ruta': () => {
    const q = TODO()
    F(q, lg(0, 0, 0, 760, '#1a2258', '#54408a', '#c4708a', '#f7a48e'))
    mancha(q, 0.35, 3)
    estrellas(80, 6, 340)
    luz(1650, 560, 650, '255,170,170', 0.45)
    for (const [x, y, k] of [
      [1000, 170, 1],
      [1500, 250, 0.8],
    ])
      F(circ(x, y, 170 * k, 13 * k), 'rgba(255,205,190,.28)')
    F('M-300,640Q300,520 860,640T1600,560T2300,640V1500H-300Z', '#5a4a86')
    con(campus, { x: 480, y: 20, s: 0.75 })
    const g = new Path2D('M-300,670Q400,600 1000,620T2300,600V1500H-300Z')
    F(g, lg(0, 650, 0, 1100, '#4f8a6c', '#1f4650'))
    mancha(g, 0.6, 2)
    R(RUTA, 'rgba(30,20,50,.28)', 86)
    R(RUTA, '#d9a9ac', 74)
    R(RUTA, '#efc9bd', 58)
    for (const [x, y, s] of [
      [90, 690, 1.1],
      [660, 680, 0.7],
      [1060, 670, 0.65],
      [1890, 760, 1.2],
    ])
      arbol(x, y, s)
  },
}
async function prepararPiezas() {
  await ready({ E: [], L: [], slug: '' })
}
function pieza(clave) {
  // instante fijo: poses en reposo y nadie parpadeando
  T = 1.6
  A = -20
  Z = -10
  LO = 0
  c = main
  c.setTransform(S, 0, 0, S, 0, 0)
  c.globalAlpha = 1
  PIEZAS[clave]()
  vin(0.28)
  grano()
  return cv.toDataURL('image/webp', 0.86)
}
