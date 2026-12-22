V['diversidad-apoyo'] = [
  () => {
    L.patio()
    const f = p('fuera'),
      d = p('diga'),
      n = p('No')
    cam(() => {
      per('lia', 560, 480, 1.08, { boca: hablan(A + 0.5, n), cej: 1, mira: 0.7, pose: 'pecho' })
      per('sam', 1360, 480, 1.08, { boca: 's', cej: 0.4, mira: -0.7, pose: T > d ? 'pecho' : 'abajo' })
      if (T < d - 0.4) {
        const k = pp(f - 1)
        con(
          () => {
            F(caja(-210, -140, 420, 260, 34), '#fff6e6')
            F('M20,110L90,170L96,110Z', '#fff6e6')
            for (let i = 0; i < 4; i++) F(circ(-120 + i * 62, -30, 28), ['#2f7a5c', '#3a6ab0', '#d8803a', '#c8506a'][i])
            R(circ(-28, -30, 142, 84), '#8a7a92', 6)
            const q = sua(f, 0.7)
            F(circ(lerp(70, 168, q), lerp(-30, 70, q), 28), '#efa8a0')
          },
          { x: 960, y: 330, s: 0.95 * k },
        )
      } else {
        con(
          () => {
            F(circ(0, 0, 92), '#33428a')
            ic('silencio', 0, 0, 0.0001)
            ic('globo', 0, -4, 1, '#ffe2b0', '#33428a')
            cand(0, 74, 0.16, 1)
          },
          { x: 960, y: 380, s: pp(d - 0.4) },
        )
      }
      if (T > n) {
        for (let i = 0; i < 3; i++)
          corz(620 + i * 0 + sin(T * 2 + i) * 60, 840 - (((T - n) * 0.35 + i / 3) % 1) * 330, 0.16, 0.8)
      }
    })
  },
  () => {
    const e = p('equivocarse.'),
      u = p('escuchar.'),
      n = p('No'),
      b = p('busca')
    L.oficina()
    cam(() => {
      per('lia', 420, 480, 1.05, { boca: hablan(u, 99), cej: 0.7, mira: 0.7, pose: T > u ? 'dice' : 'mesa' })
      per('sam', 1400, 480, 1.12, {
        boca: T > u ? 's' : 't',
        cej: T > u ? 0 : 1,
        mira: T > u ? -0.7 : sin(T * 2) * 0.6,
        pose: T > u ? 'piensa' : 'mesa',
      })
      mesa(870)
      if (T < u)
        for (let i = 0; i < 4; i++) {
          const k = pp(A + 0.8 + i * 0.35)
          con(
            () => {
              F(circ(0, 0, 56), i % 2 ? '#a5344a' : '#6a4a8f')
              ic(['duda', 'alerta', 'globo', 'cruz'][i], 0, 0, 0.65, '#fff', i % 2 ? '#a5344a' : '#6a4a8f')
            },
            { x: 1130 + i * 150, y: 360 - (i % 3 == 0 ? 0 : 60) + sin(T * 2 + i) * 8, s: k },
          )
        }
      else {
        for (let i = 0; i < 4; i++) {
          const q = ((T - u) * 0.5 + i / 4) % 1
          con(
            () => {
              F(circ(0, 0, 26), ['#ffd27a', '#7dd3fc', '#ff9aa8', '#6ee7b7'][i])
            },
            { x: lerp(620, 1260, q), y: 520 - sin(q * PI) * 150, a: sin(q * PI) },
          )
        }
        if (T > n) {
          cartel(960, 300, 1 * pp(n), 'Interrumpir', { c1: '#6a3a58', c2: '#42243e' })
          rayon(840, 300, 1080, 300, n + 0.4)
        }
        if (T > b) {
          cartel(960, 400, 1 * pp(b), 'Arreglarlo ya', { c1: '#6a3a58', c2: '#42243e' })
          rayon(830, 400, 1090, 400, b + 0.4)
        }
      }
    })
  },
  () => {
    L.patio()
    const q = p('Pregunta:', 1),
      a = p('necesitas?,'),
      b = p('compañía'),
      d = p('espacio?')
    cam(() => {
      per('sam', 480, 480, 1.08, { boca: hablan(A + 0.3, 99), mira: 0.7, pose: T > q ? 'dice' : 'abajo' })
      per('lia', 1440, 480, 1.08, {
        boca: T > d ? 's' : 't',
        cej: T > q ? 0.3 : 1,
        mira: -0.7,
        pose: T > b ? 'piensa' : 'pecho',
      })
      if (T < q) {
        burbuja(960, 400, 1.15 * pp(A + 0.4), '¿Por qué no reaccionaste?', { c1: '#8a5a9a', c2: '#54326a' })
        rayon(690, 400, 1230, 400, p('reaccionó.') - 0.1)
      } else {
        globo(800, 300, pp(a - 0.4), '¿Qué necesitas?', { d: -1 })
        ficha(810, 560, 0.82 * pp(b), 'grupo', 'Compañía', { c: '#c77a24', luz: 0.4 })
        ficha(1110, 560, 0.82 * pp(d), 'nube', 'Espacio', { c: '#2a7a9c', luz: 0.4, lz: '140,210,255' })
      }
    })
  },
  () => {
    const d = p('decisión'),
      v = p('vivió.'),
      m = p('mando.')
    L.noche('#161638', '#33275a', '#6a3a50', '255,190,120', 0.4)
    cam(() => {
      const k = sua(d - 0.2, 1),
        c1 = T > m - 1
      per('sam', 500, 500, 1.12, { boca: 's', mira: 0.7, pose: k < 1 ? 'dice' : 'pecho' })
      per('lia', 1420, 500, 1.12, { boca: T > v ? 'r' : 's', cej: 1 - k, mira: -0.7, pose: k >= 1 ? 'dice' : 'abajo' })
      const x = lerp(720, 1215, k),
        y = lerp(690, 700, k) - sin(k * PI) * 230
      luz(x, y, 230, '255,220,130', 0.8)
      con(
        () => {
          F(caja(-105, -46, 210, 92, 46), '#33428a')
          R('M-62,-18V18M-80,0H-44', '#ffd27a', 12)
          F(circ(44, -10, 11), '#ff6b7d')
          F(circ(70, 10, 11), '#6ee7b7')
        },
        { x, y, s: 1.25 * pp(A + 0.4), r: sin(k * PI * 2) * 0.5 },
      )
      if (T > v) chispa(1215, 700, v, 18)
      if (c1) {
        cartel(960, 350, 1.15 * pp(m - 1), 'Tomar el mando', { c1: '#6a3a58', c2: '#42243e' })
        rayon(780, 350, 1140, 350, m)
      }
    })
  },
  () => {
    const co = p('Contarlos'),
      d = p('defender'),
      x2 = p('expone.')
    L.noche('#121434', '#2c2050', '#5a2a48', '255,120,130', 0.3)
    cam(() => {
      per('lia', 480, 510, 1.08, { boca: 't', cej: 1, mira: 0.6, pose: T > x2 ? 'cabeza' : 'pecho' })
      const ab = sua(co, 0.7)
      con(
        () => {
          F(caja(-170, -230, 340, 460, 18), '#5b3a8a')
          F(caja(-150, -214, 310, 428, 8), '#fff6e2')
          con(
            () => {
              F(caja(0, -230, 340, 460, 18), lg(0, 0, 340, 0, '#7a4ac0', '#4a2a78'))
              if (ab < 0.5) {
                ic('corazon', 170, -40, 1.1, '#ffd27a')
                letra('Mi historia', 170, 60, 40)
              }
            },
            { x: -170, sx: 1 - ab * 1.0, s: 1 },
          )
        },
        { x: 960, y: 640 },
      )
      if (ab < 0.6) cand(1110, 900, 0.3, 1 - ab)
      if (T > co)
        for (let i = 0; i < 9; i++) {
          const a = co + 0.4 + i * 0.28,
            k = cl(T, a, a + 1.8)
          if (k > 0)
            con(
              () => {
                F(caja(-54, -66, 108, 132, 8), '#fff6e2')
                ic(['corazon', 'casa', 'persona', 'sobre', 'camara'][i % 5], 0, 0, 0.7, '#a5344a', '#fff6e2')
              },
              {
                x: lerp(980, 1330 + (i % 4) * 150, eo(k)),
                y: lerp(600, 330 + (i % 3) * 230, eo(k)),
                r: sin(i + k * 3) * 0.3,
                s: rebote(cl(k, 0, 0.2)),
              },
            )
          son('hoja', a, 0.6)
        }
      if (T > d)
        for (let i = 0; i < 3; i++) ic('ojo', 1400 + i * 170, 960 - (i % 2) * 30, 0.8 * pp(d + i * 0.15), '#ff9aa8')
      if (T > x2) ic('alerta', 960, 320, 1.5 * pp(x2), '#ffb03a')
    })
  },
  () => {
    const r = p('regla'),
      n = p('no'),
      re = p('respeto'),
      pr = p('pruebas')
    L.aula()
    cam(() => {
      per('sam', 420, 490, 1.06, { boca: hablan(A + 0.5, n + 1), mira: 0.7, pose: 'dice' })
      if (T < re - 0.4) {
        con(
          () => {
            F(caja(-330, -150, 660, 300, 20), '#fff6e2')
            letra('Aquí nadie se burla', 0, -40, 52, { c: '#2a2350' })
            letra('de nadie', 0, 34, 52, { c: '#1f8a66' })
          },
          { x: 1040, y: 470, s: pp(r - 0.2) },
        )
        if (T > n - 0.2) {
          con(
            () => {
              F(caja(-160, -105, 320, 210, 16), '#c77a24')
              letra('Su historia', 0, -36, 40)
            },
            { x: 1450, y: 800, s: pp(n - 0.2) },
          )
          cand(1450, 850, 0.48 * pp(n + 0.1), 1, { c: '#2aa5b4' })
        }
      } else {
        escd(1180, 560, 1.15 * pp(re - 0.4), { i: 'corazon' })
        if (T > pr - 0.3) cartel(1180, 910, 1.2 * pp(pr - 0.3), 'Sin pruebas personales', { i: 'candado' })
      }
    })
  },
  () => {
    L.aula()
    const s = p('Sam'),
      e = p('ese'),
      h = p('Habla'),
      n = p('no', 1)
    cam(() => {
      per('noa', 330, 490, 0.95, { boca: T < e + 0.6 ? 'r' : 't', mira: 0.6, pose: T < s ? 'apuntaD' : 'mesa' })
      per('teo', 1620, 500, 0.92, { boca: 't', cej: 1, mira: -0.4, pose: 'mesa' })
      per('iris', 1330, 500, 0.92, { boca: 't', mira: -0.3, pose: 'mesa' })
      const k = sua(s - 0.2, 0.6)
      per('sam', 930, lerp(520, 440, k), 1.12, { boca: hablan(e, h), mira: -0.7, pose: k > 0.6 ? 'para' : 'mesa' })
      mesa(890)
      if (T < e)
        for (let i = 0; i < 3; i++) {
          const u = ((T - A) * 0.6 + i / 3) % 1
          con(() => risa(0, 0, 0.5, '#c8506a'), {
            x: lerp(480, k > 0.3 ? 760 : 1500, u),
            y: 400 - sin(u * PI) * 110,
            a: sin(u * PI),
          })
        }
      if (T > e && T < h) globo(760, 300, 0.95 * pp(e), ['Ese comentario', 'no ayuda'], { d: 1 })
      if (T > h) {
        cartel(960, 300, 1.05 * pp(h), 'Lo que se dijo', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
        if (T > n)
          (cartel(960, 0 + 395, 1.05 * pp(p('ataca')), 'La persona', { c1: '#6a3a58', c2: '#42243e' }),
            rayon(850, 395, 1070, 395, p('ataca') + 0.4))
      }
    })
  },
  () => {
    const a = p('acento'),
      r = p('ríen.'),
      c0 = p('calla'),
      s = p('silencio'),
      d = p('acuerdo.')
    L.aula()
    cam(() => {
      const k = sua(c0 - 0.3, 0.6)
      per('sam', 960, 500, 1.06, { boca: 't', cej: 0.8, pose: T > r ? 'pecho' : 'abajo' })
      ;['teo', 'vale'].forEach((n, i) =>
        per(n, [330, 620][i], 510, 0.96, {
          boca: T < c0 - 0.2 ? (i ? (T > r - 0.3 ? 'r' : 's') : hablan(a - 0.6, r - 0.4, 'r')) : 's',
          mira: 0.6,
          pose: i ? 'abajo' : 'dice',
          b: 0,
        }),
      )
      ;['noa', 'luis'].forEach((n, i) =>
        per(n, [1330, 1640][i], 510, 0.96, {
          boca: 's',
          cej: 0.6,
          mira: T > c0 ? 0.8 : -0.5,
          pose: T > c0 ? 'cruz' : 'abajo',
          b: 0,
        }),
      )
      if (T < r) globo(640, 320, pp(a - 0.7), 'Hablas asííí…', { d: -1, c: '#ffd9df' })
      if (T > r - 0.2 && T < s - 0.3)
        for (let i = 0; i < 4; i++)
          risa(330 + i * 130, 320 - (i % 2) * 30, 0.42 * pp(r - 0.2 + i * 0.1, 0), '#6a4a8f', 0.9)
      if (T > c0)
        [1330, 1640].forEach((x, i) =>
          globo(x - 60, 330, 0.9 * pp(c0 + i * 0.2), '', { w: 180, h: 110, fn: () => puntos('#6a5f80') }),
        )
      if (T > d - 1.2)
        cartel(1485, 940, 1.15 * pp(d - 1.2), '¿Están de acuerdo?', { i: 'duda', c1: '#a5344a', c2: '#6a1f38' })
    })
  },
  () => {
    L.aula()
    const h = p('escuchemos'),
      i2 = p('idea.'),
      po = p('pocas'),
      cm = p('cambian')
    cam(() => {
      const k = sua(h, 1)
      per('sam', 480, 470, 1.08, { boca: hablan(A + 0.8, po), mira: 0.7, pose: T > h ? 'apuntaD' : 'dice' })
      per('teo', 1400, 470, 1.05, {
        boca: T > i2 ? 'h' : 't',
        cej: T > h ? 0 : 1,
        mira: T > i2 ? 0 : -0.5,
        pose: T > i2 ? 'dice' : 'mesa',
      })
      per('iris', 1690, 520, 0.85, { boca: 's', mira: -0.6, pose: 'mesa' })
      per('noa', 200, 520, 0.85, { boca: 's', mira: 0.6, pose: 'mesa' })
      mesa(890)
      const mx = lerp(620, 1180, k),
        my = lerp(560, 620, k) - sin(k * PI) * 200
      con(
        () => {
          ic('mic', 0, 0, 1.6, '#ffe2b0')
        },
        { x: mx, y: my, r: sin(k * PI) * 0.5 },
      )
      luz(mx, my, 180, '255,210,130', 0.6)
      if (T > i2) {
        bomb(1400, 330, 0, 0, 0, { s: 0.0001 })
        ic('globo', 1180, 360, 0, '#fff')
        con(
          () => {
            luz(0, 0, 260, '255,210,120', 0.8)
            F(circ(0, -10, 70), '#ffe08a')
            F(caja(-30, 56, 60, 34, 8), '#8f97c4')
            R('M-20,20V-10L0,10L20,-10V20', '#c77a24', 7)
          },
          { x: 1090, y: 360, s: pp(i2) },
        )
        if (T > cm) chispa(1090, 360, cm, 22)
      }
    })
  },
  () => {
    const n = p('No'),
      f = p('frase'),
      t2 = p('tiempo,'),
      c0 = p('costumbre.')
    L.aula({ k: 0.7 })
    cam(() => {
      per('sam', 430, 490, 1.08, { boca: hablan(f, t2 + 0.5), mira: 0.7, pose: T > f ? 'dice' : 'piensa' })
      if (T < f - 0.2) {
        con(
          () => {
            F('M-190,-250H190V250H-190Z', '#fff6e2')
            for (let i = 0; i < 11; i++) F(caja(-150, -205 + i * 38, 300 - (i % 3) * 50, 14, 7), '#c9b8a0')
          },
          { x: 1180, y: 600, s: pp(A + 0.3) },
        )
        if (T > n + 0.8) rayon(980, 360, 1380, 840, n + 0.9)
      } else {
        globo(800, 340, 1.35 * pp(f - 0.2), 'Eso no ayuda', { d: -1 })
        for (let i = 0; i < 5; i++) {
          const x = 1180 + i * 160,
            g = pp(f + 0.5 + i * 0.1, i ? 0 : 'pop'),
            fall = i > 0 ? ent(t2 + 0.2, 0.3) : 0
          con(
            () => {
              F(caja(-26, -150, 52, 300, 12), i > 0 && T > t2 ? '#5a6596' : '#a5344a')
            },
            { x, y: 760, s: g, r: i == 0 ? lerp(0, 0.22, sua(f + 0.9, 0.4)) : 0 },
          )
        }
        if (T > t2) {
          con(
            () => {
              F(caja(-14, -190, 28, 380, 14), '#ffd27a')
            },
            { x: 1262, y: 740, s: pp(t2) },
          )
          luz(1262, 740, 220, '255,210,122', 0.5)
        }
        if (T > c0 - 0.3)
          cartel(1380, 480, 1.15 * pp(c0 - 0.3), 'Se detiene a tiempo', {
            i: 'mano',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      }
    })
  },
  () => {
    const a = p('agresiva,'),
      s = p('seguridad.'),
      m = p('Es'),
      b = p('buscar')
    L.pasillo()
    cam(() => {
      const k = eio(cl(T, m, b + 0.6))
      if (k < 1)
        con(
          () => {
            silueta(1500 + temb(a, 14), 470, 1.25, { k: '#0f0c24' })
            if (T < m)
              for (let i = 0; i < 3; i++) R(`M${1290 - i * 70},${380 + i * 90}l-60,20l26,16l-60,26`, '#ff6b7d', 12)
          },
          { a: 1 - k * 0.6 },
        )
      puerta(140, 960, sua(m, 0.6) * 0.9, { w: 260, h: 560 })
      per('sam', lerp(860, 470, k), 490, 1.06, {
        paso: k > 0 && k < 1,
        boca: k >= 1 ? 's' : 't',
        cej: k >= 1 ? 0 : 1,
        mira: k > 0 ? -0.7 : 0.7,
        pose: T < m ? 'para' : 'abajo',
      })
      if (T > s - 0.6 && T < m + 0.2)
        escd(1130, 600, 0.75 * pp(s - 0.6), { i: 'persona', c: '#2a8ab0', lz: '120,200,255' })
      if (T > b) {
        per('rosa', lerp(-200, 170, ent(b, 0.7)), 500, 1.04, { boca: 's', mira: 0.7, pose: 'abrazaD' })
        cartel(1150, 560, 1.3 * pp(b + 0.3), 'Primero, a salvo', {
          i: 'escudo',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
      }
    })
  },
  () => {
    L.pasillo()
    const pr = p('privado.'),
      es = p('espectáculo.'),
      l = p('Le')
    cam(() => {
      const k = ent(A, 1.3)
      if (T < l - 0.2) {
        if (T > pr)
          con(
            () => {
              F('M-190,-170H190L150,20H-150Z', '#a5344a')
              for (let i = 0; i < 5; i++) F(circ(-130 + i * 65, -95, 24), '#ffd27a')
              R('M-150,20V190M150,20V190', '#8f5a3c', 14)
              letra('Público', 0, -20, 0)
              rayon(-220, -200, 220, 190, es, 0.35, '#fff')
            },
            { x: 1590, y: 480, s: 0.9 * pp(pr) },
          )
      }
      per('lia', 1100, 490, 1.05, { boca: T > l ? 's' : 't', cej: T > l ? 0.3 : 1, mira: -0.7, pose: 'pecho' })
      per('sam', lerp(200, 620, k), 490, 1.05, {
        boca: hablan(l, 99),
        mira: 0.7,
        paso: k < 1,
        pose: T > l ? 'dice' : 'abajo',
      })
      luz(860, 560, 560, '255,190,110', 0.35)
      if (T > l) globo(830, 310, pp(l), T > p('quiere') ? ['¿Quieres', 'hablar?'] : '¿Cómo estás?', { d: -1 })
    })
  },
  () => {
    const e = p('Es'),
      ab = p('espacio'),
      h = p('hable.')
    L.noche('#161638', '#33275a', '#5a3450', '255,190,120', 0.35)
    cam(() => {
      const k = sua(p('es', 1) - 0.2, 0.9)
      foco(1160, k, '255,210,140', 960)
      per('sam', lerp(960, 430, k), 500, 1.08, {
        boca: T < p('persona.') ? 'h' : 's',
        mira: 0.6,
        pose: k > 0.5 ? 'apuntaD' : 'abajo',
      })
      per('lia', lerp(1330, 1160, k), 510, 1.12, {
        boca: T > h ? 'h' : T > ab ? 's' : 't',
        cej: 1 - k,
        mira: 0,
        sil: 0.55 * (1 - k),
        pose: T > h ? 'dice' : 'abajo',
      })
      if (k < 0.2) {
        globo(1130, 340, pp(A + 0.5), '', { w: 240, h: 120, d: -1, fn: () => puntos() })
        if (T > p('hablar')) malo(1250, 290, p('persona.') - 0.2, 0.9)
      }
      if (T > h) {
        for (let i = 0; i < 3; i++)
          R(
            circ(1160, 600, 220 + ((T * 0.8 + i / 3) % 1) * 330),
            `rgba(255,226,176,${0.7 * (1 - ((T * 0.8 + i / 3) % 1))})`,
            8,
          )
        globo(1500, 360, pp(h), 'Quiero decir algo', { d: 1 })
      }
    })
  },
  () => {
    const h = p('hazaña.'),
      a = p('aplausos.'),
      d = p('Después')
    L.noche('#161a44', '#33305e', '#5a3a5e', '255,200,130', 0.3)
    cam(() => {
      const k = eio(cl(T, d + 0.1, d + 1.4))
      if (T < a - 1.2) {
        per('sam', 420, 500, 1.06, { boca: 's', mira: 0.7, pose: 'tel' })
        telf(1180, 620, 1.5, () => {
          F(caja(-90, -150, 180, 230, 16), '#c77a24')
          ic('nota', 0, -70, 1.1, '#ffe9c0', '#c77a24')
          letra('¡Yo la defendí!', 0, 20, 23)
          letra('♥ 0', 0, 130, 32)
        })
        if (T > h - 0.3) malo(1310, 430, h - 0.2, 1.4)
      } else {
        foco(960, ent(a - 1, 0.5) * 0.9, '255,220,160', 980)
        per('lia', lerp(1250, 960, k), 500, 1.06, {
          boca: k > 0.6 ? 'h' : 's',
          mira: 0,
          pose: k > 0.6 ? 'dice' : 'abajo',
        })
        per('sam', lerp(960, 520, k), lerp(500, 530, k), lerp(1.06, 0.92, k), {
          paso: k > 0 && k < 1,
          boca: k >= 1 ? 'r' : 's',
          mira: 0.6,
          pose: k >= 1 ? 'pecho' : 'abajo',
        })
        if (k >= 1) cartel(1400, 430, 1.15 * pp(d + 1.4), 'Su voz al centro', { i: 'mic' })
      }
    })
  },
  () => {
    const e = p('emergencia,'),
      q = p('queja'),
      o = p('obligarla'),
      r = p('repetir')
    L.oficina()
    cam(() => {
      per('sam', 400, 480, 1.05, { boca: 's', cej: 0.3, mira: 0.7, pose: 'piensa' })
      if (T < o - 0.6) {
        hoja(1080, 610, 1.2 * pp(q - 0.5), { t: 'Queja', tt: 56, n: 4, gr: 18, w: 380, h: 420 })
        if (T > q + 0.3) {
          R('M1290,820L1390,700', '#fff', 1)
          malo(1290, 440, q + 0.6, 1.4)
        }
      } else {
        per('lia', 1500, 480, 1.05, { boca: 't', cej: 1, mira: -0.7, pose: 'pecho' })
        for (let i = 0; i < 4; i++)
          globo(760 + (i % 2) * 330, 360 + (i >> 1) * 190, 0.95 * pp(r - 0.6 + i * 0.25), '¿Otra vez?', {
            c: '#ffd9df',
            d: 1,
          })
      }
      mesa(890)
      if (T > o)
        cartel(960, 990, 1.1 * pp(o + 0.6), 'Primero se le pregunta', {
          i: 'globo',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
    })
  },
  () => {
    L.biblio()
    const it = [
        ['grupo', 'Grupos', p('grupos'), '#c77a24'],
        ['corazon', 'Bienestar', p('bienestar'), '#a5344a'],
        ['escudo', 'Protección', p('protección.'), '#1f7a86'],
      ],
      s = p('sin')
    cam(() => {
      per('sam', 330, 490, 1.05, { boca: hablan(s - 1.6, 99), mira: 0.7, pose: 'apuntaD' })
      it.forEach(([i, t2, a, k], j) => {
        const u = ent(a - 0.1, 0.5)
        ficha(lerp(700 + j * 380, 760 + j * 370, u), lerp(330, 540, u), 1.05 * pp(a - 0.1), i, t2, { c: k, luz: 0.35 })
      })
      if (T < it[0][2])
        lupa(1100 + sin(T * 1.6) * 380, 470 + cos(T * 2) * 70, 1.1, () => libros(-120, -110, 240, 220, 5))
      if (T > s) {
        cartel(1130, 870, 1.1 * pp(s), 'Prometer resultados', { c1: '#6a3a58', c2: '#42243e' })
        rayon(920, 870, 1340, 870, s + 0.5)
      }
    })
  },
  () => {
    const h = p('honestidad:'),
      s = p('servicios'),
      d = p('deben'),
      m = p('Mejor')
    L.oficina()
    cam(() => {
      per('sam', 480, 480, 1.06, { boca: hablan(A + 0.5, m + 1), mira: 0.7, pose: 'dice' })
      per('lia', 1460, 480, 1.06, { boca: 's', mira: -0.7, pose: T > m ? 'pecho' : 'mesa' })
      mesa(880)
      if (T < s - 0.2) con(() => corz(0, 0, 0.8), { x: 970, y: 500, s: pp(h - 0.5) })
      else
        hoja(970, 600, 1.05 * pp(s - 0.2), {
          t: 'El servicio',
          tt: 42,
          n: 0,
          w: 400,
          h: 360,
          fn: () => {
            ;[
              ['Guarda tu caso', 'candado', '#1f8a66', s + 0.2],
              ['A veces debe informar', 'campana', '#c77a24', d - 0.1],
            ].forEach(([x, i, k, a], j) => {
              const g = pp(a, 'lapiz')
              if (g > 0)
                con(
                  () => {
                    F(circ(0, 0, 27), k)
                    ic(i, 0, 0, 0.45, '#fff', k)
                    letra(x, 40, 2, 28, { al: 'left', w: 600, c: '#2a2350' })
                  },
                  { x: -155, y: -30 + j * 90, s: g },
                )
            })
          },
        })
      if (T > m) cartel(970, 980, 1.15 * pp(m), 'Saberlo antes de contar', { i: 'ojo' })
    })
  },
  () => {
    L.pasillo({ sin: [3] })
    const e = p('elige'),
      en = p('entrar.'),
      c1 = p('corto')
    cam(() => {
      const k = sua(A + 0.3, 2.4),
        k2 = sua(en - 0.2, 1.4)
      puerta(1290, 850, sua(e, 0.8) * 0.85, { t: 'Orientación', w: 270, h: 490 })
      for (let i = 0; i < 12; i++)
        con(() => F(circ(240 + i * 88, 1000 + (i % 2) * 14, 15, 8), '#ffd27a'), {
          a: cl(T, A + 0.3 + i * 0.12, A + 0.6 + i * 0.12) * 0.8,
        })
      per('sam', lerp(220, 760, k) + k2 * 120, 500, 1.05, {
        boca: 's',
        mira: 0.7,
        paso: k < 1 || (k2 > 0 && k2 < 1),
        pose: 'abajo',
      })
      per('lia', lerp(460, 1020, k) + k2 * 170, 500, 1.05, {
        boca: T > e ? 's' : 't',
        cej: T > e ? 0 : 0.8,
        mira: 0.6,
        paso: k < 1 || (k2 > 0 && k2 < 1),
        pose: T > e && T < en ? 'para' : 'abajo',
      })
      if (T > e && T < p('Ir'))
        cartel(960, 310, 1.1 * pp(e), 'Ella elige cuándo', { i: 'reloj', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      if (T > c1) corz(960, 320, 0.42 * pp(c1, 'nota'))
    })
  },
  () => {
    L.oficina()
    const h = p('habla'),
      l = p('lado.'),
      s = p('Si'),
      m = p('mira')
    cam(() => {
      per('sam', 260, 490, 1.02, { boca: 's', mira: T > m ? 0.9 : 0.5, pose: 'mesa' })
      per('lia', 690, 480, 1.08, { boca: T > s && T < m + 0.4 ? 's' : hablan(h, 99), mira: 0.7, pose: 'dice' })
      per('rosa', 1500, 480, 1.08, { boca: T > s && T < m ? 'h' : 's', mira: -0.7, pose: T > s ? 'apuntaI' : 'mesa' })
      mesa(880)
      if (T < s) globo(960, 310, pp(h), '', { w: 230, h: 120, d: -1, fn: () => puntos() })
      else if (T < m) globo(1250, 310, pp(s), '¿Y tú, Sam?')
      if (T > m) {
        const k = ent(m, 0.6)
        R(`M350,430Q480,350 ${lerp(350, 600, k)},${lerp(430, 420, k)}`, '#ffd27a', 10)
        globo(960, 310, pp(m + 0.5), 'Yo respondo', { d: -1 })
      }
      luz(480, 620, 420, '255,200,120', 0.25 * ent(l))
    })
  },
  () => nueveuno('sam', 'lia', p('nueve,'), 0, ''),
  () => {
    const t2 = p('tú?'),
      d = p('defiendas.'),
      e = p('entiendo,'),
      l = p('siento,'),
      n = p('repetir.'),
      q = p('cúmplelo.')
    L.cuarto()
    cam(() => {
      con(
        () => {
          F(caja(-250, -330, 500, 660, 250), '#c9a063')
          const z = caja(-220, -300, 440, 600, 220)
          F(z, lg(0, -300, 0, 300, '#5a7ab0', '#2a3a70'))
          c.save()
          c.clip(z)
          persona('vale', 0, 40, 1.05, {
            id: 'esp',
            boca: T > e - 0.2 ? hablan(e - 0.2, n + 0.2) : 't',
            cej: T < e ? 0.9 : 0.2,
            pose: T > e ? 'pecho' : 'abajo',
          })
          c.restore()
          R('M-140,-190L-60,-260M-150,-110L10,-250', 'rgba(255,255,255,.35)', 10)
        },
        { x: 560, y: 620, s: pp(A + 0.1) },
      )
      if (T < e - 0.3) {
        if (T > d - 0.8) {
          globo(1180, 420, 1.2 * pp(d - 0.8), 'No fue para tanto', { d: -1, c: '#ffd9df' })
          rayon(960, 420, 1400, 420, d)
        }
      } else
        [
          ['Entiendo', e, '#2a7a9c'],
          ['Lo siento', l - 0.2, '#c77a24'],
          ['No lo voy a repetir', n - 0.7, '#7a4aa0'],
        ].forEach(([x, a, k], j) => {
          const g = pp(a)
          if (g > 0)
            con(
              () => {
                F(caja(-330, -66, 660, 132, [40, 40, 40, 8]), k)
                letra(x, 0, 4, 54)
                if (T > q - 0.1 + j * 0.1) ic('check', 270, -56, 0.9, '#6ee7b7')
              },
              { x: 1290, y: 390 + j * 175, s: g },
            )
        })
    })
  },
  () => {
    const t2 = p('todo.'),
      l = p('leer,'),
      e = p('especialistas'),
      c0 = p('cuenta.')
    L.biblio()
    cam(() => {
      const k = sua(l - 0.6, 0.7)
      if (k < 1)
        con(
          () => {
            per('sam', 960, 520, 1.08, { boca: 't', cej: 0.6, pose: 'cabeza' })
            for (let i = 0; i < 6; i++)
              globo(
                [420, 560, 430, 1500, 1360, 1500][i],
                320 + (i % 3) * 190,
                0.95 * pp(A + 0.3 + i * 0.12, i % 2 ? 0 : 'pop'),
                ['¿Por qué?', '¿Y eso?', 'Explícame', '¿Cómo es?', '¿Siempre?', 'Cuéntanos'][i],
                { d: i < 3 ? -1 : 1 },
              )
          },
          { a: 1 - k },
        )
      if (k > 0) {
        ;['vale', 'teo', 'noa'].forEach((n, i) =>
          per(n, 430 + i * 530, 500, 1, {
            boca: T > c0 - 0.3 ? 'r' : 's',
            mira: [0.5, 0, -0.5][i],
            pose: 'mesa',
            b: 0,
          }),
        )
        mesa(880)
        ;[
          ['libro', 'Leer', l, '#2a7a9c'],
          ['persona', 'Preguntar a quien sabe', e - 0.5, '#c77a24'],
          ['corazon', 'Aprender', c0 - 1, '#1f8a66'],
        ].forEach(([i, x, a, q], j) => {
          const g = pp(a - 0.2)
          if (g > 0)
            con(
              () => {
                luz(0, 0, 150, '255,200,130', 0.4)
                F(circ(0, 0, 86), q)
                ic(i, 0, 0, 1.1, '#ffe9c0', q)
              },
              { x: 430 + j * 530, y: 950, s: g * 0.9 },
            )
        })
      }
    })
  },
  () => {
    const r = p('repiten'),
      c0 = p('corrigen'),
      n = p('nombre.')
    L.sala()
    cam(() => {
      if (T < c0 - 0.4) {
        ;['vale', 'teo'].forEach((q, i) => per(q, 430 + i * 330, 490, 1, { boca: 's', mira: 0.6, pose: 'mesa', b: 0 }))
        mesa(880)
        const u = ent(r + 0.2, 0.8)
        per('lia', lerp(2200, 1430, u), 490, 1.02, {
          paso: u < 1,
          boca: T > r + 0.8 ? 'r' : 's',
          mira: -0.6,
          pose: u >= 1 ? 'altoI' : 'abajo',
        })
        mesa(880)
        cal(1100, 430, 0.8 * pp(r), 'NUEVA', 'REUNIÓN'.slice(0, 0) + '2', {})
      } else {
        per('lia', 420, 490, 1.05, { boca: T > n - 0.3 ? 'r' : 's', mira: 0.7, pose: T > n ? 'altoD' : 'pecho' })
        hoja(1180, 600, 1.4 * pp(c0 - 0.4), {
          t: 'Proyecto final',
          tt: 44,
          n: 0,
          w: 460,
          h: 440,
          fn: () => {
            letra('Vale Ortiz', -180, -60, 38, { al: 'left', w: 600, c: '#5a5270' })
            letra('Teo Mina', -180, 0, 38, { al: 'left', w: 600, c: '#5a5270' })
            const k = cl(T, n - 0.4, n + 0.4)
            c.save()
            c.clip(caja(-190, 40, 400 * k + 0.1, 80, 0))
            letra('Lía Guamán', -180, 80, 46, { al: 'left', c: '#1f8a66' })
            c.restore()
            if (k > 0 && k < 1) lapiz(-180 + 260 * k, 95)
          },
        })
        son('lapiz', n - 0.4)
        if (T > n + 0.5) listo(1480, 740, n + 0.5, 1.1)
      }
    })
  },
  () => {
    L.aula()
    const it = [
      ['estrella', 'Crédito', p('crédito,'), 'hoja', '#c77a24'],
      ['', 'Acceso', p('acceso'), 'llave', '#2a7a9c'],
      ['', 'Lugar', p('lugar'), 'globo', '#1f8a66'],
    ]
    cam(() => {
      per('noa', 300, 490, 1, { boca: 's', mira: 0.6, cej: 0.4, pose: 'ofrece' })
      per('lia', 1620, 490, 1.02, {
        boca: T > it[2][2] ? 'r' : 's',
        mira: -0.6,
        pose: T > it[0][2] ? 'ofrece' : 'mesa',
      })
      per('teo', 610, 520, 0.85, { boca: 's', mira: 0.4, pose: 'mesa' })
      mesa(890)
      it.forEach(([, t2, a, i, k], j) => {
        const u = sua(a - 0.1, 0.9)
        if (T > a - 0.4)
          ficha(
            lerp(430, 1000 + j * 180 - j * 0, u) + 0,
            lerp(640, 430, u) - sin(u * PI) * 160,
            0.62 * pp(a - 0.4),
            i,
            t2,
            { c: k, luz: 0.4, tt: 44 },
          )
      })
    })
  },
  () => {
    L.aula()
    const it = [
        ['globo', 'Turnos', p('turnos')],
        ['corazon', 'Respeto', p('respeto')],
        ['candado', 'Privacidad', p('información')],
      ],
      d = p('disculpa'),
      cb = p('cambia')
    cam(() => {
      per('sam', 260, 500, 1, { boca: 's', mira: 0.6, pose: 'mesa' })
      per('iris', 1660, 500, 1, { boca: 's', mira: -0.6, pose: 'mesa' })
      mesa(900)
      if (T < d - 0.4) {
        letra('Nuestros acuerdos', 960, 320, 52, { c: '#fff4d8' })
        it.forEach(([i, t2, a], j) => {
          const k = pp(a - 0.1, 'tiza')
          if (k > 0)
            con(
              () => {
                ic(i, -170, 0, 0.8, '#ffe08a', '#235a50')
                letra(t2, -100, 2, 54, { al: 'left', w: 600, c: '#fff4d8' })
                ic('check', 250, 0, 0.6, '#8ff0c0')
              },
              { x: 960, y: 420 + j * 100, s: k },
            )
        })
      } else {
        globo(960, 370, pp(d - 0.4), 'Lo siento', { d: -1 })
        if (T > cb - 0.5) {
          R('M960,470V540M930,515L960,548L990,515', '#ffd27a', 12)
          cartel(960, 620, 1.3 * pp(cb - 0.3), 'y cambio lo que hago', {
            i: 'recarga',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
          chispa(960, 620, cb + 0.3)
        }
      }
    })
  },
  () => {
    const s = p('sobreproteger.'),
      h = p('hoy,'),
      c0 = p('capaz'),
      d = p('Sigue')
    L.patio()
    cam(() => {
      const k = sua(h - 0.8, 0.8)
      per('lia', 960, 500, 1.08, {
        boca: k > 0.5 ? 'r' : 't',
        cej: 0.6 * (1 - k),
        pose: T > d ? 'altoD' : k > 0.5 ? 'pecho' : 'abajo',
      })
      if (k < 1)
        con(
          () => {
            R(circ(960, 620, 330, 400), 'rgba(190,225,255,.8)', 10)
            F(circ(960, 620, 330, 400), 'rgba(150,200,255,.18)')
            R('M760,420Q800,330 880,300', 'rgba(255,255,255,.7)', 14)
          },
          { a: 1 - k, s: 1 },
        )
      if (T > s && k < 0.4) malo(1240, 360, s, 1.3)
      if (k > 0.3) {
        ficha(420, 560, 1.0 * pp(h - 0.3), 'mano', 'Hoy, una ayuda', { c: '#c77a24', luz: 0.3, tt: 32, w: 320 })
        ;[['libro'], ['balon'], ['musica'], ['camara']].forEach(([i], j) => {
          const g = pp(c0 - 0.2 + j * 0.14, j % 2 ? 0 : 'pop')
          con(
            () => {
              F(circ(0, 0, 74), ['#2a7a9c', '#1f8a66', '#7a4aa0', '#a5344a'][j])
              ic(i, 0, 0, 0.95, '#ffe9c0', '#2a2350')
            },
            { x: 1390 + (j % 2) * 210, y: 450 + (j >> 1) * 200, s: g },
          )
        })
      }
      if (T > d)
        cartel(960, 980, 1.2 * pp(d), 'Ella decide', { i: 'persona', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
    })
  },
  () => {
    const a = p('avisar'),
      m = p('mes'),
      f = p('funcionan.')
    L.sala({ k: 0.8 })
    cam(() => {
      if (T < m - 0.7) {
        per('noa', 430, 500, 1.06, { boca: 's', mira: 0.7, pose: 'ofrece' })
        const u = ent(a - 0.2, 0.8)
        con(
          () => {
            F(caja(-190, -130, 380, 290, 22), '#33428a')
            F(caja(-110, -90, 220, 22, 11), '#0f1638')
            ic('candado', 0, 30, 1.3, '#ffd27a')
            letra('Aviso privado', 0, 120, 38)
          },
          { x: 1200, y: 700, s: pp(A + 0.3) },
        )
        if (u < 1)
          sobre(lerp(620, 1200, u), lerp(640, 600, u) - sin(u * PI) * 160, 0.5 * (1 - 0.35 * u), 0, {
            sello: '#1f8a66',
          })
      } else {
        per('sam', 380, 500, 1.05, { boca: T > f - 0.4 ? 'r' : 's', mira: 0.7, pose: 'apuntaD' })
        hoja(1160, 600, 1.35 * pp(m - 0.7), {
          t: 'Cada mes',
          tt: 46,
          n: 0,
          w: 460,
          h: 420,
          fn: () => {
            ;['Turnos', 'Respeto', 'Privacidad'].forEach((t2, j) => {
              const a2 = m + j * 0.45
              letra(t2, -130, -60 + j * 90, 42, { al: 'left', w: 600, c: '#2a2350' })
              F(circ(-175, -62 + j * 90, 26), T > a2 ? '#1f8a66' : '#d8c9b0')
              if (T > a2) ic('check', -175, -62 + j * 90, 0.5, '#fff')
              son('clic', a2)
            })
          },
        })
      }
    })
  },
  () =>
    repaso('sam', [
      ['globo', 'Escucha', p('Escucha,')],
      ['duda', 'Pregunta', p('pregunta')],
      ['grupo', 'Acompaña', p('acompaña.')],
    ]),
  () => {
    const e = p('estereotipo'),
      s = p('soledad.')
    L.cielo(sua(A + 0.6, 3))
    cam(() => {
      per('lia', 960, 490, 0.95, { boca: T > s - 0.5 ? 'r' : 's', som: 0.3, pose: 'pecho' })
      ;[
        ['sam', 650, 0.3],
        ['mateo', 360, 0.7],
        ['killa', 1270, 0.5],
        ['diego', 1570, 0.9],
      ].forEach(([n, x, d], i) => {
        const k = ent(A + 0.8 + d * 1.4, 1.2)
        per(n, lerp(x < 960 ? -250 : 2170, x, k), 505, 0.86, {
          boca: 'r',
          mira: x < 960 ? 0.6 : -0.6,
          som: 0.3,
          paso: k < 0.9 && n != 'diego',
          pose: T > s && i % 2 ? 'altoD' : 'abajo',
        })
      })
      if (T > e - 0.6 && T < s + 1.2) {
        con(
          () => {
            F(caja(-190, -44, 380, 88, 12), '#6a7090')
            letra('Estereotipo', 0, 2, 50, { c: '#1c1c30' })
          },
          {
            x: 960 + sua(e + 0.4, 1.2) * 0,
            y: 330,
            s: pp(e - 0.6),
            a: 1 - sua(e + 0.5, 0.7),
            r: sua(e + 0.4, 0.8) * 0.3,
          },
        )
      }
      if (T > s) (corz(960, 320, 0.42 * pp(s, 'nota')), chispa(960, 320, s, 20))
    })
  },
]
