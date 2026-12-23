const burbuja = (x, y, s, txt, o = {}) =>
  con(
    () => {
      const W2 = mide(txt, 600, 40) + 64,
        p = caja(-W2 / 2, -42, W2, 84, [30, 30, 30, 8])
      con(() => {
        c.shadowColor = 'rgba(0,0,0,.5)'
        c.shadowBlur = 22 * S
        c.shadowOffsetY = 10 * S
        F(p, '#000')
      })
      F(p, lg(0, -42, 0, 42, o.c1 || '#ff6b7d', o.c2 || '#d63a58'))
      mancha(p, 0.25)
      letra(txt, 0, 2, 40, { w: 600 })
    },
    { x, y, s, r: o.r || 0, a: o.a ?? 1 },
  )
const ventana = (x, y, w2, h) => {
  c.save()
  const p = caja(x, y, w2, h, 8)
  c.clip(p)
  F(p, lg(0, y, 0, y + h, '#0c1440', '#2c3a78', '#6a4d80'))
  con(() => estrellas(40, 4, y + h * 0.5))
  const r = rnd(12)
  for (let i = 0; i < 14; i++) {
    const bx = x + (i * w2) / 13 - 40,
      bh = 70 + r() * 190
    F(caja(bx, y + h - bh, 70, bh, 2), i % 2 ? '#0d1330' : '#131b40')
    for (let j = 0; j < 8; j++)
      if (r() > 0.45)
        F(
          caja(bx + 12 + (j % 3) * 18, y + h - bh + 16 + ((j / 3) | 0) * 30, 9, 13, 1),
          r() > 0.4 ? '#ffcf82' : '#5a6399',
        )
  }
  c.restore()
  R(p, '#2b2240', 18)
  R(`M${x + w2 / 2},${y}v${h}M${x},${y + h * 0.42}h${w2}`, '#2b2240', 10)
}
const telefono = (x, y, s, r, dentro) =>
  con(
    () => {
      const p = caja(-110, -215, 220, 430, 34)
      con(() => {
        c.shadowColor = 'rgba(0,0,0,.6)'
        c.shadowBlur = 40 * S
        c.shadowOffsetY = 16 * S
        F(p, '#0a0b14')
      })
      R(p, '#55608a', 5)
      const q = caja(-98, -203, 196, 406, 24)
      F(q, lg(0, -200, 0, 200, '#1c2a5e', '#3a2a6a'))
      c.save()
      c.clip(q)
      dentro && dentro()
      c.restore()
      F(caja(-32, -194, 64, 16, 8), '#0a0b14')
    },
    { x, y, s, r },
  )
const corazon = 'M0,120C-150,20 -150,-100 -70,-110C-30,-114 -8,-86 0,-62C8,-86 30,-114 70,-110C150,-100 150,20 0,120Z'
// ───── tiempo y sonido
let D,
  ES,
  A = 0,
  Z = 0,
  LO = 0
const SON = new Map()
const nor = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]/g, '')
const p = (pal, n = 0) => {
  const q = nor(pal),
    l = ES.w.filter((x) => nor(x.t) == q)
  if (!l[n]) throw Error('sin palabra ' + pal + ' en ' + ES.k)
  return l[n].a - 0.04
}
const son = (tipo, a, g = 1) => {
  if (a >= A - 0.3 && a < Z) SON.set(tipo + '@' + a.toFixed(2), [tipo, a, g])
}
const pp = (a, s = 'pop', g) => {
    if (s) son(s, a, g)
    return rebote(cl(T, a, a + 0.36))
  },
  ent = (a, d = 0.5) => eo(cl(T, a, a + d)),
  sua = (a, d = 0.6) => eio(cl(T, a, a + d)),
  hay = (a) => T >= a
// caída con rebote: devuelve el desplazamiento vertical desde arriba
const cae = (a, alt = 900, s = 'golpe') => {
  if (s) son(s, a + 0.4, 0.6)
  const k = T - a
  if (k < 0) return -alt * 3
  if (k < 0.42) return -alt + alt * (k / 0.42) ** 2
  const u = k - 0.42
  return u < 0.24 ? -30 * (1 - ((u - 0.12) / 0.12) ** 2) : 0
}
const cam = (fn, o = {}) =>
  camara(
    (o.x ?? 960) + sin(T * 0.45) * (o.v ?? 7),
    (o.y ?? 540) + cos(T * 0.37) * 4,
    (o.z ?? 1.02) + LO * (o.d ?? 0.007),
    fn,
  )
const temb = (a, f = 14) => (T > a ? Math.exp(-(T - a) * 7) * sin((T - a) * 70) * f : 0)
// ───── poses de brazos
const POSE = {
  mesa: [
    [
      [-92, 180],
      [-145, 320],
      [-40, 380],
    ],
    [
      [92, 180],
      [145, 320],
      [40, 380],
    ],
  ],
  abajo: [
    [
      [-92, 180],
      [-142, 320],
      [-96, 430],
    ],
    [
      [92, 180],
      [142, 320],
      [96, 430],
    ],
  ],
  tel: [
    [
      [-92, 180],
      [-130, 310],
      [-34, 268],
    ],
    [
      [92, 180],
      [130, 310],
      [34, 268],
    ],
  ],
  // sostiene un teléfono dibujado con telf(..., { de })
  movil: [
    [
      [-92, 180],
      [-130, 310],
      [-86, 322],
    ],
    [
      [92, 180],
      [130, 310],
      [86, 322],
    ],
  ],
  paraguas: [
    [
      [-92, 180],
      [-142, 320],
      [-96, 430],
    ],
    [
      [92, 180],
      [165, 270],
      [130, 150],
    ],
  ],
  pecho: [
    [
      [-92, 180],
      [-150, 290],
      [-30, 240],
    ],
    [
      [92, 180],
      [142, 320],
      [96, 430],
    ],
  ],
  dice: [
    [
      [-92, 180],
      [-142, 320],
      [-60, 390],
    ],
    [
      [92, 180],
      [165, 300],
      [185, 205],
    ],
  ],
  diceI: [
    [
      [-92, 180],
      [-165, 300],
      [-185, 205],
    ],
    [
      [92, 180],
      [142, 320],
      [60, 390],
    ],
  ],
  apuntaD: [
    [
      [-92, 180],
      [-142, 320],
      [-80, 410],
    ],
    [[92, 180], [185, 215], [262, 180], 'a'],
  ],
  apuntaI: [
    [[-92, 180], [-185, 215], [-262, 180], 'a'],
    [
      [92, 180],
      [142, 320],
      [80, 410],
    ],
  ],
  alto: [
    [
      [-92, 180],
      [-185, 110],
      [-150, -30],
    ],
    [
      [92, 180],
      [185, 110],
      [150, -30],
    ],
  ],
  altoD: [
    [
      [-92, 180],
      [-142, 320],
      [-96, 430],
    ],
    [
      [92, 180],
      [190, 120],
      [165, -20],
    ],
  ],
  altoI: [
    [
      [-92, 180],
      [-190, 120],
      [-165, -20],
    ],
    [
      [92, 180],
      [142, 320],
      [96, 430],
    ],
  ],
  cruz: [
    [
      [-92, 180],
      [-140, 330],
      [48, 300],
    ],
    [
      [92, 180],
      [140, 330],
      [-48, 282],
    ],
  ],
  para: [
    [
      [-92, 180],
      [-142, 320],
      [-80, 410],
    ],
    [
      [92, 180],
      [165, 270],
      [150, 120],
    ],
  ],
  piensa: [
    [
      [-92, 180],
      [-130, 330],
      [40, 320],
    ],
    [
      [92, 180],
      [150, 300],
      [34, 112],
    ],
  ],
  cabeza: [
    [
      [-92, 180],
      [-165, 120],
      [-64, 0],
    ],
    [
      [92, 180],
      [165, 120],
      [64, 0],
    ],
  ],
  ofrece: [
    [
      [-92, 180],
      [-150, 290],
      [-110, 250],
    ],
    [
      [92, 180],
      [150, 290],
      [110, 250],
    ],
  ],
  abrazaD: [
    [
      [-92, 180],
      [-142, 320],
      [-80, 410],
    ],
    [[92, 180], [190, 240], [240, 200], 'a'],
  ],
  abrazaI: [
    [[-92, 180], [-190, 240], [-240, 200], 'a'],
    [
      [92, 180],
      [142, 320],
      [80, 410],
    ],
  ],
}
const per = (n, x, y, s, o = {}) =>
  persona(n, x, y, s, {
    f: n.length * 1.7 + (n.charCodeAt(0) % 5),
    ...o,
    luz: o.luz || [x < 960 ? 1 : -1, LZ, 0.5],
  })
let LZ = '255,190,110'
const hablan = (a, b = 99, q = 's') => (T >= a && T < b ? 'h' : q)
// ───── lugares
const osc = (a, col = '8,10,30') => {
  if (a > 0) {
    c.fillStyle = `rgba(${col},${a})`
    c.fillRect(-500, -500, W + 1000, H + 1000)
  }
}
const lampara = (x, y, k = 1) => {
  con(
    () => {
      R('M0,-900V-86', '#16112a', 7)
      F('M-105,0Q-90,-84 0,-88Q90,-84 105,0Z', lg(0, -88, 0, 0, '#e2853a', '#8f3f2c'))
      F(circ(0, 2, 34, 20), k > 0.1 ? '#fff0c4' : '#3a3550')
    },
    { x, y, r: sin(T * 1.2 + x) * 0.02 },
  )
  luz(x, y + 20, 740, '255,178,90', 0.6 * k)
  luz(x, y + 40, 240, '255,220,160', 0.7 * k)
}
const planta = (x, y, s) =>
  con(
    () => {
      for (let i = 0; i < 7; i++)
        con(
          () => {
            const h = F('M0,0C-34,-50 -26,-120 0,-160C26,-120 34,-50 0,0Z', lg(0, -160, 0, 0, '#4fae7a', '#1d5a48'))
            R('M0,-8V-140', 'rgba(10,40,30,.35)', 4)
          },
          { r: (i - 3) * 0.36 + sin(T + i) * 0.015, s: 0.9 - Math.abs(i - 3) * 0.08 },
        )
      F('M-46,-10H46L34,76H-34Z', lg(-46, 0, 46, 0, '#d0713f', '#7d3626'))
    },
    { x, y, s },
  )
