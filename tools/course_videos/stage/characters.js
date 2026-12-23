// Personajes: planos, con luz lateral y sin contorno.
// Origen en la cara; los pies apoyan en y = SUELO. Proporción de unas seis cabezas.
const GENTE = {
  killa: {
    prenda: 'sueter',
    pantalon: '#4a3a66',
    zapato: '#7a4630',
    ancho: 0.93,
    piel: '#b9774f',
    pelo: '#1d1620',
    ropa: '#24356f',
    cuello: '#28c1c9',
    tipo: 'trenza',
    faja: 1,
  },
  mateo: {
    prenda: 'capucha',
    pantalon: '#35548c',
    zapato: '#f1ece4',
    ancho: 1.06,
    piel: '#7d4b32',
    pelo: '#17120f',
    ropa: '#e39a27',
    cuello: '#5b2e86',
    tipo: 'rizos',
  },
  vale: {
    prenda: 'sueter',
    pantalon: '#46406e',
    zapato: '#d9a25a',
    ancho: 0.93,
    piel: '#c98d63',
    pelo: '#3a2018',
    ropa: '#a5344a',
    cuello: '#f0dfc0',
    tipo: 'mono',
  },
  luis: {
    prenda: 'sueter',
    pantalon: '#42506e',
    zapato: '#5a3426',
    ancho: 1.04,
    piel: '#a9693f',
    pelo: '#201a24',
    ropa: '#2f7a5c',
    cuello: '#dfe7dc',
    tipo: 'corto',
    gafas: 1,
  },
  ana: {
    prenda: 'abierta',
    pantalon: '#3c4a80',
    zapato: '#d9a25a',
    ancho: 0.93,
    piel: '#c08058',
    pelo: '#2a1a22',
    ropa: '#a878c8',
    cuello: '#f3e8d8',
    tipo: 'largo',
    aro: '#e8e8f0',
  },
  profe: {
    prenda: 'saco',
    pantalon: '#2c3454',
    zapato: '#5a3426',
    ancho: 1.08,
    piel: '#ad7048',
    pelo: '#22202a',
    ropa: '#2c3454',
    cuello: '#a9c3ea',
    tipo: 'corto',
    gafas: 1,
    barba: 1,
    corbata: '#c33d63',
  },
  sam: {
    prenda: 'abierta',
    pantalon: '#54476f',
    zapato: '#f1ece4',
    ancho: 1,
    camiseta: '#e85a9a',
    piel: '#a5673f',
    pelo: '#2b1818',
    ropa: '#7a2745',
    cuello: '#e85a9a',
    tipo: 'rizos',
    aro: '#f4c65a',
  },
  lia: {
    prenda: 'sueter',
    pantalon: '#7a2f4a',
    zapato: '#5a3426',
    ancho: 0.92,
    piel: '#b57548',
    pelo: '#181420',
    ropa: '#efe3cf',
    cuello: '#c33d63',
    tipo: 'dos',
    flor: 1,
  },
  diego: {
    prenda: 'sueter',
    pantalon: '#4b5878',
    zapato: '#f1ece4',
    ancho: 1.05,
    piel: '#c08a5c',
    pelo: '#1d1a20',
    ropa: '#22784f',
    cuello: '#e6eee6',
    tipo: 'corto',
    silla: 1,
  },
  rosa: {
    prenda: 'abierta',
    pantalon: '#46406e',
    zapato: '#5a3426',
    ancho: 1,
    piel: '#b87a50',
    pelo: '#5a4a52',
    ropa: '#1f7a86',
    cuello: '#f0dfc0',
    tipo: 'bob',
    aro: '#f4c65a',
  },
  iris: {
    prenda: 'sueter',
    pantalon: '#35548c',
    zapato: '#f1ece4',
    ancho: 0.93,
    piel: '#d09a70',
    pelo: '#6a3520',
    ropa: '#d8803a',
    cuello: '#fff0d8',
    tipo: 'bob',
  },
  teo: {
    prenda: 'capucha',
    pantalon: '#3c4468',
    zapato: '#f1ece4',
    ancho: 1.04,
    piel: '#8f5a3a',
    pelo: '#1a1416',
    ropa: '#3a6ab0',
    cuello: '#dfe7f2',
    tipo: 'corto',
  },
  noa: {
    prenda: 'sueter',
    pantalon: '#4a3a66',
    zapato: '#f1ece4',
    ancho: 0.95,
    piel: '#6e4430',
    pelo: '#141014',
    ropa: '#c8506a',
    cuello: '#ffd9a0',
    tipo: 'mono',
  },
}

