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
const velo = (noche = 1) => {
  const k = lerp(0.62, 1, noche),
    col = noche > 0.5 ? '6,8,20' : '22,34,92'
  c.fillStyle = lg(0, 0, 0, 290, `rgba(${col},${0.78 * k})`, `rgba(${col},${0.55 * k})`, `rgba(${col},0)`)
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
