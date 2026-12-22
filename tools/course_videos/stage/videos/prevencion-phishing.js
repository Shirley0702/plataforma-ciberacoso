{
  const correo = (o = {}) => {
    F(caja(-232, -145, 464, 290, 0), '#f4eee2')
    F(caja(-232, -145, 464, 58, 0), o.bar || '#7a2a4a')
    ic('escudo', -198, -116, 0.42, '#ffe2b0', '#7a2a4a')
    letra('Universidad', -170, -115, 24, { al: 'left' })
    letra('Tu cuenta será bloqueada', 0, -54, 27, { c: '#2a2350' })
    letra('en 10 minutos', 0, -20, 27, { c: '#c22f50' })
    for (let i = 0; i < 2; i++) F(caja(-180, 8 + i * 20, i ? 240 : 360, 9, 4), '#cdbfae')
    const g = 1 + (o.br ? 0.05 * sin(T * 8) : 0)
    con(
      () => {
        if (o.br) luz(0, 0, 170, '255,90,110', 0.7)
        F(caja(-110, -28, 220, 56, 28), '#e8435e')
        letra('Verificar ahora', 0, 1, 23)
      },
      { y: 96, s: g },
    )
  }
  V['prevencion-phishing'] = [
    () => {
      L.biblio()
      const n = p('normal.'),
        pe = p('pestañas'),
        c1 = p('cosas')
      cam(() => {
        per('diego', 620, 480, 1.1, { boca: T > n ? 'r' : 's', mira: 0.6, pose: 'mesa' })
        mesa(890)
        laptop(1130, 940, 1.35, () => {
          for (let i = 0; i < 5; i++) {
            const k = pp(pe - 0.4 + i * 0.15, i < 3 ? 'pop' : 0)
            con(
              () => {
                F(caja(-42, -20, 84, 40, [10, 10, 0, 0]), ['#c77a24', '#2a7a9c', '#a5344a', '#1f8a66', '#7a4aa0'][i])
              },
              { x: -180 + i * 90, y: -124, s: k },
            )
          }
          for (let i = 0; i < 5; i++)
            F(
              caja(-190, -70 + i * 38, (i % 2 ? 260 : 380) * cl(T, A + 0.3 + i * 0.4, A + 0.9 + i * 0.4), 14, 6),
              '#5a6bb8',
            )
        })
        if (T > c1)
          for (let i = 0; i < 5; i++) {
            const y = 880 - i * 44 + cae(c1 + i * 0.14, 500, i % 2 ? 0 : 'hoja')
            F(caja(1500 - (i % 2) * 14, y - 34, 260, 38, 6), ['#a5344a', '#e39a27', '#2a7a9c', '#1f8a66', '#7a4aa0'][i])
            F(caja(1510 - (i % 2) * 14, y - 26, 240, 8, 3), '#fff0d8')
          }
        else {
          F(caja(240, 830, 70, 70, 10), '#e5a13a')
          for (let i = 0; i < 3; i++)
            con(() => R(`M${255 + i * 20},810q14,-20 0,-40q-14,-20 0,-40`, '#fff', 5), {
              a: 0.25 + 0.15 * sin(T * 2 + i),
            })
        }
      })
    },
    () => {
      L.biblio({ k: 0.6 })
      const co = p('correo:'),
        b = p('bloqueada'),
        d = p('diez'),
        s = p('susto,'),
        e = p('enlace.')
      cam(
        () => {
          const z = T > b ? (sin(T * 8) + 1) / 2 : 0
          luz(1220, 560, 800, '255,60,80', 0.4 * z)
          per('diego', 400, 490, 1.1, {
            boca: T > s - 0.6 ? 'h' : 't',
            cej: 1,
            mira: 0.7,
            pose: T > s - 0.6 ? 'cabeza' : 'mesa',
          })
          mesa(900)
          laptop(1220, 945, 1.75, () => {
            if (T > co + 0.3) correo({ br: T > b })
            else if (T > co - 0.5) sobre(0, lerp(-220, 0, sua(co - 0.5, 0.5)), 0.8, 0, { sello: '#a5344a' })
          })
          son('aviso', co)
          if (T > d - 0.2) {
            con(
              () => {
                F(caja(-130, -52, 260, 104, 24), '#1c0f24')
                const q = Math.max(0, 599 - Math.floor((T - d) * 37))
                letra(`${String((q / 60) | 0).padStart(2, '0')}:${String(q % 60).padStart(2, '0')}`, 0, 4, 72, {
                  c: '#ff8294',
                  g: '#ff4a64',
                })
              },
              { x: 1220, y: 300, s: pp(d - 0.2, 'golpe') },
            )
          }
          if (T > e - 1.2) {
            const m = ent(e - 1.2, 1)
            con(
              () => {
                F('M0,0V70L18,54L30,82L44,76L32,48L56,46Z', '#fff')
                R('M0,0V70L18,54L30,82L44,76L32,48L56,46Z', '#1c2346', 5)
              },
              { x: lerp(1560, 1310, m) + sin(T * 14) * 4, y: lerp(960, 850, m), s: 1.1 },
            )
          }
        },
        { x: 960 + temb(b, 7) },
      )
    },
    () => {
      L.noche('#141a44', '#2a2f66', '#4a2f56', '255,190,120', 0.3)
      const co = p('colores'),
        es = p('escudo'),
        r = p('real.'),
        c2 = p('copiar')
      cam(() => {
        if (T < c2 - 0.3) {
          laptop(960, 960, 2.05, () => correo())
          if (T > co) R(caja(484, 318, 952, 122, 12), `rgba(255,210,122,${ent(co)})`, 9)
          if (T > es)
            (R(circ(554, 379, 64), '#ffd27a', 9),
              escd(260, 560, 0.7 * pp(es), { i: 'libro', c: '#7a2a4a', lz: '255,170,190', luz: 0.35 }))
          if (T > r - 0.4) cartel(1690, 560, 1.1 * pp(r - 0.4), '¿Real?', { i: 'duda' })
        } else {
          escd(500, 600, 0.95, { i: 'libro', c: '#7a2a4a', lz: '255,170,190', luz: 0.35 })
          for (let i = 0; i < 6; i++) {
            const a = c2 + i * 0.24,
              u = ent(a, 0.5),
              x = lerp(500, 950 + (i % 3) * 290, u),
              y = lerp(600, 460 + ((i / 3) | 0) * 330, u)
            if (u > 0) escd(x, y, 0.62 * pp(a), { i: 'libro', c: '#7a2a4a', luz: 0.12 })
          }
          R('M680,600H790M765,575L792,600L765,625', '#ffd27a', 12)
          if (T > p('fácil.'))
            cartel(1240, 990, 1.15 * pp(p('fácil.')), 'Copiar y pegar', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      const t1 = p('tiempo'),
        en = p('engaño:'),
        pe = p('pensar.'),
        d = p('desconfiar.')
      L.noche('#120f2c', '#34163c', '#6a1f38', '255,80,100', 0.4)
      cam(() => {
        if (T < en - 0.3) {
          luz(620, 620, 480, '255,90,110', 0.5 + 0.3 * sin(T * 8))
          con(
            () => {
              F(caja(-330, -90, 660, 180, 90), lg(0, -90, 0, 90, '#ff7d8e', '#c22f50'))
              letra('Verificar ahora', 0, 4, 70)
            },
            { x: 640, y: 620, s: 1 + 0.04 * sin(T * 8) },
          )
          reloj(1430, 600, 2 * pp(t1 - 0.5), T * 3.4, { m: '#e8435e' })
        } else {
          per('diego', 560, 510, 1.1, { boca: 't', cej: 0.8, mira: 0.7, pose: T > pe ? 'piensa' : 'abajo' })
          const y = cae(en - 0.3, 900, 0)
          R(`M1590,-300V${330 + y}`, '#c9d0ea', 8)
          con(
            () => {
              R('M0,-20V170A90,90 0 0 1 -180,170V120', '#c9d0ea', 26)
              F('M-180,80L-225,150H-140Z', '#c9d0ea')
              sobre(-60, 20, 0.85, 0, { sello: '#c22f50', si: 'alerta', r: sin(T * 2) * 0.08 })
            },
            { x: 1590, y: 370 + y, r: sin(T * 1.6) * 0.05, s: 1.15 },
          )
          son('metal', en, 0.4)
          if (T > d - 1)
            cartel(1330, 930, 1.2 * pp(d - 1), 'Si te apura, desconfía', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      L.biblio()
      const d = p('detiene.'),
        r = p('Respira,'),
        m = p('mira'),
        v = p('ventaja.')
      cam(() => {
        const q = T > r ? (sin((T - r) * 1.8 - PI / 2) + 1) / 2 : 0
        for (let i = 0; i < 3; i++)
          con(() => F(circ(960, 600, 230 + i * 110 + q * 90), '#7dd3fc'), { a: (0.12 - 0.03 * i) * ent(d) })
        per('diego', 960, 490, 1.12, {
          boca: T > v ? 'r' : 's',
          ojos: T > r && T < m ? 'c' : 0,
          pose: T > r && T < m ? 'pecho' : 'abajo',
        })
        if (T > d - 0.2)
          con(
            () => {
              F(circ(0, 0, 110), '#33428a')
              R(circ(0, 0, 110), '#ffd27a', 8)
              for (const z of [-1, 1]) F(caja(z * 32 - 15, -50, 30, 100, 9), '#fff')
            },
            { x: 480, y: 470, s: pp(d - 0.2, 'golpe') },
          )
        if (T > m) {
          lupa(1440, 470 + sin(T * 2) * 10, 1.05 * pp(m), () => {
            F(circ(0, 0, 120), '#f4eee2')
            ic('ojo', 0, 0, 1.4, '#a5344a', '#f4eee2')
          })
        }
        if (T > v)
          cartel(960, 985, 1.1 * pp(v - 0.3), 'Unos segundos de ventaja', {
            i: 'reloj',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      })
    },
    () => {
      L.noche('#141a44', '#2c3070', '#4a3a6a', '140,190,255', 0.35)
      const l = p('letra'),
        c1 = p('cambiada.'),
        v = p('vista,')
      cam(() => {
        con(
          () => {
            F(caja(-640, -90, 1280, 180, 34), '#fff6e2')
            letra('De:', -590, 2, 52, { al: 'left', w: 600, c: '#8a7a92' })
          },
          { x: 960, y: 440, s: pp(A + 0.3) },
        )
        const T1 = 78,
          s1 = 'soporte@univers',
          s2 = 'l',
          s3 = 'dad.edu'
        const w1 = mide(s1, 600, T1),
          w2 = mide(s2, 600, T1),
          x0 = 510
        letra(s1, x0, 442, T1, { al: 'left', w: 600, c: '#2a2350' })
        letra(s2, x0 + w1 + 2, 442, T1, { al: 'left', w: 600, c: T > l ? '#e8435e' : '#2a2350' })
        letra(s3, x0 + w1 + w2 + 6, 442, T1, { al: 'left', w: 600, c: '#2a2350' })
        const lx = x0 + w1 + w2 / 2,
          k = sua(l - 1.2, 1.1)
        const X = lerp(560, lx, k)
        if (T < v - 0.2) {
          lupa(X, 442, 1.25 * pp(A + 0.8), () => {
            F(circ(0, 0, 120), '#fff6e2')
            if (k < 0.95)
              letra(['so', 'po', 'rt', 'e@', 'un', 'iv'][Math.min(5, (k * 7) | 0)], 0, 4, 100, { w: 600, c: '#2a2350' })
            else {
              F(circ(0, 0, 120), '#ffd9d4')
              letra('l', 0, 4, 150, { w: 700, c: '#e8435e' })
            }
          })
          if (T > c1 - 0.2) {
            const g = pp(c1 - 0.2)
            cartel(690, 860, 1.35 * g, 'universldad', { c1: '#a5344a', c2: '#6a1f38', i: 'cruz', ki: '#fff' })
            cartel(1290, 860, 1.35 * pp(c1 + 0.3), 'universidad', {
              c1: '#1f8a66',
              c2: '#125a48',
              i: 'check',
              ki: '#fff',
            })
          }
        } else {
          per('diego', 960, 680, 1, { boca: 'h', cej: 0.6, pose: 'piensa', mira: 0 })
          R(circ(lx, 442, 58), '#e8435e', 10)
        }
      })
    },
    () => {
      L.noche('#16143a', '#3a2450', '#5a2a48', '255,140,150', 0.3)
      const f = p('falso.'),
        m = p('mensaje')
      cam(() => {
        const k = sua(f - 0.3, 0.6)
        silueta(500, 480, 1.35, { k: '#0c0e24' })
        con(
          () => {
            F('M-92,-90C-92,-150 92,-150 92,-90V20C92,90 40,130 0,130C-40,130 -92,90 -92,20Z', '#c08a5c')
            F('M-96,-60C-100,-150 -40,-176 6,-172C60,-176 104,-140 96,-60C80,-110 40,-124 -30,-126Z', '#1d1a20')
            for (const q of [-1, 1]) F(circ(q * 36, -20, 11, 14), '#1a1016')
            R('M-26,56Q0,74 26,56', '#5c2420', 8)
          },
          { x: lerp(500, 690, k), y: lerp(480, 610, k), r: 0.35 * k, s: 1.0 },
        )
        cartel(500, 860, 1.1 * pp(A + 0.6), 'Nombre conocido', { i: 'persona' })
        if (T > m - 0.2) {
          sobre(1390, 540, 1.7 * pp(m - 0.2), sua(p('escrito,'), 0.5), {
            sello: '#1f8a66',
            si: 'check',
            fn: () => {
              hoja(0, 0, 0.5, { n: 4, gr: 14, w: 420, h: 260 })
            },
          })
          if (T > p('también.'))
            (con(() => ic('alerta', 0, 0, 1.6, '#ffb03a'), { x: 1390, y: 560, s: pp(p('también.')) }),
              cartel(1390, 860, 1.1 * pp(p('también.')), 'Bien escrito, pero falso', { c1: '#a5344a', c2: '#6a1f38' }))
        }
      })
    },
    () => {
      L.biblio()
      const ab = p('Abre'),
        co = p('conoce.'),
        al = p('Allí'),
        h = p('No', 1)
      cam(() => {
        per('diego', 290, 490, 1.02, { boca: T > al ? 'r' : 's', mira: 0.7, pose: 'apuntaD' })
        const k = sua(ab - 0.2, 0.7)
        con(
          () =>
            laptop(0, 0, 1.15, () => {
              correo({ br: T < ab })
            }),
          { x: lerp(1050, 800, k), y: 900, a: 1 - 0.35 * k },
        )
        if (T > A + 0.7)
          con(
            () => {
              R(circ(0, 0, 82), '#e8435e', 16)
              R('M-56,-56L56,56', '#e8435e', 16)
            },
            { x: lerp(1050, 800, k), y: 818 - 0, s: pp(A + 0.9) * lerp(1, 0.8, k) },
          )
        if (k > 0)
          laptop(1440, 930, 1.45 * pp(ab, 'pop'), () => {
            F(caja(-232, -145, 464, 290, 0), '#eef4f0')
            F(caja(-210, -128, 420, 44, 22), '#fff')
            R(caja(-210, -128, 420, 44, 22), '#1f8a66', 4)
            ic('candado', -184, -106, 0.3, '#1f8a66', '#fff')
            const s = 'universidad.edu',
              n = Math.max(0, Math.min(s.length, Math.floor((T - ab - 0.5) * 11)))
            letra(s.slice(0, n), -160, -105, 26, { al: 'left', w: 600, c: '#2a2350' })
            if (T > co) {
              ic('escudo', -150, -20, 0.7, '#1f8a66', '#eef4f0')
              letra('Mi cuenta', -100, -18, 34, { al: 'left', c: '#2a2350' })
            }
            if (T > al) {
              F(caja(-180, 30, 360, 70, 18), '#d2f0e0')
              letra('Todo en orden', 20, 66, 34, { c: '#14704f' })
              ic('check', -140, 64, 0.55, '#1f8a66')
            }
          })
        if (T > al + 0.6) listo(1740, 460, al + 0.8, 1)
      })
    },
    () => {
      L.oficina()
      const l = p('llama'),
        f = p('falso.'),
        n = p('número'),
        v = p('venía')
      cam(() => {
        per('diego', 380, 490, 1.06, { boca: hablan(A + 0.4, f - 1), mira: 0.7, pose: 'tel' })
        per('rosa', 1530, 480, 1.06, { boca: hablan(f - 1, n - 0.4), mira: -0.7, pose: 'diceI' })
        mesa(890)
        if (T < n - 0.4) {
          R(`M560,560Q960,${330 + sin(T * 3) * 20} 1340,540`, 'rgba(255,210,122,.35)', 8)
          for (let i = 0; i < 4; i++) {
            const u = (T * 0.6 + i / 4) % 1
            const uu = T > f - 1 ? 1 - u : u
            F(circ(lerp(560, 1340, uu), 550 - sin(uu * PI) * 160, 12), '#ffd27a')
          }
          if (T > f - 0.5)
            con(
              () => {
                sobre(0, 0, 1, 0, { sello: '#c22f50', si: 'alerta' })
                malo(130, -80, f, 1)
              },
              { x: 960, y: 600, s: pp(f - 0.6) },
            )
        } else {
          cartel(960, 430, 1.2 * pp(n - 0.2), 'Página oficial', {
            i: 'check',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
          if (T > v - 0.4) {
            cartel(960, 570, 1.2 * pp(v - 0.4), 'Número del mensaje', { c1: '#6a3a58', c2: '#42243e' })
            rayon(740, 570, 1180, 570, v + 0.4)
          }
        }
      })
    },
    () => {
      L.biblio()
      const n = p('no'),
        r = p('Reenviarlo'),
        a = p('alguien')
      cam(() => {
        per('diego', 380, 490, 1.06, { boca: 's', mira: 0.7, pose: T > n && T < r ? 'para' : 'apuntaD' })
        if (T < r - 0.2) {
          const k = sua(A + 0.6, 0.5)
          laptop(1120, 940, 1.6, () => {
            if (k < 1) con(() => correo(), { s: 1 - k, a: 1 - k })
            else ic('check', 0, 0, 1.6, '#58e0a6', '#26356f')
          })
          if (T > n)
            con(
              () => {
                F(circ(0, 0, 90), '#33428a')
                ic('enlace', 0, 0, 1.1, '#fff')
                R('M-60,-60L60,60', '#e8435e', 16)
              },
              { x: 1600, y: 420, s: pp(n) },
            )
        } else {
          const P = [
            ['iris', 930],
            ['teo', 1290],
            ['lia', 1650],
          ]
          P.forEach(([n2, x], i) =>
            per(n2, x, 520, 0.92, { boca: T > a ? 't' : 's', cej: T > a ? 1 : 0, mira: -0.5, pose: 'abajo' }),
          )
          P.forEach(([, x], i) => {
            const b = r + 0.3 + i * 0.4,
              u = eio(cl(T, b, b + 0.8))
            if (u > 0)
              sobre(lerp(560, x, u), lerp(600, 340, u) - sin(u * PI) * 80, 0.55, 0, {
                sello: '#c22f50',
                si: 'alerta',
                r: sin(T * 3 + i) * 0.08,
              })
            son('hoja', b)
          })
          if (T > a) luz(1290, 340, 700, '255,80,100', 0.35)
        }
      })
    },
    () => {
      const r = p('reporta,'),
        a = p('aviso'),
        t2 = p('toda')
      L.patio()
      osc(0.25 * (1 - sua(t2 - 0.5, 1)))
      cam(() => {
        per('diego', 400, 490, 1.06, { boca: hablan(A + 0.3, a, T > t2 ? 'r' : 's'), mira: 0.7, pose: 'dice' })
        if (T < a - 0.4) {
          telf(960, 590, 1.35, () => {
            sobre(0, -70, 0.5, 0, { sello: '#c22f50', si: 'alerta' })
            F(caja(-80, 50, 160, 62, 31), T > r ? '#1f8a66' : '#e8a24a')
            letra(T > r ? 'Reportado' : 'Reportar', 0, 82, 26)
          })
          son('clic', r)
          if (T > r) listo(1130, 380, r + 0.2, 1.1)
        } else {
          const k = ent(a - 0.2, 1.6)
          campana(960, 470, 1.4)
          const P = [
            ['iris', 800],
            ['teo', 1015],
            ['lia', 1230],
            ['sam', 1445],
            ['noa', 1660],
          ]
          P.forEach(([n, x], i) => per(n, x, 600, 0.78, { boca: T > t2 ? 'r' : 's', mira: -0.3, pose: 'abajo' }))
          con(() => {
            const z = new Path2D(`M${1230 - 600 * k},1040A${600 * k},${700 * k} 0 0 1 ${1230 + 600 * k},1040`)
            F(z, 'rgba(110,231,183,.13)')
            R(z, '#6ee7b7', 14)
          }, {})
          if (T > t2) escd(1230, 345, 0.34 * pp(t2), { i: 'check' })
        }
      })
    },
    () => {
      L.cuarto()
      const cl1 = p('clic?'),
        t2 = p('todo'),
        cb = p('Cambia'),
        co = p('correo.'),
        m = p('rápido')
      cam(() => {
        per('diego', 350, 500, 1.06, {
          boca: T > t2 ? 's' : 't',
          cej: T > t2 ? 0.2 : 1,
          mira: 0.7,
          pose: T < t2 ? 'cabeza' : 'dice',
        })
        if (T < cb - 0.4) {
          con(
            () => {
              F('M0,0V70L18,54L30,82L44,76L32,48L56,46Z', '#fff')
              R('M0,0V70L18,54L30,82L44,76L32,48L56,46Z', '#1c2346', 4)
            },
            { x: 1130, y: 480, s: 3.2 * pp(A + 0.4, 'clic') },
          )
          for (let i = 0; i < 8; i++)
            con(() => R('M0,-60V-110', '#ff6b7d', 12), {
              x: 1130,
              y: 480,
              r: (i * PI) / 4,
              a: 1 - cl(T, cl1 + 0.4, cl1 + 1),
            })
          if (T > t2 - 0.3)
            cartel(1160, 880, 1.25 * pp(t2 - 0.3), 'Todavía hay solución', {
              i: 'corazon',
              c1: '#1f8a66',
              c2: '#125a48',
              ki: '#fff',
            })
        } else {
          laptop(1030, 900, 1.45, () => {
            letra('Nueva clave', 0, -90, 34, { w: 600 })
            F(caja(-180, -50, 360, 76, 18), '#fff')
            for (let i = 0; i < 8; i++)
              if (T > cb + i * 0.15) {
                F(circ(-140 + i * 40, -12, 12), '#2a2350')
                son('tecla', cb + i * 0.15, 0.5)
              }
            if (T > cb + 1.4) ic('check', 0, 84, 0.8, '#58e0a6')
          })
          if (T > co - 0.6) ficha(1610, 430, 0.95 * pp(co - 0.6), 'sobre', 'Primero', { c: '#c77a24', luz: 0.6 })
          if (T > m - 0.6) reloj(1610, 790, 1.15 * pp(m - 0.6), T * 4)
        }
      })
    },
    () => {
      L.sala()
      const c1 = p('cierra'),
        s = p('segundo'),
        av = p('avisa'),
        v = p('vergüenza.'),
        q = p('cualquiera')
      cam(() => {
        if (T < av - 0.4) {
          per('diego', 300, 490, 1.03, { boca: 's', mira: 0.7, pose: 'apuntaD' })
          const f = sua(p('reconoce,'), 0.5)
          con(
            () => {
              F(caja(-400, -80, 800, 160, 28), mez('#8a2f4a', '#23264a', f))
              ic('laptop', -310, 0, 1, '#ffe2b0', '#8a2f4a')
              letra('Equipo desconocido', -230, 2, 42, { al: 'left', w: 600 })
              ic(f > 0.5 ? 'check' : 'cruz', 330, 0, 0.8, f > 0.5 ? '#6ee7b7' : '#ff9aa8')
            },
            { x: 1080, y: 420, s: pp(c1), a: 1 - 0.4 * f },
          )
          if (T > s - 0.5) {
            cand(920, 900, 0.72 * pp(s - 0.5), 1)
            cand(1240, 900, 0.72 * pp(s, 'golpe'), sua(s + 0.3, 0.3), { c: '#3fd092' })
          }
        } else {
          per('rosa', 1500, 480, 1.05, { boca: 's', mira: -0.7, pose: T > v ? 'pecho' : 'mesa' })
          per('diego', 440, 490, 1.05, { boca: hablan(av, q, 's'), cej: 0.3, mira: 0.7, pose: 'dice' })
          if (T < v + 0.3) globo(860, 320, pp(av), 'Me pasó esto', { d: -1 })
          else globo(1130, 320, pp(v + 0.3), 'Gracias por avisar')
          if (T > q)
            [760, 960, 1160].forEach((x, i) => {
              silueta(x, 680, 0.6, { k: '#6a5a9a' })
              corz(x, 850, 0.14 * pp(q + i * 0.15))
            })
        }
      })
    },
    () => {
      L.biblio()
      const co = p('comparar'),
        it = [
          ['Prisa', p('prisa,'), -20],
          ['Enlace', p('enlace'), 96],
          ['Dirección', p('dirección.'), -115],
        ]
      cam(() => {
        per('diego', 210, 520, 0.95, { boca: hablan(A, 99), mira: 0.7, pose: 'mesa' })
        per('iris', 1720, 520, 0.95, { boca: 's', mira: -0.7, pose: 'piensa' })
        const mk = (x, ok) =>
          con(
            () => {
              const z = caja(-245, -190, 490, 400, 18)
              somb(() => F(z, '#000'))
              if (ok) {
                F(z, '#f4eee2')
                F(caja(-245, -190, 490, 64, [18, 18, 0, 0]), '#7a2a4a')
                ic('escudo', -206, -158, 0.42, '#ffe2b0', '#7a2a4a')
                letra('universidad.edu', -176, -156, 28, { al: 'left' })
                letra('Horario de matrícula', 0, -70, 32, { c: '#2a2350' })
                for (let i = 0; i < 4; i++) F(caja(-190, -20 + i * 36, i % 2 ? 260 : 380, 12, 5), '#cdbfae')
              } else {
                F(z, '#f4eee2')
                F(caja(-245, -190, 490, 64, [18, 18, 0, 0]), '#7a2a4a')
                ic('escudo', -206, -158, 0.42, '#ffe2b0', '#7a2a4a')
                letra('universldad.edu', -176, -156, 28, { al: 'left' })
                letra('¡Tienes 10 minutos!', 0, -70, 32, { c: '#c22f50' })
                for (let i = 0; i < 2; i++) F(caja(-190, -20 + i * 36, i % 2 ? 260 : 380, 12, 5), '#cdbfae')
                F(caja(-120, 80, 240, 66, 33), '#e8435e')
                letra('Verificar', 0, 114, 30)
              }
            },
            { x, y: 600, s: 0.98 * pp(A + 0.4 + (ok ? 0 : 0.4)) },
          )
        mk(690, 1)
        mk(1240, 0)
        if (T > co) (listo(935, 410, co + 0.2, 0.8), malo(1485, 410, co + 0.6, 0.8))
        ;[
          [it[0][1], 530, 72],
          [it[1][1], 712, 88],
          [it[2][1], 445, 58],
        ].forEach(([a, y, h], i) => {
          if (T > a)
            (R(
              caja(1240 - (i == 1 ? 135 : 225), y - h / 2, i == 1 ? 270 : 450, h, 18),
              `rgba(255,190,60,${ent(a, 0.2)})`,
              9,
            ),
              cartel(1240, 870 + 0 * i, 0.0001, ''),
              son('raya', a))
        })
        it.forEach(([t2, a], i) => {
          if (T > a)
            cartel(960 + (i - 1) * 330, 930, 1.1 * pp(a + 0.1), t2, {
              i: ['reloj', 'enlace', 'sobre'][i],
              c1: '#a5344a',
              c2: '#6a1f38',
            })
        })
      })
    },
    () =>
      repaso('diego', [
        ['reloj', 'Pausa', p('pausa,')],
        ['lupa', 'Revisa', p('revisa')],
        ['check', 'Confirma', p('confirma.')],
      ]),
    () => {
      const s = p('segundos.'),
        d = p('desarman'),
        e = p('engaños.')
      L.noche('#121738', '#2a2c62', '#4a2f5a', '140,200,255', 0.35)
      cam(() => {
        for (let i = 0; i < 3; i++) {
          const a = p('tres') + i * 0.28
          con(
            () => {
              F(caja(-150, 0, 300, 400, [16, 16, 0, 0]), ['#2a7a9c', '#7a4aa0', '#1f8a66'][i])
              letra(String(i + 1), 0, 64, 80)
            },
            { x: 330 + i * 250, y: lerp(1300, 930 - i * 80, ent(a, 0.4)), s: 1 },
          )
          son('golpe', a + 0.25, 0.5)
        }
        const u = T < p('tres') + 0.3 ? 0 : Math.min(3, Math.floor((T - p('tres') - 0.1) / 0.42) + 0),
          k = Math.min(2, Math.max(0, u - 1))
        per('diego', 330 + k * 250, 930 - k * 80 - 716 * 0.58, 0.58, {
          boca: 'r',
          mira: 0.6,
          pose: T > d ? 'altoD' : 'abajo',
        })
        const f = sua(d, 0.7)
        const Y = 330
        R(`M1450,-300V${Y - 20}`, '#c9d0ea', 8)
        con(
          () => {
            R('M0,-20V170A90,90 0 0 1 -180,170V120', '#c9d0ea', 26)
          },
          { x: 1450, y: Y + 40, r: sin(T * 1.7) * 0.05, s: 1.1 },
        )
        for (const g of [-1, 1])
          con(
            () => {
              c.save()
              c.clip(g < 0 ? caja(-170, -130, 170, 260, 0) : caja(0, -130, 170, 260, 0))
              sobre(0, 0, 1, 0, { sello: '#c22f50', si: 'alerta' })
              c.restore()
            },
            { x: 1370 + g * f * 150, y: Y + 90 + f * f * 420, r: g * f * 0.8, a: 1 - f * 0.7 },
          )
        if (T > d) chispa(1370, Y + 90, d, 18, '#ff9aa8')
        if (T > e) listo(1420, 700, e, 1.4)
        if (T > s - 0.3 && T < d) reloj(1000, 400, 0.9 * pp(s - 0.3), T * 5)
      })
    },
    () => {
      const s = p('Solo'),
        m = p('momento')
      L.cielo(sua(s - 0.4, 2.4))
      cam(() => {
        per('diego', 960, 480, 0.98, { boca: T > m ? 'r' : 's', mira: 0, som: 0.3, pose: T > m ? 'pecho' : 'abajo' })
        if (T < s)
          for (let i = 0; i < 9; i++) {
            const g = (i / 9) * PI * 2 + T * 0.25
            con(() => sobre(0, 0, 0.45, 0, { sello: '#c22f50', si: 'alerta' }), {
              x: 960 + cos(g) * 620,
              y: 560 + sin(g) * 220,
              a: (0.6 + 0.3 * sin(g)) * (1 - sua(s - 0.5, 0.5)),
              s: pp(A + 0.2 + i * 0.08, i < 4 ? 'hoja' : 0),
            })
          }
        else {
          reloj(500, 470, 1.15 * pp(s + 0.1), (T - s) * 1.2)
          if (T > m) (escd(1430, 520, 0.72 * pp(m), { i: 'check' }), chispa(1430, 520, m + 0.1, 20))
        }
      })
    },
  ]
  function campana(x, y, s) {}
}