const libros = (x, y, w2, h, sem) => {
  const r = rnd(sem)
  let X = x
  while (X < x + w2 - 16) {
    const b = 16 + r() * 20,
      al = h * (0.62 + r() * 0.34),
      k = ['#a5344a', '#d39a4a', '#2a7f8f', '#6a4a8f', '#e8d8b8', '#33507f', '#b85c3a'][(r() * 7) | 0]
    if (r() > 0.1) {
      F(caja(X, y + h - al, Math.min(b, x + w2 - X), al, 3), lg(X, 0, X + b, 0, k, mez2(k, -0.4)))
      F(caja(X + 3, y + h - al + 12, Math.max(2, b - 8), 5, 1), 'rgba(255,235,190,.5)')
    }
    X += b + 2
  }
}
const estante = (x, y, w2, n, sem, alto = 150) => {
  F(caja(x - 14, y - 14, w2 + 28, n * alto + 28, 6), '#4a2a2c')
  F(caja(x, y, w2, n * alto, 3), '#241528')
  for (let i = 0; i < n; i++) {
    libros(x + 6, y + i * alto + 8, w2 - 12, alto - 24, sem + i)
    F(caja(x, y + (i + 1) * alto - 16, w2, 16, 2), '#6b3d34')
  }
}
const tapiz = (x, y, w2, h) => {
  c.save()
  c.clip(caja(x, y, w2, h, 4))
  F(caja(x, y, w2, h, 4), '#8a2f4a')
  for (let j = 0; j * 36 < h; j++) {
    F(caja(x, y + j * 36, w2, 18, 0), ['#c33d63', '#e5a13a', '#28808f', '#5b2e86'][j % 4])
    for (let i = 0; i * 36 < w2 + 36; i++)
      F(`M${x + i * 36},${y + j * 36 + 9}l14,-14l14,14l-14,14Z`, ['#f4c65a', '#5b2e86', '#f3e0c0'][(i + j) % 3])
  }
  c.restore()
  for (let i = 0; i < w2 / 12; i++) R(`M${x + 6 + i * 12},${y + h}v26`, '#e5a13a', 4)
}
const pared = (a, b, d) => {
  const q = caja(-300, -300, W + 600, H + 600, 0)
  F(q, lg(0, 0, 0, H, a, b, d))
  mancha(q, 0.6, 2.4)
}
const reloj = (x, y, s, h = T * 0.3, o = {}) =>
  con(
    () => {
      F(circ(0, 0, 80), o.c || '#f3e0c0')
      R(circ(0, 0, 80), '#3a2142', 14)
      for (let i = 0; i < 12; i++) con(() => F(caja(-3, -66, 6, i % 3 ? 8 : 15, 2), '#3a2142'), { r: (i * PI) / 6 })
      con(() => F(caja(-5, -42, 10, 48, 5), '#3a2142'), { r: h / 12 })
      con(() => F(caja(-3.5, -60, 7, 66, 4), o.m || '#c33d63'), { r: h })
      F(circ(0, 0, 8), '#3a2142')
    },
    { x, y, s },
  )
// Los lugares de la universidad donde ocurren las historias. Cada uno se dibuja una sola vez y se reutiliza.
const TODO = () => caja(-300, -300, W + 600, H + 600, 0)
const rotulo = (x, y, txt, o = {}) => {
  const t = o.t || 34,
    w2 = mide(txt, 700, t) + t * 1.5
  F(caja(x - w2 / 2, y - t * 0.95, w2, t * 1.9, 8), o.c || '#f0e2c4')
  R(caja(x - w2 / 2, y - t * 0.95, w2, t * 1.9, 8), 'rgba(20,14,40,.45)', 4)
  letra(txt, x, y + 1, t, { c: o.k || '#2c2350' })
}
// torre del reloj: el símbolo del campus, se repite en ventanas y exteriores
const torre = (x, y, s) =>
  con(
    () => {
      F(caja(-46, -330, 92, 330, 0), lg(-46, 0, 46, 0, '#dcb48a', '#8f5c66'))
      F(caja(-56, -340, 112, 16, 2), '#8a3f42')
      F('M-54,-340L0,-430L54,-340Z', lg(0, -430, 0, -340, '#c4573e', '#83343a'))
      R('M0,-430v-46', '#3a2550', 6)
      F('M2,-476h44l-12,14l12,14h-44Z', '#f0b545')
      F(circ(0, -276, 33), '#fff1cc')
      R(circ(0, -276, 33), '#5a3148', 7)
      R('M0,-276V-298M0,-276L15,-268', '#3a2142', 5)
      for (const b of [-200, -120]) F(`M-17,${b + 52}V${b + 14}A17,17 0 0 1 17,${b + 14}V${b + 52}Z`, '#ffd488')
    },
    { x, y, s },
  )
const arbol = (x, y, s) =>
  con(
    () => {
      F('M-14,0C-9,-60 -11,-100 -7,-150H9C10,-100 11,-60 18,0Z', '#5a3436')
      for (const [a, b, z] of [
        [-48, -170, 58],
        [0, -220, 70],
        [52, -168, 58],
        [0, -150, 54],
      ])
        mancha(F(circ(a, b, z), rg(a - 18, b - 24, z * 1.4, '#6fb884', '#28625a')), 0.5)
    },
    { x, y, s },
  )
const edificio = (x, y, w2, h, o = {}) => {
  F(caja(x, y - h, w2, h, 0), lg(0, y - h, 0, y, o.c1 || '#e2bd94', o.c2 || '#a06a68'))
  F(caja(x - 10, y - h - 14, w2 + 20, 20, 3), '#a5483e')
  const n = Math.max(2, Math.round(w2 / 90)),
    m = Math.max(1, Math.round(h / 105))
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const X = x + ((i + 0.5) * w2) / n - 19,
        Y = y - h + 28 + (j * (h - 20)) / m
      F(`M${X},${Y + 58}V${Y + 19}A19,19 0 0 1 ${X + 38},${Y + 19}V${Y + 58}Z`, (i * 3 + j) % 4 ? '#ffdc94' : '#6b5480')
    }
}
const cieloCampus = (y0, y1, x = -300, w2 = W + 600) =>
  F(caja(x, y0, w2, y1 - y0, 0), lg(0, y0, 0, y1, '#33408a', [0.45, '#8a5c9a'], [0.8, '#ee9574'], '#ffcf8c'))
// ventana con vista al campus
const mirador = (x, y, w2, h, sem = 0) => {
  const p = caja(x, y, w2, h, 8)
  c.save()
  c.clip(p)
  cieloCampus(y, y + h, x, w2)
  const s = h / 480
  edificio(x + (sem % 2 ? w2 * 0.42 : -40), y + h - 40 * s, w2 * 0.62, 170 * s)
  torre(x + w2 * (sem % 2 ? 0.26 : 0.74), y + h - 34 * s, 0.86 * s)
  F(circ(x + w2 / 2, y + h + 40 * s, w2 * 0.8, 92 * s), '#3f7d63')
  arbol(x + w2 * (sem % 2 ? 0.8 : 0.22), y + h - 8 * s, 0.72 * s)
  F(`M${x + w2 * 0.1},${y}h${w2 * 0.16}l${-w2 * 0.2},${h}h${-w2 * 0.16}Z`, 'rgba(255,255,255,.09)')
  c.restore()
  R(p, '#e6d2b2', 16)
  R(`M${x + w2 / 2},${y}v${h}M${x},${y + h * 0.3}h${w2}`, '#e6d2b2', 9)
  F(caja(x - 18, y + h + 4, w2 + 36, 18, 4), '#c9a988')
}
const muro = (a, b, d, zocalo, y = 900) => {
  pared(a, b, d)
  if (zocalo) {
    F(caja(-300, y - 170, W + 600, 170, 0), zocalo)
    F(caja(-300, y - 178, W + 600, 12, 0), mez2(zocalo, 0.22))
  }
  const q = caja(-300, y, W + 600, 500, 0)
  F(q, lg(0, y, 0, y + 200, '#8d6470', '#40294c'))
  for (let i = -9; i <= 9; i++) R(`M${960 + i * 150},${y}L${960 + i * 330},${y + 300}`, 'rgba(255,225,190,.13)', 3)
  for (const k of [34, 96, 200]) R(`M-300,${y + k}H${W + 300}`, 'rgba(255,225,190,.13)', 3)
  mancha(q, 0.5, 2)
  F(caja(-300, y - 8, W + 600, 14, 0), mez2(zocalo || b, -0.45))
}
// luces de techo de aulas y pasillos
const tubos = (xs, y = 214) => {
  for (const x of xs) {
    F(caja(x - 130, y - 12, 260, 22, 8), '#fff3d2')
    F(caja(x - 138, y - 20, 276, 12, 5), '#2c2450')
  }
}
const aviso = (x, y, w2, h, k, r = 0) =>
  con(
    () => {
      F(caja(-w2 / 2 + 3, 4, w2, h, 2), 'rgba(15,10,30,.35)')
      F(caja(-w2 / 2, 0, w2, h, 2), k)
      F(caja(-w2 / 2 + 7, 9, w2 - 14, h * 0.3, 1), 'rgba(30,22,60,.35)')
      for (let i = 0; i < 2; i++)
        F(caja(-w2 / 2 + 7, h * (0.54 + i * 0.2), (w2 - 14) * (1 - i * 0.35), 4, 1), 'rgba(30,22,60,.45)')
      F(circ(0, 3, 5), '#c33d63')
    },
    { x, y, r },
  )
