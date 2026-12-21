const W = 1280,
  H = 720,
  INK = '#17121c'
let c
const cl = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)))
const eo = (x) => 1 - Math.pow(1 - x, 3),
  eio = (x) => x * x * (3 - 2 * x)
const lerp = (a, b, k) => a + (b - a) * k
const cache = {}
function P(d, fill, lw = 5, stroke = INK) {
  const p = d instanceof Path2D ? d : new Path2D(d)
  if (fill) {
    c.fillStyle = fill
    c.fill(p)
  }
  if (lw) {
    c.lineWidth = lw
    c.strokeStyle = stroke
    c.stroke(p)
  }
  return p
}
const circ = (x, y, r) => `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`
const rect = (x, y, w, h) => `M${x},${y}h${w}v${h}h${-w}Z`
const rr = (x, y, w, h, r) =>
  `M${x + r},${y}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - 2 * r)}a${r},${r} 0 0 1 ${-r},${-r}v${-(h - 2 * r)}a${r},${r} 0 0 1 ${r},${-r}Z`
function lin(x0, y0, x1, y1, ...st) {
  const g = c.createLinearGradient(x0, y0, x1, y1)
  st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s))
  return g
}
function cam(x, y, z, fn) {
  c.save()
  c.translate(W / 2, H / 2)
  c.scale(z, z)
  c.translate(-x, -y)
  fn()
  c.restore()
}
// Anima las ilustraciones originales a partir de datos/{slug}.json (escenas, tiempos, cabezas, encuadres y rótulos).
const gc = new OffscreenCanvas(W * S0, H * S0),
  gl = gc.getContext('webgl2', { alpha: false })
const MAXW = 20,
  MAXC = 6
let U = {},
  prog,
  DAT,
  AC = '#fff',
  SINTEXTO = false
const NOCHE = '#12141c',
  TEX = {},
  CARGA = {},
  IMG = {}
function glInit() {
  const sh = (t, s) => {
    const o = gl.createShader(t)
    gl.shaderSource(o, s)
    gl.compileShader(o)
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o))
    return o
  }
  prog = gl.createProgram()
  gl.attachShader(
    prog,
    sh(
      gl.VERTEX_SHADER,
      `#version 300 es
 in vec2 p;out vec2 q;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}`,
    ),
  )
  gl.attachShader(
    prog,
    sh(
      gl.FRAGMENT_SHADER,
      `#version 300 es
 precision highp float;in vec2 q;out vec4 o;uniform sampler2D B,K;uniform vec3 cf;uniform int n;uniform vec4 a[${MAXW}],b[${MAXW}];uniform vec4 cz[${MAXC}];
 void main(){vec2 p=(q-.5)*vec2(1280.,720.)/cf.z+cf.xy,s=p;for(int i=0;i<n;i++){vec2 d=s-a[i].xy;vec2 e=d/a[i].zw;float w=exp(-dot(e,e)*1.3);p+=w*(-b[i].xy+b[i].z*vec2(d.y,-d.x));p.y+=w*d.y*(1./b[i].w-1.);}
 vec2 u=p/vec2(1280.,720.);vec3 c=texture(B,u).rgb;for(int i=0;i<${MAXC};i++)if(cz[i].w>.5&&distance(p,cz[i].xy)<cz[i].z)c=texture(K,u).rgb;o=vec4(c,1);}`,
    ),
  )
  gl.linkProgram(prog)
  gl.useProgram(prog)
  const bf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, bf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const l = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(l)
  gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0)
  for (const k of ['B', 'K', 'cf', 'n', 'a', 'b', 'cz']) U[k] = gl.getUniformLocation(prog, k)
  gl.uniform1i(U.B, 0)
  gl.uniform1i(U.K, 1)
  gl.viewport(0, 0, W * S0, H * S0)
}
function mk(im) {
  const t = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, t)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return t
}
const load = (s) =>
  new Promise((r, j) => {
    const i = new Image()
    i.onload = () => r(i)
    i.onerror = () => j(new Error('no carga ' + s))
    i.src = s
  })
const lim = (v, s, k) => Math.max(s / 2 / k, Math.min(s - s / 2 / k, v))
let view = [640, 360, 1],
  MIRA = 0