const SUELO = 738
// Medidas del cuerpo. Los anchos de brazo y pierna van de la raíz a la punta.
const CUERPO = {
  cabeza: 0.84,
  menton: 88,
  cuello: 21,
  hombroY: 138,
  hombro: 80,
  cinturaY: 265,
  cintura: 57,
  caderaY: 362,
  cadera: 66,
  tiro: 392,
  brazo: [42, 33, 25],
  pierna: [66, 48, 33],
}
const TOBILLO = SUELO - 17
// Sentados: las rodillas quedan a esta altura y los pies a esta otra
const RODILLA = CUERPO.caderaY + 66
const PIE_SENTADO = RODILLA + (TOBILLO - CUERPO.tiro) * 0.6
const BAJA = SUELO - (PIE_SENTADO + 33)
const angulo = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0])

// Tramo de brazo o pierna: dos círculos unidos por sus tangentes
function tramo(p, q, a, b) {
  a /= 2
  b /= 2
  const d = angulo(p, q),
    l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1,
    f = Math.acos(Math.max(-1, Math.min(1, (a - b) / l))),
    z = new Path2D()
  z.arc(p[0], p[1], a, d + f, d - f + 2 * PI)
  z.arc(q[0], q[1], b, d - f, d + f)
  z.closePath()
  return z
}
const extremidad = (P, w, col, mas = 0) => {
  for (let i = 0; i < P.length - 1; i++) F(tramo(P[i], P[i + 1], w[i] + mas, w[i + 1] + mas), col)
}
// Codo o rodilla: la articulación que une p y r con tramos de largo l1 y l2, doblada hacia `lado`
function doblez(p, r, l1, l2, lado) {
  const dx = r[0] - p[0],
    dy = r[1] - p[1],
    d = Math.hypot(dx, dy) || 1,
    k = Math.max(1, d / ((l1 + l2) * 0.995))
  l1 *= k
  l2 *= k
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d),
    h = Math.sqrt(Math.max(0, l1 * l1 - a * a))
  return [p[0] + (dx / d) * a - (dy / d) * h * lado, p[1] + (dy / d) * a + (dx / d) * h * lado]
}