const cartelera = (x, y, w2, h, sem = 1) => {
  const q = F(caja(x, y, w2, h, 5), '#b98555')
  mancha(q, 0.7)
  R(q, '#5f382f', 12)
  const r = rnd(sem),
    n = Math.max(1, Math.floor((w2 - 20) / 74)),
    m = Math.max(1, Math.floor((h - 16) / 88))
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++)
      aviso(
        x + ((i + 0.5) * w2) / n,
        y + 14 + (j * (h - 14)) / m,
        52 + r() * 10,
        62 + r() * 10,
        ['#fff4da', '#8fd0cf', '#f5c868', '#f2a3a8', '#c7b4ea'][(r() * 5) | 0],
        (r() - 0.5) * 0.14,
      )
}
const lockers = (x, y, n, w2 = 56, h = 440) => {
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 2; j++) {
      const X = x + i * w2,
        Y = y - h + (j * h) / 2,
        k = ['#2f8b96', '#d9963a', '#2f8b96', '#b8476a'][(i + j * 2) % 4]
      F(caja(X + 2, Y + 2, w2 - 4, h / 2 - 4, 4), lg(X, 0, X + w2, 0, k, mez2(k, -0.3)))
      for (let z = 0; z < 3; z++) F(caja(X + 13, Y + 20 + z * 11, w2 - 26, 4, 1), 'rgba(15,12,40,.45)')
      F(caja(X + w2 - 17, Y + h / 4, 6, 24, 2), '#f0e2c4')
    }
}
const silla = (x, y, s, k = '#d9963a') =>
  con(
    () => {
      R('M-34,0L-28,-92M34,0L28,-92', '#2a2148', 8)
      F(caja(-44, -106, 88, 18, 7), mez2(k, -0.2))
      F(caja(-42, -206, 84, 78, 14), lg(0, -206, 0, -128, k, mez2(k, -0.3)))
      R('M-24,-104V-134M24,-104V-134', '#2a2148', 8)
    },
    { x, y, s },
  )
const pupitre = (x, y, s, k) =>
  con(
    () => {
      silla(0, -4, 1, k)
      F(caja(-92, -128, 184, 18, 6), '#e0b07a')
      F(caja(-92, -112, 184, 8, 3), '#93604a')
      R('M-78,-104V0M78,-104V0', '#2a2148', 9)
    },
    { x, y, s },
  )
const monitor = (x, y, s, k = '#2f6fa8') =>
  con(
    () => {
      F(caja(-13, -30, 26, 30, 2), '#1b1836')
      F(caja(-42, -6, 84, 10, 4), '#1b1836')
      F(caja(-84, -138, 168, 112, 8), '#1b1836')
      F(caja(-75, -129, 150, 92, 3), lg(-75, -129, 75, -37, mez2(k, 0.25), mez2(k, -0.25)))
      F(caja(-62, -116, 62, 8, 2), 'rgba(255,255,255,.6)')
      F(caja(-62, -100, 100, 6, 2), 'rgba(255,255,255,.32)')
      F(caja(-62, -87, 82, 6, 2), 'rgba(255,255,255,.32)')
    },
    { x, y, s },
  )