const PH = (n, i) => (n * 0.73 + i * 1.37) % 3.1
// gestos por cabeza: h=[x,y,r,marca]. rie: carcajada; el resto se mece despacio
function gestos(e, t) {
  const ws = [],
    cz = []
  e.ojos.forEach((h, i) => {
    const [x, y, r, m] = h,
      k = r / 102,
      ph = x * 0.013
    if (m === 'r' && e.rie)
      ws.push([
        x,
        y,
        r * 1.05,
        r * 1.15,
        Math.sin(t * 8.5 + ph) * 2 * k,
        Math.sin(t * 11 + ph * 2) * 4.5 * k,
        Math.sin(t * 8.5 + ph + 1) * 0.016,
        1,
      ])
    else
      ws.push([
        x,
        y,
        r * 1.05,
        r * 1.15,
        Math.sin(t * 1.4 + ph) * 3 * k,
        Math.sin(t * 1.8 + ph * 2) * 2.4 * k,
        Math.sin(t * 1.4 + ph + 1) * 0.02,
        1,
      ])
    if (m === 'h') {
      const v = 0.55 + 0.45 * Math.sin(t * 2.3 + ph)
      ws.push([x, y + r * 0.52, r * 0.42, r * 0.27, 0, 0, 0, 1 + 0.13 * v * Math.sin(t * 10.5 + ph)])
    }
    if (r > 55)
      ws.push([x, y + r * 2.1, r * 2, r * 1.5, 0, Math.sin(t * 2 + ph) * 2.4 * k, 0, 1 + Math.sin(t * 2 + ph) * 0.007])
    if (e.k && m !== 'r' && m !== 'n' && cz.length < MAXC)
      cz.push([x, y, r * 1.12, (t + PH(e.n, i)) % 3.1 < 0.13 ? 1 : 0])
  })
  return [ws.slice(0, MAXW), cz]
}
function escena(e, t, x, y, z, extra = []) {
  z = Math.max(1.005, z)
  x = lim(x, W, z)
  y = lim(y, H, z)
  view = [x, y, z]
  const [ws, cz] = gestos(e, t)
  ws.push(...extra)
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, TEX['b' + e.n])
  gl.activeTexture(gl.TEXTURE1)
  gl.bindTexture(gl.TEXTURE_2D, TEX['k' + e.n] || TEX['b' + e.n])
  const A = new Float32Array(MAXW * 4),
    B = new Float32Array(MAXW * 4),
    Z = new Float32Array(MAXC * 4)
  ws.forEach((w, i) => {
    A.set(w.slice(0, 4), i * 4)
    B.set(w.slice(4), i * 4)
  })
  cz.forEach((w, i) => Z.set(w, i * 4))
  gl.uniform1i(U.n, ws.length)
  gl.uniform4fv(U.a, A)
  gl.uniform4fv(U.b, B)
  gl.uniform4fv(U.cz, Z)
  gl.uniform3f(U.cf, x, y, z)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  c.drawImage(gc, 0, 0, W, H)
}
const enCam = (fn) => cam(...view, fn)
const fuente = (w, s) => `${w} ${s}px ID`
const ancho = (s, w, size) => {
  c.save()
  c.font = fuente(w, size)
  c.letterSpacing = -0.012 * size + 'px'
  const a = c.measureText(s).width
  c.restore()
  return a
}
const inter = (s, x, y, size, o = {}) => {
  if (SINTEXTO) return
  c.save()
  c.font = fuente(o.w || 700, size)
  c.textAlign = o.a || 'left'
  c.textBaseline = 'alphabetic'
  c.letterSpacing = -0.012 * size + 'px'
  c.fillStyle = o.c || '#fff'
  c.fillText(s, x, y)
  c.restore()
}
// Rótulo único: siempre abajo a la izquierda, mismo tamaño, misma entrada
function rotulo(t, a, b, ceja, frase) {
  const k = eo(cl(t, a, a + 0.35)) * (1 - cl(t, b - 0.2, b))
  if (k <= 0) return
  c.save()
  c.globalAlpha = k
  c.fillStyle = lin(0, H - 330, 0, H, 'rgba(14,15,22,0)', 'rgba(14,15,22,.72)', 'rgba(14,15,22,.92)')
  c.fillRect(0, H - 330, W, 330)
  const y = H - 72 + (1 - eo(cl(t, a, a + 0.35))) * 18
  if (ceja) inter(ceja, 64, y - 66, 26, { w: 600, c: AC })
  inter(frase, 64, y, 56)
  c.restore()
}
// encuadres: una toma larga se reparte en general, detalle y segunda persona
// acomoda un encuadre para que ninguna cara quede cortada por el borde
function encaja(f, hs, zmin = 1.15) {
  let best = [1e9, f]
  for (let z = f[2]; z >= Math.min(zmin, f[2]); z -= 0.05)
    for (let dx = -140; dx <= 140; dx += 20)
      for (let dy = -60; dy <= 60; dy += 20) {
        const x = lim(f[0] + dx, W, z),
          y = lim(f[1] + dy, H, z)
        let q = Math.abs(dx) / 160 + Math.abs(dy) / 120 + (f[2] - z) * 2.2
        for (const h of hs) {
          const r = h[2] * 0.8,
            o = (c, s, k) => {
              const a = Math.max(c - r, k - s / 2 / z),
                b = Math.min(c + r, k + s / 2 / z)
              return Math.max(0, b - a) / (2 * r)
            },
            v = o(h[0], W, x) * o(h[1], H, y)
          if (v > 0.04 && v < 0.97) q += 3 * (v > 0.5 ? 1 - v + 0.2 : v + 0.2)
        }
        if (q < best[0]) best = [q, [x, y, z]]
      }
  return best[1]
}
function encuadres(e, i, d) {
  const f = e.fijo || !e.f ? e.f || [640, 360, 1.2] : encaja(e.f, e.ojos),
    g = e.ojos,
    ab = [640, 360, 1.04],
    me = [lerp(640, f[0], 0.55), lerp(360, f[1], 0.55), 1.16],
    ce = [f[0], f[1], f[2]],
    cl2 = [f[0], f[1], f[2] * 1.07]
  if (e.fijo) return [[0, d, [f[0] + 16, f[1] + 12, f[2] * 0.95], [f[0], f[1], f[2] * 1.03]]]
  const otra = g.length > 1 ? g.reduce((a, h) => (Math.abs(h[0] - f[0]) > Math.abs(a[0] - f[0]) ? h : a)) : null
  if (d < 4.6)
    return i % 2
      ? [[0, d, ab, [lerp(640, f[0], 0.8), lerp(360, f[1], 0.8), 1.26]]]
      : [[0, d, cl2, [f[0], f[1], f[2] * 0.92]]]
  if (d < 8.2 || (!otra && d < 10))
    return i % 3 === 2
      ? [
          [0, d * 0.5, ce, [f[0], f[1], f[2] * 1.1]],
          [d * 0.5, d, [640, 360, 1.16], ab],
        ]
      : [
          [0, d * 0.46, ab, me],
          [d * 0.46, d, ce, cl2],
        ]
  const h = otra || g[0] || [f[0], f[1], 100],
    [hx, hy, zz] = encaja([h[0], h[1] + h[2] * 0.65, Math.min(1.85, Math.max(1.45, (170 / h[2]) * 1.1))], g, 1.35)
  return [
    [0, d * 0.34, ab, me],
    [d * 0.34, d * 0.67, ce, cl2],
    [d * 0.67, d, [hx, hy, zz], [hx, hy, zz * 1.05]],
  ]
}
const SUB = [] // tomas ya con tiempo absoluto
function foto(im, sx, sy, sw, sh, x, y, w, h, r) {
  const q = im.width / 1280
  c.save()
  c.clip(new Path2D(rr(x, y, w, h, r)))
  c.drawImage(im, sx * q, sy * q, sw * q, sh * q, x, y, w, h)
  c.restore()
}
function recorte(f, asp) {
  let w = 1280 / Math.max(1.25, f[2] * 1.02),
    h = w / asp
  if (h > 720) {
    h = 720
    w = h * asp
  }
  return [Math.max(0, Math.min(1280 - w, f[0] - w / 2)), Math.max(0, Math.min(720 - h, f[1] - h / 2)), w, h]
}
function capitulo(e, u, d, t) {
  const h = e.ojos[0],
    z = Math.max(1.06, Math.min(1.5, (92 / h[2]) * 1.12)) * (1 + (0.05 * u) / d),
    x0 = lim(h[0], W, z),
    dx = 300 - ((h[0] - x0) * z + 640)
  c.save()
  c.translate(Math.min(0, Math.max(-600, dx)), 0)
  const p = dx > 0 ? dx : 0
  c.translate(p * 0, 0)
  escena(e, t, x0 - (p ? p / z : 0), h[1] + h[2] * 0.7, z)
  c.restore()
  const g = c.createLinearGradient(300, 0, 660, 0)
  for (let q = 0; q <= 10; q++) g.addColorStop(q / 10, `rgba(18,20,28,${eio(q / 10)})`)
  c.fillStyle = g
  c.fillRect(0, 0, W, H)
  const a = eo(cl(u, 0.25, 0.7)),
    s = Math.min(80, (80 * 580) / Math.max(ancho(e.cap[0], 700, 80), ancho(e.cap[1], 700, 80)))
  c.save()
  c.globalAlpha = a
  c.translate(0, (1 - a) * 18)
  if (!SINTEXTO) {
    c.fillStyle = AC
    c.fill(new Path2D(rr(640, 262, 72, 7, 3.5)))
  }
  inter(e.cap[0], 638, 272 + s, s)
  inter(e.cap[1], 638, 272 + s * 2.1, s)
  c.restore()
}
function ficha(q, i, x, y, k, sem) {
  c.save()
  c.globalAlpha = k
  c.translate(x, y + (1 - k) * 30)
  c.save()
  c.shadowColor = 'rgba(0,0,0,.45)'
  c.shadowBlur = 30 * S0
  c.shadowOffsetY = 10 * S0
  c.fillStyle = '#232734'
  c.fill(new Path2D(rr(-165, -145, 330, sem ? 300 : 274, 20)))
  c.restore()
  foto(IMG[q.n], ...recorte(q.f, 306 / 192), -153, -133, 306, 192, 12)
  if (sem) {
    inter('Semana ' + (i + 1), -149, 96, 22, { w: 600, c: AC })
    inter(q.txt, -149, 132, 28)
  } else inter(q.txt, -149, 102, 28)
  c.restore()
}
function repaso(e, u0, d) {
  const u = u0 * Math.max(1, 7.15 / d)
  c.fillStyle = lin(0, 0, 0, H, '#1b1e29', '#12141c')
  c.fillRect(0, 0, W, H)
  const j = eio(cl(u, 2.9, 3.9)),
    yb = e.semanas ? 360 : 348
  cam(lerp(lerp(330, 950, eio(cl(u, 0.5, 2.7))), 640, j), lerp(215, 360, j), lerp(1.7, 1, j), () => {
    const pos = [
      [245, 205],
      [640, 205],
      [1035, 205],
    ]
    pos.forEach(([x, y], i) => {
      const q = eio(cl(u, 3.6 + i * 0.25, 4.3 + i * 0.25))
      if (q > 0 && !SINTEXTO) {
        const p = new Path2D(
          i === 1
            ? `M640,${yb}V400`
            : i === 0
              ? `M245,${yb}C245,470 380,482 552,482`
              : `M1035,${yb}C1035,470 900,482 728,482`,
        )
        c.save()
        const L = i === 1 ? 52 : 500
        c.setLineDash([L * q, 2000])
        P(p, null, 6, AC)
        c.restore()
      }
    })
    pos.forEach(([x, y], i) => {
      const q = eo(cl(u, [0, 0.75, 1.5][i], [0.35, 1.1, 1.85][i]))
      if (q > 0) ficha(e.rec[i], i, x, y, q, e.semanas)
    })
    const m = eo(cl(u, 3.3, 3.8))
    if (m > 0) {
      const [n, x, y, r] = e.cara
      c.save()
      c.globalAlpha = m
      c.translate(640, 482)
      c.scale(0.9 + 0.1 * m, 0.9 + 0.1 * m)
      c.fillStyle = AC
      c.fill(new Path2D(circ(0, 0, 88)))
      foto(IMG[n], Math.max(0, Math.min(1280 - 2 * r, x - r)), Math.max(0, y - r), 2 * r, 2 * r, -81, -81, 162, 162, 81)
      c.restore()
    }
  })
  const w = eo(cl(u, 4.6, 5.0))
  if (w > 0) {
    c.save()
    c.globalAlpha = w
    c.translate(0, (1 - w) * 18)
    inter(e.frase, 640, 652, 56, { a: 'center' })
    c.restore()
  }
}
function telefono() {
  const k = 'tel'
  if (cache[k]) return cache[k]
  const q = S0 * 1.5,
    cv = new OffscreenCanvas(260 * q, 460 * q),
    o = c
  c = cv.getContext('2d')
  c.lineJoin = c.lineCap = 'round'
  c.scale(q, q)
  c.translate(130, 230)
  P(rr(-110, -210, 220, 420, 34), '#4b2d78', 5, '#0d0f16')
  P(rr(-98, -198, 196, 396, 24), '#31426e', 0)
  c.save()
  c.clip(new Path2D(rr(-98, -198, 196, 396, 24)))
  P(rect(-100, -146, 200, 350), '#7f90ba', 0)
  c.restore()
  c.save()
  c.clip(new Path2D(rr(-88, -136, 176, 190, 12)))
  c.drawImage(IMG.foto, 14, 50, 452, 430, -88, -136, 176, 190)
  c.restore()
  for (const [x, y, w] of [
    [-86, 68, 128],
    [-26, 110, 112],
    [-86, 152, 146],
  ])
    P(rr(x, y, w, 30, 12), '#c3cee9', 0)
  P(rr(-34, -178, 68, 12, 6), '#dfe6fb', 0)
  c = o
  return (cache[k] = cv)
}
function telefonos(e, u, d) {
  c.fillStyle = lin(0, 0, 0, H, '#1b1e29', '#12141c')
  c.fillRect(0, 0, W, H)
  const g = d - 0.7,
    z = lerp(1.35, 0.27, eio(cl(u, 0, g))) - 0.01 * cl(u, g, d),
    wave = lerp(0.4, 11, Math.pow(cl(u, 0.2, g), 1.35)),
    im = telefono()
  let n = 0
  c.save()
  c.translate(W / 2, H / 2)
  const L = []
  for (let i = -13; i <= 13; i++)
    for (let j = -6; j <= 6; j++) {
      const q = Math.hypot(i, j * 1.6)
      if (q < wave + 0.001) L.push([q, i, j])
    }
  L.sort((a, b) => b[0] - a[0])
  for (const [q, i, j] of L) {
    n++
    const p = eo(cl(wave - q, 0, 1)),
      x = (i + (j & 1 ? 0.5 : 0)) * 262 * z,
      y = j * 468 * z,
      s = z * (q ? lerp(0.8, 1, p) : 1)
    if (Math.abs(x) > 900 || Math.abs(y) > 620) continue
    c.globalAlpha = q ? p : 1
    c.drawImage(im, x - 130 * s, y - 230 * s, 260 * s, 460 * s)
  }
  c.restore()
  rotulo(u, 0.15, d + 0.05, e.l[0], n === 1 ? '1 copia' : n + ' copias')
}
function borra(e, u) {
  enCam(() => {
    ;[
      [721, 360],
      [803, 366],
      [889, 371],
    ].forEach(([x, y], i) => {
      const q = eio(cl(u, 1.0 + i * 0.4, 1.35 + i * 0.4))
      if (q > 0) {
        c.save()
        c.translate(x, y)
        c.transform(1, 0.04, -0.06, 1, 0, 0)
        P(rect(-43, -49, 86, 96), `rgba(238,240,248,${q})`, 0)
        c.setLineDash([9, 8])
        P(rr(-34, -41, 68, 80, 8), null, 2.6, `rgba(96,108,140,${q})`)
        c.restore()
      }
    })
  })
}
function arma() {
  DAT.esc.forEach((e, i) => {
    const d = e.b - e.a,
      m = (a, b, fn) => SUB.push({ a: e.a + a, b: e.a + b, fn, e })
    const rot = (t) => {
      if (e.l) rotulo(t, e.a + 0.45, e.b + (i < DAT.esc.length - 1 ? 0.12 : -0.4), e.l[0], e.l[1])
    }
    if (e.cap) return m(0, d, (t) => capitulo(e, t - e.a, d, t))
    if (e.rec) return m(0, d, (t) => repaso(e, t - e.a, d))
    if (e.esp === 'tel') {
      const q = d * 0.38
      m(0, q, (t) => {
        const k = eio(cl(t - e.a, 0.1, q))
        escena(e, t, lerp(620, 800, k), lerp(360, 365, k), lerp(1.04, 1.7, k))
      })
      return m(q, d, (t) => telefonos(e, t - e.a - q, d - q))
    }
    if (e.esp === 'borra')
      return m(0, d, (t) => {
        const u = t - e.a,
          k = eio(cl(u, 0, 1.6))
        escena(e, t, lerp(600, 760, k), lerp(340, 385, k), lerp(1.2, 1.8, k) + 0.02 * cl(u, 1.6, d))
        borra(e, u)
        rot(t)
      })
    for (const [a, b, p, q] of encuadres(e, i, d))
      m(a, b, (t) => {
        const k = eio(cl(t, e.a + a - 0.1, e.a + b + 0.25))
        escena(e, t, lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k))
        rot(t)
      })
  })
}
const cv = document.getElementById('v')
cv.width = W * S0
cv.height = H * S0
const main = cv.getContext('2d'),
  c2 = new OffscreenCanvas(W * S0, H * S0),
  aux = c2.getContext('2d')
