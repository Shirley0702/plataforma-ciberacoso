// foto del grupo
const fotoGrupo = (x, y, s, r = 0, sin = -1) =>
  con(
    () => {
      F(caja(-190, -150, 380, 330, 10), '#fff6e6')
      const q = caja(-170, -130, 340, 230, 4)
      F(q, lg(0, -130, 0, 100, '#ffcf82', '#e8845a'))
      c.save()
      c.clip(q)
      ;['vale', 'luis', 'noa'].forEach((n, i) => persona(n, -105 + i * 105, 5, 0.42, { id: 'fg' + i, boca: 'r' }))
      c.restore()
      if (sin >= 0) F(circ(-105 + sin * 105, -22, 46), 'rgba(60,50,90,.92)')
    },
    { x, y, s, r },
  )
V['digital-consentimiento'] = [
  () => {
    L.patio()
    const it = [
        ['calend', '#28808f', p('planes,')],
        ['musica', '#c77a24', p('risas')],
        ['camara', '#a5344a', p('fotos.')],
      ],
      b = p('bien')
    cam(() => {
      per('killa', 650, 480, 1.08, { boca: 'r', mira: 0.6, pose: 'pecho' })
      per('teo', 1270, 480, 1.08, { boca: 'r', mira: -0.6, pose: 'dice', luz: [1, LZ, 0.5] })
      it.forEach(([i, k, a], j) => {
        const g = pp(a)
        if (g > 0)
          con(
            () => {
              luz(0, 0, 180, '255,190,120', 0.5)
              F(circ(0, 0, 74), k)
              ic(i, 0, 0, 0.95, '#ffe9c0', k)
            },
            { x: 760 + j * 200, y: 320 + (j % 2 ? -20 : 20) + sin(T * 2 + j) * 8, s: g },
          )
      })
      if (T > b)
        for (let i = 0; i < 6; i++) {
          const q = ((T - b) * 0.45 + i / 6) % 1
          corz(960 + sin(i * 2.1 + q * 3) * 140, 820 - q * 420, 0.24, sin(q * PI))
        }
    })
  },
  () => {
    L.cafe()
    const c1 = p('confías'),
      d = p('contraseña.'),
      u = p('duda.')
    cam(() => {
      per('killa', 520, 490, 1.12, {
        boca: T > u - 0.5 ? 't' : 's',
        cej: T > d ? 0.8 : 0,
        mira: 0.6,
        pose: T > u - 0.8 ? 'piensa' : 'movil',
      })
      if (T < u - 0.8) telf(520, 795, 0.4, () => corz(0, 0, 0.55), { de: 'killa' })
      telf(1300, 610, 1.5, () => {
        F(caja(-98, -203, 196, 54, 0), '#141a3c')
        letra('Teo', 0, -164, 20)
        const k = pp(c1)
        con(
          () => {
            F(caja(-88, -50, 166, 92, 18), '#e8607a')
            letra('Si confías en mí,', -5, -20, 18, { w: 600 })
            letra('dame tu clave', -5, 10, 20)
          },
          { y: -80, s: k },
        )
        if (T > d + 0.4) {
          con(() => corz(0, 0, 0.3), { x: -50, y: 10, s: pp(d + 0.4) })
        }
        F(caja(-88, 150, 176, 40, 20), '#2c376c')
      })
      luz(1300, 600, 480, '255,130,150', 0.35)
      if (T > u) con(() => ic('duda', 0, 0, 1.5, '#ffd27a'), { x: 800, y: 360 + sin(T * 2) * 8, s: pp(u) })
    })
  },
  () => {
    const g = p('cariño.'),
      q = p('¿la'),
      o = p('obliga'),
      t2 = p('todo?')
    L.noche('#181640', '#3a2250', '#6a3048', '255,140,150', 0.4)
    cam(() => {
      const k = sua(q, 0.7)
      corz(lerp(960, 420, k), lerp(560, 600, k), lerp(2.1, 1.3, k) * pp(A + 0.4) * (1 + 0.03 * sin(T * 5)))
      if (T > q) {
        llave(760, 600, 1.6 * pp(o), 1.57)
        const its = ['sobre', 'camara', 'pin', 'globo', 'grupo', 'libro']
        its.forEach((i, j) => {
          const a = o + 0.4 + j * 0.2,
            x = 1080 + (j % 3) * 260,
            y = 460 + ((j / 3) | 0) * 270,
            s = pp(a)
          if (s > 0) {
            const ab = sua(t2 - 0.3 + j * 0.06, 0.4)
            puerta(x - 80, y + 110, ab * 0.8, {
              w: 160,
              h: 210,
              c: ['#8a3a50', '#2a6a7c', '#7a5a2a', '#5b3a8a', '#2f7a5c', '#a5506b'][j],
            })
            if (ab < 0.5) ic(i, x, y - 20, 0.75, '#ffe2b0')
          }
        })
        if (T > t2 + 0.3) con(() => ic('duda', 0, 0, 1.4, '#ffd27a'), { x: 420, y: 580, s: pp(t2 + 0.3) })
      }
    })
  },
  () => {
    L.sala()
    const q = p('Querer'),
      cu = p('cuidar'),
      j = p('juntos.')
    cam(() => {
      per('killa', 960, 520, 1.12, {
        boca: T > j ? 'r' : 's',
        mira: T < q ? -0.4 : T < cu ? -0.7 : T < j ? 0.7 : 0,
        pose: T > q ? 'ofrece' : 'piensa',
      })
      if (T < q) for (let i = 0; i < 3; i++) F(circ(1090 + i * 50, 400 - i * 50, 12 + i * 9), 'rgba(255,246,230,.9)')
      const k = sua(j - 0.3, 0.7)
      if (T > q) corz(lerp(480, 850, k), lerp(600, 400, k), 0.95 * pp(q))
      if (T > cu)
        escd(lerp(1440, 1070, k), lerp(600, 400, k), 0.5 * pp(cu), {
          i: 'candado',
          c: '#2a8ab0',
          lz: '120,200,255',
          luz: 0.35,
        })
      if (k >= 1) {
        luz(960, 400, 420, '255,200,140', 0.5)
        chispa(960, 400, j + 0.4, 18)
      }
    })
  },
  () => {
    L.patio()
    const a = p('tomen'),
      n = p('no'),
      pu = p('publique.'),
      d = p('dos')
    cam(() => {
      if (T < d - 0.3) {
        per('teo', 420, 480, 1.05, { boca: 's', mira: 0.7, pose: 'movil' })
        telf(420, 775, 0.38, () => ic('camara', 0, 0, 1.2, '#ffd27a'), { de: 'teo' })
        per('killa', 1000, 480, 1.08, { boca: 'r', mira: -0.6, pose: T > n ? 'para' : 'pecho' })
        if (T > a && T < a + 0.25) {
          c.fillStyle = 'rgba(255,255,255,.75)'
          c.fillRect(-300, -300, W + 600, H + 600)
        }
        son('foto', a)
        if (T > a + 0.2) {
          const k = sua(n, 0.9)
          con(
            () => {
              F(caja(-110, -110, 220, 240, 8), '#fff6e6')
              const q = caja(-94, -94, 188, 160, 4)
              F(q, '#ffcf82')
              c.save()
              c.clip(q)
              persona('killa', 0, -10, 0.42, { id: 'kf2', boca: 'r' })
              c.restore()
            },
            { x: lerp(720, 1370, k), y: lerp(420, 470, k), s: pp(a + 0.2, 0), r: 0.06 },
          )
          if (T > n) {
            for (let i = 0; i < 5; i++) silueta(1640 + (i % 2) * 140, 300 + i * 130, 0.4, { k: '#26285a' })
            ic('mega', 1560, 480, 1.1 * pp(pu - 0.4), '#ff6b7d')
            malo(1380, 620, pu)
          }
        }
      } else {
        osc(0.35)
        ;[
          ['camara', 'Tomar la foto', '#1f8a66', 1],
          ['mega', 'Publicarla', '#a5344a', 0],
        ].forEach(([i, t2, k, on], j) => {
          ficha(620 + j * 680, 520, 1.35 * pp(d + j * 0.5), i, t2, {
            w: 360,
            c: k,
            luz: 0.4,
            lz: on ? '100,230,170' : '255,110,120',
          })
          interr(620 + j * 680, 830, 1 * pp(d + 0.3 + j * 0.5), on)
        })
      }
    })
  },
  () => {
    const g = p('grupo'),
      n = p('no'),
      pu = p('pública.')
    L.noche('#161a44', '#33305e', '#6a4050', '255,180,120', 0.35)
    cam(() => {
      fotoGrupo(960, 470, 0.95 * pp(A + 0.2, 'foto'), sin(T) * 0.02)
      const k = ent(g - 0.4, 0.6),
        u = ent(n - 0.1, 0.6)
      if (k > 0) {
        R(`M790,560L${lerp(790, 520, k)},${lerp(560, 700, k)}`, '#6ee7b7', 10)
        for (let i = 0; i < 4; i++)
          con(() => silueta(0, 0, 0.42, { k: '#5fbf9a' }), {
            x: 290 + i * 110,
            y: 740,
            s: pp(g - 0.2 + i * 0.08, i ? 0 : 'pop'),
          })
        if (T > g + 0.3) listo(620, 650, g + 0.3)
      }
      if (u > 0) {
        R(`M1130,560L${lerp(1130, 1400, u)},${lerp(560, 700, u)}`, '#ff8a9a', 10)
        for (let i = 0; i < 14; i++)
          con(() => silueta(0, 0, 0.32, { k: '#a5445f' }), {
            x: 1310 + (i % 7) * 85,
            y: 720 + ((i / 7) | 0) * 130,
            s: pp(n + i * 0.04, i % 4 ? 0 : 'pop'),
          })
        if (T > pu - 0.2) malo(1330, 650, pu - 0.1)
      }
      if (T > g)
        cartel(455, 960, 1.05 * pp(g), 'Grupo pequeño', { i: 'grupo', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      if (T > pu - 0.4)
        cartel(1560, 980, 1.05 * pp(pu - 0.4), 'Cuenta pública', { i: 'mega', c1: '#a5344a', c2: '#6a1f38' })
    })
  },
  () => {
    const n = p('no.', 1),
      y = p('Y'),
      o = p('opinión.'),
      m = p('Cambiar')
    L.noche('#161a44', '#33305e', '#6a4050', '255,190,110', 0.4)
    cam(() => {
      const v = T < n - 0.2 ? 1 : 0,
        k = sua(o - 0.7, 0.5),
        on = T < y ? 1 - ent(n, 0.3) : 1 - k
      per('killa', 560, 500, 1.15, {
        boca: hablan(n - 0.2, n + 0.6),
        cej: 0,
        mira: 0.6,
        pose: T > m ? 'pecho' : T > n ? 'para' : 'piensa',
      })
      con(
        () => {
          interr(0, 0, 2.1, T < y ? 0 : on)
          letra(T < y ? 'No' : on > 0.5 ? 'Sí' : 'No', 0, 170, 90, { c: T < y || on < 0.5 ? '#ffd27a' : '#6ee7b7' })
        },
        { x: 1290, y: 480, s: pp(n - 0.1) },
      )
      if (T > y) R(`M1500,330A260,260 0 0 1 1500,640`, '#ffd27a', 12)
      if (T > y) con(() => F('M0,0L40,-34L44,18Z', '#ffd27a'), { x: 1486, y: 646, s: 1 })
      son('clic', o - 0.5)
      if (T > m) {
        corz(560, 870, 0.42 * pp(m + 0.3))
        cartel(1290, 860, 1.15 * pp(m + 0.6), 'Sigues siendo buena persona', {
          i: 'corazon',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
      }
    })
  },
  () => {
    const it = [
      ['nube', 'Libre', p('libre,'), '#2a8ab0'],
      ['ojo', 'Claro', p('claro,'), '#c77a24'],
      ['recarga', 'Se puede retirar', p('retirar'), '#1f8a66'],
    ]
    L.noche('#141a48', '#2c3070', '#5a3a6a', '140,190,255', 0.35)
    cam(() => {
      con(
        () => {
          const q = circ(0, 0, 150)
          luz(0, 0, 400, '110,230,180', 0.6)
          F(q, lg(0, -150, 0, 150, '#3fd092', '#14704f'))
          mancha(q, 0.4)
          letra('Sí', 0, 6, 150)
        },
        { x: 960, y: 470, s: pp(p('sí') - 0.1) * (1 + 0.02 * sin(T * 4)) },
      )
      it.forEach(([i, t2, a, k], j) => {
        const g = ent(a, 0.35),
          x = 440 + j * 520
        if (g > 0) R(`M960,620L${lerp(960, x, g)},${lerp(620, 740, g)}`, 'rgba(255,226,176,.8)', 6)
        ficha(x, 850, 0.95 * pp(a), i, t2, { c: k, luz: 0.35, h: 270, tt: 34 })
      })
    })
  },
  () => {
    const l = p('pasar,'),
      n = p('no', 1),
      v = p('otra'),
      pr = p('privado.')
    L.patio()
    cam(() => {
      const k = sua(v - 0.4, 0.6)
      per('luis', 1420, 480, 1.08, {
        boca: T > pr ? 's' : 't',
        cej: 0.5,
        mira: T < v ? 0.7 : -0.7,
        pose: T < v ? 'abajo' : 'piensa',
      })
      per('killa', 560, 480, 1.08, { boca: hablan(A + 0.2, l - 0.6, hablan(v, pr + 0.4)), mira: 0.7, pose: 'dice' })
      if (T < v - 0.3) {
        globo(820, 320, pp(A + 0.2), '¿Puedo subirla?', { d: -1 })
        globo(1190, 320, pp(p('responda,')), '', { w: 220, h: 120, fn: () => puntos() })
        if (T > n)
          cartel(980, 900, 1.3 * pp(n), 'Silencio no es un sí', { i: 'silencio', c1: '#a5344a', c2: '#6a1f38' })
      } else {
        osc(0.35 * k)
        luz(990, 560, 760, '255,200,130', 0.35 * k)
        globo(820, 320, pp(v - 0.3), '¿Está bien para ti?', { d: -1 })
        if (T > pr - 0.3) cartel(990, 900, 1.25 * pp(pr - 0.3), 'A solas y con calma', { i: 'candado' })
      }
    })
  },
  () => {
    L.ciudad()
    osc(0.2)
    const a = p('apaga'),
      k = sua(a + 0.1, 0.4)
    cam(() => {
      luz(960, 560, 500, '255,120,130', 0.4 * (1 - k))
      for (let i = 0; i < 4; i++) {
        const u = (T * 0.6 + i / 4) % 1
        con(() => R(circ(960, 720, 60 + u * 460, 30 + u * 230), '#ff6b7d', 8), { a: (1 - u) * (1 - k) })
      }
      con(
        () => {
          const q = F(
            'M0,0C-120,-130 -150,-200 -150,-262A150,150 0 1 1 150,-262C150,-200 120,-130 0,0Z',
            lg(0, -410, 0, 0, mez('#ff7d8e', '#77809f', k), mez('#c22f50', '#3b4265', k)),
          )
          mancha(q, 0.4)
          const z = circ(0, -262, 112)
          c.save()
          c.clip(z)
          F(z, '#ffe2b0')
          persona('killa', 0, -290, 1.05, { id: 'kpin2', boca: 's', som: 0.3 })
          c.restore()
        },
        { x: 960, y: 760 + sin(T * 4) * 8 * (1 - k) },
      )
      interr(960, 900, 1.15, 1 - k, '#e8435e')
      son('clic', a + 0.2)
      ;[
        [300, 420],
        [1620, 420],
        [330, 820],
        [1600, 800],
      ].forEach(([x, y], i) =>
        con(
          () => {
            ic('ojo', 0, 0, 1.2, '#ffd27a', '#1c1436')
            if (k > 0.5) R('M-50,-50L50,50', '#fff', 12)
          },
          { x, y, a: 1 - k * 0.55, s: pp(A + 0.5 + i * 0.25) },
        ),
      )
      if (k >= 1) listo(1160, 430, a + 0.5)
    })
  },
  () => {
    L.patio()
    const l = p('límite'),
      e = p('escucha'),
      r = p('respeta.')
    cam(() => {
      per('killa', 560, 480, 1.08, { boca: hablan(l - 0.3, l + 1), mira: 0.7, pose: 'para' })
      per('teo', 1360, 480, 1.08, {
        boca: T > r ? 'r' : 's',
        mira: -0.7,
        inc: T > e ? 0.03 * sin(T * 4) : 0,
        pose: T > r ? 'pecho' : 'abajo',
      })
      const k = ent(l - 0.2, 0.5)
      con(() => F(caja(950, 1000 - 620 * k, 18, 620 * k, 9), lg(0, 380, 0, 1000, '#ffd27a', '#6ee7b7')))
      luz(959, 680, 360, '180,240,170', 0.5 * k)
      if (T > l && T < e) globo(790, 310, pp(l), 'Esto no', { d: -1 })
      if (T > e) globo(1190, 310, pp(e), T > r ? 'Está bien' : 'Te escucho', {})
      if (T > r) {
        corz(959, 300, 0.4 * pp(r, 'nota'))
      }
    })
  },
  () => {
    const m = p('muchos'),
      cu = p('culpa'),
      e = p('enojo.'),
      q = p('Quien')
    L.noche(
      '#10122e',
      T < q ? '#33173e' : '#2c2a5a',
      T < q ? '#5a1d3a' : '#5a3a5e',
      T < q ? '255,80,110' : '255,190,120',
      0.4,
    )
    cam(() => {
      per('killa', 960, 540, 1.15, { boca: T < q ? 't' : 's', cej: T < q ? 1 : 0, pose: T < q ? 'para' : 'tel' })
      if (T < q) {
        for (let i = 0; i < 22; i++) {
          const a = m + i * 0.13,
            iz = i % 2,
            fy = (i >> 1) % 6,
            k = pp(a, i < 12 ? 'pop' : 0, 0.6)
          if (k > 0)
            burbuja(
              iz ? 330 + ((i * 37) % 180) : 1590 - ((i * 53) % 180),
              310 + fy * 120,
              0.85 * k,
              T > e
                ? ['¡Contesta!', 'Siempre igual', '¡Bah!'][i % 3]
                : T > cu
                  ? ['Por tu culpa', 'No me quieres', 'Qué mal'][i % 3]
                  : ['Porfa', '¿Sí?', 'Anda', 'Dale'][i % 4],
              {
                r: (((i * 17) % 9) - 4) * 0.02,
                c1: T > e ? '#ff5a5a' : T > cu ? '#a05ab0' : '#ff8a9a',
                c2: T > e ? '#b02030' : T > cu ? '#5f2f7a' : '#c2486a',
              },
            )
        }
      } else {
        per('sam', 1500, 520, 1.0, { boca: 's', mira: -0.6, pose: 'abajo' })
        globo(1240, 350, pp(q + 0.4), '', { w: 230, h: 120, fn: () => puntos('#a5344a') })
        reloj(430, 520, 1.4 * pp(q + 0.8), T * 0.9)
        corz(1500, 800, 0.3 * pp(p('esperar')))
      }
    })
  },
  () => {
    const t = p('todos'),
      f = p('fuera,'),
      y = p('ya'),
      l = p('libertad.')
    L.patio({ k: 0.65 })
    cam(() => {
      ;['vale', 'teo', 'mateo'].forEach((n, i) =>
        per(n, 1090 + i * 300, 500, 0.98, {
          boca: T > t && T < y ? 'h' : 's',
          mira: -0.7,
          pose: T > f - 0.4 && T < y + 1 ? 'para' : 'dice',
          b: 0,
        }),
      )
      const u = ent(f, 0.7)
      per('killa', lerp(560, 330, u), 500, 1.06, { boca: 't', cej: 1, mira: 0.7, pose: T > y ? 'pecho' : 'abajo' })
      if (T < y) globo(1090, 300, pp(t - 0.2), T < f - 0.5 ? 'Todos participan' : 'O quedas fuera', { c: '#ffd9df' })
      if (u > 0) {
        c.setLineDash([26, 22])
        R(`M700,${330}V1000`, '#ff8a9a', 12)
        c.setLineDash([])
      }
      if (T > y) {
        con(
          () => {
            F(circ(0, 0, 120), lg(0, -120, 0, 120, '#6a7090', '#343a58'))
            letra('Sí', 0, 5, 110, { c: '#c5cbe0' })
            for (let i = -2; i < 3; i++) R(`M${i * 42},-150V150`, '#aab2d0', 12)
          },
          { x: 760, y: 480, s: pp(y) },
        )
        if (T > l - 0.3)
          cartel(960, 940, 1.25 * pp(l - 0.3), 'Eso no es elegir', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
      }
    })
  },
  () => {
    const mi = p('miedo'),
      pr = p('presión,'),
      no = p('no', 1),
      r = p('Una')
    L.noche('#12122e', '#2e1a44', '#5a2038', '255,90,100', 0.35)
    cam(() => {
      const ap = sua(pr - 0.3, 0.6) * (1 - sua(r, 0.6)),
        d = lerp(620, 330, ap)
      if (T < r + 0.6) {
        per('killa', 960, 560, 1.05 * (1 - 0.05 * ap), { boca: 't', cej: 1, ojos: ap > 0.7 ? 'c' : 0, pose: 'pecho' })
        for (const g of [-1, 1])
          con(
            () => {
              F(caja(-90, -340, 180, 680, 16), lg(-90, 0, 90, 0, '#6a3a58', '#3a1c38'))
              for (let i = 0; i < 5; i++)
                R(`M${-g * 40},${-250 + i * 120}h${g * 70}m${-g * 22},-22l${g * 22},22l${-g * 22},22`, '#ff8a9a', 9)
            },
            { x: 960 - g * d - g * 90, y: 680 },
          )
        if (T > no)
          cartel(960, 340, 1.2 * pp(no), 'No hay consentimiento', {
            i: 'cruz',
            c1: '#a5344a',
            c2: '#6a1f38',
            ki: '#fff',
          })
      } else {
        con(
          () => {
            const q = circ(0, 0, 170)
            F(q, lg(0, -170, 0, 170, '#6a7090', '#343a58'))
            letra('Sí', 0, 6, 160, { c: '#c5cbe0' })
            R('M-20,-170L10,-90L-24,-20L16,60L-10,170', '#1a1430', 10)
          },
          { x: 700, y: 600, s: pp(r + 0.6), r: temb(p('cuenta'), 0.05) },
        )
        ic('alerta', 1230, 560, 2.2 * pp(p('pelea')), '#ffb03a')
        letra('por evitar una pelea', 1230, 720, 44, { w: 600 })
        if (T > p('cuenta')) malo(850, 450, p('cuenta'), 1.3)
      }
    })
  },
  () => {
    L.cafe()
    const f = p('foto'),
      k0 = p('compartirla.'),
      d = p('detiene:'),
      r = p('reenviarla.')
    cam(() => {
      per('killa', 380, 500, 1.08, {
        boca: T > f && T < d ? 'r' : 's',
        mira: 0.7,
        pose: T > d - 0.2 ? 'para' : 'movil',
      })
      if (T < d - 0.2) telf(380, 800, 0.4, () => ic('camara', 0, 0, 1.3, '#ffd27a'), { de: 'killa' })
      fotoGrupo(1000, 560, 1.35 * pp(f - 0.1, 'foto'), -0.03)
      if (T > k0 - 0.4) {
        const u = T < d ? ent(k0 - 0.4, 0.8) : 1 - 0.6 * ent(d, 0.4)
        con(
          () => {
            F(caja(-160, -46, 320, 92, 46), T > d ? '#4a5378' : '#e8435e')
            ic('mega', -100, 0, 0.6, '#fff')
            letra('Reenviar', 28, 2, 42)
          },
          { x: 1000, y: 910, s: 1.1 * pp(k0 - 0.4) },
        )
        R(`M1290,560H${lerp(1290, 1640, u)}`, '#ffd27a', 14)
        if (u > 0.95) R('M1605,525L1640,560L1605,595', '#ffd27a', 14)
      }
      if (T > d)
        con(
          () => {
            F(circ(0, 0, 92), '#33428a')
            R(circ(0, 0, 92), '#ffd27a', 7)
            for (const z of [-1, 1]) F(caja(z * 28 - 13, -42, 26, 84, 8), '#fff')
          },
          { x: 1560, y: 420, s: pp(d, 'golpe') },
        )
      if (T > r - 0.3) malo(1000, 910, r - 0.3, 1.3)
    })
  },
  () => {
    const n = p('nueva.'),
      ch = p('chat'),
      o = p('otro'),
      d = p('desconocida.')
    L.noche('#121738', '#2a2458', '#5a2a48', '255,130,140', 0.3)
    cam(() => {
      const N = [
        ['globo', 'Chat', 380, A + 0.3, '#1f8a66', 4],
        ['grupo', 'Otro grupo', 960, o - 0.2, '#c77a24', 8],
        ['duda', 'Cuenta desconocida', 1540, d - 0.7, '#a5344a', 14],
      ]
      N.forEach(([i, t2, x, a, k, m], j) => {
        if (j) {
          const u = ent(a - 0.4, 0.6)
          if (u > 0) {
            R(`M${x - 420},480H${lerp(x - 420, x - 170, u)}`, '#ffd27a', 12)
            if (u < 1) fotoGrupo(lerp(x - 560, x, u), 430 - sin(u * PI) * 80, 0.42)
          }
        }
        ficha(x, 480, 1.15 * pp(a), i, t2, {
          c: k,
          luz: 0.4,
          lz: j == 2 ? '255,90,110' : undefined,
          w: 330,
          tt: j == 2 ? 30 : 40,
        })
        for (let q = 0; q < m; q++) {
          const g = pp(a + 0.3 + q * 0.06, q % 4 ? 0 : 'pop')
          if (g > 0)
            con(() => silueta(0, 0, 0.3, { k: ['#5fbf9a', '#e8a24a', '#c8506a'][j] }), {
              x: x - 195 + (q % 7) * 65,
              y: 770 + ((q / 7) | 0) * 120 + (m < 7 ? 30 : 0),
              s: g,
            })
        }
      })
      if (T > n - 0.6 && T < ch)
        cartel(1240, 480, 1.2 * pp(n - 0.6), 'Otra audiencia', { i: 'ojo', c1: '#a5344a', c2: '#6a1f38' })
    })
  },
  () => {
    const d = p('desaparece'),
      k0 = p('capturar'),
      s = p('segundo.')
    L.biblio()
    cam(() => {
      per('killa', 330, 500, 1.04, { boca: 't', cej: 0.6, mira: 0.7, pose: 'piensa' })
      const f = sua(d, 1.2) * (T < k0 ? 1 : 1)
      if (T < p('Hasta'))
        for (let i = 0; i < 9; i++)
          fotoGrupo(
            860 + (i % 3) * 330 + sin(T + i) * 8,
            400 + ((i / 3) | 0) * 220,
            0.42 * pp(A + 0.2 + i * 0.12, i % 3 ? 0 : 'pop'),
            ((i % 3) - 1) * 0.06,
          )
      else {
        telf(900, 620, 1.4, () => {
          con(
            () => {
              F(caja(-80, -120, 160, 200, 10), '#ffcf82')
              persona('vale', 0, 10, 0.4, { id: 'cp1', boca: 'r' })
            },
            { a: 1 - f * 0.85 },
          )
          ic('reloj', 0, 130, 0.7, '#ffd27a')
          R(`M-70,170H${lerp(70, -69, cl(T, p('Hasta'), d + 1))}`, '#ffd27a', 8)
        })
        if (T > k0) {
          con(
            () => {
              F(caja(-130, -170, 260, 340, 10), '#fff6e6')
              const q = caja(-112, -152, 224, 250, 4)
              F(q, '#ffcf82')
              c.save()
              c.clip(q)
              persona('vale', 0, 20, 0.62, { id: 'cp2', boca: 'r' })
              c.restore()
              R('M-60,-190h-110v110M60,190h110v-110', '#fff', 10)
            },
            { x: 1430, y: 600, s: pp(k0, 'foto'), r: 0.04 },
          )
          if (T < k0 + 0.2) {
            c.fillStyle = `rgba(255,255,255,${0.7 - (T - k0) * 3.5})`
            c.fillRect(-300, -300, W + 600, H + 600)
          }
          if (T > s) cartel(1430, 930, 1.15 * pp(s), 'La copia queda', { i: 'camara', c1: '#a5344a', c2: '#6a1f38' })
        }
      }
    })
  },
  () => {
    L.patio()
    const q = p('¿puedo'),
      s = p('sí.'),
      o = p('Otra'),
      si = p('silencio')
    cam(() => {
      per('killa', 340, 480, 1.08, { boca: hablan(q - 0.3, p('red?') + 0.4), mira: 0.7, pose: 'dice' })
      const P = [
        ['vale', 930],
        ['luis', 1290],
        ['noa', 1650],
      ]
      per('vale', 930, 520, 0.95, { boca: T > s - 0.4 ? 'r' : 's', mira: -0.6, pose: T > s - 0.4 ? 'altoD' : 'abajo' })
      per('luis', 1290, 520, 0.95, { boca: hablan(o, o + 1.6), mira: -0.6, pose: T > o ? 'para' : 'abajo' })
      per('noa', 1650, 520, 0.95, { boca: 't', cej: 0.6, mira: 0.6, pose: T > si - 0.4 ? 'cruz' : 'abajo' })
      if (T > q - 0.2 && T < s - 0.4) globo(660, 310, pp(q - 0.2), ['¿Puedo publicarla', 'en esta red?'], { d: -1 })
      if (T > s - 0.4) {
        globo(900, 330, 0.9 * pp(s - 0.4), 'Sí')
        listo(1050, 300, s - 0.1, 0.7)
      }
      if (T > o) globo(1270, 330, 0.9 * pp(o), 'Prefiero no')
      if (T > si - 0.3) {
        globo(1640, 330, 0.9 * pp(si - 0.3), '', { w: 200, h: 120, fn: () => puntos() })
        cartel(1290, 930, 1.15 * pp(si), 'Callar no es aceptar', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
      }
    })
  },
  () => {
    const n = p('protege.'),
      f = p('foto,'),
      l = p('lugar'),
      h = p('hora,'),
      r = p('reconocido.')
    L.noche('#141a44', '#2c3070', '#4a3a6a', '140,190,255', 0.35)
    cam(() => {
      con(
        () => {
          F(caja(-330, -370, 660, 740, 34), '#f4eee2')
          F(circ(-240, -290, 54), '#ffcf82')
          c.save()
          c.clip(circ(-240, -290, 54))
          persona('noa', -240, -290, 0.3, { id: 'rc', boca: 's' })
          c.restore()
          F(caja(-160, -322, 300, 62, 10), T > A + 0.6 ? '#1c1a30' : '#e6dac6')
          if (T < A + 0.6) letra('Nombre', -10, -290, 36, { c: '#2a2350' })
          F(caja(-280, -190, 560, 330, 14), lg(0, -190, 0, 140, '#6a8ac0', '#e8a27a'))
          F('M-280,60L-120,-60L20,40L130,-40L280,70V140H-280Z', '#3c4a7a')
          F(caja(60, -20, 140, 120, 4), '#8a3a50')
          ic('pin', -210, 220, 0.9, '#c22f50', '#f4eee2')
          letra('Biblioteca central', -150, 222, 40, { al: 'left', w: 600, c: '#2a2350' })
          ic('reloj', -210, 305, 0.8, '#c22f50', '#f4eee2')
          letra('Lunes, 18:40', -150, 307, 40, { al: 'left', w: 600, c: '#2a2350' })
        },
        { x: 760, y: 640, s: 0.98 * pp(A + 0.1) },
      )
      for (const [a, x, y, r2] of [
        [f, 520, 356, 72],
        [l, 555, 856, 42],
        [h, 555, 940, 42],
      ])
        if (T > a) R(circ(x, y, r2 * pp(a, 'lapiz')), '#e8435e', 9)
      per('killa', 1450, 520, 1.05, {
        boca: T > r - 0.2 ? 'h' : 's',
        cej: T > r - 0.4 ? 0.8 : 0,
        mira: -0.7,
        pose: 'piensa',
      })
      if (T > r - 0.3) globo(1190, 330, pp(r - 0.3), '¡Es ella!', { c: '#ffd9df' })
    })
  },
  () => {
    const it = [
        ['candado', 'Contraseñas', p('Contraseñas,'), '#c77a24'],
        ['camara', 'Fotos', p('fotos'), '#a5344a'],
        ['pin', 'Ubicación', p('ubicación'), '#2a7a9c'],
      ],
      cd = p('Cada')
    L.noche('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.35)
    cam(() => {
      it.forEach(([i, t2, a, k], j) => {
        const x = 440 + j * 520
        foco(x, ent(a, 0.4) * 0.8, '255,200,130', 930)
        ficha(x, 540, 1.3 * pp(a), i, t2, { c: k, luz: 0.3 })
        const b = cd + 0.5 + j * 0.45,
          s = pp(b)
        if (s > 0) {
          llave(x, lerp(980, 820, ent(b, 0.4)), 1.15 * s, 0, ['#ffd257', '#ff9aa8', '#7dd3fc'][j])
          if (T > b + 0.35) listo(x + 190, 350, b + 0.35, 0.8)
        }
      })
    })
  },
  () => {
    L.lab()
    const r = p('retira'),
      b = p('borra'),
      co = p('copias,'),
      n = p('no')
    cam(() => {
      per('killa', 330, 500, 1.05, { boca: 's', mira: 0.7, pose: T > n ? 'pecho' : 'dice' })
      per('luis', 1600, 500, 1.05, {
        boca: hablan(r - 0.4, b - 0.2, T > n ? 'r' : 's'),
        cej: T < b ? 0.6 : 0,
        mira: -0.7,
        pose: T < b ? 'para' : 'pecho',
      })
      if (T < b) globo(1330, 310, pp(r - 0.4), ['Ya no quiero', 'que esté'])
      const u = eo(cl(T, b, b + 0.8))
      if (u < 1) fotoGrupo(960, 560 + u * u * 330, 1.15 * pp(A + 0.3) * (1 - u * 0.8), u * 0.5)
      son('basura', b + 0.5)
      if (T > b - 0.2 && T < co - 0.5)
        con(
          () => {
            F('M-70,-70H70L52,90H-52Z', '#5a6bb8')
            F(caja(-84, -92, 168, 24, 10), '#7f8fd8')
            for (const x of [-28, 0, 28]) R(`M${x},-45V65`, '#33428a', 7)
          },
          { x: 960, y: 920, s: 1.2 * pp(b - 0.2) },
        )
      if (T > co - 0.5)
        for (let i = 0; i < 4; i++) {
          const x = 690 + (i % 2) * 330 + (i > 1 ? 100 : 0),
            y = 470 + (i >> 1) * 260
          con(() => fotoGrupo(0, 0, 0.52 * pp(co - 0.5 + i * 0.12, i % 2 ? 0 : 'pop')), {
            x,
            y,
            a: 1 - 0.6 * ent(co + 0.1 + i * 0.15, 0.3),
          })
          if (T > co + 0.1 + i * 0.15) malo(x + 80, y - 70, co + 0.1 + i * 0.15, 0.6)
        }
      if (T > n)
        cartel(960, 985, 1.1 * pp(n), 'Sin pedir explicaciones', {
          i: 'corazon',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
    })
  },
  () => {
    const L1 = [
        ['silencio', 'Detén los reenvíos', p('Detén'), '#2a7a9c'],
        ['equis', 'Bórrala', p('bórrala,'), '#a5344a'],
        ['globo', 'Avisa', p('avisa'), '#c77a24'],
        ['corazon', 'Discúlpate', p('discúlpate.'), '#1f8a66'],
      ],
      n = p('No')
    L.sala()
    cam(() => {
      per('killa', 340, 500, 1.06, {
        boca: T < L1[0][2] ? 't' : 's',
        cej: T < L1[0][2] ? 1 : 0.2,
        mira: 0.7,
        pose: T < L1[0][2] ? 'cabeza' : 'apuntaD',
      })
      if (T < L1[0][2] - 0.2) {
        fotoGrupo(1050, 560, 1.2 * pp(A + 0.3))
        R('M1330,560H1640M1600,520L1640,560L1600,600', '#ff8a9a', 14)
      } else if (T < n)
        L1.forEach(([i, t2, a, k], j) => {
          const g = pp(a - 0.1)
          if (g > 0)
            con(
              () => {
                F(caja(-420, -66, 840, 132, 28), k)
                F(circ(-340, 0, 44), 'rgba(255,255,255,.18)')
                ic(i, -340, 0, 0.85, '#fff', k)
                letra(t2, -260, 3, 48, { al: 'left' })
                if (T > a + 0.35) ic('check', 350, 0, 0.75, '#fff')
              },
              { x: 1200, y: 360 + j * 162, s: g },
            )
        })
      else {
        globo(900, 330, pp(n + 0.2), 'Todos lo hacen', { d: -1, c: '#ffd9df' })
        rayon(740, 330, 1060, 330, p('todos'))
        if (T > p('todos') + 0.3) globo(1330, 560, pp(p('todos') + 0.3), ['Lo siento.', 'No tenía permiso.'], { d: -1 })
      }
    })
  },
  () => {
    const r = p('responsabilidad'),
      q = p('difundió.'),
      g = p('guardar'),
      re = p('reportarlo'),
      a = p('ayuda.')
    L.noche('#12122e', '#2e1a44', '#5a2a4a', '255,120,130', 0.3)
    cam(() => {
      const k = sua(g - 0.5, 0.7)
      per('killa', lerp(560, 330, k), 500, 1.08, {
        boca: T < r ? 't' : 's',
        cej: T < r ? 0.8 : 0,
        mira: 0.7,
        pose: T < r ? 'abajo' : 'pecho',
      })
      if (k < 1)
        con(
          () => {
            silueta(1420, 480, 1.25, { k: '#0c0a1e' })
            const u = ent(r, 0.7)
            con(
              () => {
                F('M-150,-55Q-160,45 -120,60H120Q160,45 150,-55Q0,-90 -150,-55Z', '#4a4468')
                R('M-46,-66A46,38 0 0 1 46,-66', '#4a4468', 16)
                letra('Culpa', 0, 10, 54)
              },
              { x: lerp(560, 1420, u), y: lerp(290, 300, u) - sin(u * PI) * 160, s: pp(A + 0.3) },
            )
            if (T > q - 0.1)
              cartel(1420, 930, 1.15 * pp(q - 0.1), 'Es de quien difundió', {
                i: 'persona',
                c1: '#a5344a',
                c2: '#6a1f38',
              })
          },
          { a: 1 - k },
        )
      if (k > 0)
        [
          ['carpeta', 'Guardar', g, '#c77a24'],
          ['mega', 'Reportar', re, '#7a4aa0'],
          ['grupo', 'Pedir ayuda', a, '#1f8a66'],
        ].forEach(([i, t2, b, c1], j) =>
          ficha(800 + j * 390, 580, 1.12 * pp(b - 0.1), i, t2, { c: c1, luz: 0.3, tt: 38 }),
        )
    })
  },
  () => {
    const m = p('muestra'),
      n = p('No'),
      nd = p('nadie')
    L.oficina()
    cam(() => {
      per('killa', 560, 480, 1.08, { boca: hablan(m - 0.5, n), mira: 0.7, pose: T > m - 0.4 ? 'ofrece' : 'mesa' })
      per('rosa', 1400, 480, 1.08, { boca: 's', mira: -0.7, pose: T > n ? 'pecho' : 'mesa' })
      mesa(870)
      const k = ent(m - 0.4, 0.7)
      telf(lerp(560, 930, k), lerp(900, 650, k), lerp(0.4, 1.05, k), () => {
        F(caja(-84, -170, 120, 46, 14), '#ff9aa8')
        F(caja(-36, -108, 120, 46, 14), '#ff6b7d')
        F(caja(-84, -46, 140, 46, 14), '#ff9aa8')
        ic('candado', 0, 100, 0.9, '#6ee7b7')
      })
      if (T > n)
        [0, 1, 2].forEach((i) => {
          const a = n + 0.1 + i * 0.15
          con(
            () => {
              silueta(0, 0, 0.35, { k: '#4a5080' })
            },
            { x: 760 + i * 170, y: 330, s: pp(a, i ? 0 : 'pop') },
          )
          if (T > nd) malo(790 + i * 170, 300, nd + i * 0.12, 0.55)
        })
    })
  },
  () =>
    repaso('killa', [
      ['mano', '¿Tengo permiso?', p('¿tengo')],
      ['persona', '¿Para quién?', p('¿para')],
      ['recarga', '¿Se puede retirar?', p('¿se')],
    ]),
  () => {
    const I = [
        ['play', 'Quién ve mis historias', p('ve')],
        ['persona', 'Quién me etiqueta', p('etiqueta')],
        ['grupo', 'Quién me agrega', p('agrega')],
      ],
      e = p('Elige'),
      q = p('pequeña')
    L.sala()
    cam(() => {
      per('killa', 330, 500, 1.05, { boca: T > q ? 'r' : 's', mira: 0.7, pose: 'apuntaD' })
      I.forEach(([i, t2, a], j) => {
        const g = pp(a - 0.1),
          on = sua(e + 0.2 + j * 0.3, 0.35)
        if (g > 0)
          con(
            () => {
              F(caja(-470, -74, 940, 148, 28), '#2c3878')
              ic(i, -390, 0, 0.85, '#ffd27a', '#2c3878')
              letra(t2, -310, 3, 44, { al: 'left', w: 600 })
              F(caja(210, -38, 230, 76, 38), on > 0.5 ? '#1f8a66' : '#a5344a')
              letra(on > 0.5 ? 'Amistades' : 'Todos', 325, 2, 34)
            },
            { x: 1190, y: 400 + j * 180, s: g },
          )
        son('clic', e + 0.3 + j * 0.3)
      })
      if (T > q - 0.2) {
        for (let i = 0; i < 5; i++)
          con(() => silueta(0, 0, 0.26, { k: '#5fbf9a' }), {
            x: 1010 + i * 90,
            y: 945,
            s: pp(q - 0.2 + i * 0.07, i ? 0 : 'pop'),
          })
      }
    })
  },
  () => {
    const I = [
        ['camara', 'No publicar capturas', p('capturas,')],
        ['persona', 'Preguntar antes de etiquetar', p('etiquetar')],
        ['equis', 'Borrar si alguien lo pide', p('borrar')],
      ],
      c1 = p('confianza.')
    L.sala({ k: 0.8 })
    cam(() => {
      ;['vale', 'killa', 'luis', 'noa'].forEach((n, i) =>
        per(n, [230, 520, 1400, 1690][i], 510, 0.95, {
          boca: T > c1 - 0.4 ? 'r' : 's',
          mira: i < 2 ? 0.6 : -0.6,
          pose: T > c1 - 0.4 ? (i % 2 ? 'altoI' : 'altoD') : 'abajo',
          b: 0,
        }),
      )
      hoja(960, 590, 1.32, {
        t: 'Nuestras reglas',
        tt: 38,
        n: 0,
        w: 460,
        h: 480,
        fn: () =>
          I.forEach(([i, t2, a], j) => {
            const g = pp(a - 0.2, 'lapiz')
            if (g > 0)
              con(
                () => {
                  F(circ(0, 0, 30), ['#a5344a', '#c77a24', '#1f8a66'][j])
                  ic(i, 0, 0, 0.5, '#fff', ['#a5344a', '#c77a24', '#1f8a66'][j])
                  letra(t2, 44, 2, 25, { al: 'left', w: 600, c: '#2a2350' })
                },
                { x: -184, y: -90 + j * 105, s: g },
              )
          }),
      })
      if (T > c1 - 0.4) corz(960, 850, 0.55 * pp(c1 - 0.4, 'nota'))
    })
  },
  () => {
    const o = p('ocultar'),
      e = p('Es', 1),
      cu = p('cuidarte.')
    L.cielo(sua(e - 0.6, 1.8))
    cam(() => {
      per('killa', 960, 480, 0.98, { boca: T > cu ? 'r' : 's', som: 0.3, pose: T > cu ? 'pecho' : 'abajo' })
      if (T < e)
        (cartel(960, 900, 1.2 * pp(o), 'Ocultar', { c1: '#6a3a58', c2: '#42243e' }),
          rayon(840, 900, 1080, 900, o + 0.4))
      const k = ent(e, 0.8)
      if (k > 0) {
        con(
          () => {
            luz(960, 640, 620, '120,230,200', 0.5)
            R(circ(960, 660, lerp(100, 470, k), lerp(100, 440, k)), 'rgba(170,255,225,.75)', 10)
          },
          { a: k },
        )
        if (T > cu) {
          escd(1400, 560, 0.62 * pp(cu), { i: 'corazon' })
          chispa(960, 600, cu, 24)
        }
      }
    })
  },
]