const LUGAR = {
  aula() {
    muro('#4a4c8c', '#6a5490', '#5c4680', '#3c3a72')
    mirador(-190, 250, 470, 400, 1)
    mirador(1640, 250, 470, 400, 0)
    const q = caja(420, 250, 1080, 440, 10)
    F(q, lg(420, 250, 1500, 690, '#2f7c68', '#1a4a48'))
    mancha(q, 0.7, 2)
    R(q, '#a8683f', 24)
    F(caja(420, 696, 1080, 20, 4), '#c08552')
    F(caja(560, 686, 60, 10, 3), '#fff4d8')
    F(caja(640, 686, 40, 10, 3), '#ffb9a8')
    rotulo(1570, 300, 'Aula 204', { t: 24 })
    tubos([560, 1360], 196)
    for (const [x, k] of [
      [120, '#d9963a'],
      [460, '#2f8b96'],
      [800, '#b8476a'],
      [1140, '#d9963a'],
      [1480, '#2f8b96'],
      [1820, '#b8476a'],
    ])
      pupitre(x, 930, 0.92, k)
  },
  pasillo(sin = []) {
    muro('#4c4a8a', '#75598e', '#604878', '#35607c', 850)
    F(caja(-300, 236, W + 600, 16, 0), '#8a6fa8')
    tubos([300, 960, 1620], 196)
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 420
      if (sin.includes(i)) continue
      F(caja(x - 14, 336, 218, 514, 6), '#2b2450')
      const q = F(caja(x, 350, 190, 500, 2), lg(x, 0, x + 190, 0, '#c98852', '#8a5444'))
      mancha(q, 0.5)
      F(caja(x + 54, 384, 82, 190, 6), '#2b2450')
      F(caja(x + 61, 391, 68, 176, 3), lg(0, 391, 0, 567, '#ffe3a0', '#e9a56c'))
      R(`M${x + 120},391l-52,176`, 'rgba(255,255,255,.4)', 9)
      F(caja(x + 152, 588, 12, 56, 5), '#f4c65a')
      rotulo(x + 95, 306, `Aula ${201 + i}`, { t: 24 })
    }
    if (sin.length < 5)
      for (let i = 0; i < 4; i++) {
        const x = 262 + i * 420
        if (i % 2) lockers(x + 6, 850, 3, 56, 420)
        else {
          cartelera(x, 400, 180, 220, i + 4)
          F(caja(x + 4, 768, 172, 20, 6), '#d9963a')
          R(`M${x + 24},788V850M${x + 156},788V850`, '#2b2450', 11)
        }
      }
  },
  biblio() {
    muro('#443f7c', '#6a4a78', '#52396a', null)
    for (let i = 0; i < 5; i++) {
      const x = -160 + i * 460
      if (i == 1 || i == 3) {
        const X = x + 40
        c.save()
        c.clip(new Path2D(`M${X},760V400A165,165 0 0 1 ${X + 330},400V760Z`))
        cieloCampus(230, 760, X, 330)
        edificio(X + 130, 720, 260, 170)
        torre(X + 92, 735, 0.86)
        F(circ(X + 165, 790, 290, 90), '#3f7d63')
        arbol(X + 262, 760, 0.8)
        c.restore()
        R(`M${X},760V400A165,165 0 0 1 ${X + 330},400V760Z`, '#e6d2b2', 16)
        R(`M${X + 165},238V760M${X},470H${X + 330}`, '#e6d2b2', 8)
        F(caja(X - 16, 760, 362, 20, 4), '#c9a988')
      } else {
        estante(x + 10, 330, 390, 4, i * 7 + 3, 140)
        rotulo(x + 205, 280, ['A – F', '', 'G – M', '', 'N – Z'][i], { t: 28 })
      }
    }
    F(TODO(), 'rgba(28,20,60,.16)')
    for (const x of [300, 960, 1620]) {
      F(caja(x - 230, 842, 460, 20, 6), '#c98852')
      F(caja(x - 230, 860, 460, 9, 3), '#7a4a3c')
      R(`M${x - 200},868V940M${x + 200},868V940`, '#3a2142', 13)
      F(caja(x - 5, 780, 10, 62, 2), '#d9a94a')
      F(`M${x - 48},786Q${x - 40},748 ${x},746Q${x + 40},748 ${x + 48},786Z`, '#2f9a78')
      F(caja(x - 170, 826, 86, 9, 2), '#c33d63')
      F(caja(x - 164, 817, 76, 9, 2), '#f0e2c4')
      F(caja(x - 168, 808, 80, 9, 2), '#2f8b96')
    }
  },
  patio() {
    const q = TODO()
    F(q, lg(0, 0, 0, 900, '#2b3a86', '#7d5b9e', '#f29a78', '#ffd08e'))
    mancha(q, 0.35, 3)
    for (const [x, y, k] of [
      [420, 250, 1],
      [1010, 320, 0.8],
      [1780, 260, 1.1],
    ])
      F(circ(x, y, 150 * k, 13 * k), 'rgba(255,214,190,.35)')
    edificio(1180, 800, 900, 230, { c1: '#c99a90', c2: '#946480' })
    torre(1580, 830, 1.25)
    // facultad principal con columnas
    F(caja(-300, 440, 1420, 440, 0), lg(0, 440, 0, 880, '#f0cfa2', '#b67a70'))
    F(caja(-300, 424, 1444, 26, 3), '#b04c40')
    F('M190,424L570,252L950,424Z', lg(0, 252, 0, 424, '#f6dcb0', '#d9a688'))
    R('M190,424L570,252L950,424Z', '#b04c40', 14)
    letra('UNIVERSIDAD', 570, 384, 58, { c: '#5b2e50' })
    F(caja(300, 452, 540, 64, 4), '#d9a688')
    for (let i = 0; i < 9; i++) {
      const x = -256 + i * 150
      if (x > 250 && x < 840) continue
      F(caja(x + 16, 476, 74, 74, 4), i % 3 == 1 ? '#6b5480' : '#ffdc94')
      R(`M${x + 53},476v74M${x + 16},513h74`, '#8a5a5c', 5)
      F(`M${x},880V660A53,53 0 0 1 ${x + 106},660V880Z`, '#5a3a5c')
      F(`M${x + 10},880V662A43,43 0 0 1 ${x + 96},662V880Z`, lg(0, 610, 0, 880, '#ffdc94', '#cf8560'))
    }
    F(caja(330, 540, 480, 340, 0), '#6a4260')
    F(caja(480, 600, 180, 280, [90, 90, 0, 0]), lg(0, 600, 0, 880, '#ffe6a8', '#e89a62'))
    for (const x of [318, 438, 660, 780]) {
      F(caja(x, 540, 44, 340, 2), lg(x, 0, x + 44, 0, '#fbe3bc', '#c08d80'))
      F(caja(x - 9, 530, 62, 20, 3), '#fbe3bc')
    }
    for (let i = 0; i < 3; i++) F(caja(300 - i * 26, 862 + i * 12, 540 + i * 52, 14, 2), mez2('#e3bd98', -i * 0.12))
    for (const [x, k] of [
      [70, '#2f8b96'],
      [1010, '#b8476a'],
    ]) {
      F(caja(x, 560, 60, 180, 3), k)
      F(`M${x},740l30,-24l30,24Z`, '#d9a07c')
      F(circ(x + 30, 610, 17), '#ffe3a0')
    }
    const g = caja(-300, 884, W + 600, 600, 0)
    F(g, lg(0, 884, 0, 1100, '#5c9a70', '#2c5a58'))
    mancha(g, 0.6, 2)
    F('M430,884H710L1080,1400H60Z', lg(0, 884, 0, 1100, '#e0b896', '#8f6474'))
    for (const [x, s] of [
      [1300, 1.25],
      [1850, 1.35],
      [-60, 1.2],
    ])
      arbol(x, 905, s)
    for (const x of [1450]) {
      F(caja(x, 830, 220, 16, 4), '#c98852')
      F(caja(x, 790, 220, 16, 4), '#c98852')
      R(`M${x + 24},780V900M${x + 196},780V900`, '#3a2550', 10)
    }
    for (const x of [1180, 1735]) {
      R(`M${x},900V640`, '#3a2550', 11)
      F(circ(x, 624, 24), '#fff0c0')
    }
  },
  oficina() {
    muro('#574a86', '#83587c', '#6a4568', '#5b3a5c')
    estante(1370, 270, 400, 4, 5)
    mirador(150, 250, 480, 380, 0)
    // diplomas y horario de atención
    for (const [x, y] of [
      [790, 300],
      [960, 300],
    ]) {
      F(caja(x, y, 140, 104, 4), '#8a5a34')
      F(caja(x + 9, y + 9, 122, 86, 2), '#fff3d6')
      F(caja(x + 30, y + 26, 80, 7, 2), '#5b3a6c')
      F(caja(x + 24, y + 44, 92, 5, 2), 'rgba(40,30,70,.4)')
      F(caja(x + 24, y + 57, 70, 5, 2), 'rgba(40,30,70,.4)')
      F(circ(x + 106, y + 76, 12), '#c33d63')
    }
    cartelera(790, 430, 310, 206, 9)
    R(`M1210,900V${900 - 40}`, '#3a2142', 10)
  },
  // sala de estudio: mesas compartidas, pizarra de vidrio y anuncios
  sala() {
    muro('#46508c', '#6f5a92', '#5c4a80', '#2f6c7c')
    mirador(210, 250, 560, 370, 1)
    mirador(1150, 250, 560, 370, 0)
    cartelera(850, 330, 220, 270, 3)
    rotulo(960, 288, 'Sala de estudio', { t: 26 })
    for (const [x, k] of [
      [-20, '#d9963a'],
      [330, '#b8476a'],
      [960, '#2f8b96'],
      [1590, '#b8476a'],
      [1930, '#d9963a'],
    ])
      silla(x, 946, 1.05, k)
    for (const x of [150, 1770]) {
      F(caja(x - 200, 800, 400, 22, 8), '#e0b07a')
      F(caja(x - 200, 820, 400, 9, 3), '#93604a')
      R(`M${x - 160},828V946M${x + 160},828V946`, '#2a2148', 12)
      F(caja(x - 90, 782, 96, 10, 2), '#c33d63')
      F(caja(x - 84, 772, 84, 10, 2), '#f0e2c4')
      F(caja(x + 50, 762, 34, 38, 5), '#2f9a78')
    }
  },
  // laboratorio de computación
  lab() {
    muro('#3f4a8a', '#5a5494', '#4b4580', '#2c4f7c')
    rotulo(430, 272, 'Laboratorio de cómputo', { t: 28 })
    F(caja(180, 320, 500, 250, 8), '#f1efe6')
    R(caja(180, 320, 500, 250, 8), '#8f97b8', 12)
    R('M220,370H420M220,410H380M220,450H400', '#7f8fd0', 7)
    R('M480,520V390M480,520H640M500,490L545,450L585,470L630,400', '#c33d63', 7)
    mirador(1130, 250, 560, 380, 1)
    reloj(900, 340, 0.62, 5.2)
    tubos([560, 1360], 196)
    F(caja(-300, 846, W + 600, 24, 4), '#e0b07a')
    F(caja(-300, 868, W + 600, 10, 0), '#93604a')
    for (let i = 0; i < 9; i++) {
      const x = -60 + i * 255
      monitor(x, 846, 0.92, ['#2f7fa8', '#3f9a86', '#6a5ab8'][i % 3])
      F(caja(x - 52, 838, 104, 8, 3), '#2a2148')
      silla(x + 128, 960, 0.9, ['#d9963a', '#2f8b96', '#b8476a'][i % 3])
    }
  },
  cafe() {
    muro('#5a4a80', '#94607c', '#7a4c68', '#2f7a78')
    mirador(1180, 250, 620, 390, 0)
    F(caja(110, 268, 700, 220, 10), '#2b2450')
    R(caja(110, 268, 700, 220, 10), '#c98852', 14)
    letra('Cafetería', 460, 316, 40, { c: '#ffd98a' })
    ;[
      ['Almuerzo', 'Jugos'],
      ['Café', 'Sánduches'],
    ].forEach((l, i) =>
      l.forEach((z, j) => letra(z, 200 + i * 310, 376 + j * 54, 30, { al: 'left', w: 600, c: '#f0e2c4' })),
    )
    F(caja(60, 690, 800, 28, 6), '#f0d2a0')
    F(caja(80, 716, 760, 190, 0), lg(0, 716, 0, 906, '#c9583f', '#8a3440'))
    for (let i = 0; i < 10; i++) F(caja(80 + i * 76, 716, 38, 190, 0), 'rgba(255,230,190,.16)')
    F(caja(150, 600, 130, 90, 8), '#8f97b8')
    F(caja(168, 616, 94, 34, 4), '#2b2450')
    F(circ(420, 672, 62, 18), '#f0b545')
    F(circ(420, 660, 48, 16), '#d9803a')
    F(caja(600, 580, 170, 110, 8), 'rgba(200,235,240,.35)')
    for (let i = 0; i < 4; i++) F(circ(625 + i * 40, 668, 17, 12), i % 2 ? '#e0a050' : '#b86a44')
    for (const x of [1040, 1500, 1890]) {
      F(circ(x, 820, 150, 20), '#f0d2a0')
      R(`M${x},832V950M${x - 60},950H${x + 60}`, '#2a2148', 13)
      F(caja(x - 60, 778, 34, 36, 5), '#fff3d6')
      F(caja(x + 20, 800, 70, 10, 2), '#c33d63')
    }
  },
}
// el lugar de fondo se ve desenfocado y teñido con el color del momento
const LEJOS = ['patio', 'pasillo', 'biblio', 'aula', 'sala']
const L = {
  lugar(n, ...a) {
    fijo(n + a.join(), -300, -300, W + 600, H + 600, () => LUGAR[n](...a))
  },
  lejos(n) {
    if (!cache['lejos-' + n]) {
      const [v, x2] = capa(W + 600, H + 600, 0.5),
        o = c
      c = x2
      c.translate(300, 300)
      LUGAR[n]()
      const [z, x3] = capa(W + 600, H + 600, 0.5)
      x3.filter = `blur(${7 * S}px)`
      x3.drawImage(v, 0, 0, W + 600, H + 600)
      c = o
      cache['lejos-' + n] = z
    }
    c.drawImage(cache['lejos-' + n], -300, -300, W + 600, H + 600)
  },
  sala(o = {}) {
    L.lugar('sala')
    lampara(960, 200, 0.7 * (o.k ?? 1))
  },
  cafe(o = {}) {
    L.lugar('cafe')
    lampara(1000, 200, 0.7 * (o.k ?? 1))
  },
  lab(o = {}) {
    L.lugar('lab')
    luz(330, 700, 560, '255,190,120', 0.35 * (o.k ?? 1))
  },
  aula(o = {}) {
    L.lugar('aula')
    if (o.pizarra) o.pizarra()
    luz(960, 120, 820, '255,205,140', 0.3 * (o.k ?? 1))
  },
  oficina(o = {}) {
    L.lugar('oficina')
    planta(1230, 800, 1.15)
    lampara(960, 200, 0.75 * (o.k ?? 0.9))
  },
  biblio(o = {}) {
    L.lugar('biblio')
    for (const x of [300, 960, 1620]) luz(x, 800, 260, '255,215,140', 0.55 * (o.k ?? 0.85))
  },
  patio(o = {}) {
    L.lugar('patio')
    for (const x of [1180, 1735]) luz(x, 624, 260, '255,215,140', 0.6 * (o.k ?? 1))
    luz(570, 740, 380, '255,200,120', 0.35)
  },
  pasillo(o = {}) {
    L.lugar('pasillo', ...(o.sin ? [o.sin] : []))
    for (const x of [300, 960, 1620]) luz(x, 200, 420, '255,215,150', 0.4 * (o.k ?? 1))
  },
  noche(a = '#0d1030', b = '#2a1a48', d = '#4a2348', lz = '255,150,110', k = 0.4, n) {
    const q = TODO()
    L.lejos(n || LEJOS[D.E.indexOf(ES) % LEJOS.length])
    con(() => F(q, lg(0, 0, 0, H, a, b, d)), { a: 0.66 })
    mancha(q, 0.4, 2.8)
    luz(960, 760, 900, lz, k * 0.8)
  },
  cuarto(o = {}) {
    fijo('cuarto', -300, -300, W + 600, H + 600, () => {
      pared('#1c2150', '#33285a', '#2a1f48')
      ventana(1120, 240, 560, 400)
      for (const [a, b, k, h] of [
        [240, 300, '#28808f', 150],
        [380, 270, '#c33d63', 190],
        [540, 330, '#e5a13a', 120],
      ]) {
        const q = F(caja(a, b, 110, h, 6), k)
        mancha(q, 0.5)
        R(q, '#141236', 6)
      }
      F(circ(1560, 330, 42), '#f4ecd0')
    })
    luz(1560, 330, 240, '190,200,255', 0.5)
    if (o.lampara !== 0) luz(330, 700, 560, '255,180,100', 0.5 * (o.k ?? 1))
  },
  ciudad() {
    fijo('ciudad', -300, -300, W + 600, H + 600, () => ciudadAerea())
  },
  cielo(q) {
    const z = caja(-300, -300, W + 600, H + 600, 0)
    F(z, lg(0, 0, 0, 860, mez('#1b2358', '#4d74b8', q), mez('#7a4378', '#f0a184', q), mez('#d9705c', '#ffd890', q)))
    mancha(z, 0.3, 3)
    con(() => estrellas(70, 3, 420), { a: 1 - q })
    const sy = lerp(760, 470, q)
    luz(960, sy, 900, '255,205,120', 0.75)
    luz(960, sy, 330, '255,240,200', 0.8)
    F(circ(960, sy, 118), '#fff3cf')
    colina(600, 60, mez('#55407e', '#8a78a8', q), 2)
    colina(690, 46, mez('#3c3570', '#5c7a8c', q), 5, 1.3)
    fijo('campus-lejos', -300, 300, W + 600, 600, () => {
      edificio(-60, 830, 420, 200, { c1: '#c99a90', c2: '#7d5478' })
      edificio(1330, 830, 640, 180, { c1: '#c99a90', c2: '#7d5478' })
      torre(1480, 840, 0.92)
      F('M40,628L150,560L260,628Z', '#b04c40')
      arbol(420, 850, 0.9)
      arbol(1300, 850, 0.8)
      arbol(1800, 850, 1)
    })
    const g = colina(850, 16, lg(0, 820, 0, 1080, mez('#24304f', '#4a9a6c', q), mez('#161c38', '#1f5c50', q)), 3, 0.7)
    mancha(g, 0.5, 2.2)
    const r = rnd(21)
    for (let i = 0; i < 26; i++) {
      const k = (r() + T * 0.06 * (1 + r())) % 1
      con(() => F(circ(r() * W + sin(T + i) * 30, 1000 - k * 800, 3 + r() * 5), '#fff0b8'), { a: sin(k * PI) * 0.8 })
    }
  },
}
function ciudadAerea() {
  const q = caja(-300, -300, W + 600, H + 600, 0)
  F(q, '#1b2450')
  const VX = [110, 620, 1180, 1700],
    HY = [330, 600, 880]
  c.lineCap = 'butt'
  for (const x of VX) R(`M${x},-300V1400`, '#3a4788', 86)
  for (const y of HY) R(`M-300,${y}H2300`, '#3a4788', 88)
  c.setLineDash([26, 26])
  for (const x of VX) R(`M${x},-300V1400`, '#7583c4', 4)
  for (const y of HY) R(`M-300,${y}H2300`, '#7583c4', 4)
  c.setLineDash([])
  c.lineCap = 'round'
  const r = rnd(8),
    bx = [-300, ...VX, 2250],
    by = [-300, ...HY, 1400]
  for (let i = 0; i < bx.length - 1; i++)
    for (let j = 0; j < by.length - 1; j++) {
      const x0 = bx[i] + (i ? 54 : 0),
        x1 = bx[i + 1] - 54,
        y0 = by[j] + (j ? 58 : 0),
        y1 = by[j + 1] - 58
      if ((i + j) % 2) {
        const q = F(caja(x0, y0, x1 - x0, y1 - y0, 18), '#2f7a5c')
        mancha(q, 0.7)
        c.save()
        c.clip(q)
        R(`M${x0},${y0}L${x1},${y1}M${x1},${y0}L${x0},${y1}`, '#cfa88c', 26)
        F(circ((x0 + x1) / 2, (y0 + y1) / 2, 52), '#cfa88c')
        F(circ((x0 + x1) / 2, (y0 + y1) / 2, 30), '#4fa0b8')
        c.restore()
        for (let n = 0; n < 16; n++) {
          const X = x0 + 30 + r() * (x1 - x0 - 60),
            Y = y0 + 28 + r() * (y1 - y0 - 56),
            q = 18 + r() * 16
          F(circ(X + 6, Y + 9, q), 'rgba(5,15,25,.4)')
          F(circ(X, Y, q), rg(X - q * 0.3, Y - q * 0.3, q * 1.4, '#58b07e', '#256b50'))
        }
        continue
      }
      const nx = Math.max(1, Math.round((x1 - x0) / 240)),
        ny = Math.max(1, Math.round((y1 - y0) / 200))
      for (let a = 0; a < nx; a++)
        for (let b = 0; b < ny; b++) {
          const w0 = (x1 - x0) / nx,
            h0 = (y1 - y0) / ny,
            X = x0 + a * w0 + 5,
            Y = y0 + b * h0 + 5,
            k = ['#c0614a', '#b85a4a', '#d3854a', '#a5506b'][(r() * 4) | 0],
            al = 14 + r() * 20
          F(caja(X + al * 0.6, Y + al * 0.7, w0 - 10, h0 - 10, 8), 'rgba(6,8,26,.5)')
          F(caja(X, Y, w0 - 10, h0 - 10, 6), lg(X, Y, X + w0, Y + h0, mez2(k, -0.1), mez2(k, -0.5)))
          R(`M${X + 6},${Y + (h0 - 10) / 2}H${X + w0 - 16}`, mez2(k, -0.55), 4)
          if (r() > 0.35) {
            const lx = X + w0 * (0.2 + r() * 0.5),
              ly = Y + h0 * 0.2
            F(caja(lx, ly, 16, 16, 2), '#ffe0a0')
            luz(lx + 8, ly + 8, 60, '255,190,96', 0.6)
          }
        }
    }
  const m = caja(-300, -300, W + 600, H + 600, 0)
  F(m, 'rgba(12,16,52,.42)')
  mancha(m, 0.45, 2.4)
}
const mesa = (y = 860, col = '#8a4b35') =>
  fijo('mesa' + y + col, -300, y, W + 600, 500, () => {
    const q = caja(-300, y, W + 600, 500, 0)
    F(q, lg(0, y, 0, y + 300, col, mez2(col, -0.5)))
    mancha(q, 0.6, 2.2)
    F(caja(-300, y, W + 600, 12, 0), mez2(col, 0.2))
  })