// ───── cabeza
function peloAtras(g, mi, inc) {
  if (g.tipo == 'trenza') con(() => F('M-66,0C-86,60 -92,140 -70,190L60,190C84,130 82,50 64,-10Z', g.pelo), { r: inc })
  if (g.tipo == 'largo')
    con(
      () => {
        F(
          'M-64,-6C-104,30 -96,90 -108,150C-112,200 -70,226 -40,206L44,206C78,226 114,198 108,150C96,90 102,30 62,-8Z',
          g.pelo,
        )
        for (const q of [-1, 1])
          R(`M${q * 70},50C${q * 92},100 ${q * 78},140 ${q * 92},184`, 'rgba(255,255,255,.07)', 7)
      },
      { r: inc },
    )
  if (g.tipo == 'bob') con(() => F('M-66,-6C-84,40 -80,78 -66,100L66,100C80,78 84,40 64,-8Z', g.pelo), { r: inc })
  if (g.tipo == 'dos') con(() => F('M-60,0C-76,40 -72,70 -58,86L58,86C72,70 76,40 58,0Z', g.pelo), { r: inc })
}
function rostro(g, o, t, mi, parpadea) {
  const e = g.piel
  F(circ(-55 + mi * 8, 14, 12, 16), mez2(e, -0.1))
  F(circ(55 + mi * 8, 14, 12, 16), mez2(e, -0.1))
  if (g.tipo == 'mono') F(circ(4, -84, 34), g.pelo)
  if (g.tipo == 'rizos')
    for (const [a, b, q] of [
      [-46, -28, 26],
      [-28, -54, 30],
      [4, -64, 32],
      [34, -52, 30],
      [50, -26, 24],
    ])
      F(circ(a, b, q), g.pelo)
  F('M-54,-14C-54,-62 54,-62 54,-14L52,30C48,66 22,86 0,86C-22,86 -48,66 -52,30Z', e)
  if (g.tipo == 'trenza') {
    F(
      `M-60,30C-74,-54 -40,-76 0,-76C42,-76 74,-52 60,30C58,-6 44,-26 ${mi * 10 + 4},-44C-38,-28 -56,-6 -60,30Z`,
      g.pelo,
    )
    for (const q of [-1, 1]) {
      F(circ(q * 55 + mi * 8, 38, 8, 12), '#28c1c9')
      F(circ(q * 55 + mi * 8, 38, 3, 5), '#e8ffff')
    }
  }
  const raya = (z) => F(z, g.pelo)
  if (g.tipo == 'largo') {
    raya(`M-60,40C-80,-50 -44,-78 0,-76C44,-78 82,-50 60,40C58,-4 46,-24 ${-16 + mi * 8},-46C-34,-30 -56,-8 -60,40Z`)
  }
  if (g.tipo == 'dos') {
    raya(`M-59,28C-72,-52 -42,-76 0,-76C42,-76 72,-52 59,28C56,-6 40,-30 ${mi * 8},-46C-40,-30 -56,-6 -59,28Z`)
  }
  if (g.tipo == 'bob') {
    raya(
      `M-62,62C-86,-46 -46,-78 0,-76C46,-78 86,-46 62,62C62,10 54,-14 44,-24C14,-18 -18,-22 -42,-30C-54,-12 -62,14 -62,62Z`,
    )
  }
  if (g.aro) for (const q of [-1, 1]) R(circ(q * 56 + mi * 8, 40, 9), g.aro, 4)
  if (g.tipo == 'rizos')
    F('M-56,4C-58,-40 -30,-56 0,-52C34,-56 58,-38 56,4C50,-18 36,-28 0,-28C-34,-28 -50,-18 -56,4Z', g.pelo)
  if (g.tipo == 'mono')
    F('M-58,16C-64,-50 -34,-72 0,-70C38,-72 64,-46 58,16C50,-20 24,-36 -20,-38C-40,-30 -54,-10 -58,16Z', g.pelo)
  if (g.tipo == 'corto')
    F(
      'M-58,10C-66,-46 -40,-74 6,-72C46,-74 66,-44 58,10C54,-10 48,-24 40,-30C14,-22 -22,-22 -40,-34C-50,-22 -54,-8 -58,10Z',
      g.pelo,
    )
  if (g.barba) {
    F(
      'M-52,22C-50,70 -24,88 0,88C24,88 50,70 52,22C46,44 30,42 14,40Q0,36 -14,40C-30,42 -46,44 -52,22Z',
      mez2(g.pelo, 0.06),
    )
    F(circ(mi * 12, 54, 17, 9), mez2(e, -0.05))
  }
  const ce = o.cej || 0
  for (const q of [-1, 1]) {
    const X = q * 21 + mi * 13
    if (parpadea || o.ojos == 'c') R(`M${X - 8},14Q${X},${o.ojos == 'c' ? 6 : 19} ${X + 8},14`, '#1a1016', 4.5)
    else {
      F(circ(X, 13, 6.2, 8), '#1a1016')
      F(circ(X + 2, 10, 2), '#fff')
    }
    R(`M${X - q * 10},${-12 - ce * 5}L${X + q * 11},${-10 + ce * 4}`, mez2(g.pelo, 0.02), 5)
  }
  R(`M${mi * 15},22q${mi >= 0 ? 6 : -6},10 ${mi >= 0 ? 1 : -1},13`, mez2(e, -0.24), 4)
  const b = o.boca || 's',
    mx = mi * 12
  if (b == 's') R(`M${mx - 13},52Q${mx},62 ${mx + 13},52`, '#5c2420', 5)
  if (b == 't') R(`M${mx - 12},60Q${mx},50 ${mx + 12},60`, '#5c2420', 5)
  if (b == 'h') {
    const k = 5 + 6 * Math.abs(sin(t * 8))
    F(circ(mx, 55, 11, k), '#5c1f22')
  }
  if (b == 'r') {
    F(`M${mx - 18},48Q${mx},52 ${mx + 18},48Q${mx + 14},72 ${mx},72Q${mx - 14},72 ${mx - 18},48Z`, '#5c1f22')
    F(`M${mx - 15},50Q${mx},54 ${mx + 15},50L${mx + 13},56Q${mx},59 ${mx - 13},56Z`, '#fff')
  }
  if (g.gafas) {
    for (const q of [-1, 1]) R(circ(q * 21 + mi * 12, 13, 17), '#e9d9a0', 4)
    R(`M${mi * 12 - 4},13h8`, '#e9d9a0', 4)
  }
  for (const q of [-1, 1]) con(() => F(circ(q * 32 + mi * 8, 36, 11, 7), '#e0604c'), { a: 0.22 })
}
function trenzas(g, t) {
  if (g.tipo == 'trenza')
    for (let i = 0; i < 8; i++)
      con(
        () => {
          F(circ(0, 0, 19 - i * 1.1, 17), i % 2 ? '#2c222f' : g.pelo)
          if (i == 7) F(caja(-11, 8, 22, 9, 4), '#c33d63')
        },
        { x: 58 + i * 3 - sin(t * 1.4 + i * 0.3) * i * 0.6, y: 92 + i * 24, r: 0.35 * (i % 2 ? 1 : -1) },
      )
  if (g.tipo == 'dos')
    for (const q of [-1, 1])
      for (let i = 0; i < 7; i++)
        con(
          () => {
            F(circ(0, 0, 17 - i, 16), i % 2 ? '#2c222f' : g.pelo)
            if (i == 6) F(caja(-10, 8, 20, 9, 4), '#28c1c9')
          },
          { x: q * (56 + i * 2) + sin(t * 1.3 + i * 0.3) * i * 0.5, y: 84 + i * 22, r: 0.35 * (i % 2 ? 1 : -1) },
        )
}