function pinta(ctx, s, t) {
  c = ctx
  c.setTransform(S0, 0, 0, S0, 0, 0)
  c.globalAlpha = 1
  c.globalCompositeOperation = 'source-over'
  c.lineJoin = c.lineCap = 'round'
  c.imageSmoothingQuality = 'high'
  c.fillStyle = NOCHE
  c.fillRect(0, 0, W, H)
  c.save()
  s.fn(t)
  c.restore()
}
const ind = (t) => {
  const i = SUB.findIndex((s) => t >= s.a && t < s.b)
  return i < 0 ? SUB.length - 1 : i
}
function draw(t) {
  const i = ind(t),
    s = SUB[i],
    F = 0.22,
    k = eio(cl(t, s.a, s.a + F))
  if (i > 0 && k < 1) {
    pinta(main, SUB[i - 1], t)
    pinta(aux, s, t)
    main.setTransform(1, 0, 0, 1, 0, 0)
    main.globalAlpha = k
    main.drawImage(c2, 0, 0)
    main.globalAlpha = 1
  } else pinta(main, s, t)
  const e = Math.max(cl(t, DAT.dur - 0.7, DAT.dur - 0.05), 1 - cl(t, 0, 0.35))
  if (e) {
    main.setTransform(1, 0, 0, 1, 0, 0)
    main.fillStyle = `rgba(18,20,28,${e})`
    main.fillRect(0, 0, cv.width, cv.height)
  }
}
// texturas: sólo las de la toma actual y la anterior
async function cuadro(t) {
  const i = ind(t),
    q = new Set()
  for (const j of [i - 1, i]) if (j >= 0) q.add(SUB[j].e)
  const quiero = new Set()
  for (const e of q) {
    if (e.rec) {
      for (const n of [...e.rec.map((r) => r.n), e.cara[0]])
        if (!IMG[n])
          IMG[n] = await createImageBitmap(await load(DAT.hr + String(n).padStart(2, '0') + '.png'), {
            resizeWidth: 1920,
            resizeHeight: 1080,
            resizeQuality: 'high',
          })
      continue
    }
    for (const [k, u] of [
      ['b' + e.n, DAT.hr + String(e.n).padStart(2, '0') + '.png'],
      ...(e.k ? [['k' + e.n, e.k]] : []),
    ]) {
      quiero.add(k)
      if (!TEX[k]) TEX[k] = mk(await load(u))
    }
  }
  for (const k in TEX)
    if (!quiero.has(k)) {
      gl.deleteTexture(TEX[k])
      delete TEX[k]
    }
  draw(t)
}
async function ready(d) {
  DAT = d
  AC = d.ac
  glInit()
  await Promise.all(['600 20px ID', '700 20px ID'].map((f) => document.fonts.load(f)))
  if (d.foto) IMG.foto = await load(d.foto)
  arma()
  return SUB.map((s) => [s.a, s.b])
}