// ───── íconos (100×100 alrededor del origen)
const IC = {
  check: (k) => R('M-26,2L-8,22L28,-18', k, 14),
  cruz: (k) => R('M-22,-22L22,22M22,-22L-22,22', k, 14),
  sobre: (k) => {
    R(caja(-42, -30, 84, 60, 8), k, 8)
    R('M-40,-24L0,8L40,-24', k, 8)
  },
  tel: (k) => {
    R(caja(-26, -44, 52, 88, 10), k, 8)
    R('M-6,30H6', k, 7)
  },
  camara: (k) => {
    F('M-44,-22H-22L-14,-36H14L22,-22H44V34H-44Z', k)
    F(circ(0, 6, 19), FI)
    F(circ(0, 6, 10), k)
  },
  pin: (k) => {
    F('M0,46C-30,10 -36,-4 -36,-14A36,36 0 0 1 36,-14C36,-4 30,10 0,46Z', k)
    F(circ(0, -13, 14), FI)
  },
  mic: (k) => {
    F(caja(-15, -46, 30, 56, 15), k)
    R('M-28,-6A28,28 0 0 0 28,-6M0,24V42M-16,42H16', k, 7)
  },
  corazon: (k) => con(() => F(corazon, k), { s: 0.36 }),
  escudo: (k) => F('M0,-46L38,-32V-2C38,24 18,40 0,48C-18,40 -38,24 -38,-2V-32Z', k),
  candado: (k) => {
    R('M-20,-6V-22A20,20 0 0 1 20,-22V-6', k, 9)
    F(caja(-32, -8, 64, 50, 10), k)
    F(circ(0, 14, 7), FI)
  },
  llave: (k) => {
    R(circ(-20, 0, 17), k, 10)
    R('M-3,0H42M28,0V16M40,0V13', k, 10)
  },
  ojo: (k) => {
    R('M-46,0Q0,-42 46,0Q0,42 -46,0Z', k, 8)
    F(circ(0, 0, 14), k)
  },
  calend: (k) => {
    R(caja(-38, -34, 76, 72, 8), k, 8)
    R('M-38,-12H38M-18,-44V-26M18,-44V-26', k, 8)
    F(caja(-22, 4, 14, 12, 2), k)
    F(caja(8, 4, 14, 12, 2), k)
  },
  reloj: (k) => {
    R(circ(0, 0, 40), k, 8)
    R('M0,-22V2L16,14', k, 8)
  },
  lupa: (k) => {
    R(circ(-8, -8, 27), k, 9)
    R('M13,13L38,38', k, 12)
  },
  persona: (k) => {
    F(circ(0, -20, 20), k)
    F('M-36,42C-36,12 -20,6 0,6C20,6 36,12 36,42Z', k)
  },
  grupo: (k) => {
    for (const q of [-1, 1]) {
      F(circ(q * 30, -14, 13), k)
      F(
        `M${q * 30 - 24},34C${q * 30 - 24},12 ${q * 30 - 12},4 ${q * 30},4C${q * 30 + 12},4 ${q * 30 + 24},12 ${q * 30 + 24},34Z`,
        k,
      )
    }
    F(circ(0, -22, 19), FI)
    F(circ(0, -22, 15), k)
    F('M-30,42C-30,12 -16,2 0,2C16,2 30,12 30,42Z', FI)
    F('M-25,40C-25,14 -14,6 0,6C14,6 25,14 25,40Z', k)
  },
  casa: (k) => {
    F('M-46,0L0,-42L46,0H34V40H-34V0Z', k)
    F(caja(-10, 12, 20, 28, 2), FI)
  },
  libro: (k) => {
    F('M-44,-28Q-20,-38 -3,-24V36Q-20,24 -44,32Z', k)
    F('M44,-28Q20,-38 3,-24V36Q20,24 44,32Z', k)
  },
  hoja: (k) => {
    R('M-28,-42H12L30,-24V42H-28Z', k, 8)
    R('M-12,-8H14M-12,8H14M-12,24H6', k, 6)
  },
  mega: (k) => {
    F('M-34,-14L26,-38V38L-34,14Z', k)
    R('M-22,18L-14,40M36,-12Q46,0 36,12', k, 8)
  },
  campana: (k) => {
    F('M-36,24C-24,10 -30,-34 0,-38C30,-34 24,10 36,24Z', k)
    F(circ(0, 34, 9), k)
  },
  globo: (k) => {
    F('M-44,-34H44V20H4L-16,42V20H-44Z', k)
    for (const x of [-20, 0, 20]) F(circ(x, -7, 5), FI)
  },
  carpeta: (k) => F('M-44,-32H-12L-2,-20H44V34H-44Z', k),
  nube: (k) => F('M-30,28A20,20 0 0 1 -30,-10A28,28 0 0 1 22,-18A23,23 0 0 1 26,28Z', k),
  recarga: (k) => {
    R('M30,-20A36,36 0 1 0 36,6', k, 9)
    F('M42,-36V-6H14Z', k)
  },
  mano: (k) => {
    F(caja(-26, -2, 52, 44, 18), k)
    for (let i = 0; i < 4; i++) F(caja(-26 + i * 13.6, -40 + Math.abs(i - 1.5) * 6, 11, 56, 6), k)
    con(() => F(caja(-6, -20, 12, 40, 6), k), { x: 34, y: 10, r: 0.6 })
  },
  play: (k) => F('M-20,-32L34,0L-20,32Z', k),
  silencio: (k) => {
    IC.campana(k)
    R('M-40,-40L40,40', FI, 18)
    R('M-40,-40L40,40', k, 8)
  },
  enlace: (k) => {
    R('M-6,-12A18,18 0 0 0 -32,14A18,18 0 0 0 -8,22M6,12A18,18 0 0 0 32,-14A18,18 0 0 0 8,-22M-12,12L12,-12', k, 9)
  },
  duda: (k) => {
    R('M-18,-18A18,18 0 1 1 6,0Q0,4 0,16', k, 11)
    F(circ(0, 34, 7), k)
  },
  alerta: (k) => {
    F('M0,-42L46,38H-46Z', k)
    R('M0,-12V12', FI, 9)
    F(circ(0, 26, 5), FI)
  },
  laptop: (k) => {
    R(caja(-34, -32, 68, 48, 6), k, 8)
    R('M-46,30H46', k, 10)
  },
  musica: (k) => {
    F(circ(-18, 28, 14, 11), k)
    F(circ(26, 18, 14, 11), k)
    R('M-6,28V-28L38,-38V18', k, 8)
  },
  balon: (k) => {
    F(circ(0, 0, 42), k)
    F('M0,-16L15,-5L9,13H-9L-15,-5Z', FI)
  },
  nota: (k) => IC.hoja(k),
  equis: (k) => IC.cruz(k),
}
let FI = '#1c2346'
const ic = (n, x, y, s, k = '#fff', fi = '#1c2346', o = {}) =>
  con(
    () => {
      FI = fi
      IC[n](k)
    },
    { x, y, s, ...o },
  )
