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
    const n = p('nota.'),
      t2 = p('teme'),
      k0 = p('cuesta')
    L.pasillo()
    osc(0.25)
    cam(() => {
      per('ana', 760, 500, 1.1, { boca: T > k0 ? 't' : 's', cej: 1, mira: 0.7, pose: T > k0 ? 'pecho' : 'abajo' })
      const g = pp(n - 0.5)
      if (g > 0)
        con(
          () => {
            hoja(0, 0, 1, {
              t: 'Nota',
              tt: 56,
              n: 0,
              w: 300,
              h: 320,
              fn: () => letra('?', 0, 50, 190, { c: '#c22f50' }),
            })
            R('M0,-190V-900', '#c9d0ea', 6)
          },
          { x: 1360, y: 560, s: g, r: sin(T * 1.7) * 0.05 },
        )
      if (T > t2) con(() => ic('duda', 0, 0, 1.3, '#ffd27a'), { x: 560, y: 330 + sin(T * 2) * 8, s: pp(t2) })
      if (T > k0) globo(1010, 360, pp(k0), '', { w: 220, h: 120, d: -1, fn: () => puntos('#a5344a', 0.4) })
    })
  },
  () => {
    const t2 = p('todo'),
      b = p('Basta'),
      d = p('dudas.')
    L.suave('#161638', '#33275a', '#5a3450', '255,190,120', 0.4)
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
    const g0 = p('crecer'),
      p1 = p('Pero'),
      o = p('obliga'),
      s = p('siguiente')
    L.noche('#12122e', '#2e1a44', '#4a2a5a', '190,130,255', 0.3)
    cam(() => {
      const u = ent(g0 - 0.3, 1),
        v = sua(p1 - 0.2, 0.8)
      per('ana', 480, 500, 1.08, {
        boca: T > p1 ? 's' : 't',
        cej: T > p1 ? 0.2 : 1,
        mira: 0.7,
        pose: T > p1 ? 'dice' : 'pecho',
      })
      if (v < 1)
        con(
          () => {
            const r = lerp(90, 300, u)
            F(circ(0, 0, r), rg(0, 0, r, '#8a4aa0', '#3a1c58'))
            for (let i = 0; i < 8; i++)
              F(circ(Math.cos(i * 0.785 + T * 0.3) * r * 0.8, sin(i * 0.785 + T * 0.3) * r * 0.8, r * 0.42), '#5a2f7a')
            letra('Problema', 0, 0, 30 + u * 46)
          },
          { x: 1290, y: 600, a: 1 - v, s: 1 - 0.6 * v },
        )
      if (v > 0) {
        for (let i = 0; i < 4; i++) {
          const x = 900 + i * 230,
            on = i == 0
          con(
            () => {
              F(caja(-120, -40, 240, 80, 18), on ? '#1f8a66' : '#4a4a78')
              letra(['Contar', 'Paso 2', 'Paso 3', 'Paso 4'][i], 0, 2, 46, { w: 600 })
            },
            { x, y: 880 - i * 120, s: pp(p1 + i * 0.15, i ? 0 : 'pop') },
          )
        }
        if (T > o)
          cartel(1130, 360, 1.2 * pp(o), 'Tú pones el ritmo', { i: 'mano', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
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
        if (T > r) cartel(1390, 700, 1.1, q > 0.5 ? 'Inhala' : 'Exhala', { i: 'nube', c1: '#1f7a86', c2: '#124a5c' })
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
    const c0 = p('cinco'),
      e = p('Ese'),
      pr = p('presente.')
    L.cafe()
    const I = [
      ['reloj', '#2a7a9c'],
      ['libro', '#c77a24'],
      ['casa', '#7a4aa0'],
      ['hoja', '#1f8a66'],
      ['nota', '#a5344a'],
    ]
    cam(() => {
      osc(0.35 * (1 - sua(pr - 0.8, 1)))
      per('ana', 960, 560, 1.12, {
        boca: T > pr ? 'r' : 's',
        ojos: T < c0 - 0.4 ? 'c' : 0,
        mira: T > c0 && T < e ? sin((T - c0) * 2.2) : 0,
        pose: 'pecho',
      })
      I.forEach(([i, k], j) => {
        const a = c0 - 0.1 + j * 0.42,
          an = -PI + (j * PI) / 4,
          x = 960 + Math.cos(an) * 600,
          y = 700 + sin(an) * 330,
          g = pp(a)
        if (g > 0)
          con(
            () => {
              luz(0, 0, 150, '255,200,130', 0.4)
              F(circ(0, 0, 80), k)
              ic(i, 0, 0, 1, '#ffe9c0', k)
              F(circ(58, -58, 28), '#fff6e2')
              letra(String(j + 1), 58, -56, 34, { c: '#2a2350' })
            },
            { x, y, s: g },
          )
      })
      if (T > pr - 0.4) luz(960, 620, 600, '255,200,130', 0.35)
    })
  },
  () => {
    const m = p('mensajes'),
      e = p('enojo'),
      c0 = p('Primero'),
      r = p('respuesta.')
    L.cuarto({ dia: 1 })
    cam(() => {
      const f = sua(c0 - 0.2, 0.9)
      luz(1180, 600, 620, `${f < 0.5 ? '255,90,70' : '120,200,255'}`, 0.4)
      per('ana', 460, 500, 1.08, { boca: f > 0.5 ? 's' : 't', cej: 1 - f, mira: 0.7, pose: f > 0.5 ? 'pecho' : 'tel' })
      telf(1180, 610, 1.4, () => {
        F(caja(-90, -130, 180, 130, 18), mez('#e8435e', '#2a8ab0', f))
        letra(f < 0.5 ? '¡¡YA BASTA' : 'Lo respondo', 0, -82, 25)
        letra(f < 0.5 ? 'DE ESTO!!' : 'más tarde', 0, -46, 25)
        F(caja(-90, 150, 180, 44, 22), f < 0.5 ? '#c22f50' : '#3a4060')
        letra('Enviar', 0, 173, 24)
      })
      if (f < 0.6)
        for (let i = 0; i < 7; i++) {
          const q = (T * 1.1 + i * 0.37) % 1
          con(() => F('M0,30C-34,10 -20,-24 0,-52C20,-24 34,10 0,30Z', i % 2 ? '#ff9a3a' : '#ffd257'), {
            x: 1040 + i * 47,
            y: 330 - q * 50,
            s: (1 - q) * (1 - f),
            a: 1 - q,
          })
        }
      if (T > e && f < 0.3) malo(1290, 770, e, 1.1)
      if (T > r - 0.2) reloj(1580, 560, 1.15 * pp(r - 0.2), T * 0.8)
    })
  },
  () => {
    L.biblio()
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
    L.lab()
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
    const n = p('publica,'),
      v = p('varios'),
      m = p('Mientras'),
      c0 = p('control')
    L.suave('#141840', '#2c2458', '#5a2a48', '255,130,140', 0.3)
    cam(() => {
      const n0 = T < v - 0.2 ? 1 : T < m ? 4 : 12
      per('ana', 330, 510, 1.04, { boca: 't', cej: 0.6, mira: 0.7, pose: 'dice' })
      for (let i = 0; i < 12; i++) {
        const a = i < 1 ? A + 0.3 : i < 4 ? v - 0.2 + i * 0.12 : m + (i - 4) * 0.13,
          x = 760 + (i % 4) * 320,
          y = 420 + ((i / 4) | 0) * 200
        if (T > a) {
          if (i)
            R(`M${760 + ((i - 1) % 4) * 320},${420 + (((i - 1) / 4) | 0) * 200}L${x},${y}`, 'rgba(255,154,168,.45)', 5)
          con(
            () => {
              F(caja(-70, -84, 140, 168, 14), i ? '#a5344a' : '#1f8a66')
              ic('hoja', 0, -6, 0.95, '#ffe9e0', i ? '#a5344a' : '#1f8a66')
            },
            { x, y, s: pp(a, i % 3 ? 0 : 'pop') },
          )
        }
      }
      if (T > c0 - 0.4) {
        const u = 1 - sua(c0 - 0.4, 1.2) * 0.8
        con(
          () => {
            letra('Control', 0, -38, 36)
            F(caja(-210, -8, 420, 36, 18), '#23264a')
            F(caja(-210, -8, 420 * u, 36, 18), mez('#e8435e', '#1f8a66', cl(u, 0.3, 1)))
          },
          { x: 1240, y: 985 },
        )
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
    const a = p('aclara'),
      I = [
        ['grupo', 'Compañía', p('compañía,'), '#c77a24'],
        ['libro', 'Información', p('información,'), '#2a7a9c'],
        ['globo', 'Que me escuchen', p('escuchen.'), '#7a4aa0'],
      ],
      s = p('sabe')
    L.oficina()
    cam(() => {
      per('ana', 420, 480, 1.06, { boca: hablan(a, s), mira: 0.7, pose: 'dice' })
      per('vale', 1600, 480, 1.06, { boca: T > s ? 'r' : 's', mira: -0.7, pose: T > s ? 'pecho' : 'mesa' })
      mesa(880)
      I.forEach(([i, t2, b, k], j) => {
        const g = pp(b - 0.15),
          el = T > s && j == 2
        if (g > 0)
          con(
            () => {
              if (el) luz(0, 0, 340, '255,210,130', 0.5)
              F(caja(-260, -62, 520, 124, 26), k)
              ic(i, -190, 0, 0.85, '#ffe9c0', k)
              letra(t2, -120, 3, 40, { al: 'left' })
              if (el) ic('check', 215, -44, 0.7, '#6ee7b7')
            },
            { x: 1010, y: 370 + j * 150, s: g * (el ? 1.08 : 1) },
          )
      })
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
    const c0 = p('casos'),
      t2 = p('tendría'),
      l = p('límite'),
      s = p('sorpresas.')
    L.oficina()
    cam(() => {
      per('ana', 500, 480, 1.08, { boca: hablan(A + 0.3, t2 + 1.4), mira: 0.7, pose: 'dice' })
      per('rosa', 1440, 480, 1.08, {
        boca: hablan(l - 0.6, s + 0.3, 's'),
        mira: -0.7,
        pose: T > l - 0.6 ? 'ofrece' : 'mesa',
      })
      mesa(880)
      if (T < l - 0.6) globo(820, 320, pp(c0 - 0.4), ['¿Cuándo avisarían', 'a alguien más?'], { d: -1 })
      else
        hoja(970, 600, 1.05 * pp(l - 0.6), {
          t: 'Confidencialidad',
          tt: 36,
          n: 0,
          w: 420,
          h: 400,
          fn: () => {
            ;[
              ['Queda aquí', 'candado', '#1f8a66'],
              ['Si hay peligro, se avisa', 'alerta', '#c77a24'],
            ].forEach(([x, i, k], j) => {
              const g = pp(l - 0.2 + j * 0.5, 'lapiz')
              if (g > 0)
                con(
                  () => {
                    F(circ(0, 0, 28), k)
                    ic(i, 0, 0, 0.45, '#fff', k)
                    letra(x, 42, 2, 28, { al: 'left', w: 600, c: '#2a2350' })
                  },
                  { x: -160, y: -50 + j * 100, s: g },
                )
            })
          },
        })
      if (T > s - 0.3) cartel(970, 970, 1.15 * pp(s - 0.3), 'Mejor saberlo antes', { i: 'ojo' })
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
    const d = p('derechos'),
      r = p('procedimiento,'),
      o = p('otro')
    L.biblio()
    cam(() => {
      per('ana', 400, 500, 1.06, { boca: T > o ? 'r' : 's', mira: 0.7, pose: T > o ? 'pecho' : 'dice' })
      const k = sua(o - 0.4, 0.7)
      con(
        () => {
          ;[
            ['Mis derechos', '#2a7a9c', 'escudo', d],
            ['Cómo funciona', '#c77a24', 'libro', r],
          ].forEach(([t2, k1, i, a], j) =>
            ficha((j ? 1 : -1) * 220, 0, 1.2 * pp(a - 0.2), i, t2, { c: k1, luz: 0.3, tt: 36 }),
          )
        },
        { x: 1200, y: lerp(600, 520, k), s: 1 - 0.25 * k },
      )
      if (T > o - 0.3) {
        cal(1200, 820, 0.75 * pp(o - 0.3), 'OTRO', 'DÍA', {})
        cartel(1550, 820, 1.1 * pp(o + 0.1), 'Sin prisa', { i: 'reloj', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    const e = p('Es', 1),
      i2 = p('información.'),
      c1 = p('control.')
    L.suave('#121838', '#2a2f66', '#4a3a66', '140,190,255', 0.35)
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
    L.sala()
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
    const a = p('amenaza,'),
      t2 = p('termina,'),
      c0 = p('correo.'),
      r = p('rendirse.')
    L.oficina()
    cam(
      () => {
        const k = eio(cl(T, t2, t2 + 1.6))
        if (T < c0 - 0.4) {
          per('profe', 1450, 470, 1.1, { boca: hablan(a - 0.4, t2, 's'), cej: -0.5, mira: -0.7, pose: 'apuntaI' })
          puerta(150, 940, sua(t2, 0.6) * 0.9, { w: 260, h: 560 })
          per('ana', lerp(720, 290, k), 480, 1.08, {
            paso: k > 0 && k < 1,
            boca: 't',
            cej: T > t2 ? 0.2 : 1,
            mira: k > 0 ? -0.7 : 0.7,
            pose: T < t2 ? 'para' : 'abajo',
          })
          if (T > a - 0.2 && T < t2) con(() => ic('alerta', 0, 0, 1.5, '#ff6b7d'), { x: 1130, y: 380, s: pp(a - 0.2) })
          if (T > t2 && k < 0.9) globo(lerp(960, 560, k), 320, pp(t2), 'Terminamos aquí', { d: -1 })
        } else {
          per('ana', 460, 490, 1.08, { boca: T > r - 0.4 ? 'r' : 's', mira: 0.7, pose: T > r - 0.4 ? 'pecho' : 'mesa' })
          mesa(890)
          laptop(1000, 930, 1.25, () => {
            sobre(0, 0, 0.8, 0, { sello: '#1f8a66', si: 'check' })
          })
          if (T > r - 0.6)
            cartel(1000, 360, 1.3 * pp(r - 0.6), 'Salir también es cuidarse', {
              i: 'escudo',
              c1: '#1f8a66',
              c2: '#125a48',
              ki: '#fff',
            })
        }
      },
      { x: 960 + temb(a, 7) },
    )
  },
  () => {
    L.biblio()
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
    const r = p('represalia.'),
      f = p('fecha,'),
      e = p('expliquen')
    L.biblio()
    cam(() => {
      per('ana', 360, 500, 1.06, {
        boca: T > e - 0.4 ? 'h' : 's',
        mira: 0.7,
        cej: T < f - 0.6 ? 0.6 : 0,
        pose: T < f - 0.6 ? 'piensa' : 'dice',
      })
      if (T < f - 0.8) {
        con(
          () => {
            F(caja(-330, -150, 660, 300, 30), '#fff6e2')
            letra('Reunión cambiada', 0, -60, 54, { c: '#2a2350' })
            letra('de lunes a jueves', 0, 14, 42, { w: 600, c: '#6a5f80' })
          },
          { x: 1180, y: 560, s: pp(A + 0.3) },
        )
        con(() => ic('duda', 0, 0, 1.5, '#c77a24'), { x: 1480, y: 400, s: pp(r - 0.3) })
      } else {
        cal(960, 600, 1.25 * pp(f - 0.4), 'ABR', '9', { r: -0.04 })
        if (T > e - 0.5) globo(1360, 470, 1.35 * pp(e - 0.5), ['¿Cuál fue', 'el criterio?'], { d: -1 })
      }
    })
  },
  () => {
    L.lab()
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
    const b = p('borra'),
      g = p('guarda,'),
      c0 = p('cierra'),
      co = p('comparte')
    L.lab()
    cam(() => {
      per('ana', 340, 500, 1.05, {
        boca: T < g ? 't' : 's',
        cej: T < g ? 0.8 : 0.1,
        mira: 0.7,
        pose: T < g ? 'pecho' : 'apuntaD',
      })
      const ci = sua(g + 0.9, 0.4)
      if (T < c0 - 0.3) {
        for (let i = 0; i < 3; i++) {
          const u = eio(cl(T, g - 0.2 + i * 0.25, g + 0.5 + i * 0.25))
          if (u < 1)
            con(
              () => {
                F(caja(-150, -60, 300, 120, 22), '#ff8a9a')
                F(caja(-120, -26, 220, 16, 8), '#fff')
                F(caja(-120, 8, 150, 16, 8), '#fff')
              },
              {
                x: lerp(860 + i * 60, 1360, u),
                y: lerp(420 + i * 150, 760, u) - sin(u * PI) * 160,
                s: pp(A + 0.3 + i * 0.15) * (1 - 0.5 * u),
              },
            )
        }
        if (T > b && T < g - 0.3)
          con(
            () => {
              F(circ(0, 0, 70), '#5a6596')
              ic('equis', 0, 0, 0.9, '#fff')
            },
            { x: 1500, y: 480, s: pp(b) },
          )
        if (T > b && T < g - 0.3) rayon(1430, 410, 1570, 550, b + 0.3)
        if (T > g - 0.6) caj(1380, 960, 1.1 * pp(g - 0.6), 'Guardado', ci, { c: '#c77a24' })
        if (ci >= 1) listo(1620, 690, g + 1.4)
      } else {
        laptop(1160, 900, 1.6, () => {
          const f = sua(c0 + 0.3, 0.5)
          if (f < 1)
            con(
              () => {
                for (let i = 0; i < 4; i++)
                  F(caja(i % 2 ? -60 : -200, -110 + i * 56, 240, 42, 12), i % 2 ? '#ff6b7d' : '#ff9aa8')
              },
              { a: 1 - f },
            )
          if (f > 0.6) {
            ic('candado', 0, -30, 1.3, '#ffd27a')
            letra('Sesión cerrada', 0, 70, 40)
          }
        })
        son('clic', c0 + 0.3)
        if (T > co - 0.2) cartel(1160, 980, 1.1 * pp(co - 0.2), 'Equipo compartido', { i: 'grupo' })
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
    const s = p('señalada,'),
      h = p('historia'),
      n = p('nueve,')
    if (T < n - 1.3) {
      L.pasillo()
      cam(() => {
        per('vale', 620, 490, 1.08, { boca: 's', cej: 0.4, mira: 0.7, pose: T > h ? 'para' : 'abajo' })
        if (T < h - 0.4) {
          silueta(1400, 470, 1.2, { k: '#17142e' })
          R('M820,700H1130M1090,660L1130,700L1090,740', '#ffd27a', 14)
          malo(980, 560, s, 1.4)
        } else {
          globo(960, 350, 1.15 * pp(h - 0.3), 'Te cuento lo de Ana…', { d: -1, c: '#ffd9df' })
          rayon(730, 350, 1190, 350, h + 0.4)
          if (T > p('permiso.') - 0.3)
            cartel(1330, 640, 1.3 * pp(p('permiso.') - 0.3), 'Primero, su permiso', { i: 'candado' })
        }
      })
    } else nueveuno('ana', 'vale', n, 0, '')
  },
  () => {
    const it = [
      ['Hoy', p('hoy,'), 'reloj', '#2a6a8c'],
      ['Esta semana', p('semana'), 'calend', '#c77a24'],
      ['Si vuelve a ocurrir', p('vuelve'), 'recarga', '#a5344a'],
    ]
    L.suave('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.35)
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
  () => {
    const h = p('Hoy'),
      s = p('semana'),
      r = p('repite,')
    L.cielo(0.3)
    cam(() => {
      per('ana', 300, 500, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD', som: 0.3 })
      ;[
        [
          'Hoy',
          [
            ['carpeta', 'Guardar'],
            ['tel', 'Llamar'],
          ],
          h,
          '#1f8a66',
        ],
        ['Esta semana', [['lupa', 'Conocer el servicio']], s - 0.3, '#2a7a9c'],
        [
          'Si se repite',
          [
            ['casa', 'Salir'],
            ['campana', 'Avisar'],
          ],
          r - 0.4,
          '#a5344a',
        ],
      ].forEach(([t2, L2, a, k], j) => {
        const g = pp(a)
        if (g > 0)
          con(
            () => {
              F(caja(-205, -280, 410, 560, 30), k)
              letra(t2, 0, -215, 48)
              F(caja(-150, -170, 300, 4, 2), 'rgba(255,255,255,.4)')
              L2.forEach(([i, x], q) => {
                const y = L2.length > 1 ? -70 + q * 190 : 20
                ic(i, 0, y, 1.15, '#ffe9c0', k)
                letra(x, 0, y + 82, L2.length > 1 ? 38 : 33, { w: 600 })
              })
            },
            { x: 760 + j * 440, y: 650, s: g * 0.98 },
          )
      })
    })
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