// ───── manos: x apunta hacia los dedos
const MANO = {
  tel: 'puño',
  paraguas: 'puño',
  piensa: 'puño',
  dice: 'abierta',
  diceI: 'abierta',
  ofrece: 'abierta',
  alto: 'abierta',
  altoD: 'abierta',
  altoI: 'abierta',
  para: 'abierta',
  apuntaD: 'señala',
  apuntaI: 'señala',
}
function mano(x, y, r, piel, gesto, pulgar) {
  const linea = mez2(piel, -0.2),
    dedo = (x0, y0, x1, y1, w) => R(`M${x0},${y0}L${x1},${y1}`, piel, w)
  con(
    () => {
      if (gesto == 'abierta') {
        for (const [a, l] of [
          [-0.42, 24],
          [-0.14, 27],
          [0.14, 26],
          [0.42, 22],
        ])
          dedo(12, a * 22, 14 + cos(a) * l, a * 22 + sin(a) * l, 9.5)
        dedo(4, pulgar * 8, 17, pulgar * 25, 10)
      } else if (gesto == 'señala') {
        F(caja(8, -13, 22, 25, 10), piel)
        dedo(12, pulgar * 7, 44, pulgar * 7, 10)
        R(`M17,${-pulgar * 2}h11M17,${-pulgar * 8}h9`, linea, 2.5)
        dedo(4, pulgar * 8, 20, pulgar * 15, 10)
      } else if (gesto == 'puño') {
        F(caja(2, -15, 28, 30, 12), piel)
        R('M20,-6h9M20,2h9', linea, 2.5)
        dedo(6, pulgar * 8, 20, pulgar * 12, 10)
      } else {
        F(caja(4, -14, 34, 27, 12.5), piel)
        R('M22,-5h13M23,3h12', linea, 2.4)
        dedo(2, pulgar * 9, 19, pulgar * 17, 10)
      }
      F(caja(-8, -13, 28, 26, 12), piel)
    },
    { x, y, r },
  )
}