// ───── objetos
const somb = (fn, b = 30, y = 12) =>
  con(() => {
    c.shadowColor = 'rgba(0,0,0,.5)'
    c.shadowBlur = b * S
    c.shadowOffsetY = y * S
    fn()
  })
const listo = (x, y, a, s = 1) => {
  const k = pp(a, 'bien')
  if (k > 0)
    con(
      () => {
        luz(0, 0, 150, '80,230,160', 0.6)
        F(circ(0, 0, 52), lg(0, -52, 0, 52, '#3fd092', '#178a63'))
        R('M-22,2L-6,19L24,-15', '#fff', 12)
      },
      { x, y, s: k * s },
    )
}
const malo = (x, y, a, s = 1) => {
  const k = pp(a, 'mal')
  if (k > 0)
    con(
      () => {
        luz(0, 0, 150, '255,90,110', 0.5)
        F(circ(0, 0, 52), lg(0, -52, 0, 52, '#ff7d8e', '#c22f50'))
        R('M-18,-18L18,18M18,-18L-18,18', '#fff', 12)
      },
      { x, y, s: k * s },
    )
}
const hoja = (x, y, s, o = {}) =>
  con(
    () => {
      const w2 = o.w || 340,
        h = o.h || 440,
        q = caja(-w2 / 2, -h / 2, w2, h, 10)
      somb(() => F(q, '#000'))
      F(q, lg(0, -h / 2, 0, h / 2, '#fff6e2', o.c || '#e6d5b6'))
      mancha(q, 0.3)
      let y0 = -h / 2 + 44
      if (o.t) {
        letra(o.t, -w2 / 2 + 34, y0, o.tt || 34, { al: 'left', c: '#2a2350' })
        y0 += 46
      }
      const n = o.n ?? 6,
        g = o.g ?? 1
      for (let i = 0; i < n; i++) {
        const k = cl(g * n, i, i + 1),
          L2 = (w2 - 68) * (i % 3 == 2 ? 0.6 : 1)
        if (k > 0) R(`M${-w2 / 2 + 34},${y0 + i * (o.dy || 44)}h${L2 * k}`, o.k || '#8a7a92', o.gr || 9)
        if (o.lapiz && k > 0 && k < 1) lapiz(-w2 / 2 + 34 + L2 * k, y0 + i * (o.dy || 44))
      }
      o.fn && o.fn()
    },
    { x, y, s, r: o.r || 0, a: o.a ?? 1 },
  )
const lapiz = (x, y, s = 1) =>
  con(
    () => {
      F('M0,0L26,-12L12,-26Z', '#f3d9b0')
      F('M0,0L9,-4L4,-9Z', '#2a2350')
      F('M26,-12L120,-106L106,-120L12,-26Z', '#f0a830')
      F('M120,-106L132,-118Q128,-136 118,-132L106,-120Z', '#e8607a')
    },
    { x, y, s },
  )
const laptop = (x, y, s, fn, o = {}) =>
  con(
    () => {
      luz(0, -160, 420, o.lz || '140,180,255', 0.35)
      F(caja(-250, -330, 500, 330, 20), '#151a34')
      const q = caja(-232, -312, 464, 290, 10)
      F(q, o.f || lg(0, -312, 0, -22, '#26356f', '#1d2450'))
      c.save()
      c.clip(q)
      fn && con(fn, { x: 0, y: -167 })
      c.restore()
      F('M-300,0H300L330,26Q330,34 316,34H-316Q-330,34 -330,26Z', lg(0, 0, 0, 34, '#5a6596', '#2c3460'))
      F(caja(-50, 0, 100, 10, 4), '#1c2346')
    },
    { x, y, s },
  )
const telf = (x, y, s, fn, o = {}) => {
  telefono(x, y, s, o.r || 0, () => {
    if (o.f) F(caja(-100, -205, 200, 410, 24), o.f)
    fn && fn()
  })
  // pulgares de quien lo sostiene
  if (o.de) con(() => R('M-128,84L-84,40M128,84L84,40', GENTE[o.de].piel, 27), { x, y, s })
}
const cartel = (x, y, s, txt, o = {}) =>
  con(
    () => {
      const w2 = mide(txt, 700, 40) + (o.i ? 122 : 56),
        q = caja(-w2 / 2, -42, w2, 84, 22)
      somb(() => F(q, '#000'), 18, 8)
      F(q, lg(0, -42, 0, 42, o.c1 || '#2b346c', o.c2 || '#1a2150'))
      R(q, o.b || 'rgba(255,255,255,.22)', 3)
      if (o.i) ic(o.i, -w2 / 2 + 50, 0, 0.5, o.ki || '#ffd27a', o.c1 || '#2b346c')
      letra(txt, o.i ? 32 : 0, 2, 40, { c: o.ct || '#fff' })
    },
    { x, y, s, r: o.r || 0, a: o.a ?? 1 },
  )
