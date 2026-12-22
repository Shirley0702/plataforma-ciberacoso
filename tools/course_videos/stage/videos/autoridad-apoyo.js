V['autoridad-apoyo'] = [
  () => {
    L.pasillo({ sin: [1] })
    const n = p('nudo'),
      l = p('llamarlo.'),
      m = p('muchas')
    cam(() => {
      puerta(480, 850, 0.75 * (1 - sua(A + 1, 1.2)), { w: 240, h: 480 })
      const k = sua(A, 2.2)
      per('ana', lerp(700, 1000, k), 500, 1.1, { paso: k < 1, boca: 't', cej: 1, mira: 0.2, pose: 'pecho' })
      if (T > n) {
        con(
          () => {
            const q = 1 + 0.05 * sin(T * 5)
            c.scale(q, q)
            R(
              'M-60,-20C-90,60 40,70 60,0C76,-60 -40,-70 -46,0C-50,60 70,50 40,-30M-20,-40C40,-60 80,40 0,40',
              '#e8435e',
              13,
            )
          },
          { x: 1000, y: 790, s: pp(n) },
        )
        luz(1000, 790, 200, '255,90,110', 0.5)
      }
      if (T > l - 1 && T < m) ic('duda', 1230, 360 + sin(T * 2) * 8, 1.6 * pp(l - 1), '#ffd27a')
      if (T > m)
        [230, 1330, 1560, 1790].forEach((x, i) => {
          const k = ent(m + i * 0.12)
          silueta(x, 560, 0.95, { k: '#5a4a86', a: k })
          con(() => R('M-26,-8C-40,30 20,32 26,0C34,-30 -20,-30 -20,0', '#ff9aa8', 8), { x, y: 800, a: k })
        })
    })
  },
  () => {
    const t2 = p('todo'),
      b = p('Basta'),
      d = p('dudas.')
    L.noche('#161638', '#33275a', '#5a3450', '255,190,120', 0.4)
    cam(() => {
      const r = rnd(8)
      if (T < b + 0.3)
        for (let i = 0; i < 7; i++) {
          const x = 1060 + (r() - 0.5) * 560,
            y = 560 + (r() - 0.5) * 440,
            k = pp(A + 0.4 + i * 0.1, i < 3 ? 'pop' : 0),
            f = sua(b - 0.2, 0.6)
          con(
            () => {
              F(
                'M-60,-60H-18A18,18 0 1 1 18,-60H60V-18A18,18 0 1 0 60,18V60H-60Z',
                ['#e39a27', '#a5344a', '#2aa5b4', '#6a4a9f'][i % 4],
              )
              ic('duda', 0, 4, 0.6, '#fff')
            },
            { x, y: y + f * 500, r: (r() - 0.5) * 2 + sin(T + i) * 0.05, s: k, a: 1 - f },
          )
        }
      per('ana', lerp(430, 620, sua(b, 0.6)), 500, 1.12, {
        boca: hablan(b, 99),
        cej: 0.5,
        mira: 0.6,
        pose: T > b ? 'dice' : 'piensa',
      })
      if (T > b) {
        globo(1120, 390, pp(b), 'Esto fue lo que pasó', { d: -1 })
        if (T > d - 0.8) globo(1160, 580, pp(d - 0.8), 'Tengo dudas', { d: -1 })
        if (T > d) listo(1500, 480, d + 0.2)
      }
    })
  },
  () => {
    const b = p('Busca'),
      r = p('respira'),
      n = p('No'),
      k = sua(b - 0.4, 1.4)
    if (k < 0.5) {
      L.pasillo()
      cam(() => {
        per('ana', lerp(800, 1500, sua(A + 0.2, 3)), 490, 1.05, {
          paso: 1,
          boca: 't',
          cej: 0.8,
          mira: 0.7,
          pose: 'abajo',
        })
        for (let i = 0; i < 4; i++)
          burbuja(
            250 + i * 90 - (T % 1) * 20,
            330 + i * 110,
            0.9 * pp(A + 0.2 + i * 0.12, i ? 0 : 'pop'),
            ['¡Ya!', '¡Responde!', '¿Y bien?', '¡Ahora!'][i],
            { r: 0.05 },
          )
      })
    } else {
      L.patio()
      cam(() => {
        const q = (sin((T - r) * 1.7 - PI / 2) + 1) / 2,
          z = T > r ? q : 0
        for (let i = 0; i < 3; i++)
          con(() => F(circ(960, 640, 240 + i * 110 + z * 90), '#7dd3fc'), { a: 0.13 - 0.03 * i })
        per('ana', 960, 490, 1.1, { boca: 's', ojos: T > r ? 'c' : 0, inc: 0, pose: T > r ? 'pecho' : 'abajo' })
        if (T > r) letra(q > 0.5 ? 'Inhala' : 'Exhala', 1450, 520, 56, { w: 600, c: '#cfeaff' })
        if (T > n)
          con(
            () => {
              telf(0, 0, 0.62, () => {
                F(caja(-80, -60, 160, 80, 18), '#5a6399')
                letra('Después', 0, -18, 30, { w: 600 })
              })
            },
            { x: 430, y: 640, s: pp(n) },
          )
      })
    }
  },
  () => {
    L.cuarto()
    const a = [p('ocurrió,'), p('sintió'), p('aclarar.')],
      e = p('Escribe'),
      s = p('sin')
    cam(() => {
      const cs = [
        ['ojo', 'Qué ocurrió', '#33428a'],
        ['corazon', 'Qué sentí', '#a5344a'],
        ['duda', 'Qué aclarar', '#c77a24'],
      ]
      cs.forEach(([i, t2, k], j) => {
        const q = ent(A + 0.6 + j * 0.12, 0.6)
        con(
          () => {
            hoja(0, 0, 1.15, {
              n: 0,
              w: 360,
              h: 500,
              fn: () => {
                F(caja(-180, -250, 360, 90, [10, 10, 0, 0]), k)
                if (T > a[j] - 0.2) {
                  ic(i, -130, -205, 0.5 * pp(a[j] - 0.2), '#ffe9c0', k)
                  letra(t2, -92, -203, 30, { al: 'left' })
                  const g = cl(T, a[j], a[j] + 1.6)
                  for (let n = 0; n < 5; n++) {
                    const z = cl(g * 5, n, n + 1)
                    if (z > 0) R(`M-140,${-110 + n * 66}h${280 * z * (n % 2 ? 0.7 : 1)}`, '#8a7a92', 9)
                    if (z > 0 && z < 1) lapiz(-140 + 280 * z * (n % 2 ? 0.7 : 1), -110 + n * 66)
                  }
                }
              },
            })
          },
          { x: lerp(960, 410 + j * 550, q), y: 620, r: (j - 1) * 0.02 * q },
        )
      })
      if (T > e) {
        R(caja(196, 320, 430, 600, 18), `rgba(255,210,122,${ent(e)})`, 9)
        if (T > s) {
          con(
            () => {
              F(circ(0, 0, 70), '#fff6e6')
              ic('nube', 0, 0, 0.9, '#8a7a92')
            },
            { x: 640, y: 960, s: pp(s) },
          )
          rayon(580, 900, 700, 1020, s + 0.3)
        }
      }
    })
  },
  () => {
    L.cuarto()
    const f = p('fecha,'),
      pr = p('privado.'),
      u = p('Pueden')
    cam(() => {
      per('ana', 320, 500, 1.05, { boca: 's', mira: 0.7, pose: 'dice' })
      const ci = sua(pr, 0.4)
      caj(1060, 960, 1.35, 'Documentos', ci, { c: '#5b4ab0' })
      for (let i = 0; i < 4; i++) {
        const a = A + 0.7 + i * 0.42,
          k = eio(cl(T, a, a + 0.7))
        if (k > 0 && k < 1) {
          const x = lerp(470, 1060, k),
            y = lerp(480, 650, k) - sin(k * PI) * 230
          i % 2 ? hoja(x, y, 0.42, { n: 6, gr: 14, r: k * 0.5 }) : sobre(x, y, 0.6, 0, { r: k * 0.4, sello: '#a5344a' })
        }
        son('hoja', a)
      }
      if (T > f - 0.2) cal(1530, 470, 0.9 * pp(f - 0.2), 'JUN', '8')
      if (ci >= 1) cand(1060, 1012, 0.38 * pp(pr + 0.35), 1)
      if (T > u) {
        luz(1060, 700, 480, '255,210,130', 0.45)
        bomb(1530, 430, 0, 0, 0, { s: 0.0001 })
        ic('reloj', 1530, 760, 1.5 * pp(u), '#ffd27a')
      }
    })
  },
  () => {
    L.patio()
    const e = p('escuchar.'),
      n = p('necesito'),
      t2 = p('todavía')
    cam(() => {
      per('ana', 560, 480, 1.08, { boca: hablan(n - 0.4, 99), cej: 0.6, mira: 0.7, pose: 'dice' })
      per('vale', 1380, 480, 1.08, { boca: 's', mira: -0.7, inc: -0.04 + 0.025 * sin(T * 2), pose: 'piensa' })
      if (T < n) {
        for (let i = 0; i < 3; i++)
          R(
            `M${1240 - i * 46},${400}q${-36 - i * 8},60 0,120`,
            `rgba(255,210,122,${0.4 + 0.6 * ((sin(T * 5 - i) + 1) / 2)})`,
            10,
          )
      } else {
        globo(860, 310, pp(n), T > t2 ? ['Todavía no sé', 'qué quiero hacer'] : ['Necesito', 'ordenar esto'], { d: -1 })
        if (T > t2 + 0.6) corz(1180, 560, 0.4 * pp(t2 + 0.6, 'nota'))
      }
    })
  },
  () => {
    L.oficina()
    const qs = [
      ['¿Es confidencial?', p('¿Es'), 'candado'],
      ['¿Queda registrado?', p('¿Queda'), 'hoja'],
      ['¿Quién decide?', p('¿Quién'), 'persona'],
    ]
    cam(() => {
      per('ana', 400, 480, 1.05, { boca: hablan(A + 0.3, 99), mira: 0.7, pose: 'dice' })
      per('rosa', 1540, 480, 1.05, { boca: 's', mira: -0.7, inc: 0.02 * sin(T * 3), pose: 'mesa' })
      mesa(880)
      qs.forEach(([t2, a, i], j) =>
        cartel(960, 340 + j * 140, 1.25 * pp(a), t2, {
          i,
          c1: ['#2a6a8c', '#7a4aa0', '#c77a24'][j],
          c2: ['#17405a', '#4a2a68', '#7a4a1a'][j],
        }),
      )
    })
  },
  () => {
    L.pasillo({ sin: [0, 1, 2, 3, 4] })
    const it = [
        ['Compañía', p('acompañamiento,'), '#2a6a8c'],
        ['Protección', p('protección,'), '#1f7a5c'],
        ['Diálogo', p('diálogo'), '#c77a24'],
        ['Queja formal', p('queja'), '#7a4aa0'],
      ],
      n = p('Ninguno')
    cam(() => {
      it.forEach(([t2, a, k], i) => {
        puerta([110, 430, 1230, 1560][i], 850, sua(a - 0.1, 0.6) * 0.8, { w: 220, h: 450, t: t2, c: k })
        son('puerta', a - 0.1, 0.6)
      })
      per('ana', 935, 500, 1.05, {
        boca: T > n ? 'r' : 's',
        mira: sin(T * 1.3) * 0.8,
        pose: T > n ? 'ofrece' : 'abajo',
      })
      if (T > n)
        cartel(935, 990, 1.15 * pp(n + 0.2), 'Tú eliges', { i: 'mano', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
    })
  },
  () => {
    const e = p('Es', 1),
      i2 = p('información.'),
      c1 = p('control.')
    L.noche('#121838', '#2a2f66', '#4a3a66', '140,190,255', 0.35)
    cam(() => {
      per('ana', 960, 560, 1.12, { boca: T > e ? 'r' : 's', mira: 0, pose: 'ofrece' })
      const k = sua(e - 0.2, 0.8),
        r = T * 1.1 * (1 - k)
      con(
        () => {
          R(circ(0, 0, 150), '#8f5a3c', 34)
          R(circ(0, 0, 150), '#b8794f', 16)
          for (let i = 0; i < 8; i++)
            con(
              () => {
                R('M0,-30V-214', '#8f5a3c', 15)
              },
              { r: (i * PI) / 4 },
            )
          F(circ(0, 0, 36), '#e8b34a')
        },
        { x: 960, y: 870, s: 0.95, r: sin(T * 0.8) * 0.35 },
      )
      if (T > e) {
        ;[
          ['ojo', -1],
          ['hoja', 0],
          ['globo', 1],
        ].forEach(([i, g], j) =>
          bomb(960 + g * 430, g ? 470 : 360, g ? 96 : 80, 1, () => ic(i, 0, 0, 1, '#8a3a2c', '#ffd08a'), {
            s: pp(e + j * 0.25, 'luz'),
          }),
        )
        if (T > i2) chispa(960, 500, i2, 20)
      } else if (T < c1 + 0.6) cartel(960, 340, 1.1 * pp(A + 0.4), 'Pedir apoyo', { i: 'grupo' })
    })
  },
  () => {
    L.cuarto()
    const q = p('preguntas'),
      h = p('horario'),
      l = p('lugar')
    cam(() => {
      per('ana', 340, 500, 1.05, { boca: 's', mira: 0.7, pose: 'apuntaD' })
      hoja(850, 620, 1.25, {
        t: 'Mis preguntas',
        tt: 40,
        n: 0,
        w: 400,
        h: 440,
        r: -0.03,
        fn: () => {
          ;['¿Qué se evaluó?', '¿Qué puedo mejorar?', '¿Me lo da escrito?'].forEach((z, i) => {
            const a = q - 0.8 + i * 0.45,
              k = cl(T, a, a + 0.4)
            if (k > 0) {
              son('lapiz', a)
              c.save()
              c.clip(caja(-190, -120 + i * 88, 390 * k, 70, 0))
              letra(z, -170, -84 + i * 88, 33, { al: 'left', w: 600, c: '#2a2350' })
              c.restore()
              if (k < 1) lapiz(-170 + 350 * k, -66 + i * 88)
            }
          })
        },
      })
      if (T > h - 0.2) reloj(1400, 450, 1.35 * pp(h - 0.2), 4 + eo(cl(T, h, h + 0.8)) * 6)
      if (T > l - 0.2)
        con(
          () => {
            F(caja(-170, -20, 340, 190, 10), '#d8b48c')
            F('M-200,-10L0,-120L200,-10Z', '#c0553c')
            F(caja(-34, 60, 68, 110, 6), '#5a3350')
            for (const g of [-1, 1]) F(caja(g * 100 - 30, 30, 60, 56, 4), '#ffe0a0')
            ic('pin', 0, -140, 1.1, '#6ee7b7', '#1f5a48')
          },
          { x: 1400, y: 820, s: pp(l - 0.2) },
        )
    })
  },
  () => {
    L.oficina()
    const e = p('entra'),
      n = p('notas,'),
      pa = p('pausa.')
    cam(() => {
      const k = ent(A + 0.2, 1.2),
        k2 = ent(e - 0.6, 1)
      per('ana', lerp(-150, 640, k), 480, 1.08, { boca: 's', mira: 0.7, pose: T > pa - 0.5 ? 'para' : 'mesa' })
      per('vale', lerp(-300, 300, k2), 490, 1.03, { boca: 's', mira: 0.7, pose: T > n - 0.4 ? 'apuntaD' : 'mesa' })
      per('profe', 1540, 470, 1.08, { boca: 's', mira: -0.7, pose: 'mesa' })
      mesa(880)
      if (k2 > 0 && T < n) luz(470, 640, 430, '255,200,120', 0.4 * k2)
      if (T > n - 0.4) hoja(960, 640, 0.72 * pp(n - 0.4), { t: 'Notas', tt: 46, n: 6, g: cl(T, n, n + 1.8), lapiz: 1 })
      if (T > pa - 0.5)
        con(
          () => {
            F(circ(0, 0, 86), '#33428a')
            R(circ(0, 0, 86), '#ffd27a', 7)
            for (const q of [-1, 1]) F(caja(q * 24 - 12, -40, 24, 80, 8), '#fff')
          },
          { x: 1180, y: 400, s: pp(pa - 0.5) },
        )
    })
  },
  () => {
    L.cuarto()
    const c1 = p('criterios.'),
      x2 = p('cambio'),
      r = p('registra.')
    cam(() => {
      const f = ['Contenido  40', 'Fuentes  30', 'Redacción  30'],
        g = ['Contenido  40', 'Fuentes  30', 'Actitud  30']
      ;[
        [620, 'Criterios', f, A + 0.5],
        [1300, 'Lo que dijeron', g, c1 - 1.2],
      ].forEach(([x, t2, l, a], n) => {
        const k = pp(a)
        if (k > 0)
          hoja(x, 600, 1.35 * k, {
            t: t2,
            tt: 38,
            n: 0,
            w: 400,
            h: 400,
            fn: () =>
              l.forEach((z, i) => {
                if (n && i == 2 && T > x2) F(caja(-184, -90 + i * 84, 368, 66, 10), '#ffb9b0')
                letra(z, -164, -56 + i * 84, 34, { al: 'left', w: 600, c: '#2a2350' })
              }),
          })
      })
      const y = lerp(480, 700, sua(c1, 1.6))
      if (T > c1 - 0.2 && T < r)
        lupa(1300 + sin(T * 2) * 30, T > x2 ? 730 : y, 0.9, () => {
          F(circ(0, 0, 120), T > x2 ? '#ffd9d4' : '#dfe9ff')
          letra(T > x2 ? 'Actitud' : '30 = 30', 0, 0, 46, { c: T > x2 ? '#c22f50' : '#2a2350' })
        })
      if (T > x2) ic('alerta', 1640, 400, 1.4 * pp(x2), '#ffb03a')
      if (T > r) (cal(1640, 700, 0.85 * pp(r), 'JUN', '15'), listo(1730, 590, r + 0.4, 0.7))
    })
  },
  () => {
    L.sala()
    const s = p('sesiones'),
      k2 = p('claves'),
      n = p('nadie')
    cam(() => {
      per('ana', 300, 490, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD' })
      if (T < k2 - 0.6) {
        ;[
          ['laptop', 'Mi computadora', 1],
          ['tel', 'Mi teléfono', 1],
          ['laptop', 'Equipo desconocido', 0],
        ].forEach(([i, t2, m], j) => {
          const f = m ? 0 : sua(p('desconocidas') + 0.1, 0.5)
          const k = pp(A + 0.7 + j * 0.2)
          if (k > 0)
            con(
              () => {
                F(caja(-430, -64, 860, 128, 22), mez(m ? '#2a5a7c' : '#8a3a50', '#23264a', f))
                ic(i, -360, 0, 0.78, '#ffe2b0', m ? '#2a5a7c' : '#8a3a50')
                letra(t2, -286, 2, 42, { al: 'left', w: 600 })
                if (m) ic('check', 360, 0, 0.8, '#6ee7b7')
                else {
                  F(caja(220, -36, 180, 72, 36), f > 0.5 ? '#4a5378' : '#e8435e')
                  letra(f > 0.5 ? 'Cerrada' : 'Cerrar', 310, 2, 32, { w: 600 })
                }
              },
              { x: 1180, y: 440 + j * 165, s: k, a: 1 - f * 0.4 },
            )
          if (!m) son('clic', p('desconocidas') + 0.2)
        })
      } else {
        cand(1180, 900, 1.3 * pp(k2 - 0.6), sua(k2 + 0.7, 0.3), { dig: cl(T, k2 - 0.3, k2 + 0.8) })
        if (T > n) {
          for (let i = 0; i < 2; i++) {
            R(
              circ(1180, 640, 330 + ((T * 0.6 + i / 2) % 1) * 120),
              `rgba(110,231,183,${1 - ((T * 0.6 + i / 2) % 1)})`,
              9,
            )
          }
          listo(1440, 560, n + 0.2)
        }
      }
    })
  },
  () => {
    L.patio()
    const e = p('Escucha,'),
      c1 = p('cree'),
      q = p('pregunta'),
      n = p('No')
    cam(() => {
      per('lia', 1360, 480, 1.08, { boca: hablan(A + 0.3, e + 0.6), cej: T > q ? 0.3 : 1, mira: -0.7, pose: 'pecho' })
      per('ana', 560, 480, 1.08, { boca: hablan(q, n), mira: 0.7, pose: T > n ? 'pecho' : T > q ? 'dice' : 'abajo' })
      if (T < e) globo(1100, 310, pp(A + 0.5), '', { w: 220, h: 120, fn: () => puntos() })
      ;[
        [e, 'globo', 'Escucha', '#2a6a8c'],
        [c1, 'corazon', 'Cree', '#a5344a'],
        [q, 'duda', 'Pregunta', '#c77a24'],
      ].forEach(([a, i, t2, k], j) => {
        if (T < n) ficha(700 + j * 260, 370, 0.7 * pp(a), i, t2, { c: k, luz: 0.35 })
      })
      if (T > n) {
        cartel(960, 340, 1.2 * pp(n), 'Decidir por ella', { c1: '#6a3a58', c2: '#42243e' })
        rayon(780, 340, 1140, 340, n + 0.6)
        llave(lerp(780, 1180, sua(n + 0.8, 0.8)), 620 - sin(sua(n + 0.8, 0.8) * PI) * 80, 1.1 * pp(n + 0.4), 1.57)
      }
    })
  },
  () => {
    const it = [
      ['Hoy', p('hoy,'), 'reloj', '#2a6a8c'],
      ['Esta semana', p('semana'), 'calend', '#c77a24'],
      ['Si vuelve a ocurrir', p('vuelve'), 'recarga', '#a5344a'],
    ]
    L.noche('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.35)
    cam(
      () => {
        const u = it.filter((x) => T > x[1]).length
        R('M260,800H1660', 'rgba(255,255,255,.18)', 16)
        const g = [0, 0.13, 0.5, 0.87][u],
          g0 = [0, 0, 0.13, 0.5][u],
          k = u ? eio(cl(T, it[u - 1][1] - 0.3, it[u - 1][1] + 0.4)) : 0
        const X = lerp(260, 1660, lerp(g0, g, k))
        R(`M260,800H${X}`, '#ffd27a', 16)
        it.forEach(([t2, a, i, q], j) => {
          const x = 442 + j * 518
          F(circ(x, 800, 26), T > a ? '#ffd27a' : '#4a5378')
          if (T < a) ficha(x, 540, 1.05, i, t2, { w: 360, c: '#33386a', a: 0.35 * ent(A + 0.4 + j * 0.25), tt: 32 })
          ficha(x, 540, 1.15 * pp(a), i, t2, { w: 360, c: q, luz: 0.35, tt: 32 })
        })
        per('ana', X, 770, 0.42, { paso: k > 0 && k < 1, boca: 's', mira: 0.5 })
      },
      { y: 560 },
    )
  },
  () =>
    repaso('ana', [
      ['corazon', 'Calma', p('Calma,')],
      ['hoja', 'Hechos', p('hechos')],
      ['grupo', 'Compañía', p('compañía.')],
    ]),
  () => {
    const d = p('decisión'),
      s = p('suya.')
    L.cielo(sua(A + 0.3, 3))
    cam(() => {
      per('vale', 1330, 500, 0.92, { boca: 's', mira: -0.6, som: 0.3, pose: 'abajo' })
      per('ana', 900, 480, 0.98, { boca: T > s ? 'r' : 's', mira: 0.1, som: 0.3, pose: T > s ? 'altoD' : 'abajo' })
      if (T < d)
        for (let i = 0; i < 4; i++)
          con(() => hoja(0, 0, 0.42, { n: 5, gr: 14, r: sin(T + i) * 0.1 }), {
            x: 330 + i * 110,
            y: 420 + sin(T * 1.5 + i) * 26 + i * 30,
            a: 1 - i * 0.22 * sua(p('todo'), 0.6),
          })
      if (T > d) {
        const u = sua(d, 1)
        luz(lerp(1500, 1055, u), lerp(250, 430, u), 200, '255,220,130', 0.8)
        llave(lerp(1500, 1055, u), lerp(250, 430, u), 1.1, lerp(-6, 0.1, u))
        if (T > s) chispa(1055, 430, s, 20)
      }
    })
  },
]
