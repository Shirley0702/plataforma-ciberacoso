const W = 1920,
  H = 1080,
  S = +(new URLSearchParams(location.search).get('s') || 1)
let c,
  T = 0
const cl = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))),
  eo = (x) => 1 - Math.pow(1 - x, 3),
  eio = (x) => x * x * (3 - 2 * x),
  lerp = (a, b, k) => a + (b - a) * k,
  sin = Math.sin,
  cos = Math.cos,
  PI = Math.PI
const rebote = (x) => {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const s = 1.9
  x -= 1
  return x * x * ((s + 1) * x + s) + 1
}
const rnd = (s) => {
  let q = s * 9301 + 49297
  return () => {
    q = (q * 9301 + 49297) % 233280
    return q / 233280
  }
}
const mez = (a, b, k) => {
  const h = (q) => [1, 3, 5].map((i) => parseInt(q.slice(i, i + 2), 16)),
    x = h(a),
    y = h(b)
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], k)))})`
}
const caja = (x, y, w, h, r) => {
    const p = new Path2D()
    p.roundRect(x, y, w, h, r)
    return p
  },
  circ = (x, y, r, r2) => {
    const p = new Path2D()
    p.ellipse(x, y, r, r2 ?? r, 0, 0, 7)
    return p
  }
const F = (p, f) => {
    if (typeof p == 'string') p = new Path2D(p)
    c.fillStyle = f
    c.fill(p)
    return p
  },
  R = (p, s, w = 4) => {
    if (typeof p == 'string') p = new Path2D(p)
    c.strokeStyle = s
    c.lineWidth = w
    c.stroke(p)
    return p
  }
const lg = (x0, y0, x1, y1, ...st) => {
  const g = c.createLinearGradient(x0, y0, x1, y1)
  st.forEach((s, i) => (Array.isArray(s) ? g.addColorStop(...s) : g.addColorStop(i / (st.length - 1), s)))
  return g
}
const rg = (x, y, r, ...st) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  st.forEach((s, i) => (Array.isArray(s) ? g.addColorStop(...s) : g.addColorStop(i / (st.length - 1), s)))
  return g
}
const con = (fn, o = {}) => {
  c.save()
  if (o.a != null) c.globalAlpha *= o.a
  if (o.x != null || o.y != null) c.translate(o.x || 0, o.y || 0)
  if (o.r) c.rotate(o.r)
  if (o.s != null) c.scale(o.sx != null ? o.sx * o.s : o.s, o.s)
  if (o.m) c.globalCompositeOperation = o.m
  fn()
  c.restore()
}
const luz = (x, y, r, col, a = 1, m = 'screen') =>
  con(
    () => {
      c.fillStyle = rg(
        x,
        y,
        r,
        `rgba(${col},1)`,
        [0.25, `rgba(${col},.55)`],
        [0.6, `rgba(${col},.13)`],
        `rgba(${col},0)`,
      )
      c.fillRect(x - r, y - r, 2 * r, 2 * r)
    },
    { a, m },
  )
const capa = (w, h, k = 1) => {
  const v = new OffscreenCanvas(Math.ceil(w * S * k), Math.ceil(h * S * k)),
    x = v.getContext('2d')
  x.scale(S * k, S * k)
  x.lineCap = x.lineJoin = 'round'
  return [v, x]
}
const cache = {}
function fijo(key, x, y, w, h, fn, k = 1) {
  if (!cache[key]) {
    const [v, x2] = capa(w, h, k),
      o = c
    c = x2
    c.translate(-x, -y)
    fn()
    c = o
    cache[key] = v
  }
  c.drawImage(cache[key], x, y, w, h)
}
// grano y manchas: la textura que da cuerpo a los colores planos
let GR, MA
function texturas() {
  const f = (n, esc, oct, sem) => {
    const v = new OffscreenCanvas(n, n),
      x = v.getContext('2d'),
      im = x.createImageData(n, n),
      r = rnd(sem),
      L = []
    for (let o = 0; o < oct; o++) {
      const m = Math.max(1, esc >> o),
        g = []
      for (let i = 0; i < m * m; i++) g.push(r())
      L.push([m, g])
    }
    for (let y = 0; y < n; y++)
      for (let X = 0; X < n; X++) {
        let v = 0,
          a = 0.5,
          s = 0
        for (const [m, g] of L) {
          const fx = ((X / n) * (esc == n ? m : L[0][0]) * (m / (esc == n ? m : L[0][0]))) % m,
            fy = (y / n) * m,
            x0 = Math.floor(fx),
            y0 = Math.floor(fy),
            u = eio(fx - x0),
            w = eio(fy - y0),
            q = (i, j) => g[((j + m) % m) * m + ((i + m) % m)]
          v += a * lerp(lerp(q(x0, y0), q(x0 + 1, y0), u), lerp(q(x0, y0 + 1), q(x0 + 1, y0 + 1), u), w)
          s += a
          a *= 0.6
        }
        const k = (255 * v) / s,
          i = (y * n + X) * 4
        im.data[i] = im.data[i + 1] = im.data[i + 2] = k
        im.data[i + 3] = 255
      }
    x.putImageData(im, 0, 0)
    return v
  }
  const N = 512,
    g = new OffscreenCanvas(N, N),
    x = g.getContext('2d'),
    im = x.createImageData(N, N),
    r = rnd(5)
  for (let i = 0; i < N * N; i++) {
    const k = 128 + (r() - 0.5) * 150
    im.data.set([k, k, k, 255], i * 4)
  }
  x.putImageData(im, 0, 0)
  GR = g
  const L = []
  {
    const n = 512,
      v = new OffscreenCanvas(n, n),
      y = v.getContext('2d')
    y.fillStyle = '#808080'
    y.fillRect(0, 0, n, n)
    const q = rnd(9)
    for (let i = 0; i < 420; i++) {
      const X = q() * n,
        Y = q() * n,
        R = 14 + q() * 70,
        b = q() > 0.5 ? 255 : 0
      for (const dx of [-n, 0, n])
        for (const dy of [-n, 0, n]) {
          const G = y.createRadialGradient(X + dx, Y + dy, 0, X + dx, Y + dy, R)
          G.addColorStop(0, `rgba(${b},${b},${b},.12)`)
          G.addColorStop(1, `rgba(${b},${b},${b},0)`)
          y.fillStyle = G
          y.fillRect(X + dx - R, Y + dy - R, 2 * R, 2 * R)
        }
    }
    MA = v
  }
}
const mancha = (p, a = 0.5, k = 1.6) =>
  con(() => {
    c.clip(p)
    const q = c.createPattern(MA, 'repeat')
    q.setTransform(new DOMMatrix().scale(k))
    c.globalAlpha = a
    c.globalCompositeOperation = 'overlay'
    c.fillStyle = q
    c.fill(p)
    const z = c.createPattern(GR, 'repeat')
    c.globalAlpha = a * 0.55
    c.fillStyle = z
    c.fill(p)
  })
const grano = () =>
  con(() => {
    const z = c.createPattern(GR, 'repeat')
    z.setTransform(new DOMMatrix().translate((((T * 30) | 0) % 7) * 61, (((T * 30) | 0) % 5) * 83))
    c.globalCompositeOperation = 'overlay'
    c.globalAlpha = 0.1
    c.fillStyle = z
    c.fillRect(0, 0, W, H)
  })
const vin = (a = 0.6) => {
  c.fillStyle = rg(W / 2, H / 2, 1150, 'rgba(4,6,18,0)', [0.55, 'rgba(4,6,18,0)'], `rgba(4,6,18,${a})`)
  c.fillRect(0, 0, W, H)
}
const camara = (x, y, z, fn) =>
  con(() => {
    c.translate(W / 2, H / 2)
    c.scale(z, z)
    c.translate(-x, -y)
    fn()
  })
const fnt = (w, s) => `${w} ${s}px ID`
const letra = (s, x, y, t, o = {}) => {
  c.save()
  c.font = fnt(o.w || 700, t)
  c.textAlign = o.al || 'center'
  c.textBaseline = 'middle'
  c.fillStyle = o.c || '#fff'
  c.letterSpacing = -0.012 * t + 'px'
  if (o.g) {
    c.shadowColor = o.g
    c.shadowBlur = 24 * S
  }
  c.fillText(s, x, y)
  c.restore()
}
const mide = (s, w, t) => {
  c.save()
  c.font = fnt(w, t)
  c.letterSpacing = -0.012 * t + 'px'
  const m = c.measureText(s).width
  c.restore()
  return m
}
// cartelito luminoso: dato grande + texto
function dato(t, a, b, x, y, g, p, col = '#ffd27a', tam = 1) {
  const k = eo(cl(t, a, a + 0.4)) * (1 - cl(t, b - 0.25, b))
  if (k <= 0) return
  con(
    () => {
      if (k < 1) c.filter = `blur(${(1 - k) * 14 * S}px)`
      const w1 = g ? mide(g, 700, 72) : 0,
        w2 = p ? mide(p, 600, 38) : 0,
        w = w1 + w2 + (g && p ? 16 : 0) + 68
      const r = caja(-w / 2, -54, w, 108, 24)
      F(r, 'rgba(10,11,22,.78)')
      R(r, 'rgba(255,255,255,.13)', 2)
      if (g) letra(g, -w / 2 + 34, 2, 72, { al: 'left', c: col, g: col })
      if (p) letra(p, -w / 2 + 34 + w1 + (g ? 16 : 0), g ? 10 : 2, 38, { al: 'left', w: 600, c: g ? col : '#fff' })
    },
    { x, y: y + (1 - k) * 22, a: k, s: tam * (0.94 + 0.06 * k) },
  )
}
// palabras una a una: la actual en negrilla blanca, las anteriores atenuadas y la clave en un recuadro
function palabras(L, t) {
  for (const g of L) {
    if (t < g.a - 0.05 || t > g.b + 0.15) continue
    const sal = 1 - cl(t, g.b - 0.02, g.b + 0.15),
      TA = 66,
      esp = 19,
      ws = g.w.map((w) => mide(w.t, 700, TA)),
      tot = ws.reduce((a, b) => a + b, 0) + esp * (ws.length - 1)
    let x = W / 2 - tot / 2
    g.w.forEach((w, i) => {
      const k = eo(cl(t, w.a - 0.06, w.a + 0.16))
      if (k > 0) {
        const act = i == g.w.length - 1 || t < g.w[i + 1].a - 0.04,
          al = k * sal * (act || w.k ? 1 : 0.68)
        con(
          () => {
            if (k < 1) c.filter = `blur(${(1 - k) * 12 * S}px)`
            c.shadowColor = 'rgba(0,0,0,.55)'
            c.shadowBlur = 18 * S
            c.font = fnt(act || w.k ? 700 : 600, TA)
            c.letterSpacing = -0.012 * TA + 'px'
            c.textAlign = 'center'
            c.textBaseline = 'middle'
            if (w.k) {
              c.shadowBlur = 0
              const r = [-ws[i] / 2 - 12, -44, ws[i] + 24, 86]
              F(caja(...r, 5), 'rgba(47,107,255,.42)')
              R(caja(...r, 5), '#5b8dff', 3.5)
              for (const [p, q] of [
                [r[0], r[1]],
                [r[0] + r[2], r[1] + r[3]],
              ]) {
                F(circ(p, q, 8), '#fff')
                R(circ(p, q, 8), '#5b8dff', 3.5)
              }
            }
            c.fillStyle = '#fff'
            c.fillText(w.t, 0, 2)
          },
          { x: x + ws[i] / 2, y: 122 + (1 - k) * 10, a: al },
        )
      }
      x += ws[i] + esp
    })
  }
}
const velo = () => {
  c.fillStyle = lg(0, 0, 0, 290, 'rgba(6,8,20,.78)', 'rgba(6,8,20,.55)', 'rgba(6,8,20,0)')
  c.fillRect(0, 0, W, 290)
}
// ───── escenarios
const estrellas = (n, sem, h) => {
  const r = rnd(sem)
  for (let i = 0; i < n; i++) {
    const x = r() * W * 1.2 - W * 0.1,
      y = r() * h,
      q = r()
    con(() => F(circ(x, y, 1 + q * 1.5), '#dfe8ff'), { a: 0.15 + 0.45 * q * (0.6 + 0.4 * sin(T * 2 + i)) })
  }
}
function colina(y, amp, col, sem, fr = 1) {
  const r = rnd(sem),
    f = [r() * 6, r() * 6, r() * 6]
  let d = `M-200,${H + 200}`
  for (let x = -200; x <= W + 200; x += 20)
    d += `L${x},${y + amp * (sin((x / 420) * fr + f[0]) + 0.45 * sin((x / 170) * fr + f[1]) + 0.15 * sin((x / 60) * fr + f[2]))}`
  return F(d + `L${W + 200},${H + 200}Z`, col)
}
const lluvia = (t, n = 110, a = 0.2) =>
  con(
    () => {
      const r = rnd(77)
      c.strokeStyle = '#bcd0ff'
      c.lineWidth = 2
      c.beginPath()
      for (let i = 0; i < n; i++) {
        const v = 1300 + r() * 700,
          x = r() * W * 1.15,
          y = ((r() * 1300 + t * v) % 1300) - 110,
          l = 26 + r() * 34
        c.moveTo(x - y * 0.08, y)
        c.lineTo(x - y * 0.08 - l * 0.08, y + l)
      }
      c.stroke()
    },
    { a },
  )
// ───── personajes: planos, con luz lateral y sin contorno
const GENTE = {
  killa: { piel: '#b9774f', pelo: '#1d1620', ropa: '#24356f', cuello: '#28c1c9', tipo: 'trenza', faja: 1 },
  mateo: { piel: '#7d4b32', pelo: '#17120f', ropa: '#e39a27', cuello: '#5b2e86', tipo: 'rizos', cordon: 1 },
  vale: { piel: '#c98d63', pelo: '#3a2018', ropa: '#a5344a', cuello: '#f0dfc0', tipo: 'mono' },
  luis: { piel: '#a9693f', pelo: '#201a24', ropa: '#2f7a5c', cuello: '#dfe7dc', tipo: 'corto', gafas: 1 },
  ana: { piel: '#c08058', pelo: '#2a1a22', ropa: '#a878c8', cuello: '#f3e8d8', tipo: 'largo', aro: '#e8e8f0' },
  profe: {
    piel: '#ad7048',
    pelo: '#22202a',
    ropa: '#2c3454',
    cuello: '#a9c3ea',
    tipo: 'corto',
    gafas: 1,
    barba: 1,
    corbata: '#c33d63',
  },
  sam: { piel: '#a5673f', pelo: '#2b1818', ropa: '#7a2745', cuello: '#e85a9a', tipo: 'rizos', aro: '#f4c65a' },
  lia: { piel: '#b57548', pelo: '#181420', ropa: '#efe3cf', cuello: '#c33d63', tipo: 'dos', flor: 1 },
  diego: { piel: '#c08a5c', pelo: '#1d1a20', ropa: '#22784f', cuello: '#e6eee6', tipo: 'corto', silla: 1 },
  rosa: { piel: '#b87a50', pelo: '#5a4a52', ropa: '#1f7a86', cuello: '#f0dfc0', tipo: 'bob', aro: '#f4c65a' },
  iris: { piel: '#d09a70', pelo: '#6a3520', ropa: '#d8803a', cuello: '#fff0d8', tipo: 'bob' },
  teo: { piel: '#8f5a3a', pelo: '#1a1416', ropa: '#3a6ab0', cuello: '#dfe7f2', tipo: 'corto' },
  noa: { piel: '#6e4430', pelo: '#141014', ropa: '#c8506a', cuello: '#ffd9a0', tipo: 'mono' },
}
function brazo(a, col, piel, g = 44) {
  const [p, q, r] = a,
    d = `M${p[0]},${p[1]}Q${q[0]},${q[1]} ${r[0]},${r[1]}`
  R(d, col, g)
  const dx = r[0] - q[0],
    dy = r[1] - q[1],
    l = Math.hypot(dx, dy) || 1
  F(circ(r[0] + (dx / l) * 14, r[1] + (dy / l) * 14, 20), piel)
  R(`M${r[0] - (dx / l) * 4},${r[1] - (dy / l) * 4}l${(dx / l) * 5},${(dy / l) * 5}`, 'rgba(255,255,255,.14)', g)
}
const PC = {}
function persona(n, x, y, s, o = {}) {
  const g = GENTE[n],
    id = (o.id || n) + (o.pie ? '+' : '')
  if (!PC[id]) PC[id] = capa(640, o.pie ? 1000 : 640, 1.15)
  const [v, cx] = PC[id],
    ant = c
  c = cx
  const Hh = o.pie ? 1000 : 640
  c.clearRect(0, 0, 640, Hh)
  c.save()
  c.translate(320, 150)
  const t = T + (o.f || 0),
    resp = sin(t * 1.9) * 3,
    mi = o.mira || 0,
    inc = (o.inc || 0) + sin(t * 1.1) * 0.012,
    pes = t % 3.4 < 0.12
  if (o.pie && g.silla) {
    for (const q of [-1, 1]) {
      R(`M${q * 46},500V690`, '#1b2140', 54)
      F(caja(q * 46 - 34, 690, 68, 34, 14), '#0f1226')
      F(caja(q * 150 - 20, 330, 40, 330, 20), '#0d1020')
      R(caja(q * 150 - 20, 330, 40, 330, 20), '#5a6596', 7)
    }
    F(caja(-120, 418, 240, 110, 44), '#1b2140')
  } else if (o.pie) {
    for (const q of [-1, 1])
      R(`M${q * 42},430Q${q * 48},560 ${q * 50 + (o.paso ? sin(t * 5 + q) * 22 : 0)},${700}`, '#1b2140', 62)
    for (const q of [-1, 1]) F(caja(q * 50 - 38 + (o.paso ? sin(t * 5 + q) * 22 : 0), 700, 76, 38, 18), '#0f1226')
  }
  if (g.tipo == 'trenza') con(() => F('M-66,0C-86,60 -92,140 -70,190L60,190C84,130 82,50 64,-10Z', g.pelo), { r: inc })
  if (g.tipo == 'largo')
    con(
      () => {
        F(
          'M-64,-6C-104,30 -96,90 -108,150C-112,200 -70,226 -40,206L44,206C78,226 114,198 108,150C96,90 102,30 62,-8Z',
          g.pelo,
        )
        F('M-64,40C-80,90 -70,130 -84,190', 'rgba(0,0,0,0)')
        for (const q of [-1, 1])
          R(`M${q * 70},50C${q * 92},100 ${q * 78},140 ${q * 92},184`, 'rgba(255,255,255,.07)', 7)
      },
      { r: inc },
    )
  if (g.tipo == 'bob') con(() => F('M-66,-6C-84,40 -80,78 -66,100L66,100C80,78 84,40 64,-8Z', g.pelo), { r: inc })
  if (g.tipo == 'dos') con(() => F('M-60,0C-76,40 -72,70 -58,86L58,86C72,70 76,40 58,0Z', g.pelo), { r: inc })
  if (g.silla && !o.nosilla) {
    F(caja(-128, 200, 256, 320, 34), '#1b2036')
    F(caja(-116, 212, 232, 260, 26), '#2c3454')
    for (const q of [-1, 1]) {
      F(caja(q * 142 - 26, 190, 52, 20, 10), '#141828')
      R(`M${q * 132},206V360`, '#4a5580', 12)
    }
  }
  const atras = (o.brazos || []).filter((b) => b[3] == 'a'),
    ad = (o.brazos || []).filter((b) => b[3] != 'a')
  atras.forEach((b) => brazo(b, mez2(g.ropa, -0.18), g.piel))
  con(
    () => {
      F(`M-112,460C-118,330 -122,250 -108,196Q-94,138 -36,122L36,122Q94,138 108,196C122,250 118,330 112,460Z`, g.ropa)
      F('M-44,118Q0,176 44,118L34,104L-34,104Z', g.cuello)
      if (g.faja) {
        c.save()
        c.clip(
          new Path2D(
            'M-112,460C-118,330 -122,250 -108,196Q-94,138 -36,122L36,122Q94,138 108,196C122,250 118,330 112,460Z',
          ),
        )
        F('M-130,300h260v44h-260Z', '#c33d63')
        for (let i = -5; i < 6; i++) {
          F(`M${i * 46 - 18},322l18,-18l18,18l-18,18Z`, '#f4c65a')
          F(`M${i * 46 + 13},322l10,-10l10,10l-10,10Z`, '#28c1c9')
        }
        c.restore()
      }
      if (g.cordon) R('M-22,140v54M22,140v54', '#f8e6c0', 6)
      if (g.corbata) {
        F('M-44,118L0,176L-30,200Z', '#dfe8f8')
        F('M44,118L0,176L30,200Z', '#dfe8f8')
        F('M-10,166h20l6,20l8,96l-24,26l-24,-26l8,-96Z', g.corbata)
        R('M-70,128L-20,330M70,128L20,330', mez2(g.ropa, -0.3), 6)
      }
      if (g.flor)
        for (const [a, b, k] of [
          [-58, 176, '#e8435e'],
          [58, 176, '#e8435e'],
          [-34, 204, '#f4a62a'],
          [34, 204, '#f4a62a'],
          [0, 216, '#28a6a8'],
          [-76, 210, '#3f8f5a'],
          [76, 210, '#3f8f5a'],
        ]) {
          for (let i = 0; i < 5; i++) F(circ(a + 9 * cos(i * 1.257), b + 9 * sin(i * 1.257), 7), k)
          F(circ(a, b, 5), '#ffe9a8')
        }
    },
    { x: 0, y: resp * 0.6 },
  )
  F(caja(-23, 62, 46, 70, 20), mez2(g.piel, -0.16))
  con(
    () => {
      c.translate(0, resp * 0.4)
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
        raya(
          `M-60,40C-80,-50 -44,-78 0,-76C44,-78 82,-50 60,40C58,-4 46,-24 ${-16 + mi * 8},-46C-34,-30 -56,-8 -60,40Z`,
        )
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
        if (pes || o.ojos == 'c') R(`M${X - 8},14Q${X},${o.ojos == 'c' ? 6 : 19} ${X + 8},14`, '#1a1016', 4.5)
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
    },
    { r: inc },
  )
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
  ad.forEach((b) => brazo(b, g.ropa, g.piel))
  if (o.extra) o.extra()
  c.restore()
  // luz lateral y sombra pegadas a la figura
  c.save()
  c.globalCompositeOperation = 'source-atop'
  const lz = o.luz || [-1, '255,196,120', 0.5],
    q = lz[0]
  c.fillStyle = lg(
    q < 0 ? 90 : 550,
    0,
    q < 0 ? 550 : 90,
    0,
    `rgba(${lz[1]},${lz[2]})`,
    [0.42, `rgba(${lz[1]},0)`],
    [0.55, 'rgba(10,12,40,.08)'],
    `rgba(10,12,40,${o.som ?? 0.55})`,
  )
  c.globalCompositeOperation = 'source-atop'
  c.fillRect(0, 0, 640, Hh)
  const z = c.createPattern(GR, 'repeat')
  c.globalAlpha = 0.16
  c.globalCompositeOperation = 'source-atop'
  c.fillStyle = z
  c.fillRect(0, 0, 0, 0)
  c.restore()
  if (o.sil) {
    c.save()
    c.globalCompositeOperation = 'source-atop'
    c.globalAlpha = o.sil
    c.fillStyle = o.silc || '#0a0c1c'
    c.fillRect(0, 0, 640, Hh)
    c.restore()
  }
  c = ant
  c.drawImage(v, x - 320 * s, y - 150 * s, 640 * s, Hh * s)
}
const mez2 = (h, k) => mez(h, k < 0 ? '#000000' : '#ffffff', Math.abs(k))
function casa(x, y, w, h, col, on, sem, o = {}) {
  const r = rnd(sem + 3),
    p = F(caja(x, y, w, h, [6, 6, 0, 0]), lg(x, y, x + w, y + h, mez2(col, 0.08), mez2(col, -0.35)))
  F(caja(x - 8, y - 14, w + 16, 20, 5), mez2(col, -0.5))
  const nx = Math.max(1, Math.floor(w / 74)),
    ny = Math.max(1, Math.floor(h / 96))
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const wx = x + ((i + 0.5) * w) / nx - 20,
        wy = y + 26 + j * 92,
        q = on * (r() > 0.12 ? 1 : 0.15)
      F(caja(wx - 5, wy - 5, 50, 62, 4), mez2(col, -0.6))
      F(caja(wx, wy, 40, 52, 2), mez('#161a35', '#ffd68a', q))
      if (q > 0.05) {
        luz(wx + 20, wy + 26, 95, '255,190,96', 0.55 * q)
      }
      R(`M${wx + 20},${wy}v52M${wx},${wy + 26}h40`, mez2(col, -0.6), 4)
    }
  return p
}