const globo = (x, y, s, txt, o = {}) =>
  con(
    () => {
      const l = [].concat(txt),
        w2 = o.w || Math.max(...l.map((z) => mide(z, 600, 42))) + 76,
        h = o.h || l.length * 54 + 50,
        d = o.d || 1,
        q = new Path2D()
      q.addPath(caja(-w2 / 2, -h / 2, w2, h, 32))
      const pi = new Path2D(`M${d * 20},${h / 2 - 6}L${d * 76},${h / 2 + 46}L${d * 78},${h / 2 - 6}Z`)
      const f = o.c || '#fff6e6'
      somb(
        () => {
          F(q, f)
          F(pi, f)
        },
        20,
        8,
      )
      F(q, f)
      F(pi, f)
      if (o.fn) o.fn()
      else l.forEach((z, i) => letra(z, 0, (i - (l.length - 1) / 2) * 54 + 2, 42, { w: 600, c: o.k || '#2a2350' }))
    },
    { x, y, s, a: o.a ?? 1 },
  )
const puntos = (col = '#a5344a', e = 1) => {
  for (let i = 0; i < 3; i++) F(circ(-48 + i * 48, -Math.max(0, sin(T * 7 - i * 0.8)) * 13 * e, 14), col)
}
const bomb = (x, y, R0, on, fn, o = {}) =>
  con(
    () => {
      c.rotate(sin(T * 0.9 + x) * 0.03)
      c.translate(0, 300)
      R(`M0,-1300V${-R0 - 30}`, '#0b0d22', 7)
      F(caja(-26, -R0 - 38, 52, 46, 8), '#4a4468')
      if (on > 0) luz(0, 0, R0 * 2.7, '255,186,96', 0.8 * on)
      const g = circ(0, 0, R0)
      F(
        g,
        on > 0.05 ? rg(0, 0, R0, '#fff0c8', [0.6, '#ffc873'], '#d98a3c') : rg(-30, -40, R0 * 1.5, '#2f3158', '#121430'),
      )
      c.save()
      c.clip(g)
      fn && fn(on)
      c.restore()
      con(() => F(circ(-R0 * 0.35, -R0 * 0.45, R0 * 0.2, R0 * 0.13), '#fff'), { a: 0.35 })
      R(g, 'rgba(255,255,255,.18)', 4)
    },
    { x, y: y - 300, s: o.s ?? 1 },
  )
const puerta = (x, y, d, o = {}) => {
  const w2 = o.w || 274,
    h = o.h || 542,
    yb = y - h
  if (d > 0)
    con(
      () =>
        F(
          `M${x},${y}h${w2 * d}l${-120 * d},340h${-w2 * 2.4 * d}Z`,
          lg(x, y, x - 300, y + 300, 'rgba(255,205,130,.7)', 'rgba(255,205,130,.02)'),
        ),
      { a: d, m: 'screen' },
    )
  F(caja(x - 18, yb - 18, w2 + 36, h + 18, 6), '#120f26')
  F(caja(x, yb, w2, h, 2), lg(0, yb, 0, y, o.l1 || '#ffe9b8', o.l2 || '#ffb765'))
  if (d > 0) luz(x + w2 / 2, y - h / 2, 700, o.lz || '255,190,100', 0.6 * d)
  o.fn && d > 0 && (c.save(), c.clip(caja(x, yb - 60, w2, h + 60, 2)), o.fn(), c.restore())
  const pw = w2 * (1 - d)
  if (pw > 3) {
    F(caja(x, yb, pw, h, 2), lg(x, 0, x + pw, 0, o.c || '#5a3350', mez2(o.c || '#5a3350', -0.35)))
    if (pw > w2 * 0.45) {
      R(caja(x + pw * 0.14, yb + 32, pw * 0.72, h * 0.37, 4), 'rgba(20,10,40,.4)', 6)
      R(caja(x + pw * 0.14, yb + h * 0.5, pw * 0.72, h * 0.42, 4), 'rgba(20,10,40,.4)', 6)
      F(circ(x + pw * 0.88, yb + h * 0.52, 11), '#f4c65a')
    }
  }
  if (o.t) cartel(x + w2 / 2, yb - 74, 0.8, o.t)
}
const caj = (x, y, s, t, ci, o = {}) =>
  con(
    () => {
      F(caja(-200, -322, 400, 90, 8), '#0f2f42')
      o.fn && o.fn()
      const b = caja(-215, -262, 430, 262, 14),
        k = o.c || '#2aa5b4'
      F(b, lg(0, -262, 0, 0, k, mez2(k, -0.5)))
      mancha(b, 0.5)
      const w2 = mide(t, 700, 44) + 50
      F(caja(-w2 / 2, -190, w2, 86, 12), '#f0e3c8')
      letra(t, 0, -146, 44, { c: '#1c2346' })
      con(() => F(caja(-232, -50, 464, 56, 12), lg(0, -50, 0, 6, mez2(k, 0.2), mez2(k, -0.3))), {
        x: lerp(250, 0, ci),
        y: lerp(-337, -256, ci) - sin(ci * PI) * 90,
        r: 1.15 * (1 - ci),
      })
    },
    { x, y, s },
  )
const cand = (x, y, s, ci, o = {}) =>
  con(
    () => {
      const k = o.c || '#ffc95e'
      R(
        `M-92,-242V${lerp(-402, -342, ci)}A92,92 0 0 1 92,${lerp(-402, -342, ci)}V${lerp(-322, -242, ci)}`,
        '#c9d0ea',
        40,
      )
      const b = caja(-190, -282, 380, 282, 40)
      F(b, lg(0, -282, 0, 0, k, mez2(k, -0.42)))
      mancha(b, 0.5)
      if (o.dig != null) {
        F(caja(-155, -192, 310, 92, 18), '#231a35')
        for (let i = 0; i < 4; i++) {
          const n = o.dig > 0.2 + i * 0.2
          con(() => F(circ(0, 0, n ? 18 : 13), n ? '#58e0a6' : '#8a7fa8'), {
            x: -102 + i * 68,
            y: -146,
            s: n ? rebote(cl(o.dig, 0.2 + i * 0.2, 0.35 + i * 0.2)) : 1,
          })
        }
      } else {
        F(circ(0, -160, 30), '#231a35')
        F('M-13,-150L-22,-80H22L13,-150Z', '#231a35')
      }
    },
    { x, y, s },
  )
const llave = (x, y, s, r = 0, k = '#ffd257') =>
  con(
    () => {
      F(circ(0, -44, 34), k)
      F(circ(0, -46, 13), mez2(k, -0.5))
      F(caja(-8, -16, 16, 86, 4), k)
      F(caja(6, 34, 26, 13, 3), k)
      F(caja(6, 55, 20, 13, 3), k)
    },
    { x, y, s, r },
  )
const interr = (x, y, s, on, k = '#3fd092') =>
  con(
    () => {
      F(caja(-105, -48, 210, 96, 48), mez('#4a5378', k, on))
      F(circ(lerp(-57, 57, eio(on)), 0, 38), '#fff')
    },
    { x, y, s },
  )
const ficha = (x, y, s, i, txt, o = {}) => {
  if (s <= 0) return
  con(
    () => {
      const w2 = o.w || 300,
        h = o.h || 300,
        k = o.c || '#33428a',
        q = caja(-w2 / 2, -h / 2, w2, h, 28)
      if (o.luz) luz(0, 0, w2 * 1.1, o.lz || '255,200,120', o.luz)
      somb(() => F(q, '#000'), 26, 12)
      F(q, lg(0, -h / 2, 0, h / 2, mez2(k, 0.1), mez2(k, -0.35)))
      mancha(q, 0.35)
      R(q, o.sel ? '#ffd27a' : 'rgba(255,255,255,.18)', o.sel ? 8 : 3)
      ic(i, 0, txt ? -36 : 0, o.si || 1.35, o.ki || '#ffe2b0', mez2(k, -0.1))
      if (txt) {
        const l = [].concat(txt)
        l.forEach((z, j) => letra(z, 0, h / 2 - (l.length > 1 ? 74 : 54) + j * 42, o.tt || 36, { w: 600 }))
      }
    },
    { x, y, s, r: o.r || 0, a: o.a ?? 1 },
  )
}
const foco = (x, k, col = '255,200,130', y = 900) => {
  con(
    () =>
      F(
        `M${x - 60},-300L${x + 60},-300L${x + 330},${y}H${x - 330}Z`,
        lg(0, -300, 0, y, `rgba(${col},.5)`, `rgba(${col},.06)`),
      ),
    { a: k, m: 'screen' },
  )
  F(circ(x, y, 300, 28), `rgba(${col},${0.16 * k})`)
}
const cal = (x, y, s, a, b, o = {}) =>
  con(
    () => {
      const q = caja(-120, -120, 240, 250, 20)
      somb(() => F(q, '#000'))
      F(q, lg(0, -120, 0, 130, '#fff6e2', '#e6d5b6'))
      F(caja(-120, -120, 240, 70, [20, 20, 0, 0]), o.c || '#d63a58')
      letra(a, 0, -83, 34)
      letra(b, 0, 42, o.tt || 96, { c: '#2a2350' })
      for (const u of [-60, 60]) F(caja(u - 8, -140, 16, 40, 8), '#c9d0ea')
    },
    { x, y, s, r: o.r || 0 },
  )
const lupa = (x, y, s, fn) =>
  con(
    () => {
      R('M78,78L190,190', '#3a2142', 44)
      R('M84,84L188,188', '#8f5a3c', 28)
      c.save()
      const q = circ(0, 0, 110)
      c.clip(q)
      F(q, '#dfe9ff')
      fn && fn()
      c.restore()
      con(() => F(circ(-40, -52, 30, 18), '#fff'), { a: 0.5, r: -0.4 })
      R(q, '#e8b34a', 20)
    },
    { x, y, s },
  )
