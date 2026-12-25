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
      const d = p('dice.'),
        m = p('motivo,'),
        f = p('falta')
      L.oficina()
      cam(() => {
        per('ana', 520, 480, 1.08, { boca: hablan(A + 0.4, d + 0.4), mira: 0.7, pose: T < m ? 'dice' : 'pecho' })
        per('profe', 1420, 470, 1.1, {
          boca: hablan(m - 1, f),
          mira: -0.7,
          pose: T > m - 1 && T < f ? 'ofrece' : 'mesa',
        })
        mesa(880)
        if (T < m - 0.8) globo(790, 310, pp(d - 0.6), 'Yo lo veo distinto', { d: -1 })
        else {
          globo(1130, 310, pp(m - 0.8), 'Te explico por qué')
          if (T > m)
            hoja(960, 640, 0.95 * pp(m), {
              t: 'Criterio',
              tt: 42,
              n: 0,
              w: 380,
              h: 330,
              fn: () => {
                for (let i = 0; i < 3; i++) {
                  F(caja(-150, -50 + i * 64, 300 * cl(T, m + i * 0.35, m + 0.35 + i * 0.35) + 0.1, 26, 8), '#c9b8a0')
                  if (T > m + 0.4 + i * 0.35) ic('check', 160, -37 + i * 64, 0.42, '#1f8a66', '#fff6e2')
                }
              },
            })
        }
        if (T > f)
          cartel(960, 980, 1.2 * pp(f), 'Preguntar no es faltar al respeto', {
            i: 'globo',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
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
      const b = p('bromeaba,'),
        e = p('estilo.'),
        x = p('explica'),
        v = p('avergüenza?')
      L.noche('#17112e', '#33183f', '#5a2038', '255,110,120', 0.3)
      cam(() => {
        if (T < x - 0.5) {
          per('ana', 400, 510, 1.06, { boca: 't', cej: 0.8, mira: 0.7, pose: 'piensa' })
          globo(980, 400, 1.25 * pp(b - 0.6), 'Era una broma', { c: '#ffd9df' })
          globo(1420, 640, 1.25 * pp(e - 0.6), 'Es su estilo', { c: '#ffd9df' })
          con(() => ic('duda', 0, 0, 1.5, '#ffd27a'), { x: 660, y: 330 + sin(T * 2) * 8, s: pp(p('útil')) })
        } else {
          const k = eio(cl(T, v - 0.2, v + 0.5))
          con(
            () => {
              R('M0,-130V300', '#c9a063', 24)
              F(caja(-150, 290, 300, 34, 14), '#8a5a3a')
              const a = 0.18 * k - 0.0
              con(
                () => {
                  R('M-440,0H440', '#e8c27a', 20)
                  for (const z of [-1, 1])
                    R(`M${z * 440},0L${z * 440 - 90},170M${z * 440},0L${z * 440 + 90},170`, '#e8c27a', 6)
                },
                { y: -130, r: a },
              )
            },
            { x: 960, y: 640, s: pp(x - 0.5) },
          )
          const dy = Math.sin(0.18 * k) * 440
          ficha(520, 680 - dy + 20, 0.72 * pp(x - 0.2), 'check', 'Explica', { c: '#1f8a66', luz: 0.2 })
          ficha(1400, 680 + dy + 20, 0.72 * pp(v - 0.4), 'alerta', 'Avergüenza', {
            c: '#a5344a',
            luz: 0.4,
            lz: '255,80,100',
            tt: 36,
          })
        }
      })
    },
    () => {
      const f = p('final'),
        n = p('nota.'),
        pr = p('presión.'),
        c1 = p('calle')
      L.pasillo({ k: 0.6 })
      cam(
        () => {
          osc(0.25)
          per('ana', 480, 500, 1.1, { boca: 't', cej: 1, mira: 0.7, pose: T > n ? 'pecho' : 'abajo' })
          per('profe', 1460, 470, 1.18, {
            boca: hablan(f, n + 0.2),
            mira: -0.8,
            pose: T < c1 ? 'dice' : 'cruz',
            som: 0.4,
            luz: [-1, '255,110,120', 0.5],
          })
          if (T < c1 - 0.3)
            globo(1130, 330, pp(p('insinúa')), ['Si preguntas tanto,', 'piensa en tu nota'], { c: '#ffd9df' })
          if (T > n - 0.3)
            hoja(960, 640, 1.1 * pp(n - 0.3), {
              t: 'Nota',
              tt: 60,
              n: 0,
              w: 300,
              h: 330,
              fn: () => {
                const u = ent(n, 0.8)
                letra(u < 0.5 ? '9' : '?', 0, 50, 190, { c: u < 0.5 ? '#1f8a66' : '#c22f50' })
              },
            })
          if (T > c1)
            con(
              () => {
                F(circ(0, 0, 70), '#33428a')
                R(circ(0, 0, 70), '#ffd27a', 6)
                ic('globo', 0, 0, 0.8, '#fff')
                R('M-44,-44L44,44', '#ff6b7d', 12)
              },
              { x: 480, y: 300, s: pp(c1) },
            )
          if (T > pr - 0.3)
            cartel(960, 930, 1.3 * pp(pr - 0.3, 'golpe'), 'Eso es presión', {
              i: 'alerta',
              c1: '#a5344a',
              c2: '#6a1f38',
            })
        },
        { x: 960 + temb(pr, 7) },
      )
    },
    () => {
      L.sala()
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
      const s = p('silencio'),
        n = p('no'),
        at = p('atravesar'),
        m = p('momento')
      L.aula({ k: 0.55 })
      cam(() => {
        osc(0.35)
        const k = sua(at - 0.3, 2.2)
        if (T < at - 0.3) {
          per('ana', 960, 500, 1.12, { boca: 't', cej: 0.8, pose: 'pecho' })
          con(
            () => {
              F(circ(0, 0, 82), '#33428a')
              ic('silencio', 0, 0, 1.1, '#fff', '#33428a')
            },
            { x: 1260, y: 400, s: pp(s) },
          )
          if (T > n)
            cartel(960, 950, 1.25 * pp(n + 0.3), 'Callar no es aceptar', {
              i: 'cruz',
              c1: '#a5344a',
              c2: '#6a1f38',
              ki: '#fff',
            })
        } else {
          for (let i = 0; i < 14; i++) {
            const x = 420 + i * 85,
              y = 330 + ((T * 420 + i * 137) % 620)
            if (x > lerp(300, 1500, k) - 190 && x < lerp(300, 1500, k) + 190 && y > 400) continue
            R(`M${x},${y}l-14,46`, 'rgba(150,190,255,.7)', 6)
          }
          F(circ(960, 330, 430, 60), '#2a2d58')
          const X = lerp(300, 1560, k)
          con(
            () => {
              F('M-200,0A200,170 0 0 1 200,0Q150,-30 100,0Q50,-30 0,0Q-50,-30 -100,0Q-150,-30 -200,0Z', '#e8a24a')
              R('M0,-10V270', '#f0d9a8', 10)
            },
            { x: X + 121, y: 400, s: 1.15 },
          )
          per('ana', X, 510, 1.08, { paso: k < 1, boca: 's', cej: 0.4, mira: 0.6, pose: 'paraguas' })
          if (k > 0.8) luz(1650, 560, 480, '255,200,130', 0.6 * cl(k, 0.8, 1))
        }
      })
    },
    () => {
      const u = p('una'),
        o = p('otra,'),
        b = p('burla'),
        m = p('miedo.')
      L.suave('#141438', '#2c2450', '#40284e', '255,190,120', 0.2)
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
      const f = p('función'),
        a = p('mejorar'),
        b = p('segunda'),
        d = p('desaparecer')
      L.suave('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.3)
      cam(() => {
        const pan = (x, k, a0, fn) =>
          con(
            () => {
              const q = caja(-400, -300, 800, 600, 36)
              F(q, lg(0, -300, 0, 300, k[0], k[1]))
              c.save()
              c.clip(q)
              fn()
              c.restore()
              R(q, 'rgba(255,255,255,.35)', 5)
            },
            { x, y: 640, s: 0.98 * pp(a0) },
          )
        pan(500, ['#2f7a5c', '#173f3a'], A + 0.4, () => {
          persona('ana', -130, 20, 0.85, { id: 'fa', boca: T > a ? 'r' : 's', pose: T > a ? 'altoD' : 'abajo' })
          hoja(200, 0, 0.6, { t: 'Proyecto', tt: 44, n: 4, w: 320, h: 360 })
          if (T > a) listo(290, -150, a)
        })
        pan(1420, ['#7a2a48', '#3a1430'], b - 0.4, () => {
          const u = sua(d, 1)
          con(() => persona('ana', 0, 40, 0.85, { id: 'fb', boca: 't', cej: 1, ojos: 'c', pose: 'cabeza' }), {
            a: 1 - 0.75 * u,
            s: 1 - 0.25 * u,
          })
          for (let i = 0; i < 4; i++) risa(-310 + i * 207, -190, 0.42, '#5a3a7a', 0.8)
        })
        if (T > f && T < b) con(() => ic('lupa', 0, 0, 1.6, '#ffd27a'), { x: 960, y: 380, s: pp(f) })
      })
    },
    () => {
      const v = p('voz'),
        a = p('aprender'),
        h = p('hace')
      L.suave('#161638', '#33275a', '#5a3450', '255,190,120', 0.35)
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
      L.biblio()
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
      const r = p('repite,'),
        I = [
          ['hoja', 'Notas', p('notas,')],
          ['calend', 'Asistencia', p('asistencia')],
          ['llave', 'Oportunidades', p('oportunidades.')],
        ],
        a = p('amenaza')
      L.biblio()
      cam(() => {
        per('ana', 340, 500, 1.06, { boca: 's', cej: 0.5, mira: 0.7, pose: T > a ? 'piensa' : 'apuntaD' })
        if (T < a - 0.4) {
          for (let i = 0; i < 3; i++)
            cal(820 + i * 350, 580, 1.05 * pp(A + 0.6 + i * 0.25), 'MAR', ['4', '11', '18'][i], { r: (i - 1) * 0.04 })
          for (let i = 0; i < 3; i++)
            if (T > r - 0.3 + i * 0.2)
              con(() => ic('alerta', 0, 0, 0.9, '#e8435e'), { x: 920 + i * 350, y: 710, s: pp(r - 0.3 + i * 0.2) })
        } else
          I.forEach(([i, t2, b], j) => {
            ficha(780 + j * 380, 570, 1.08 * pp(a - 0.3 + j * 0.1, j ? 0 : 'pop'), i, t2, {
              c: T > b ? '#a5344a' : '#4a4a78',
              luz: T > b ? 0.4 : 0.1,
              lz: '255,90,110',
              tt: 36,
            })
            if (T > b) con(() => ic('alerta', 0, 0, 0.9, '#ffd27a'), { x: 900 + j * 380, y: 420, s: pp(b) })
          })
      })
    },
    () => {
      const e = p('evita'),
        t2 = p('tensión'),
        f = p('faltar.'),
        m = p('miedo'),
        at = p('atención.')
      L.aula()
      cam(() => {
        osc(0.3)
        per('ana', 440, 500, 1.08, { boca: 't', cej: 1, mira: T < m ? 0.6 : 0, pose: T > t2 ? 'pecho' : 'abajo' })
        const I = [
          ['mano', 'Evita preguntar', e],
          ['alerta', 'Entra con tensión', t2],
          ['puerta', 'Piensa en faltar', f],
        ]
        I.forEach(([i, t3, a], j) => {
          const g = pp(a - 0.2)
          if (g > 0)
            con(
              () => {
                F(caja(-370, -66, 740, 132, 28), '#5a2f5a')
                F(circ(-295, 0, 42), 'rgba(255,255,255,.16)')
                if (i == 'puerta') ic('casa', -295, 0, 0.8, '#ffd27a', '#5a2f5a')
                else ic(i, -295, 0, 0.8, '#ffd27a', '#5a2f5a')
                letra(t3, -220, 3, 46, { al: 'left', w: 600 })
              },
              { x: 1240, y: 400 + j * 165, s: g },
            )
        })
        if (T > at - 0.3)
          cartel(1240, 900, 1.3 * pp(at - 0.3), 'Merece atención', {
            i: 'campana',
            c1: '#c77a24',
            c2: '#8a4a18',
            ki: '#fff',
          })
      })
    },
    () => {
      L.lab()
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
      const o = p('ocurrió,'),
        s = p('sintió.'),
        e = p('explicarlo')
      L.biblio()
      cam(() => {
        per('ana', 330, 500, 1.05, { boca: T > e ? 'r' : 's', mira: 0.7, pose: 'dice' })
        con(
          () => {
            F(caja(-560, -300, 550, 620, 20), '#fff6e2')
            F(caja(10, -300, 550, 620, 20), '#fdeedd')
            F(caja(-14, -310, 28, 640, 8), '#8a5a3a')
            if (T > o - 0.4) {
              letra('Qué ocurrió', -285, -230, 48, { c: '#2a7a9c' })
              ;['Martes 11, aula 204', 'Se rio de mi trabajo', 'Había 20 personas'].forEach((t2, i) => {
                const k = cl(T, o + i * 0.3, o + 0.4 + i * 0.3)
                c.save()
                c.clip(caja(-530, -160 + i * 110, 500 * k + 0.1, 80, 0))
                letra(t2, -520, -120 + i * 110, 38, { al: 'left', w: 600, c: '#2a2350' })
                c.restore()
              })
              son('lapiz', o)
            }
            if (T > s - 0.3) {
              letra('Qué sentí', 285, -230, 48, { c: '#c22f50' })
              ;['Vergüenza', 'Miedo de preguntar'].forEach((t2, i) => {
                const k = cl(T, s + i * 0.3, s + 0.4 + i * 0.3)
                c.save()
                c.clip(caja(40, -160 + i * 110, 500 * k + 0.1, 80, 0))
                letra(t2, 50, -120 + i * 110, 38, { al: 'left', w: 600, c: '#2a2350' })
                c.restore()
              })
              corz(285, 190, 0.55 * pp(s + 0.6))
              son('lapiz', s)
            }
          },
          { x: 1200, y: 640, s: 0.98 * pp(A + 0.1) },
        )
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
      const pr = p('profesor'),
        a = p('Acompañar'),
        r = p('reemplazar.')
      L.pasillo()
      cam(() => {
        per('ana', 760, 490, 1.08, { boca: 's', mira: 0.5, pose: T > r - 0.5 ? 'dice' : 'abajo' })
        if (T < a - 0.3) {
          per('vale', 1160, 490, 1.06, { boca: hablan(A + 0.3, pr), mira: -0.6, pose: 'pecho' })
          globo(1390, 330, pp(A + 0.4), 'Te escucho', {})
          if (T > pr - 0.4) {
            silueta(1690, 470, 0.95, { k: '#1a1838' })
            rayon(1600, 360, 1790, 620, pr + 0.2)
          }
        } else {
          const u = eio(cl(T, a, a + 1))
          per('vale', lerp(1160, 480, u), 490, 1.04, {
            paso: u < 1,
            boca: 's',
            mira: 0.6,
            pose: u >= 1 ? 'abrazaD' : 'abajo',
          })
          if (T > r - 0.5) {
            luz(780, 560, 520, '255,200,130', 0.45)
            cartel(1340, 520, 1.3 * pp(r - 0.5), 'A tu lado', {
              i: 'corazon',
              c1: '#1f8a66',
              c2: '#125a48',
              ki: '#fff',
            })
            cartel(1340, 650, 1.3 * pp(r), 'No en tu lugar', { i: 'cruz', c1: '#a5344a', c2: '#6a1f38', ki: '#fff' })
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
      const l = p('límite:'),
        pr = p('prefiero'),
        q = p('quisiera')
      L.oficina()
      cam(() => {
        per('ana', 540, 480, 1.1, { boca: hablan(pr - 0.1, 99), mira: 0.7, pose: T > l - 0.3 ? 'para' : 'abajo' })
        per('profe', 1430, 470, 1.1, { boca: 's', mira: -0.7, pose: 'mesa' })
        mesa(880)
        const k = ent(l - 0.3, 0.5)
        con(() => F(caja(985, 880 - 520 * k, 16, 520 * k + 0.1, 8), '#ffd27a'))
        luz(990, 640, 280, '255,210,122', 0.45 * k)
        if (T > pr - 0.1)
          globo(
            840,
            330,
            1.0 * pp(pr - 0.1),
            T < q - 0.6 ? ['Prefiero hablar', 'del proyecto'] : ['Revisémoslo', 'en otro momento'],
            { d: -1 },
          )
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
      const r = p('registra,'),
        o = p('opciones'),
        c0 = p('camino'),
        d = p('decidir.')
      L.cielo(0.3)
      cam(() => {
        per('ana', 420, 500, 1.06, {
          boca: T > d - 0.4 ? 'r' : hablan(A + 0.2, o + 0.4),
          mira: 0.7,
          pose: T > c0 ? 'apuntaD' : 'dice',
          som: 0.3,
        })
        if (T < c0 - 0.6) {
          globo(700, 320, pp(A + 0.3), T < o - 0.3 ? ['¿Qué queda', 'registrado?'] : ['¿Qué opciones', 'tengo?'], {
            d: -1,
          })
        }
        ;[
          ['Revisión', 900, 380, '#2a7a9c', 'hoja'],
          ['Compañía', 1290, 500, '#c77a24', 'grupo'],
          ['Prepararme', 1650, 380, '#7a4aa0', 'lapiz'],
        ].forEach(([t2, x, y, k, i], j) => {
          const a = o - 0.2 + j * 0.25,
            u = ent(a, 0.6)
          if (u > 0) {
            R(`M560,960Q${lerp(560, x, 0.6)},900 ${lerp(560, x, u)},${lerp(960, y + 240, u)}`, '#ffe2b0', 26)
            ficha(x, y + 80, 0.72 * pp(a + 0.2), i == 'lapiz' ? 'libro' : i, t2, { c: k, luz: 0.25 })
          }
        })
        if (T > d - 0.4)
          cartel(1290, 960, 1.25 * pp(d - 0.4), 'Ella elige', { i: 'mano', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      })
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
      const v = p('vuelve'),
        t2 = p('terminar'),
        e = p('escrito,'),
        o = p('otra')
      L.oficina()
      cam(() => {
        const k = sua(t2 - 0.2, 0.9)
        per('ana', lerp(620, 430, k), 480, 1.08, {
          boca: hablan(t2 - 0.3, t2 + 0.8),
          cej: T < t2 ? 0.8 : 0,
          mira: 0.7,
          pose: T > t2 - 0.3 && T < e ? 'para' : 'abajo',
        })
        if (k < 1)
          con(
            () => {
              per('profe', 1420, 470, 1.1, { boca: 'h', cej: -0.6, mira: -0.7, pose: 'apuntaI' })
            },
            { a: 1 - k },
          )
        mesa(880)
        if (T > v && T < t2) con(() => ic('alerta', 0, 0, 1.3, '#ff6b7d'), { x: 1130, y: 400, s: pp(v) })
        if (T > t2 - 0.2 && T < e - 0.5) globo(720, 320, pp(t2 - 0.2), 'Lo dejamos aquí', { d: -1 })
        if (T > e - 0.5) {
          sobre(1010, 560, 1.05 * pp(e - 0.5), 0, { sello: '#1f8a66', si: 'check' })
          cartel(1010, 760, 1.05 * pp(e - 0.2), 'Por escrito', { i: 'sobre' })
        }
        if (T > o - 0.4) {
          per('vale', lerp(2200, 1550, ent(o - 0.4, 0.7)), 480, 1.05, { boca: 's', mira: -0.7, pose: 'pecho' })
          mesa(880)
          cartel(1550, 970, 1.05 * pp(o), 'Con compañía', { i: 'grupo', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
        }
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
    () => {
      const r = p('rigor'),
        s = p('respeto'),
        m = p('misma'),
        n = p('nota.')
      L.aula()
      cam(() => {
        const k = sua(m - 0.3, 0.7)
        per('ana', 960, 500, 1.06, { boca: T > m ? 'r' : 's', pose: T > n - 0.8 ? 'para' : 'ofrece' })
        ficha(lerp(430, 560, k), 540, 1.0 * pp(r - 0.1), 'libro', 'Rigor', { c: '#2a7a9c', luz: 0.3 })
        ficha(lerp(1490, 1360, k), 540, 1.0 * pp(s - 0.1), 'corazon', 'Respeto', { c: '#1f8a66', luz: 0.3 })
        if (k >= 1 && T < n - 1) chispa(960, 420, m + 0.4, 16)
        if (T > n - 1) {
          cartel(960, 960, 1.25 * pp(n - 1), 'No es pedir nota gratis', {
            i: 'cruz',
            c1: '#a5344a',
            c2: '#6a1f38',
            ki: '#fff',
          })
        }
      })
    },
  ]
}
