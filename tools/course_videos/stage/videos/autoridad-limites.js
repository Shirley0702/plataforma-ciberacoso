{
  const rubrica = (x, y, s, a, o = {}) =>
    hoja(x, y, s, {
      t: o.t || 'Rúbrica',
      n: 0,
      w: 400,
      h: 460,
      r: o.r || 0,
      fn: () => {
        ;(o.f || ['Contenido', 'Fuentes', 'Redacción']).forEach((t2, i) => {
          letra(t2, -166, -100 + i * 96, 32, { al: 'left', w: 600, c: '#2a2350' })
          for (let j = 0; j < 4; j++)
            F(
              circ(-150 + j * 46, -58 + i * 96, 15),
              j < [4, 3, 2][i] * cl(T, a + i * 0.3, a + i * 0.3 + 0.4) ? '#e8a24a' : '#cdbfae',
            )
        })
      },
    })
  V['autoridad-limites'] = [
    () => {
      L.pasillo({ sin: [3] })
      const e = p('Entregó'),
        f = p('funciona'),
        m = p('mejorar.')
      cam(() => {
        const k = sua(A + 0.4, 2.4)
        puerta(1300, 850, sua(p('importante'), 1) * 0.7, { t: 'Tutoría', w: 260, h: 480 })
        per('ana', lerp(330, 840, k), 490, 1.05, {
          paso: k < 1,
          boca: 's',
          cej: 0.7 * (1 - sua(f, 0.5)),
          mira: 0.7,
          pose: T > e ? 'tel' : 'abajo',
        })
        if (T > e - 0.2) hoja(lerp(330, 840, k), 760, 0.42 * pp(e - 0.2), { t: 'Proyecto', tt: 52, n: 5, gr: 14 })
        if (T > f) ficha(360, 420, 0.72 * pp(f), 'check', 'Funciona', { c: '#1f8a66', luz: 0.3, lz: '100,230,170' })
        if (T > m - 0.5) ficha(360, 680, 0.72 * pp(m - 0.5), 'recarga', 'Mejorar', { c: '#c77a24', luz: 0.3 })
      })
    },
    () => {
      L.oficina()
      const e = p('escucha'),
        x2 = p('exigente,'),
        t2 = p('trabajo.')
      cam(() => {
        per('ana', 480, 480, 1.05, {
          boca: hablan(p('decisiones'), x2),
          mira: 0.7,
          pose: T > p('decisiones') ? 'dice' : 'mesa',
        })
        per('profe', 1440, 470, 1.12, {
          boca: hablan(A + 0.4, p('decisiones')),
          mira: -0.7,
          inc: T > e && T < x2 ? -0.05 : 0,
          pose: T > e && T < x2 ? 'piensa' : 'mesa',
        })
        mesa(870)
        if (T < e) globo(1190, 300, pp(A + 0.6), '¿Por qué así?')
        else if (T < x2) globo(760, 310, pp(e), '', { w: 220, h: 120, d: -1, fn: () => puntos() })
        hoja(960, 790, 0.62, { t: 'Proyecto', tt: 50, n: 6, gr: 12, g: 1 })
        if (T > t2 - 0.4) {
          luz(960, 760, 330, '255,220,140', 0.7)
          for (const q of [-1, 1]) R(`M${960 + q * 340},640Q${960 + q * 240},620 ${960 + q * 150},700`, '#ffd27a', 9)
        }
      })
    },
    () => {
      L.oficina()
      const e = p('ejemplo'),
        q = p('preguntas.'),
        s = p('explicar.')
      cam(() => {
        per('profe', 1530, 470, 1.1, { boca: hablan(A, q), mira: -0.7, pose: 'apuntaI' })
        per('ana', 330, 490, 1.02, { boca: hablan(q - 0.6, q + 0.8), mira: 0.7, pose: T > q - 0.6 ? 'altoD' : 'mesa' })
        mesa(890)
        rubrica(lerp(960, 800, sua(e - 0.3, 0.6)), 560, 1.02, A + 0.6)
        if (T > e - 0.3) hoja(1160, 590, 0.78 * pp(e - 0.3), { t: 'Ejemplo', tt: 40, n: 6, r: 0.06 })
        if (T > e) listo(1290, 410, e + 0.4, 0.8)
        if (T > q - 0.4 && T < s - 0.6) ic('duda', 470, 320 + sin(T * 3) * 8, 1.2 * pp(q - 0.4), '#ffd27a')
        if (T > s - 0.6) bomb(470, 340, 74, 1, () => ic('check', 0, 0, 0.8, '#8a3a2c'), { s: pp(s - 0.6, 'luz') })
      })
    },
    () => {
      L.pasillo()
      const t2 = p('tres'),
        n = p('No'),
        s = p('sabe'),
        r = p('respeto.')
      cam(() => {
        const k = sua(A, 3)
        per('ana', lerp(1400, 1180, k), 490, 1.08, {
          paso: k < 1,
          boca: T > s ? 'r' : 's',
          mira: -0.5,
          pose: T > r - 0.5 ? 'pecho' : 'tel',
        })
        hoja(620, 600, 1.2, {
          t: 'Cambios',
          tt: 42,
          n: 0,
          w: 400,
          h: 440,
          r: -0.04,
          fn: () => {
            ;['Ordenar ideas', 'Citar fuentes', 'Conclusión'].forEach((z, i) => {
              const a = t2 - 0.2 + i * 0.42,
                k = pp(a, 'lapiz')
              if (k > 0)
                con(
                  () => {
                    F(circ(0, 0, 24), '#c77a24')
                    letra(String(i + 1), 0, 2, 30)
                    letra(z, 44, 2, 36, { al: 'left', w: 600, c: '#2a2350' })
                    if (T > s + i * 0.2) ic('check', 300, 0, 0.6, '#1f8a66')
                  },
                  { x: -150, y: -80 + i * 88, s: k },
                )
            })
          },
        })
        if (T > r - 0.3) escd(1520, 470, 0.62 * pp(r - 0.3), { i: 'corazon', c: '#c77a24', lz: '255,200,120' })
      })
    },
    () => {
      L.aula({ k: 0.7 })
      const c1 = p('cambia.'),
        e = p('error'),
        h = p('hablar'),
        n = p('no')
      osc(0.25 * sua(c1, 0.6))
      cam(() => {
        for (const [n2, x] of [
          ['teo', 230],
          ['noa', 1700],
        ])
          per(n2, x, 560, 0.82, { boca: 't', mira: x < 960 ? 0.5 : -0.5, pose: 'mesa' })
        per('profe', 1290, 450, 1.15, {
          boca: hablan(e - 0.6, 99),
          cej: 0,
          mira: -0.7,
          pose: T > e - 0.8 ? 'apuntaI' : 'abajo',
        })
        per('ana', 620, 540, 1.05, { boca: 't', cej: 1, mira: 0.5, pose: 'mesa' })
        mesa(920)
        const k = sua(h, 0.8)
        hoja(870, 360, 0.5, { t: 'Proyecto', tt: 52, n: 4, gr: 14, a: 1 - k * 0.75 })
        if (T > e) rayon(800, 400, 940, 400, e, 0.3)
        con(
          () => {
            const x = lerp(870, 620, k),
              y = lerp(370, 550, k)
            R(circ(x, y, lerp(120, 190, k)), '#ff6b7d', 12)
            for (let i = 0; i < 4; i++)
              con(() => R(`M0,-${lerp(100, 165, k)}v-50`, '#ff6b7d', 12), { x, y, r: (i * PI) / 2 })
          },
          { a: cl(T, e - 0.2, e) },
        )
        if (T > n)
          cartel(960, 985, 1.05 * pp(n), 'De ella, no del proyecto', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
      })
    },
    () => {
      const x2 = p('expone'),
        y = p('enseña:'),
        h = p('humilla.')
      L.noche('#17112e', '#3a1840', '#6a1f38', '255,80,100', 0.4)
      cam(
        () => {
          foco(960, ent(x2 - 0.2, 0.4), '255,170,170', 980)
          for (let i = 0; i < 9; i++) {
            const x = 120 + i * 210
            if (Math.abs(x - 960) < 160) continue
            con(() => risa(0, 0, 0.6, ['#6a4a8f', '#3a5a9a', '#8a3a5a'][i % 3], 0.85), {
              x,
              y:
                cae(A + 0.3 + i * 0.09, 700, i % 3 ? 0 : 'golpe') * (T < A + 1.4 + i * 0.09 ? 1 : 0) +
                870 +
                (i % 2) * 60,
            })
          }
          per('ana', 960, 520, 1.12, {
            boca: 't',
            cej: 1,
            ojos: T > x2 ? 'c' : 0,
            inc: 0.05,
            pose: T > x2 ? 'cabeza' : 'pecho',
          })
          per('profe', 1530, lerp(470, 430, ent(x2 - 0.6)), lerp(1.05, 1.25, ent(x2 - 0.6)), {
            boca: 'r',
            mira: -0.8,
            pose: 'apuntaI',
            som: 0.6,
            luz: [-1, '255,110,120', 0.6],
          })
          if (T > y - 0.6) {
            cartel(440, 360, 1.2 * pp(y - 0.6), 'Enseñar', { i: 'libro' })
            rayon(310, 360, 570, 360, y)
          }
          if (T > h) cartel(440, 480, 1.35 * pp(h, 'golpe'), 'Humillar', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
        },
        { x: 960 + temb(h, 8) },
      )
    },
    () => {
      L.cuarto()
      const q = p('¿Estará'),
        d = p('decide'),
        n = p('normal')
      cam(() => {
        if (T > n) luz(620, 640, 620, '255,200,130', 0.45)
        per('ana', 620, 510, 1.12, {
          boca: T > n ? 's' : 't',
          cej: T > n ? 0.4 : 1,
          mira: 0.3,
          pose: T > q && T < n ? 'cabeza' : 'piensa',
        })
        if (T > q && T < d - 0.4)
          for (let i = 0; i < 5; i++)
            con(() => ic('duda', 0, 0, 1.1 - i * 0.08, ['#ffd27a', '#ff9aa8', '#c4b5fd', '#7dd3fc', '#6ee7b7'][i]), {
              x: 300 + i * 165 + (i > 1 ? 120 : 0),
              y: 340 + (i % 2) * 80 + sin(T * 2 + i) * 12,
              s: pp(q + i * 0.16, i < 3 ? 'pop' : 0),
            })
        if (T > d - 0.4) {
          const k = pp(d - 0.4),
            a = sin(T * 1.4) * 0.12 + 0.22 * sua(d, 0.8)
          con(
            () => {
              F('M-60,300H60L20,240V-160H-20V240Z', '#8f5a3c')
              F(caja(-120, 296, 240, 26, 10), '#6b3d34')
              con(
                () => {
                  F(caja(-280, -10, 560, 20, 10), '#e8b34a')
                  for (const g of [-1, 1])
                    con(
                      () => {
                        R('M0,0L-60,130M0,0L60,130', '#d9b070', 5)
                        F('M-90,130H90Q70,180 0,180Q-70,180 -90,130Z', '#e8b34a')
                        if (g < 0) {
                          F(caja(-46, 50, 92, 84, 8), '#fff6e2')
                          letra('Nota', 0, 92, 34, { c: '#a5344a' })
                        } else {
                          per('ana', 0, 70, 0.36, { id: 'mini', pie: 0, boca: 't', cej: 1 })
                        }
                      },
                      { x: g * 270, y: 0, r: -a },
                    )
                },
                { y: -160, r: -a },
              )
            },
            { x: 1360, y: 680, s: 1.05 * k },
          )
        }
        if (T > n) {
          cartel(620, 980, 1.1 * pp(n), 'Es normal sentirse así', {
            i: 'corazon',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        }
      })
    },
    () => {
      const u = p('una'),
        o = p('otra,'),
        b = p('burla'),
        m = p('miedo.')
      L.noche('#141438', '#2c2450', '#40284e', '255,190,120', 0.2)
      cam(() => {
        const k = ent(A + 0.5, 0.6),
          k2 = ent(A + 1.1, 0.6)
        const cuad = (x, q, c1, c2, fn) =>
          con(
            () => {
              const z = caja(-400, -300, 800, 640, 26)
              somb(() => F(z, '#000'))
              F(z, lg(0, -300, 0, 340, c1, c2))
              mancha(z, 0.5)
              c.save()
              c.clip(z)
              fn()
              c.restore()
              R(z, 'rgba(255,255,255,.25)', 5)
            },
            { x, y: 600 + (1 - q) * 200, a: q },
          )
        cuad(500, k, '#c77a34', '#7a3a3a', () => {
          luz(0, -200, 500, '255,210,130', 0.6)
          per('profe', 220, -60, 0.78, { boca: 's', mira: -0.7, pose: 'mesa', id: 'p1' })
          per('ana', -220, -50, 0.75, { boca: 'r', mira: 0.7, pose: 'dice', id: 'a1' })
          F(caja(-400, 240, 800, 200, 0), '#6b3d34')
        })
        cuad(1420, k2, '#3a2050', '#1c1434', () => {
          per('profe', 200, -80, 0.86, { boca: 'r', mira: -0.7, pose: 'apuntaI', id: 'p2', som: 0.8 })
          per('ana', -220, 0, 0.75, { boca: 't', cej: 1, pose: 'cabeza', id: 'a2', som: 0.7 })
          if (T > b) risa(-40, -200, 0.6 * pp(b), '#8a3a5a')
        })
        ;[
          ['criterio,', 'hoja'],
          ['escucha', 'globo'],
          ['respeto.', 'corazon'],
        ].forEach(([w2, i], j) => {
          const g = pp(p(w2))
          if (g > 0)
            con(
              () => {
                F(circ(0, 0, 58), '#1f8a66')
                ic(i, 0, 0, 0.75, '#fff', '#1f8a66')
              },
              { x: 300 + j * 200, y: 880, s: g },
            )
        })
        ;[
          [b, 'mega'],
          [m, 'alerta'],
        ].forEach(([a, i], j) => {
          const g = pp(a, 'golpe')
          if (g > 0)
            con(
              () => {
                F(circ(0, 0, 58), '#a5344a')
                ic(i, 0, 0, 0.75, '#fff', '#a5344a')
              },
              { x: 1320 + j * 200, y: 880, s: g },
            )
        })
      })
    },
    () => {
      const v = p('voz'),
        a = p('aprender'),
        h = p('hace')
      L.noche('#161638', '#33275a', '#5a3450', '255,190,120', 0.35)
      cam(() => {
        per('ana', 960, 560, 1.1, {
          boca: T > h ? 't' : T > a - 0.6 ? 'r' : 's',
          cej: T > h ? 1 : 0,
          mira: T > h ? 0.6 : T > a - 0.6 ? -0.6 : 0,
          pose: T > h ? 'pecho' : 'abajo',
        })
        const m = T < p('Está') ? 1 : 0.3
        con(
          () => {
            ic('mega', 0, 0, 2, '#c9d0ea')
            for (let i = 0; i < 3; i++)
              R(
                `M${70 + i * 34},${-40 - i * 18}q${26 + i * 8},${40 + i * 18} 0,${80 + i * 36}`,
                'rgba(201,208,234,.7)',
                9,
              )
          },
          { x: 960, y: 340, a: m, s: pp(v - 0.2) * (T < p('Está') ? 1 : 0.85) },
        )
        if (T > v) rayon(850, 250, 1090, 430, v + 0.5)
        if (T > a - 0.7) {
          const k = pp(a - 0.7)
          bomb(420, 520, 140, 1, () => ic('libro', 0, 0, 1.5, '#8a3a2c', '#ffd08a'), { s: k })
          cartel(420, 760, 1.15 * k, 'Te ayuda a aprender', { c1: '#1f8a66', c2: '#125a48' })
        }
        if (T > h) {
          const k = pp(h, 'golpe')
          con(
            () => {
              F(circ(0, 0, 140), '#3a2442')
              risa(0, 0, 0)
              F(circ(0, 0, 110), '#8a7fa8')
              for (const q of [-1, 1]) F(circ(q * 36, -24, 11), '#1c1430')
              con(
                () => {
                  F(caja(-70, 16, 140, 44, 8), '#e8607a')
                  R('M-60,26L60,50', 'rgba(255,255,255,.35)', 4)
                },
                { r: -0.08 },
              )
            },
            { x: 1500, y: 520, s: k },
          )
          cartel(1500, 760, 1.15 * k, 'Te hace callar', { c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      L.cuarto()
      const h = p('hechos:')
      cam(() => {
        per('ana', 400, 500, 1.08, { boca: 's', mira: 0.7, pose: 'apuntaD' })
        if (T < h)
          for (let i = 0; i < 3; i++) {
            const k = 1 - ent(p('adivinar') + 0.2, 0.8)
            con(
              () => {
                F(circ(0, 0, 90), 'rgba(255,246,230,.9)')
                ic('duda', 0, 0, 1, '#6a4a8f')
              },
              { x: 760 + i * 230, y: 400 + (i % 2) * 60 - (1 - k) * 200, a: k, s: pp(A + 0.3 + i * 0.15) },
            )
          }
        else
          hoja(1180, 620, 1.5, {
            t: 'Hechos',
            tt: 40,
            n: 0,
            w: 480,
            h: 440,
            fn: () => {
              ;[
                ['calend', '12 de mayo', p('fecha,')],
                ['pin', 'Aula 4', p('lugar,')],
                ['globo', '«Mira su error»', p('palabras')],
                ['grupo', 'Mi curso', p('quién')],
              ].forEach(([i, z, a], j) => {
                const k = pp(a, 'lapiz')
                if (k > 0)
                  con(
                    () => {
                      F(circ(0, 0, 30), '#33428a')
                      ic(i, 0, 0, 0.42, '#ffe2b0', '#33428a')
                      letra(z, 52, 2, 36, { al: 'left', w: 600, c: '#2a2350' })
                    },
                    { x: -180, y: -90 + j * 76, s: k },
                  )
              })
            },
          })
      })
    },
    () => {
      L.cuarto()
      const s = p('seguro,'),
        n = p('sin'),
        c1 = p('Conservar')
      cam(() => {
        per('ana', 330, 500, 1.05, { boca: 's', mira: 0.7, pose: 'dice' })
        const ci = sua(s, 0.4)
        caj(1080, 960, 1.35, 'Correos', ci, { c: '#5b4ab0' })
        for (let i = 0; i < 4; i++) {
          const a = A + 0.6 + i * 0.4,
            u = eio(cl(T, a, a + 0.7))
          if (u < 1 && T > a)
            sobre(lerp(480, 1080, u), lerp(500, 640, u) - sin(u * PI) * 220, 0.62, 0, {
              r: u * 0.5 - 0.2,
              sello: '#a5344a',
            })
          son('hoja', a)
        }
        if (ci >= 1) cand(1080, 1012, 0.38 * pp(s + 0.4), 1)
        if (T > n) {
          const k = pp(n + 0.2)
          ic('mega', 1620, 480, 1.7 * k, '#ff9aa8')
          rayon(1530, 390, 1710, 570, n + 0.6, 0.3, '#fff')
        }
        if (T > c1)
          cartel(1600, 720, 0.82 * pp(c1), 'Guardar, no exponer', {
            c1: '#1f8a66',
            c2: '#125a48',
            i: 'check',
            ki: '#fff',
          })
      })
    },
    () => {
      L.patio()
      const a = p('amiga'),
        e = p('escucha'),
        q = p('pregunta'),
        s = p('decidir')
      cam(() => {
        per('ana', 560, 480, 1.08, { boca: hablan(A + 0.3, q), mira: 0.7, cej: 0.6, pose: 'dice' })
        per('vale', 1370, 480, 1.08, { boca: hablan(q, s), mira: -0.7, inc: -0.05, pose: T > q ? 'dice' : 'piensa' })
        if (T < q) globo(820, 310, pp(A + 0.5), '', { w: 220, h: 120, d: -1, fn: () => puntos() })
        if (T > e && T < q) corz(1160, 340, 0.45 * pp(e, 'nota'))
        if (T > q) globo(1120, 310, pp(q), '¿Qué quieres hacer?')
        if (T > s - 0.3) {
          for (let i = 0; i < 3; i++) {
            const x = 700 + i * 260
            con(
              () => {
                R(`M960,1040Q${lerp(960, x, 0.3)},960 ${x},900`, '#ffd27a', 12)
                F('M-26,0H26L0,-40Z', '#ffd27a')
              },
              { a: ent(s - 0.3 + i * 0.15) },
            )
            con(() => F('M-24,10H24L0,-30Z', '#ffd27a'), { x, y: 895, a: ent(s - 0.1 + i * 0.15) })
          }
        }
      })
    },
    () => {
      L.oficina()
      const c1 = p('criterios'),
        n = p('No'),
        v = p('volver')
      cam(() => {
        per('ana', 430, 480, 1.08, { boca: hablan(A + 0.8, n), mira: 0.7, pose: 'dice' })
        per('profe', 1500, 470, 1.1, { boca: 's', mira: -0.7, pose: T > v ? 'apuntaI' : 'mesa' })
        mesa(880)
        if (T < n) globo(720, 310, pp(A + 1), ['¿Me da los criterios', 'por escrito?'], { d: -1 })
        if (T > c1) {
          const k = sua(c1 + 0.4, 0.9)
          rubrica(lerp(1330, 960, k), lerp(700, 640, k), lerp(0.4, 0.85, k), c1 + 1, { t: 'Criterios' })
        }
        if (T > n && T < v) {
          cartel(960, 330, 1.15 * pp(n), 'Acusación', { c1: '#6a3a58', c2: '#42243e' })
          rayon(820, 330, 1100, 330, n + 0.5)
        }
        if (T > v)
          cartel(960, 330, 1.2 * pp(v), 'Volver al trabajo', { i: 'libro', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      })
    },
    () => {
      const q = p('Primero'),
        k2 = sua(p('orientación'), 0.9)
      if (T < q - 0.1) {
        L.pasillo({ sin: [3] })
        cam(() => {
          puerta(1290, 850, k2 * 0.85, {
            t: 'Orientación',
            w: 270,
            h: 490,
            fn: () => per('rosa', 1420, 540, 0.72, { boca: 's', mira: -0.5, pose: 'abajo' }),
          })
          const k = sua(A, 2)
          per('ana', lerp(300, 880, k), 490, 1.05, { paso: k < 1, boca: 's', mira: 0.6, pose: 'abajo' })
        })
      } else {
        L.oficina()
        const c1 = p('confidencial.')
        cam(() => {
          per('ana', 480, 480, 1.08, { boca: hablan(q, c1 + 0.4), mira: 0.7, pose: 'dice' })
          per('rosa', 1440, 480, 1.08, { boca: T > c1 ? 's' : 's', mira: -0.7, pose: T > c1 ? 'pecho' : 'mesa' })
          mesa(870)
          globo(790, 320, pp(q), ['¿Esto es', 'confidencial?'], { d: -1 })
          if (T > c1 - 0.4) cand(1040, 840, 0.72 * pp(c1 - 0.4), sua(c1 + 0.2, 0.3), { c: '#2aa5b4' })
        })
      }
    },
    () => {
      L.pasillo({ sin: [0, 1, 2, 3, 4] })
      const o = p('obliga'),
        it = [
          ['Revisión', p('revisión,'), '#2a6a8c'],
          ['Compañía', p('compañía,'), '#7a5a2a'],
          ['Prepararse', p('preparar'), '#5b3a8a'],
        ]
      cam(() => {
        puerta(150, 850, 0, { w: 210, h: 440, t: 'Denuncia', c: '#8a3a50' })
        it.forEach(([t2, a, k], i) =>
          puerta(990 + i * 300, 850, sua(a - 0.1, 0.6) * 0.85, { w: 210, h: 440, t: t2, c: k }),
        )
        it.forEach(([, a]) => son('puerta', a - 0.1, 0.6))
        per('ana', 650, 500, 1.05, {
          boca: T > it[0][1] ? 'r' : 's',
          mira: T < o + 0.5 ? -0.5 : 0.6,
          pose: T > it[0][1] ? 'dice' : 'abajo',
        })
        if (T > o)
          con(
            () => {
              F(circ(0, 0, 62), '#1f8a66')
              letra('Opcional', 0, 2, 0)
              ic('mano', 0, 0, 0.8, '#fff', '#1f8a66')
            },
            { x: 255, y: 620, s: pp(o) },
          )
      })
    },
    () =>
      repaso('ana', [
        ['hoja', 'Anota hechos', p('Anotar,')],
        ['carpeta', 'Guarda pruebas', p('guardar')],
        ['grupo', 'Pide apoyo', p('pedir')],
      ]),
    () => {
      L.oficina()
      const c1 = p('claras.'),
        s = p('Sabe'),
        pa = p('pausa.')
      cam(() => {
        const k = ent(A, 1.2)
        per('vale', lerp(-200, 250, k), 490, 1, { boca: 's', mira: 0.6, pose: 'mesa' })
        per('ana', lerp(100, 620, k), 480, 1.08, {
          boca: hablan(s, pa + 0.6),
          mira: 0.7,
          cej: 0,
          pose: T > pa - 0.4 ? 'para' : 'dice',
        })
        per('profe', 1500, 470, 1.1, { boca: 's', mira: -0.7, pose: 'mesa' })
        mesa(880)
        if (T < pa - 0.4)
          hoja(1060, 600, 0.85 * pp(c1 - 1), {
            t: 'Mis preguntas',
            tt: 40,
            n: 3,
            dy: 80,
            g: cl(T, c1 - 0.8, s + 0.8),
            fn: () => {
              for (let i = 0; i < 3; i++) ic('duda', 120, -130 + i * 80, 0.42 * pp(s + i * 0.2), '#c77a24')
            },
          })
        else
          con(
            () => {
              F(circ(0, 0, 120), '#33428a')
              R(circ(0, 0, 120), '#ffd27a', 8)
              for (const q of [-1, 1]) F(caja(q * 34 - 17, -56, 34, 112, 10), '#fff')
            },
            { x: 1060, y: 560, s: pp(pa - 0.4) },
          )
      })
    },
    () => {
      const n = p('Nunca'),
        h = p('humillar.')
      L.cielo(sua(A + 0.3, 3))
      cam(() => {
        per('profe', 1290, 480, 1, { boca: 's', mira: -0.6, som: 0.3, pose: T < n ? 'dice' : 'pecho' })
        per('ana', 650, 490, 0.95, { boca: T > h ? 'r' : 's', mira: 0.6, som: 0.3, pose: T > h ? 'pecho' : 'abajo' })
        if (T < n) {
          cartel(1000, 330, 1.1 * pp(p('exigir')), 'Exigir', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
          cartel(1000, 440, 1.1 * pp(p('señalar')), 'Señalar errores', {
            i: 'check',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        } else {
          cartel(970, 360, 1.3 * pp(h - 0.5), 'Humillar', { c1: '#a5344a', c2: '#6a1f38' })
          rayon(830, 360, 1110, 360, h)
          if (T > h + 0.3) {
            corz(970, 600, 0.55 * pp(h + 0.3))
            chispa(970, 600, h + 0.3, 20)
          }
        }
      })
    },
  ]
}