// ───── brazos
// Las poses de toolkit.js marcan hombro, codo y muñeca; aquí se llevan a las medidas del cuerpo.
function muneca([x, y], g, pose) {
  const q = CUERPO,
    cerca = Math.abs(x) < 80
  // manos a la cabeza o en alto
  if (y < 60) return cerca ? [x * q.cabeza, q.menton + (y - q.menton) * q.cabeza] : [x * 0.95, y]
  const k = lerp(1, (q.hombro * g.ancho) / 92, 0.8),
    r = [x * k, y < 130 ? y - (cerca ? 4 : 0) : q.hombroY + 18 + (y - 180) * ((q.tiro - 12 - q.hombroY) / 250)]
  return pose == 'ofrece' ? [r[0] * 1.3, r[1] + 14] : r
}
function brazo([hombro, codo, fin, detras], g, pose, vaiven, cuerpo) {
  const q = CUERPO,
    w = q.brazo,
    lado = hombro[0] < 0 ? -1 : 1,
    cuelga = fin[1] >= 385,
    largo = (q.tiro - 12 - q.hombroY) * 0.515,
    p = [lado * (q.hombro * g.ancho - w[0] * 0.36), q.hombroY + w[0] * 0.42],
    r = muneca(cuelga ? [lado * 98, 430] : fin, g, pose)
  let k
  if (vaiven) {
    r[0] += vaiven * 0.9
    r[1] -= Math.abs(vaiven) * 0.28
    k = doblez(p, r, largo, largo * 0.96, Math.sign(g.dir))
  } else if (cuelga) k = doblez(p, r, largo, largo * 0.96, -lado)
  else if (!detras && fin[1] >= 100) k = [p[0] + lado * largo * 0.24, p[1] + largo * 0.95]
  else {
    const c1 = muneca(codo, g),
      cruz = (r[0] - p[0]) * (c1[1] - p[1]) - (r[1] - p[1]) * (c1[0] - p[0])
    k = doblez(p, r, largo, largo * 0.96, Math.sign(cruz) || 1)
  }
  const P = [p, k, r],
    col = detras ? mez2(g.ropa, -0.2) : g.ropa,
    oscuro = mez2(g.ropa, detras ? -0.44 : -0.3)
  // sombra del brazo sobre el torso
  if (!detras)
    con(
      () => {
        c.clip(cuerpo)
        c.beginPath()
        c.rect(-400, p[1] + w[0] * 0.75, 800, 900)
        c.clip()
        extremidad(P, w, oscuro, 9)
      },
      { a: 0.5 },
    )
  const a = angulo(k, r),
    baja = cuelga || fin[1] > 370,
    gesto = baja || (MANO[pose] == 'señala' && Math.abs(fin[0]) < 200) ? '' : MANO[pose],
    giro = pose == 'dice' || pose == 'diceI' || pose == 'ofrece' ? lado * 0.35 : 0,
    pulgar = baja ? lado : cos(a) > 0 ? -1 : 1
  mano(r[0] + cos(a) * 9, r[1] + sin(a) * 9, a + (baja ? 0 : giro), g.piel, gesto, pulgar)
  extremidad(P, w, col)
  // puño de la manga
  const m = w[2] * 0.45
  con(() => R(`M-2,${-m}V${m}`, g.prenda == 'saco' ? '#dfe8f8' : mez2(g.ropa, -0.24), 8), { x: r[0], y: r[1], r: a })
  // pliegue del codo
  const b = angulo(p, k),
    d = Math.atan2(sin(a - b), cos(a - b))
  if (Math.abs(d) > 0.7) {
    const s = (Math.sign(d) * PI) / 2,
      n = b + d / 2 - s,
      e = w[1] * 0.42
    R(`M${k[0] + cos(b + s) * e},${k[1] + sin(b + s) * e}l${cos(n) * 13},${sin(n) * 13}`, oscuro, 3.5)
  }
}

