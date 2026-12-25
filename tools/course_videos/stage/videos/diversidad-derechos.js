V['diversidad-derechos'] = [
  () => {
    L.patio()
    const g = p('ganas'),
      e = p('espacio.')
    cam(() => {
      con(
        () => {
          R('M-420,-190V230M420,-190V230', '#8f5a3c', 18)
          F('M-440,-200H440V-90H-440Z', lg(-440, 0, 440, 0, '#7a4ac0', '#a5344a'))
          letra('Encuentro universitario', 0, -143, 52)
          for (let i = 0; i < 12; i++)
            F(`M${-430 + i * 73},-250h60l-30,48Z`, ['#ffd27a', '#6ee7b7', '#ff9aa8', '#7dd3fc'][i % 4])
        },
        { x: 1290, y: 560, s: 0.92 },
      )
      const k = sua(A, 3)
      per('lia', 1110, 520, 0.8, { boca: 'r', mira: 0.5, pose: 'abajo' })
      per('teo', 1480, 520, 0.8, { boca: 'r', mira: -0.5, pose: 'dice' })
      per('sam', lerp(-100, 620, k), 480, 1.08, {
        paso: k < 1,
        boca: T > g ? 'r' : 's',
        mira: 0.7,
        pose: T > e ? 'altoD' : 'abajo',
      })
      if (T > g)
        for (let i = 0; i < 5; i++)
          con(() => F('M0,-24L7,-7L24,0L7,7L0,24L-7,7L-24,0L-7,-7Z', '#ffd27a'), {
            x: 480 + i * 75,
            y: 330 - (i % 2) * 50 + sin(T * 3 + i) * 8,
            s: pp(g + i * 0.1, i < 3 ? 'pop' : 0),
          })
    })
  },
  () => {
    L.oficina()
    const f = p('formulario'),
      n = p('nombre,'),
      g = p('gafete'),
      d = p('detalle,'),
      l = p('llegada.')
    cam(() => {
      per('sam', 330, 490, 1.05, { boca: 't', cej: 1, mira: 0.7, pose: T > g ? 'pecho' : 'abajo' })
      if (T < g - 0.2) {
        hoja(1010, 600, 1.5, {
          t: 'Registro',
          tt: 40,
          n: 0,
          w: 460,
          h: 440,
          fn: () => {
            ;['Nombre', 'Apellido', 'Carrera'].forEach((z, i) => {
              if (i != 1 || T < n) letra(z, -190, -100 + i * 110, 28, { al: 'left', w: 600, c: '#6a5a72' })
              F(caja(-196, -78 + i * 110, 392, 56, 8), '#fff')
              R(caja(-196, -78 + i * 110, 392, 56, 8), i == 0 && T > n ? '#e8435e' : '#b9a8bc', i == 0 && T > n ? 7 : 3)
            })
            if (T > f + 0.6) {
              const s = 'Samay'
              const q = Math.min(5, Math.floor((T - f - 0.6) * 6))
              letra(s.slice(0, q), -180, -48, 34, { al: 'left', c: '#2a2350', w: 600 })
            }
            if (T > n) {
              F(caja(-196, -22, 392, 40, 8), '#ffd9d4')
              letra('No se admite este nombre', 0, -1, 26, { w: 600, c: '#b02040' })
            }
          },
        })
        if (T > n) malo(1350, 400, n)
      } else {
        gafete(1060, 660, 1.75, 'Samuel', { tt: 80, c: '#7a4ac0' })
        rayon(850, 745, 1270, 745, g + 0.9)
        if (T > l - 1.4) {
          for (let i = 0; i < 3; i++) silueta(1500 + i * 150, 620, 0.68, { k: '#2a1f40' })
          ic('duda', 1650, 430, 1.2 * pp(l - 1.4), '#ffd27a')
        }
      }
    })
  },
  () => {
    L.pasillo()
    const s = p('siempre'),
      v = p('ve'),
      c1 = p('costumbre'),
      a = p('afuera.')
    cam(() => {
      per('luis', 1330, 480, 1.08, { boca: hablan(s, c1 - 0.4), mira: -0.7, pose: T > v ? 'apuntaD' : 'cruz' })
      per('sam', 560, 490, 1.05, { boca: hablan(A + 0.3, s, 't'), cej: 1, mira: 0.7, pose: T < s ? 'dice' : 'abajo' })
      if (T < c1 - 0.4) globo(1120, 300, pp(s), T > v ? ['Ve con ese', 'otro grupo'] : ['Siempre lo', 'hicimos así'])
      else {
        con(
          () => {
            const k = sua(a - 0.4, 0.7)
            F(caja(-250, -150, 500, 300, 16), '#8a93b8')
            F(caja(-230, -130, 460, 260, 10), '#6a7398')
            letra('Siempre lo', 0, -34, 56, { c: '#1c2346' })
            letra('hicimos así', 0, 34, 56, { c: '#1c2346' })
            if (k > 0) {
              R(`M-40,-150L${-10},-60L-60,20L${10},150`, `rgba(20,16,40,${k})`, 10)
              R('M-10,-60L120,0L210,-30', `rgba(20,16,40,${k})`, 8)
            }
          },
          { x: 950, y: 500 + cae(c1 - 0.4, 700) + 0, s: 1.05, r: temb(a - 0.2, 0.04) },
        )
      }
    })
  },
  () => {
    const n = p('Nadie'),
      f = p('fuera.'),
      b = p('barrera')
    L.suave('#121434', '#2c2050', '#4a2a48', '255,190,120', 0.2)
    cam(() => {
      luz(1370, 620, 620, '255,190,110', 0.7)
      ;[
        ['teo', 1180],
        ['iris', 1400],
        ['noa', 1620],
      ].forEach(([n2, x]) => per(n2, x, 510, 0.95, { boca: 'r', mira: 0.2, pose: 'abajo' }))
      per('sam', 430, 500, 1.08, {
        boca: 't',
        cej: 1,
        mira: 0.7,
        pose: T > f ? 'pecho' : 'dice',
        luz: [1, '255,190,110', 0.35],
      })
      const k = ent(f - 0.7, 0.7)
      con(
        () => {
          F(caja(-14, -560, 28, 1000, 6), 'rgba(170,200,255,.35)')
          F(caja(-120, -560, 240, 1000, 6), 'rgba(170,200,255,.12)')
          R('M-80,-420L60,-540M-90,-250L90,-430', 'rgba(255,255,255,.35)', 8)
        },
        { x: 840, y: 600, a: k },
      )
      if (T > b) {
        for (let i = 0; i < 5; i++)
          con(
            () => {
              F(caja(-86, -38, 172, 76, 8), '#5b6390')
              letra(['Trámite', 'Horario', 'Formato', 'Costumbre', 'Regla'][i], 0, 2, 32, { w: 600 })
            },
            { x: 840, y: 920 - i * 92 + cae(b + i * 0.13, 500, i % 2 ? 0 : 'golpe'), r: (i % 2 ? 1 : -1) * 0.02 },
          )
      }
    })
  },
  () => {
    const s = p('ascensor.'),
      d = p('decisiones'),
      t2 = p('transcripción.'),
      f = p('fuera.')
    L.pasillo({ k: 0.7 })
    cam(() => {
      if (T < d - 0.3) {
        for (let i = 0; i < 7; i++)
          F(caja(900 + i * 130, 900 - i * 85, 1000, 90 + i * 85, 0), mez2('#5a4a80', i * 0.02))
        con(
          () => {
            F(caja(-150, -70, 300, 140, 20), '#c77a24')
            letra('Piso 2', 0, 3, 56)
          },
          { x: 1650, y: 270, s: pp(A + 0.3) },
        )
        per('diego', 520, 520, 1.05, { boca: 't', cej: 0.8, mira: 0.7, pose: 'abajo' })
        if (T > s - 0.3) {
          con(
            () => {
              F(caja(-85, -100, 170, 200, 16), '#33428a')
              R('M0,-80V80', '#aab2d0', 6)
              R('M-40,-10L-40,-50M-56,-34L-40,-52L-24,-34M40,10V50M24,34L40,52L56,34', '#ffd27a', 8)
            },
            { x: 800, y: 420, s: pp(s - 0.3) },
          )
          malo(880, 340, s, 1)
        }
      } else {
        per('luis', 430, 510, 1.05, { boca: 't', cej: 0.7, mira: 0.7, pose: 'piensa' })
        for (let j = 0; j < 3; j++) {
          const g = pp(d + j * 0.25)
          if (g > 0)
            con(
              () => {
                F(caja(-380, -62, 760, 124, 62), '#2a7a9c')
                F(circ(-310, 0, 42), '#fff')
                F('M-322,-20L-292,0L-322,20Z', '#2a7a9c')
                for (let i = 0; i < 22; i++) {
                  const h = 12 + 34 * Math.abs(sin(i * 1.7 + j + T * 4))
                  F(caja(-240 + i * 26, -h / 2, 12, h, 6), '#d8f0f8')
                }
              },
              { x: 1190, y: 390 + j * 160, s: g },
            )
        }
        if (T > t2 - 0.3)
          cartel(1190, 900, 1.25 * pp(t2 - 0.3), 'Sin texto para leer', {
            i: 'cruz',
            c1: '#a5344a',
            c2: '#6a1f38',
            ki: '#fff',
          })
      }
    })
  },
  () => {
    const e = p('Es', 1),
      v = p('verdad.')
    L.suave('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.35)
    cam(
      () => {
        F(caja(300, 300, 1320, 400, 10), '#6a3a2c')
        const m = lg(0, 300, 0, 700, '#ffcf82', '#e8845a')
        F(caja(300, 300, 1320, 400, 10), m)
        luz(960, 480, 560, '255,220,140', 0.5)
        letra('Escenario', 960, 360, 40, { c: '#7a3a2c', w: 600 })
        for (const x of [760, 960, 1160]) F(circ(x, 500 + sin(T * 3 + x) * 8, 34), '#a5344a')
        F('M620,700Q960,560 1300,700Z', '#a5344a')
        const V2 = caja(260, 640, 1400, 90, 6)
        F(V2, '#4a5378')
        F(caja(260, 634, 1400, 14, 6), '#8a93b8')
        const k = sua(e - 0.2, 1)
        const b = [lerp(70, 0, k), lerp(70, 120, k), lerp(70, 210, k)]
        ;[
          ['teo', 520, 430, 0.62],
          ['iris', 960, 545, 0.62],
          ['diego', 1400, 640, 0.62],
        ].forEach(([n, x, y0, s], i) => {
          const y = [600, 680, 752][i] - b[i]
          con(
            () => {
              F(caja(-130, 0, 260, b[i] + 4, 6), ['#c77a24', '#1f8a66', '#2a7a9c'][i])
            },
            { x, y: 1010 - b[i] + 0 },
          )
          const alt = i == 2 ? 724 : 718
          per(n, x, 1010 - b[i] - alt * s * [1.02, 0.88, 0.72][i], s * [1.02, 0.88, 0.72][i], {
            boca: k > 0.8 || i == 0 ? 'r' : 't',
            mira: 0,
            cej: i && k < 0.5 ? 1 : 0,
            pose: T > v ? 'altoD' : 'abajo',
          })
        })
        if (T < e) cartel(960, 960, 0.0001, '')
      },
      { d: 0.004 },
    )
  },
  () => {
    const l = p('lector'),
      im = p('imagen,'),
      n = p('no'),
      a = p('accesible'),
      r = p('resuelve.')
    L.aula({ k: 0.7 })
    cam(() => {
      const ok = T > a - 0.2
      per('lia', 400, 490, 1.08, {
        boca: T > r - 0.2 ? 'r' : ok ? 's' : 't',
        cej: ok ? 0 : 0.8,
        mira: 0.7,
        pose: T > r - 0.2 ? 'altoD' : 'dice',
      })
      per('sam', 1680, 510, 0.95, { boca: 's', mira: -0.7, pose: ok ? 'ofrece' : 'abajo' })
      laptop(1040, 900, 1.6, () => {
        F(caja(-232, -145, 464, 290, 0), ok ? '#e4f5ec' : '#f4eee2')
        if (!ok) {
          F(caja(-150, -110, 300, 200, 10), '#b9b2c6')
          F('M-140,80L-50,-30L20,40L70,-10L140,80Z', '#8a83a0')
          F(circ(80, -60, 24), '#d8d2e2')
          letra('Texto en imagen', 0, 118, 26, { w: 600, c: '#5a5270' })
        } else {
          letra('Tema 1', -190, -100, 40, { al: 'left', c: '#2a2350' })
          for (let i = 0; i < 4; i++) {
            const q = cl(T, a + i * 0.3, a + 0.3 + i * 0.3)
            F(caja(-190, -60 + i * 44, 380, 24, 8), '#c6d8cf')
            F(caja(-190, -60 + i * 44, 380 * q + 0.1, 24, 8), '#1f8a66')
          }
        }
      })
      if (T > l - 0.2)
        con(
          () => {
            F(circ(0, 0, 86), ok ? '#1f8a66' : '#8a2f4a')
            F('M-44,-18H-20L10,-44V44L-20,18H-44Z', '#fff')
            if (ok)
              for (let i = 0; i < 2; i++)
                con(() => R(`M26,${-18 - i * 14}A${24 + i * 18},${24 + i * 18} 0 0 1 26,${18 + i * 14}`, '#fff', 8), {
                  a: 0.5 + 0.5 * sin(T * 8 - i),
                })
            else {
              R('M28,-20L62,20M62,-20L28,20', '#fff', 9)
            }
          },
          { x: 640, y: 420, s: pp(l - 0.2) },
        )
      if (T > im && !ok) malo(1330, 450, im, 1)
      if (T > a)
        cartel(1040, 330, 1.15 * pp(a), 'Archivo accesible', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
    })
  },
  () => {
    const s = p('subtítulos'),
      e = p('estudia'),
      l = p('Lo')
    L.ciudad()
    cam(() => {
      osc(0.25)
      F(caja(-300, 260, W + 600, 900, 0), 'rgba(96,104,164,.95)')
      for (let i = 0; i < 4; i++) {
        const q = caja(120 + i * 460, 300, 390, 330, 40)
        F(q, lg(0, 300, 0, 630, '#5fa8e8', '#cfe9f6'))
        c.save()
        c.clip(q)
        for (let j = 0; j < 4; j++) {
          const x = (((j * 260 - T * 420) % 1040) + 1040) % 1040
          F(caja(120 + i * 460 - 200 + x * 0.8, 440 + (j % 2) * 50, 110, 260, 6), '#8fa9cf')
          F(caja(120 + i * 460 - 170 + x * 0.8, 470 + (j % 2) * 50, 26, 30, 3), '#e6f0fa')
        }
        c.restore()
        R(q, '#4a5290', 12)
      }
      per('lia', 420, 620 + sin(T * 9) * 3, 1, { boca: 's', mira: 0.7, pose: 'pecho' })
      per('teo', 1560, 620 + sin(T * 9 + 1) * 3, 1, { boca: 'r', mira: -0.7, pose: 'tel' })
      con(
        () => {
          F(caja(-340, -220, 680, 440, 30), '#0a0b14')
          F(caja(-318, -198, 636, 396, 18), lg(0, -198, 0, 198, '#3a5aa0', '#24346a'))
          ic('play', 0, -50, 1.8, '#fff', '#2c4688')
          if (T > s - 0.2) {
            F(caja(-290, 90, 580, 80, 14), '#000')
            const x = 'La clase empieza a las ocho'
            const n = Math.floor(x.length * (((T - s + 0.2) * 0.35) % 1.15))
            letra(x.slice(0, n), -265, 132, 42, { al: 'left', w: 600 })
          }
        },
        { x: 990, y: 660, s: pp(A + 0.1) },
      )
      if (T > p('ruido.') - 0.8 && T < l)
        for (let i = 0; i < 3; i++)
          con(() => ic('mega', 0, 0, 1, '#ffb03a'), {
            x: 1330 + i * 150,
            y: 330,
            r: sin(T * 14 + i) * 0.15,
            s: pp(p('ruido.') - 0.8 + i * 0.12),
          })
      if (T > l)
        cartel(990, 970, 1.25 * pp(l), 'Le sirve a todo el mundo', {
          i: 'grupo',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
    })
  },
  () => {
    const n = p('no'),
      o = p('obstáculo'),
      a = p('aprender.')
    L.cielo(0.35, false)
    cam(() => {
      F(caja(-300, 880, W + 600, 400, 0), lg(0, 880, 0, 1200, '#5a4a80', '#2c2450'))
      const k = sua(o + 0.5, 0.8),
        w = eio(cl(T, o + 1, a + 0.6))
      con(
        () => {
          F('M0,-260V120', '#fff')
          R('M0,120V-260', '#f0d9a8', 12)
          F('M6,-260L150,-215L6,-165Z', '#1f8a66')
        },
        { x: 1690, y: 760 },
      )
      letra('Aprender', 1690, 440, 46)
      con(
        () => {
          F('M-150,120L-120,-70L-30,-130L80,-110L150,-10L160,120Z', lg(0, -130, 0, 120, '#7a6a90', '#40365c'))
          letra('Barrera', 0, 30, 48)
        },
        { x: 1080 + k * 120, y: 760 + k * 520, r: k * 0.7, s: pp(A + 0.2) },
      )
      per('sam', lerp(420, 1340, w), 440, 0.95, {
        paso: w > 0 && w < 1,
        boca: w >= 1 ? 'r' : T < o ? 't' : 's',
        cej: T < o ? 0.6 : 0,
        mira: 0.7,
        pose: w >= 1 ? 'alto' : T < o ? 'piensa' : 'abajo',
      })
      if (T < o) {
        con(
          () => {
            F(caja(-140, -90, 280, 180, 18), '#fff6e2')
            letra('Nota gratis', 0, 2, 46, { c: '#2a2350' })
          },
          { x: 900, y: 400, s: pp(A + 0.5) },
        )
        if (T > n) rayon(760, 310, 1040, 490, n + 0.1)
      }
    })
  },
  () => {
    L.oficina()
    const q = p('¿cómo'),
      pr = p('Preguntar')
    cam(() => {
      per('iris', 560, 480, 1.08, { boca: hablan(q - 0.5, pr), mira: 0.7, pose: 'dice' })
      per('sam', 1370, 480, 1.08, { boca: T > pr - 0.6 ? 'r' : 's', mira: -0.7, pose: T > pr - 0.6 ? 'dice' : 'mesa' })
      mesa(870)
      if (T < pr - 0.5) globo(830, 310, pp(q), ['¿Cómo quieres', 'que te llame?'], { d: -1 })
      else globo(1130, 310, pp(pr - 0.5), 'Samay', {})
      if (T > pr) {
        reloj(960, 600, 0.95 * pp(pr + 0.2), (T - pr) * 6.28)
        letra('1 segundo', 960, 720, 0)
        cartel(960, 730, 0.95 * pp(pr + 0.6), 'Un segundo', {})
      }
    })
  },
  () => {
    const c1 = p('Corrige'),
      r = p('Reconocer'),
      d = p('disculpa')
    L.suave('#161a44', '#352a5e', '#6a3a56', '255,190,120', 0.4)
    cam(() => {
      per('sam', 430, 500, 1.1, { boca: T > r ? 'r' : 's', mira: 0.6, pose: T > r ? 'pecho' : 'abajo' })
      const k = sua(c1 + 0.4, 0.8),
        m = T < d - 1
      gafete(1130, 600, m ? 1.8 : 1.4, k < 0.5 ? 'Samuel' : 'Samay', {
        k: k < 0.5 ? '#8a7a92' : '#2a2350',
        at: Math.abs(k - 0.5) * 2,
        c: k < 0.5 ? '#6a7090' : '#1f8a66',
        fn: () => {
          if (k > 0 && k < 1) lapiz(lerp(-130, 130, k), 70)
        },
      })
      son('lapiz', c1 + 0.4)
      if (k >= 1) {
        listo(m ? 1420 : 1360, 440, c1 + 1.3)
        luz(1130, 620, 420, '255,210,130', 0.35)
      }
      if (T > r && m) corz(1130, 930, 0.0001)
      if (!m) {
        globo(1430, 330, pp(d - 0.8), 'Perdón, Samay', { d: -1 })
      }
    })
  },
  () => {
    const n = p('nombre'),
      d = p('detalles'),
      q = p('no.'),
      l = p('límites.')
    L.patio()
    cam(() => {
      per('teo', 500, 480, 1.08, { boca: hablan(A + 0.3, q), mira: 0.7, pose: T > q ? 'pecho' : 'dice' })
      per('sam', 1420, 480, 1.08, {
        boca: T > q ? 's' : T < d ? 'r' : 't',
        cej: T > d && T < q ? 0.7 : 0,
        mira: -0.7,
        pose: T > q - 0.3 ? 'para' : 'abajo',
      })
      if (T < d - 0.4) {
        globo(860, 330, 1.1 * pp(n - 0.4), '¿Cómo te llamas?', { d: -1 })
        listo(1110, 260, n + 0.4, 1)
      } else {
        globo(860, 330, 1.1 * pp(d - 0.4), '¿Y tu cuerpo? ¿Tu salud?', { d: -1, c: '#ffd9df' })
        if (T > q - 0.1) malo(1170, 260, q - 0.1, 1.2)
        if (T > l - 0.6) {
          con(() => F(caja(950, 1000 - 560 * ent(l - 0.6, 0.5), 16, 560, 8), '#ffd27a'))
          cartel(960, 960, 1.2 * pp(l - 0.3), 'Hasta aquí', { i: 'mano' })
        }
      }
    })
  },
  () => {
    L.aula()
    const s = p('sabe,'),
      a = p('apariencia.'),
      n = p('Nadie')
    cam(() => {
      const P = [
        ['sam', 330, 'lupa', 'Investiga', '#c77a24'],
        ['teo', 750, 'laptop', 'Diseña', '#2a7a9c'],
        ['iris', 1170, 'hoja', 'Escribe', '#a5344a'],
        ['noa', 1590, 'mic', 'Presenta', '#1f8a66'],
      ]
      P.forEach(([n2, x], i) =>
        per(n2, x, 560, 0.98, { boca: T > s ? 'r' : 's', mira: x < 960 ? 0.4 : -0.4, pose: 'mesa' }),
      )
      mesa(950)
      if (T < n)
        P.forEach(([n2, x, i, t2, k], j) => {
          const u = ent(A + 1 + j * 0.35, 0.7)
          ficha(lerp(960, x, u), lerp(200, 370, u), 0.72 * pp(A + 1 + j * 0.35), i, t2, { c: k, luz: 0.35, tt: 40 })
        })
      else {
        P.forEach(([n2, x], j) => {
          con(
            () => {
              F(caja(-130, -44, 260, 88, 14), '#6a7090')
              letra('Todo mi grupo', 0, 2, 32, { w: 600, c: '#1c1c30' })
            },
            {
              x,
              y: 380 + sua(n + 1.2 + j * 0.1, 0.7) * 500,
              s: pp(n + 0.1 + j * 0.08, j ? 0 : 'pop'),
              a: 1 - sua(n + 1.2 + j * 0.1, 0.6),
            },
          )
          if (T > n + 1.9)
            cartel(
              x,
              380,
              0.95 * pp(n + 1.9 + j * 0.08, j ? 0 : 'pop'),
              n2 == 'sam' ? 'Samay' : { teo: 'Teo', iris: 'Iris', noa: 'Noa' }[n2],
              { c1: P[j][4], c2: mez2(P[j][4], -0.35) },
            )
        })
      }
    })
  },
  () => {
    const s = p('supone'),
      m = p('Mejor'),
      I = [p('gusta?,'), p('hacer?,'), p('tienes?')]
    L.aula()
    cam(() => {
      per('teo', 400, 490, 1.05, {
        boca: hablan(s, m, hablan(m + 0.3, 99)),
        mira: 0.7,
        pose: T < m ? 'apuntaD' : 'dice',
      })
      per('sam', 1500, 490, 1.05, {
        boca: T < m ? 't' : 'r',
        cej: T < m ? 0.6 : 0,
        mira: -0.7,
        pose: T < m ? 'abajo' : 'pecho',
      })
      if (T < m - 0.2) {
        con(
          () => {
            F(caja(-210, -70, 420, 140, 24), '#a5344a')
            letra('Diseño', 0, 4, 66)
          },
          { x: 1500, y: lerp(-200, 330, ent(s - 0.2, 0.5)), r: -0.05 },
        )
        if (T > s + 0.8) con(() => ic('duda', 0, 0, 1.5, '#ffd27a'), { x: 1200, y: 400, s: pp(s + 0.8) })
      } else
        [
          ['corazon', '¿Qué te gusta?', '#a5344a'],
          ['libro', '¿Qué sabes hacer?', '#2a7a9c'],
          ['reloj', '¿Qué tiempo tienes?', '#1f8a66'],
        ].forEach(([i, t2, k], j) => {
          const g = pp(I[j] - 0.5)
          if (g > 0)
            con(
              () => {
                F(caja(-290, -58, 580, 116, 58), k)
                ic(i, -225, 0, 0.75, '#ffe9c0', k)
                letra(t2, -165, 3, 38, { al: 'left' })
              },
              { x: 950, y: 380 + j * 145, s: g },
            )
        })
    })
  },
  () => {
    const c0 = p('comunidad.'),
      u = p('Una', 0),
      n = p('no')
    L.suave('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.35)
    cam(() => {
      const v = p('persona'),
        k = sua(v - 0.5, 0.8)
      if (k < 1)
        con(
          () => {
            for (let i = 0; i < 13; i++)
              silueta(960 + (i - 6) * 150, 520 + (i % 2) * 60, 0.62, { k: ['#4a5a9a', '#7a4a8a', '#3a7a7a'][i % 3] })
          },
          { a: 0.75 * (1 - k) },
        )
      per('sam', 960, 560, lerp(0.95, 1.12, k), {
        boca: k > 0.5 ? hablan(v, 99) : 't',
        cej: 0.6 * (1 - k),
        pose: k > 0.5 ? 'pecho' : 'abajo',
      })
      if (k < 0.5) {
        con(
          () => {
            F(caja(-330, -65, 660, 130, 24), '#4a4468')
            letra('Habla por todos', 0, 3, 60)
          },
          { x: 960, y: 330, s: pp(c0 - 0.7) },
        )
        if (T > c0) rayon(640, 300, 1280, 360, c0 + 0.1)
      } else {
        luz(960, 600, 560, '255,200,130', 0.4)
        globo(1330, 370, 1.15 * pp(v), 'Esta es la mía', { d: -1 })
      }
    })
  },
  () => {
    const m = p('mejora.')
    L.suave('#161a44', '#33305e', '#6a4056', '255,190,120', 0.35)
    cam(() => {
      const P = [
        ['sam', 200, '#c77a24'],
        ['teo', 520, '#2a7a9c'],
        ['iris', 1400, '#a5344a'],
        ['noa', 1720, '#1f8a66'],
      ]
      P.forEach(([n, x, k], j) => {
        per(n, x, 590, 0.9, { boca: 'h', mira: x < 960 ? 0.7 : -0.7, pose: x < 960 ? 'dice' : 'diceI' })
        const a = A + 0.4 + j * 0.45,
          u = sua(a + 0.2, 0.8)
        con(
          () => {
            F('M-60,-60H-18A18,18 0 1 1 18,-60H60V-18A18,18 0 1 0 60,18V60H-60Z', k)
            mancha(new Path2D('M-60,-60H60V60H-60Z'), 0.3)
          },
          {
            x: lerp(x, 900 + (j % 2) * 120, u),
            y: lerp(400, 480 + (j >> 1) * 120, u),
            r: (1 - u) * (j - 1.5) * 0.8,
            s: pp(a) * 1.0,
          },
        )
        if (u >= 1) son('clic', a + 1)
      })
      if (T > m) {
        luz(960, 540, 480, '255,220,140', 0.7)
        chispa(960, 540, m, 30)
        cartel(960, 790, 1.25 * pp(m), 'Mejor trabajo', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    const i0 = p('interrumpen'),
      d = p('devuelven'),
      o = p('otra'),
      re = p('recuerdan'),
      pr = p('primero.')
    L.oficina()
    cam(() => {
      const A2 = T > o
      per('lia', 430, 480, 1.05, {
        boca: T < i0 ? 'h' : T < d ? 't' : T < o ? 'h' : T > pr - 0.4 ? 'r' : 's',
        cej: T > i0 && T < d ? 0.8 : 0,
        mira: 0.7,
        pose: T > pr - 0.4 ? 'pecho' : 'dice',
      })
      per('teo', 1490, 480, 1.05, {
        boca: T > i0 && T < d ? 'h' : T > o && T < re ? 'h' : 's',
        mira: -0.7,
        pose: (T > i0 && T < d) || (T > o && T < re) ? 'dice' : 'mesa',
      })
      per('sam', 960, 460, 1, {
        boca: hablan(d - 0.3, o - 0.1, hablan(re, pr + 0.3)),
        mira: A2 ? -0.5 : -0.6,
        pose: T > d - 0.3 ? 'ofrece' : 'mesa',
      })
      mesa(880)
      if (T < d) globo(690, 310, pp(A + 0.2), 'Mi idea es…', { d: -1 })
      if (T > i0 && T < d) globo(1240, 310, pp(i0), '¡No, mejor…!', { c: '#ffd9df' })
      if (T > d - 0.1 && T < o)
        cartel(960, 980, 1.2 * pp(d), 'Es su turno', { i: 'mano', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      if (A2) {
        const u = eio(cl(T, re, re + 0.8)),
          x0 = 1490,
          x1 = 430
        con(() => bomb(0, 0, 62, 1, () => {}), { x: lerp(x0, x1, u), y: 270 - sin(u * PI) * 50, s: pp(o) })
        if (T > pr - 0.3)
          cartel(430, 980, 1.15 * pp(pr - 0.3), 'La idea fue suya', {
            i: 'corazon',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      }
    })
  },
  () => {
    L.aula({ k: 0.7 })
    const b = p('broma'),
      d = p('deja')
    osc(0.2)
    cam(() => {
      per('noa', 250, 500, 0.95, { boca: 'r', mira: 0.5, pose: 'mesa' })
      per('luis', 500, 500, 0.95, { boca: 'r', mira: -0.5, pose: 'piensa' })
      const k = sua(d, 1.2)
      per('sam', lerp(1180, 1430, k), 490, 1.08, {
        boca: 't',
        cej: 1,
        ojos: T > d ? 'c' : 0,
        mira: -0.6,
        pose: 'pecho',
        sil: 0.35 * k,
      })
      mesa(900)
      for (let i = 0; i < 4; i++)
        con(() => risa(0, 0, 0.42 + 0.05 * i, ['#c8506a', '#2f7a5c', '#d8803a', '#6a4a9f'][i]), {
          x: 300 + i * 120 + sin(T * 2 + i) * 8,
          y: 340 - (i % 2) * 50,
          s: pp(A + 0.5 + i * 0.2),
        })
      if (T > b) {
        burbuja(lerp(650, 900, ent(b, 0.6)), 440, 1.15 * pp(b), 'Era una broma…', {})
        for (let i = 0; i < 3; i++) {
          const u = ((T - b) * 0.7 + i / 3) % 1
          con(() => R('M0,0L-46,22L-12,30L-60,62', '#ff6b7d', 11), { x: lerp(930, 1160, u), y: 520 + i * 50, a: 1 - u })
        }
      }
    })
  },
  () => {
    const b = p('broma'),
      e = p('efecto.'),
      pi = p('pide'),
      z = p('para.')
    L.patio({ k: 0.75 })
    cam(() => {
      const ok = T > z - 0.2
      per('vale', 430, 480, 1.05, { boca: ok ? 's' : T < e ? 'r' : 's', mira: 0.7, pose: ok ? 'pecho' : 'dice' })
      per('sam', 1460, 480, 1.08, {
        boca: T > pi ? (ok ? 's' : 'h') : 't',
        cej: ok ? 0 : 0.9,
        mira: -0.7,
        pose: T > pi - 0.3 ? 'para' : 'pecho',
      })
      if (T < pi - 0.3) {
        globo(800, 330, 1.1 * pp(b - 0.5), '¡Era broma!', { d: -1, c: '#ffd9df' })
        if (T > e - 0.9)
          con(
            () => {
              F('M0,-90L26,-34L88,-28L42,14L56,76L0,44L-56,76L-42,14L-88,-28L-26,-34Z', '#e8435e')
              ic('corazon', 0, 0, 0.5, '#fff')
            },
            { x: 1180, y: 560, s: 1.3 * pp(e - 0.9, 'golpe'), r: sin(T * 2) * 0.06 },
          )
      } else {
        globo(1150, 330, 1.1 * pp(pi - 0.3), 'Paren, por favor')
        if (ok)
          con(
            () => {
              const q = []
              for (let i = 0; i < 8; i++) {
                const a = PI / 8 + (i * PI) / 4
                q.push(`${Math.cos(a) * 140},${sin(a) * 140}`)
              }
              F('M' + q.join('L') + 'Z', '#d63a58')
              R('M' + q.join('L') + 'Z', '#fff', 9)
              letra('Se para', 0, 4, 56)
            },
            { x: 950, y: 680, s: pp(z - 0.2, 'golpe') },
          )
      }
    })
  },
  () => {
    L.aula()
    const e = p('ese'),
      v = p('volvamos'),
      n = p('No'),
      h = p('puerta')
    cam(() => {
      per('sam', 480, 460, 1.12, { boca: hablan(e, n), mira: 0.7, pose: 'dice' })
      per('noa', 1590, 500, 1, { boca: T > h ? 's' : 't', cej: 0.5, mira: -0.7, pose: 'mesa' })
      if (T > p('Hablar') - 0.2) puerta(1040, 890, sua(h - 0.2, 0.8) * 0.85, { w: 230, h: 440, t: 'Cambio' })
      mesa(890)
      if (T < n) globo(800, 300, pp(e), T > v ? ['Volvamos', 'al tema'] : ['Ese comentario', 'molesta'], { d: -1 })
      else if (T < p('Hablar') - 0.2) {
        cartel(1060, 340, 1.1 * pp(n - 0.1), 'La conducta', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
        cartel(1060, 450, 1.1 * pp(p('ataca')), 'La persona', { c1: '#6a3a58', c2: '#42243e' })
        rayon(950, 450, 1170, 450, p('nadie.'))
      }
    })
  },
  () => {
    const i0 = p('interrumpieron'),
      a = p('acceso.'),
      q = p('cambiar,'),
      v = p('comprobar.')
    L.oficina()
    cam(() => {
      per('sam', 400, 480, 1.06, { boca: hablan(A + 0.5, a + 0.3), mira: 0.7, pose: 'dice' })
      mesa(890)
      ;[
        ['globo', 'Me interrumpieron 3 veces', i0 - 0.5, 'Turnos para hablar', q],
        ['casa', 'El lugar no tiene acceso', a - 1, 'Cambiar de lugar', q + 0.5],
      ].forEach(([i, t2, b, t3, d], j) => {
        const g = pp(b),
          f = ent(d - 0.2, 0.4)
        if (g > 0)
          con(
            () => {
              const k = mez('#7a3050', '#1f8a66', f)
              F(caja(-460, -84, 920, 168, 30), k)
              ic(f > 0.5 ? 'check' : i, -385, 0, 1, '#ffe9c0', k)
              letra(f > 0.5 ? t3 : t2, -305, 4, 50, { al: 'left' })
            },
            { x: 1230, y: 430 + j * 210, s: g * (1 + 0.05 * sin(cl(T, d, d + 0.4) * PI)) },
          )
        son('clic', d)
      })
      if (T > v - 0.4) cartel(1230, 960, 1.15 * pp(v - 0.4), 'Se puede comprobar', { i: 'lupa' })
    })
  },
  () => {
    L.biblio()
    const u = p('Un')
    cam(() => {
      per('sam', 380, 500, 1.08, { boca: 's', mira: 0.7, pose: 'apuntaD' })
      hoja(1080, 620, 1.45, {
        t: 'Registro',
        tt: 40,
        n: 0,
        w: 470,
        h: 430,
        fn: () => {
          ;[
            ['hoja', 'El gafete vino mal', p('pasó,')],
            ['calend', '4 de abril, 9:00', p('cuándo,')],
            ['cruz', 'Formulario cerrado', p('barrera')],
          ].forEach(([i, z, a], j) => {
            const k = pp(a, 'lapiz')
            if (k > 0)
              con(
                () => {
                  F(circ(0, 0, 32), '#33428a')
                  ic(i, 0, 0, 0.44, '#ffe2b0', '#33428a')
                  letra(z, 54, 2, 34, { al: 'left', w: 600, c: '#2a2350' })
                },
                { x: -184, y: -76 + j * 94, s: k },
              )
          })
        },
      })
      if (T > u) {
        const k = ent(p('pedir') - 0.4, 0.8)
        ic('mega', lerp(1500, 1620, k), 470, 0, '#fff')
        cartel(1620, 560, 0.95 * pp(p('ajuste.') - 0.6), 'Ajuste', {
          i: 'recarga',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
        R(`M1440,560H${lerp(1440, 1500, k)}`, '#ffd27a', 12)
      }
    })
  },
  () => {
    L.patio()
    const a = p('ayudar,'),
      n = p('no'),
      e = p('Esa')
    cam(() => {
      per('lia', 360, 490, 1, { boca: hablan(A + 0.4, n), mira: 0.7, pose: 'dice' })
      per('teo', 1620, 490, 1, { boca: 's', mira: -0.7, pose: T > n ? 'pecho' : 'abajo' })
      per('sam', 960, 480, 1.1, { boca: T > e ? 'r' : 's', mira: -0.4, pose: T > n ? 'pecho' : 'abajo' })
      if (T < n) globo(640, 310, pp(A + 0.8), '¿Te ayudo?', { d: -1 })
      if (T > n) {
        con(
          () => {
            F(caja(-130, -170, 260, 340, 16), lg(0, -170, 0, 170, '#7a4ac0', '#4a2a78'))
            F(caja(-112, -170, 10, 340, 0), 'rgba(255,255,255,.2)')
            ic('corazon', 10, -50, 1, '#ffd27a')
            letra('Mi vida', 10, 50, 42)
          },
          { x: 960, y: 790, s: 0.75 * pp(n) },
        )
        cand(1040, 960, 0.27 * pp(n + 0.5), T > e ? 1 - sua(p('quiere.') - 0.4, 0.4) : sua(n + 0.9, 0.3))
        if (T > e) llave(1180, 840, 0.85 * pp(e + 0.4), 1.57 + sin(T * 3) * 0.06)
      }
    })
  },
  () => {
    L.oficina()
    const it = [
        ['grupo', 'Compañía', p('acompañamiento,'), '#c77a24'],
        ['corazon', 'Bienestar', p('bienestar'), '#a5344a'],
        ['libro', 'Académico', p('académico.'), '#2a7a9c'],
      ],
      q = p('preguntar'),
      c1 = p('calma.')
    cam(() => {
      const n = T > c1 - 1 ? 1 : -1
      it.forEach(([i, t2, a, k], j) =>
        ficha(600 + j * 360, 480, 1.02 * pp(a), i, t2, { c: k, sel: n == j, luz: n == j ? 0.9 : 0.25, tt: 34 }),
      )
      per('sam', 300, 780, 0.9, { boca: hablan(q, c1 - 1), mira: 0.7, pose: T > c1 - 1 ? 'apuntaD' : 'piensa' })
      per('rosa', 1660, 770, 0.9, { boca: hablan(A, q), mira: -0.7, pose: 'diceI' })
      if (T > q && T < c1 - 1) globo(560, 760, 0.9 * pp(q), '¿Qué cubre?', { d: -1 })
      if (n > 0) listo(1100, 340, c1 - 0.6, 0.8)
    })
  },
  () => {
    const e = p('escucha'),
      c0 = p('corrige'),
      r = p('repita.'),
      d = p('demuestra')
    L.cafe()
    cam(() => {
      ;['vale', 'teo', 'noa'].forEach((n, i) =>
        per(n, [300, 620, 1620][i], 500, 0.98, {
          boca: T > d ? 'r' : 's',
          mira: i < 2 ? 0.6 : -0.6,
          pose: T > d ? 'pecho' : 'mesa',
          b: 0,
        }),
      )
      const I = [
        ['globo', 'Escuchar', e, '#2a7a9c'],
        ['lapiz', 'Corregir', c0, '#c77a24'],
        ['recarga', 'No repetir', r - 0.5, '#7a4aa0'],
      ]
      if (T < d - 1)
        I.forEach(([i, t2, a, k], j) => {
          const g = pp(a - 0.2)
          if (g > 0)
            con(
              () => {
                F(caja(-270, -62, 540, 124, 28), k)
                if (i == 'lapiz') lapiz(-215, 30, 0.6)
                else ic(i, -200, 0, 0.85, '#ffe9c0', k)
                letra(t2, -125, 3, 46, { al: 'left' })
              },
              { x: 1120, y: 420 + j * 155, s: g },
            )
        })
      else {
        const g = pp(d - 1)
        con(
          () => {
            for (let i = 0; i < 4; i++)
              F(
                caja(-300 + i * 160, 40 - i * 50, 150, 160 + i * 50, 10),
                ['#7a4aa0', '#2a7a9c', '#c77a24', '#1f8a66'][i],
              )
          },
          { x: 1120, y: 700, s: g },
        )
        corz(1120 + 240, 560 - 70, 0.6 * pp(d, 'nota'))
        cartel(1120, 340, 1.2 * pp(d), 'Con hechos', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    const f = p('falta'),
      s = p('escaleras,'),
      r = p('rampa.'),
      k = sua(r - 0.7, 1)
    L.patio()
    cam(() => {
      F(caja(1180, 560, 900, 500, 0), lg(0, 560, 0, 1060, '#d8b48c', '#8a5a68'))
      F(caja(1180, 548, 900, 18, 0), '#f0d0a0')
      puerta(1500, 560, 0.8, { w: 180, h: 300 })
      if (k < 1)
        con(
          () => {
            for (let i = 0; i < 5; i++) {
              const x = 880 + i * 60,
                y = 970 - i * 82
              F(caja(x, y, 1181 - x, 600, 0), i % 2 ? '#b8937a' : '#a07c68')
              F(caja(x, y, 1181 - x, 12, 0), '#e8c8a0')
            }
          },
          { a: 1 - k * 0.75 },
        )
      if (k > 0)
        con(() => {
          const x0 = lerp(1180, 460, k)
          F(`M${x0},1010L1180,560V1100H${x0}Z`, lg(0, 560, 0, 1060, '#6ee7b7', '#1f7a5c'))
          R(`M${x0 + 10},930L1180,480`, '#fff6e2', 10)
          for (let i = 0; i < 5; i++) {
            const u = i / 4
            R(`M${lerp(x0 + 10, 1180, u)},${lerp(930, 480, u)}v82`, '#fff6e2', 8)
          }
        }, {})
      const q = sua(r + 0.2, 1.5),
        dx = lerp(330, 850, q),
        dz = lerp(0.8, 0.62, q),
        dy = (dx > 460 ? 1010 - (dx - 460) * 0.625 : 1010 + (460 - dx) * 0.3) - 716 * dz
      per('sam', 150, 480, 0.9, { boca: 's', mira: 0.6, pose: T > f ? 'piensa' : 'abajo' })
      per('diego', dx, dy, dz, {
        boca: k > 0.8 ? 'r' : 't',
        cej: k < 0.5 ? 0.8 : 0,
        mira: 0.7,
        pose: k > 0.8 ? 'altoD' : 'abajo',
      })
      if (T < s) ic('duda', 470, 330, 1.4 * pp(f), '#ffd27a')
      if (T > r) chispa(850, 430, r + 1.2, 20)
    })
  },
  () =>
    repaso(
      'sam',
      [
        ['duda', 'Pregunta', p('Pregunta,')],
        ['lapiz2', 'Corrige', p('corrige')],
        ['casa', 'Quita barreras', p('quita')],
      ].map((x) => (x[0] == 'lapiz2' ? ['recarga', x[1], x[2]] : x)),
    ),
  () => {
    const e = p('Es'),
      a = p('aprender')
    L.cielo(sua(A + 0.3, 3))
    cam(() => {
      const P = [
        ['lia', 200],
        ['mateo', 500],
        ['sam', 810],
        ['diego', 1110],
        ['killa', 1410],
        ['iris', 1710],
      ]
      P.forEach(([n, x], i) =>
        per(n, x, 520, 0.82, {
          boca: 'r',
          mira: x < 960 ? 0.4 : -0.4,
          som: 0.3,
          pose: T > a ? (i % 2 ? 'altoD' : 'abajo') : 'abajo',
        }),
      )
      P.forEach(([n, x], i) => {
        const g = pp(p('Es', 1) + i * 0.15, i < 4 ? 'nota' : 0)
        if (g > 0) {
          const y = 360 - sin((i / 5) * PI) * 90
          luz(
            x,
            y,
            130,
            ['255,190,110', '255,220,120', '255,130,170', '110,230,170', '130,210,255', '255,170,110'][i],
            0.8 * g,
          )
          F(circ(x, y, 26 * g), ['#e39a27', '#ffd257', '#e85a9a', '#3fd092', '#4ab8e8', '#f08a4a'][i])
          if (i) {
            const k = ent(p('Es', 1) + i * 0.15, 0.3),
              x0 = P[i - 1][1],
              y0 = 360 - sin(((i - 1) / 5) * PI) * 90
            R(`M${x0},${y0}L${lerp(x0, x, k)},${lerp(y0, y, k)}`, 'rgba(255,246,226,.8)', 5)
          }
        }
      })
    })
  },
]