const sobre = (x, y, s, ab = 0, o = {}) =>
  con(
    () => {
      const k = o.c || '#f3e0c0'
      somb(() => F(caja(-150, -95, 300, 190, 14), '#000'))
      F(caja(-150, -95, 300, 190, 14), mez2(k, -0.25))
      if (ab > 0) {
        F(`M-146,-88L0,${-88 - 120 * ab}L146,-88Z`, mez2(k, -0.35))
        con(
          () => {
            o.fn && o.fn()
          },
          { y: -110 * ab },
        )
      }
      F('M-150,-82L0,30L150,-82V80Q150,95 135,95H-135Q-150,95 -150,80Z', lg(0, -90, 0, 95, k, mez2(k, -0.12)))
      R('M-142,88L-30,8M142,88L30,8', mez2(k, -0.25), 5)
      if (ab <= 0) {
        F('M-146,-90L0,36L146,-90Z', mez2(k, 0.12))
        R('M-146,-90L0,36L146,-90', mez2(k, -0.25), 5)
      }
      if (o.sello)
        con(
          () => {
            F(circ(0, 0, 34), o.sello)
            ic(o.si || 'escudo', 0, 0, 0.42, '#fff', o.sello)
          },
          { y: 26 },
        )
    },
    { x, y, s, r: o.r || 0, a: o.a ?? 1 },
  )
const escd = (x, y, s, o = {}) =>
  con(
    () => {
      const pz = 'M0,-200L165,-138V-8C165,104 78,174 0,208C-78,174 -165,104 -165,-8V-138Z',
        k = o.c || '#2f9e8a'
      luz(0, 0, 380, o.lz || '90,230,190', o.luz ?? 0.5)
      somb(() => F(pz, '#000'))
      const q = F(pz, lg(0, -200, 0, 208, mez2(k, 0.18), mez2(k, -0.45)))
      mancha(q, 0.5)
      F('M0,-200L165,-138V-8C165,104 78,174 0,208Z', 'rgba(6,10,40,.16)')
      R(q, o.b || 'rgba(255,255,255,.35)', 8)
      o.fn ? o.fn() : ic(o.i || 'check', 0, 0, 2, '#fff', k)
    },
    { x, y, s, a: o.a ?? 1 },
  )
const chispa = (x, y, a, n = 16, col = '#ffd98a', v = 1) => {
  const u = T - a
  if (u < 0 || u > 1.1) return
  const r = rnd((n + x) | 0)
  for (let i = 0; i < n; i++) {
    const g = r() * 6.28,
      q = (180 + r() * 300) * v
    con(() => F(circ(x + cos(g) * q * eo(u / 1.1), y + sin(g) * q * eo(u / 1.1) + 160 * u * u, 4 + r() * 7), col), {
      a: 1 - u / 1.1,
    })
  }
}
const corz = (x, y, s, a = 1, k) =>
  con(() => F(corazon, k || lg(0, -110, 0, 120, '#ff97a6', '#e0405f')), { x, y, s, a })
const silueta = (x, y, s, o = {}) =>
  con(
    () => {
      const k = o.k || '#12142e'
      F(circ(0, 10, 47, 58), k)
      F(caja(-19, 50, 38, 80, 8), k)
      F(
        'M-26,112C-34,130 -76,126 -86,152C-96,190 -98,270 -102,372Q-90,392 -76,372H76Q90,392 102,372C98,270 96,190 86,152C76,126 34,130 26,112Z',
        k,
      )
      if (s > 0.7) F('M-68,360H68L60,900H-60Z', k)
    },
    { x, y: y + sin(T * 1.5 + x) * 3, s, a: o.a ?? 1 },
  )
const gafete = (x, y, s, a, o = {}) =>
  con(
    () => {
      c.rotate(sin(T * 1.6) * 0.03 + (o.r || 0))
      if (!o.sin) R('M-60,-500L-20,-140M60,-500L20,-140', '#c33d63', 16)
      const q = caja(-170, -130, 340, 270, 22)
      somb(() => F(q, '#000'))
      F(q, lg(0, -130, 0, 140, '#fff6e2', '#e6d5b6'))
      F(caja(-170, -130, 340, 82, [22, 22, 0, 0]), o.c || '#7a4ac0')
      letra('Hola, me llamo', 0, -88, 34, { w: 600 })
      con(() => letra(a, 0, 48, o.tt || 92, { c: o.k || '#2a2350' }), { a: o.at ?? 1 })
      o.fn && o.fn()
      F(caja(-26, -146, 52, 30, 8), '#c9d0ea')
    },
    { x, y, s },
  )
const rayon = (x0, y0, x1, y1, a, d = 0.35, col = '#e8435e', g = 14) => {
  const k = cl(T, a, a + d)
  if (k > 0) {
    son('raya', a)
    R(`M${x0},${y0}L${lerp(x0, x1, k)},${lerp(y0, y1, k)}`, col, g)
  }
}
const risa = (x, y, s, k = '#e39a27', a = 1) =>
  con(
    () => {
      F(circ(0, 0, 92), k)
      R('M-42,-20Q-28,-40 -14,-20M14,-20Q28,-40 42,-20', '#1c1430', 9)
      F(`M-46,8Q0,${22 + 10 * sin(T * 9 + x)} 46,8Q40,${56 + 8 * sin(T * 9 + x)} 0,62Q-40,56 -46,8Z`, '#1c1430')
    },
    { x, y, s: s * (1 + 0.03 * sin(T * 9 + x)), a },
  )
// tres bombillos que se encienden con cada idea del cierre
const repaso = (n, its, o = {}) => {
  const u = its.map((x) => x[2])
  L.noche(
    o.a || '#141438',
    o.b || '#33244e',
    o.d || '#6a3a48',
    '255,180,110',
    0.25 + 0.12 * u.filter((a) => T > a).length,
  )
  cam(() => {
    const N = its.length
    its.forEach(([i, t2, a], j) => {
      const x = 960 + (j - (N - 1) / 2) * 520,
        on = cl(T, a, a + 0.12) * (T < a + 0.25 && sin(T * 80) > 0.4 ? 0.3 : 1)
      son('luz', a)
      bomb(x, 470, 132, on, () =>
        ic(i, 0, 0, 1.35, on > 0.05 ? '#8a3a2c' : '#30335c', on > 0.05 ? '#ffd08a' : '#1d1f42'),
      )
      const k = pp(a + 0.1, 0)
      if (k > 0) cartel(x, 690, 0.95 * k, t2)
      if (T > a) chispa(x, 470, a, 12)
    })
    per(n, 960, 830, 0.92, {
      b: 0,
      boca: T > u[N - 1] ? 'r' : 's',
      pose: T > u[N - 1] ? 'ofrece' : 'abajo',
      cej: 0,
      ...o.per,
      luz: [-1, LZ, 0.5],
    })
  })
}
// ───── director
const cv = document.getElementById('v')
let main
const V = {}
let sinTexto = false
async function ready(d) {
  D = d
  cv.width = Math.round(W * S)
  cv.height = Math.round(H * S)
  main = cv.getContext('2d')
  main.lineCap = main.lineJoin = 'round'
  await Promise.all([document.fonts.load('600 40px ID'), document.fonts.load('700 40px ID')])
  texturas()
}
function cuadro(t) {
  T = t
  c = main
  c.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0)
  c.globalAlpha = 1
  const n = D.E.length,
    i = D.E.findIndex((e) => t < e.b),
    j = i < 0 ? n - 1 : i,
    e = D.E[j]
  ES = e
  A = e.a
  Z = e.b
  LO = t - e.a
  LZ = '255,190,110'
  son('paso', e.a - 0.25)
  V[D.slug][j](t, t - e.a)
  vin(0.55)
  const f = Math.max(
    j ? 1 - cl(t, e.a, e.a + 0.16) : 1 - cl(t, 0, 0.4),
    j < n - 1 ? cl(t, e.b - 0.1, e.b) : cl(t, e.b - 0.6, e.b),
  )
  velo()
  if (!sinTexto) palabras(D.L, t)
  if (f > 0) {
    c.fillStyle = `rgba(5,6,18,${f})`
    c.fillRect(0, 0, W, H)
  }
}
function ruidos() {
  SON.clear()
  for (const e of D.E) for (let t = e.a + 0.01; t < e.b; t += (e.b - e.a) / 9) cuadro(t)
  return [...SON.values()]
}
// ayuda urgente: el teléfono marca 9-1-1 y llega el apoyo
function nueveuno(a, b, n, q, txt, o = {}) {
  L.noche('#0f1130', '#2a1a4a', '#5c2440', '255,90,90', 0.35)
  const g = (sin(T * 7) + 1) / 2
  luz(200, 250, 700, '255,70,90', 0.35 * g)
  luz(1720, 250, 700, '90,140,255', 0.35 * (1 - g))
  cam(() => {
    per(a, 420, 500, 1.05, { boca: hablan(n, n + 2), cej: 0.8, mira: 0.7, pose: 'pecho' })
    if (b) per(b, 1530, 510, 1.02, { boca: 't', cej: 1, mira: -0.7, pose: 'pecho' })
    telf(960, 610, 1.45, () => {
      letra('Emergencia', 0, -140, 24)
      ;[9, 1, 1].forEach((d, i) => {
        const k = pp(n + i * 0.32, 'tecla')
        if (k > 0) letra(String(d), -58 + i * 58, -60, 84 * k, { c: '#ffd27a', g: '#ffb03a' })
      })
      F(circ(0, 96, 48), '#1fae74')
      ic('tel', 0, 96, 0.55, '#fff', '#1fae74')
    })
    if (T > n + 1)
      for (let i = 0; i < 3; i++) {
        const u = ((T - n) * 0.9 + i / 3) % 1
        con(() => R(circ(960, 610, 300 + u * 260), '#58e0a6', 9), { a: (1 - u) * 0.8 })
      }
    if (q && T > q) cartel(960, 985, 1.05 * pp(q), txt, { i: o.i || 'escudo', c1: '#1f7a86', c2: '#124a5c' })
  })
}