// ───── piernas y zapatos
function zapato(x, y, col, lado, perfil, r = 0) {
  con(
    () => {
      const suela = mez2(col, -0.35),
        cordon = mez2(col, -0.28)
      if (perfil) {
        F('M-19,-20H13C16,-8 46,-6 50,8Q52,16 46,16H-19Q-25,16 -23,4Z', col)
        F(caja(-23, 10, 75, 9, 4.5), suela)
        R('M17,-8l8,-5M26,-3l7,-6', cordon, 3)
      } else {
        F('M-17,-22H15C19,-8 33,-4 34,8Q34,15 28,15H-20Q-26,15 -24,2Z', col)
        F(caja(-25, 9, 60, 9, 4.5), suela)
        R('M4,-9l13,-2M9,-1l13,-1', cordon, 3)
      }
    },
    { x, y, sx: lado, s: 0.98, r },
  )
}
function piernasDePie(g) {
  const q = CUERPO,
    w = q.pierna,
    col = g.pantalon,
    h = q.cadera
  for (const l of [-1, 1]) {
    const x = l * (h * 0.5 + 7),
      rod = [l * (h * 0.5 + 4), lerp(q.tiro, TOBILLO, 0.46)]
    zapato(x + l * 2, TOBILLO, g.zapato, l)
    extremidad([[l * h * 0.5, q.caderaY + 8], rod, [x, TOBILLO - 20]], w, l < 0 ? mez2(col, -0.07) : col)
    R(`M${x - w[2] * 0.42},${TOBILLO - 12}h${w[2] * 0.84}`, mez2(col, -0.25), 6)
    R(`M${rod[0] - 10},${rod[1] + 8}q10,6 20,0`, mez2(col, -0.17), 3.5)
  }
  R(`M0,${q.tiro - 4}v26`, mez2(col, -0.4), 5)
  F(`M${-h},${q.caderaY - 30}H${h}L${h * 0.98},${q.tiro - 2}Q0,${q.tiro + 26} ${-h * 0.98},${q.tiro - 2}Z`, col)
  R(`M0,${q.caderaY + 8}V${q.tiro + 10}`, mez2(col, -0.25), 3.5)
}
function piernasSentadas(g) {
  const q = CUERPO,
    w = q.pierna,
    col = g.pantalon,
    h = q.cadera
  F(caja(-h * 1.02, q.caderaY - 26, h * 2.04, 66, 26), mez2(col, -0.12))
  for (const l of [-1, 1]) {
    const rod = [l * h * 0.78, RODILLA],
      pie = [l * h * 0.66, PIE_SENTADO]
    extremidad([rod, pie], [w[1] * 1.12, w[2] * 1.05], mez2(col, -0.16))
    zapato(pie[0], pie[1] + 16, g.zapato, l)
    extremidad([[l * h * 0.5, q.caderaY + 4], rod], [w[0] * 1.05, w[1] * 1.32], col)
    R(`M${rod[0] - l * 20},${rod[1] + 22}q${l * 18},9 ${l * 36},-4`, mez2(col, -0.28), 4)
  }
}
function piernasAndando(g, fase, dir) {
  const q = CUERPO,
    largo = (TOBILLO - q.tiro) * 0.505
  for (const l of [1, -1]) {
    const f = fase + (l > 0 ? 0 : PI),
      sube = Math.max(0, -sin(f)),
      cad = [-6 * l * dir, q.tiro - 18],
      pie = [cos(f) * 78 * dir, TOBILLO - 26 - sube * 36],
      giro = dir * sube * 0.5 * (cos(f) < 0.4 ? 1 : -0.4)
    zapato(pie[0], pie[1] + 12, l > 0 ? mez2(g.zapato, -0.18) : g.zapato, dir, 1, giro)
    extremidad([cad, doblez(cad, pie, largo, largo, -dir), pie], q.pierna, l > 0 ? mez2(g.pantalon, -0.24) : g.pantalon)
  }
}

// ───── asientos: una parte va detrás del cuerpo y las ruedas, delante
function sillaDeRuedas() {
  const q = CUERPO,
    h = q.cadera,
    tubo = '#6f7ba6'
  for (const l of [-1, 1]) {
    R(`M${l * (h + 16)},${q.hombroY + 60}V${q.caderaY + 90}`, tubo, 11)
    F(caja(l * (h + 16) - (l > 0 ? 6 : 38), q.hombroY + 48, 44, 17, 8), '#161a30')
  }
  F(caja(-h - 18, q.hombroY + 72, 2 * h + 36, q.caderaY - q.hombroY, 22), '#252c4c')
  F(caja(-h - 24, q.caderaY + 16, 2 * h + 48, 46, 16), '#1a2040')
  for (const l of [-1, 1]) R(`M${l * (h + 8)},${q.caderaY + 58}L${l * (h - 4)},${PIE_SENTADO + 4}`, tubo, 9)
  F(caja(-h - 12, PIE_SENTADO + 20, 2 * h + 24, 13, 6), '#39426a')
}
function ruedas() {
  for (const l of [-1, 1])
    con(
      () => {
        F(circ(0, 0, 25, 138), '#12152a')
        F(circ(l * 4, 0, 16, 120), '#4b5684')
        for (let i = 0; i < 8; i++) {
          const a = (i * PI) / 4 + 0.2
          R(`M${l * 3},0L${l * 4 + cos(a) * 13},${sin(a) * 112}`, '#aab4d8', 2.6)
        }
        R(circ(l * 9, 0, 15, 108), '#c6cfec', 5)
        F(circ(l * 3, 0, 8, 13), '#12152a')
      },
      { x: l * (CUERPO.cadera + 50), y: CUERPO.caderaY + 82, r: l * -0.035 },
    )
}

// ───── torso y ropa
function siluetaTorso(g) {
  const q = CUERPO,
    s = q.hombro * g.ancho,
    w = q.cintura * g.ancho,
    h = q.cadera * 1.03,
    y = q.hombroY,
    n = q.cuello + 7,
    z = q.caderaY + (g.prenda == 'saco' ? 26 : 12),
    // mitad derecha, de la nuca al borde; la izquierda es su espejo
    mitad = (l) =>
      l > 0
        ? `C${h},${q.caderaY - 40} ${w},${q.cinturaY + 40} ${w},${q.cinturaY}C${w},${q.cinturaY - 24} ${s - 10},${y + 96} ${s - 5},${y + 66}Q${s + 2},${y + 26} ${s - 4},${y + 12}C${s - 16},${y - 8} ${n + 6},${y - 10} ${n},${y - 24}Z`
        : `M${-n},${y - 24}C${-n - 6},${y - 10} ${-s + 16},${y - 8} ${-s + 4},${y + 12}Q${-s - 2},${y + 26} ${-s + 5},${y + 66}C${-s + 10},${y + 96} ${-w},${q.cinturaY - 24} ${-w},${q.cinturaY}C${-w},${q.cinturaY + 40} ${-h},${q.caderaY - 40} ${-h},${z - 8}`
  return {
    p: new Path2D(`${mitad(-1)}Q${-h},${z} ${-h + 8},${z}H${h - 8}Q${h},${z} ${h},${z - 8}${mitad(1)}`),
    h,
    z,
    n,
  }
}
function torso(g, { p, h, z, n }) {
  const q = CUERPO,
    y = q.hombroY,
    cin = q.cinturaY,
    cad = q.caderaY,
    borde = mez2(g.ropa, -0.24)
  F(p, g.ropa)
  con(() => {
    c.clip(p)
    if (g.prenda == 'abierta') {
      F(`M${-n + 2},${y - 30}L-27,${z + 9}H27L${n - 2},${y - 30}Z`, g.camiseta || g.cuello)
      F(`M-15,${y - 26}Q0,${y + 16} 15,${y - 26}Z`, mez2(g.piel, -0.1))
      for (const l of [-1, 1]) {
        R(`M${l * (n - 1)},${y - 30}C${l * (n + 4)},${y + 40} ${l * 30},${cin} ${l * 29},${z + 9}`, borde, 8)
        R(`M${l * (h - 30)},${cad - 34}h${l * 22}`, borde, 5)
      }
    } else if (g.prenda == 'saco') {
      const caida = cin - y - 48
      F(`M${-n},${y - 30}L0,${cin + 8}L${n},${y - 30}Z`, '#e6edf9')
      F(`M-8,${y - 10}h16l5,16l9,${caida}l-22,28l-22,-28l9,${-caida}Z`, g.corbata)
      for (const l of [-1, 1]) {
        F(
          `M${l * n},${y - 32}L${l * (n + 22)},${y + 16}L${l * (n + 12)},${y + 30}L${l * (n + 16)},${y + 42}L0,${cin + 12}Z`,
          mez2(g.ropa, 0.1),
        )
        R(`M${l * n},${y - 32}L0,${cin + 12}`, borde, 4)
        R(`M${l * (h - 32)},${cad - 30}h${l * 24}`, borde, 5)
      }
      R(`M0,${cin + 12}V${z}`, borde, 4)
      F(circ(9, cin + 30, 4.5), '#8d97bd')
    } else R(`M${-h},${z - 6}H${h}`, borde, 14)
    if (g.prenda == 'capucha') {
      const a = h * 0.62,
        b = h * 0.42
      F(`M${-a},${cad - 6}L${-b},${cad - 62}H${b}L${a},${cad - 6}Z`, mez2(g.ropa, -0.1))
      R(`M${-a},${cad - 6}L${-b},${cad - 62}M${b},${cad - 62}L${a},${cad - 6}`, borde, 4)
    }
    if (g.faja) {
      const f = y + 94
      F(`M-130,${f - 18}h260v36h-260Z`, '#c33d63')
      for (let i = -4; i < 5; i++) {
        F(`M${i * 36 - 14},${f}l14,-14l14,14l-14,14Z`, '#f4c65a')
        F(`M${i * 36 + 11},${f}l7,-7l7,7l-7,7Z`, '#28c1c9')
      }
    }
    if (g.flor)
      for (let i = -3; i < 4; i++) {
        const a = i * 17,
          b = y + 22 + 18 * cos(i * 0.5)
        for (let j = 0; j < 5; j++)
          F(circ(a + 6 * cos(j * 1.257), b + 6 * sin(j * 1.257), 5), ['#e8435e', '#f4a62a', '#28a6a8'][(i + 3) % 3])
        F(circ(a, b, 3.5), '#ffe9a8')
      }
  })
  if (g.prenda == 'sueter') R(`M${-n},${y - 22}Q0,${y + 16} ${n},${y - 22}`, g.cuello, 13)
  if (g.prenda == 'capucha') {
    F(
      `M${-n - 10},${y - 30}C${-n - 20},${y + 2} -14,${y + 24} 0,${y + 26}C14,${y + 24} ${n + 20},${y + 2} ${n + 10},${y - 30}Q0,${y + 14} ${-n - 10},${y - 30}Z`,
      g.cuello,
    )
    R(`M-12,${y + 20}v44M12,${y + 20}v38`, '#f8e6c0', 5)
  }
}

// ───── persona completa
// o: pose, boca, cej, mira, ojos, inc, paso (camina hacia donde mira), nosilla, sil, luz, som
const LIENZO = { w: 800, h: 1160, x: 400, y: 270 }
const PC = {}
function persona(n, x, y, s, o = {}) {
  const id = o.id || n,
    { w, h } = LIENZO,
    q = CUERPO
  if (!PC[id]) PC[id] = capa(w, h, 1.15)
  const [v, cx] = PC[id],
    ant = c
  c = cx
  c.clearRect(0, 0, w, h)
  c.save()
  c.translate(LIENZO.x, LIENZO.y)
  const t = T + (o.f || 0),
    mi = o.mira || 0,
    dir = mi < 0 ? -1 : 1,
    g = { ...GENTE[n], dir },
    pose = o.pose || 'abajo',
    resp = sin(t * 1.9) * 1.6,
    inc = (o.inc || 0) + sin(t * 1.1) * 0.012,
    parpadea = t % 3.4 < 0.12,
    sentada = g.silla && !o.nosilla,
    fase = o.paso && !sentada ? t * 5.6 : null,
    vaiven = fase != null && pose == 'abajo' ? cos(fase) * 46 * dir : 0
  if (sentada) c.translate(0, o.baja ?? BAJA)
  if (fase != null) c.translate(0, -Math.abs(sin(fase)) * 9)
  const cabeza = (fn) =>
      con(() => con(fn, { y: -q.menton }), { y: q.menton + (fase == null ? resp * 0.6 : 0), s: q.cabeza }),
    cuerpo = siluetaTorso(g),
    brazos = POSE[pose],
    mueve = (b, detras) => brazo([b[0], b[1], b[2], detras], g, pose, b[0][0] < 0 ? vaiven : -vaiven, cuerpo.p),
    // al caminar, el brazo del lado hacia el que avanza queda detrás
    atras = (b) => b[3] == 'a' || (vaiven && b[0][0] * dir > 0)
  if (sentada) sillaDeRuedas()
  if (g.prenda == 'capucha') {
    const k = q.hombro * 0.72,
      a = q.hombroY
    F(`M${-k},${a + 4}C${-k},${a - 52} ${k},${a - 52} ${k},${a + 4}Z`, mez2(g.ropa, -0.26))
  }
  cabeza(() => peloAtras(g, mi, inc))
  brazos.filter(atras).forEach((b) => mueve(b, 1))
  if (fase != null) piernasAndando(g, fase, dir)
  else if (!sentada) piernasDePie(g)
  con(
    () => {
      F(caja(-q.cuello, 60, 2 * q.cuello, q.hombroY - 56, 12), mez2(g.piel, -0.17))
      torso(g, cuerpo)
    },
    { y: resp * 0.6 },
  )
  if (sentada) {
    piernasSentadas(g)
    ruedas()
  }
  cabeza(() => {
    con(() => rostro(g, o, t, mi, parpadea), { r: inc })
    trenzas(g, t)
  })
  brazos.filter((b) => !atras(b)).forEach((b) => mueve(b))
  c.restore()
  // luz lateral y sombra pegadas a la figura
  c.save()
  c.globalCompositeOperation = 'source-atop'
  const [lado, col, a] = o.luz || [-1, '255,196,120', 0.5]
  c.fillStyle = lg(
    lado < 0 ? 230 : 570,
    0,
    lado < 0 ? 570 : 230,
    0,
    `rgba(${col},${a * 0.5})`,
    [0.4, `rgba(${col},0)`],
    [0.55, 'rgba(10,12,40,.04)'],
    `rgba(10,12,40,${(o.som ?? 0.55) * 0.6})`,
  )
  c.fillRect(0, 0, w, h)
  if (o.sil) {
    c.globalAlpha = o.sil
    c.fillStyle = o.silc || '#0a0c1c'
    c.fillRect(0, 0, w, h)
  }
  c.restore()
  c = ant
  c.drawImage(v, x - LIENZO.x * s, y - LIENZO.y * s, w * s, h * s)
}
