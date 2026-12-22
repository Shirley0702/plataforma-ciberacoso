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
      const z = p('plazo'),
        e = p('explica,'),
        c0 = p('comprobarlo'),
        m = p('miedo.')
      L.noche('#141a44', '#2c2c62', '#5a2a48', '255,140,150', 0.3)
      cam(() => {
        const g = pp(A + 0.2)
        con(
          () => {
            F(caja(-330, -330, 660, 660, 28), '#fff6e2')
            F(caja(-330, -330, 660, 100, [28, 28, 0, 0]), '#1f8a66')
            letra('Aviso real', 0, -278, 50)
            ;[
              ['Fecha: 30 de mayo', z],
              ['Motivo: actualización', e - 0.2],
              ['Míralo en el portal', c0 - 0.3],
            ].forEach(([t2, a], j) => {
              const k = pp(a)
              if (k > 0)
                con(
                  () => {
                    ic('check', -265, 0, 0.7, '#1f8a66', '#fff6e2')
                    letra(t2, -215, 3, 42, { al: 'left', w: 600, c: '#2a2350' })
                  },
                  { y: -140 + j * 130, s: k },
                )
            })
          },
          { x: 530, y: 640, s: 0.98 * g },
        )
        if (T > m - 1.3)
          con(
            () => {
              F(caja(-330, -330, 660, 660, 28), '#3a1430')
              F(caja(-330, -330, 660, 100, [28, 28, 0, 0]), '#d63a58')
              letra('Engaño', 0, -278, 50)
              con(() => ic('alerta', 0, 0, 3, '#ffb03a'), { y: -60, s: 1 + 0.05 * sin(T * 10) })
              letra('¡¡YA!! ¡¡ÚLTIMO', 0, 130, 48)
              letra('AVISO!!', 0, 196, 48)
            },
            { x: 1390 + temb(m - 1.3, 10), y: 640, s: 0.98 * pp(m - 1.3) },
          )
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
        m = p('archivo')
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
        const tr = p('trampa.')
        if (T > m - 0.3) {
          sobre(1390, 540, 1.7 * pp(m - 0.3), sua(m, 0.5), {
            sello: '#c77a24',
            si: 'enlace',
            fn: () => {
              hoja(0, 0, 0.5, {
                n: 0,
                w: 420,
                h: 300,
                fn: () => {
                  ic('carpeta', 0, -40, 1.5, '#33428a', '#fff6e2')
                  letra('factura.zip', 0, 80, 54, { w: 600, c: '#2a2350' })
                },
              })
            },
          })
          if (T > tr - 0.2) {
            con(() => ic('alerta', 0, 0, 1.6, '#ffb03a'), { x: 1390, y: 560, s: pp(tr - 0.2) })
            cartel(1390, 860, 1.1 * pp(tr), 'No lo abras', { c1: '#a5344a', c2: '#6a1f38' })
          }
        }
      })
    },
    () => {
      const l = p('llega'),
        pr = p('pregunta'),
        m = p('medio,'),
        n = p('nombre')
      L.biblio()
      cam(() => {
        per('diego', 400, 500, 1.06, {
          boca: hablan(pr - 0.2, m + 0.4),
          mira: 0.7,
          cej: T < pr ? 0.6 : 0,
          pose: T > pr - 0.3 ? 'tel' : 'piensa',
        })
        if (T < n - 0.3) {
          sobre(980, 600, 1.05 * pp(l), 0, { sello: '#c77a24', si: 'enlace' })
          if (T > l + 0.3) cartel(980, 810, 1.0 * pp(l + 0.3), 'tarea_final.zip', { i: 'carpeta' })
          if (T > pr - 0.3) {
            telf(1480, 600, 1.15 * pp(pr - 0.3), () => {
              ic('tel', 0, -110, 1, '#6ee7b7')
              letra('Llamando…', 0, -20, 28)
              letra('¿Me enviaste', 0, 40, 24, { w: 600 })
              letra('un archivo?', 0, 74, 24, { w: 600 })
            })
            for (let i = 0; i < 3; i++) {
              const q = ((T - pr) * 0.8 + i / 3) % 1
              con(() => R(circ(1480, 600, 170 + q * 150), '#6ee7b7', 6), { a: (1 - q) * 0.6 })
            }
          }
        } else {
          con(
            () => {
              F(caja(-300, -75, 600, 150, 30), '#fff6e2')
              F(circ(-215, 0, 48), '#7a4aa0')
              ic('persona', -215, 0, 0.9, '#fff', '#7a4aa0')
              letra('Prof. Andrade', -140, 3, 52, { al: 'left', c: '#2a2350' })
            },
            { x: 1150, y: 470, s: pp(n - 0.3) },
          )
          if (T > p('quién') - 0.3)
            con(
              () => {
                silueta(0, 0, 0.75, { k: '#0c0a1e' })
                ic('duda', 0, -60, 0.9, '#ff8a9a')
              },
              { x: 1150, y: 760, s: pp(p('quién') - 0.3) },
            )
        }
      })
    },
    () => {
      const c0 = p('comprimidos,'),
        a = p('activar'),
        e = p('esconder'),
        d = p('dañino.')
      L.noche('#1a1238', '#33205a', '#5a2038', '255,120,100', 0.35)
      cam(() => {
        per('diego', 330, 510, 1.04, { boca: T > e ? 't' : 's', cej: 0.5, mira: 0.7, pose: T > e ? 'para' : 'dice' })
        if (T < e - 0.4) {
          ficha(880, 560, 1.2 * pp(c0 - 0.5), 'carpeta', 'fotos.zip', { c: '#c77a24', luz: 0.3 })
          if (T > a - 0.3)
            con(
              () => {
                F(caja(-270, -190, 540, 380, 24), '#eef0fa')
                letra('Este archivo pide', 0, -120, 38, { w: 600, c: '#5a5270' })
                letra('activar permisos', 0, -66, 44, { c: '#2a2350' })
                F(caja(-190, 20, 380, 90, 45), '#c22f50')
                letra('Habilitar todo', 0, 68, 40)
              },
              { x: 1440, y: 570, s: pp(a - 0.3) },
            )
          if (T > a + 1) malo(1640, 640, a + 1, 1.2)
        } else {
          const u = ent(e - 0.2, 0.7)
          con(
            () => {
              F(caja(-300, -70, 600, 340, 20), lg(0, -70, 0, 270, '#8a4aa0', '#4a2468'))
              F(caja(-60, -70, 120, 340, 0), '#e8a24a')
            },
            { x: 1150, y: 690 },
          )
          con(
            () => {
              const w = sin(T * 7) * 0.06
              for (const z of [-1, 1])
                for (let i = 0; i < 3; i++)
                  R(`M${z * 70},${-30 + i * 46}q${z * 70},${-30 + i * 20} ${z * 110},${20 + i * 20}`, '#c22f50', 14)
              F(circ(0, 0, 100, 120), lg(0, -120, 0, 120, '#ff6b7d', '#a5203e'))
              for (const z of [-1, 1]) {
                F(circ(z * 36, -40, 20), '#fff')
                F(circ(z * 36 + 4, -36, 9), '#1a1016')
              }
              R('M-40,20Q0,-10 40,20', '#4a0f22', 9)
              R(`M-40,-110L-70,-165M40,-110L70,-165`, '#c22f50', 10)
            },
            { x: 1150, y: lerp(680, 500, u), s: lerp(0.4, 1, u) },
          )
          con(
            () => {
              F(caja(-320, -50, 640, 90, 16), '#a55abf')
              F(caja(-66, -50, 132, 90, 0), '#ffc06a')
            },
            { x: 1150 + u * 190, y: 620 - u * 280, r: u * 0.7 },
          )
          if (T > d - 0.4)
            cartel(1150, 1000, 1.15 * pp(d - 0.4), 'Programa dañino', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      const a = p('Antes,'),
        h = p('Hoy'),
        n = p('nombre.'),
        q = p('no', 0),
        pr = p('prueba')
      L.biblio()
      cam(() => {
        osc(0.25)
        const o = (x, t0, ti, k, L2, f) =>
          con(
            () => {
              F(caja(-340, -250, 680, 500, 26), '#fff6e2')
              F(caja(-340, -250, 680, 84, [26, 26, 0, 0]), k)
              letra(ti, 0, -206, 42)
              L2.forEach((t2, i) => letra(t2, -290, -100 + i * 80, 42, { al: 'left', w: 600, c: '#2a2350' }))
              f && f()
            },
            { x, y: 610, s: 0.98 * pp(t0) },
          )
        o(520, a + 0.1, 'Antes', '#7a5a90', ['Estimado cliemte:', 'su cuenta a sido', 'bloqeada. Aga clic.'], () => {
          if (T > p('faltas.') - 0.8)
            for (const [x1, x2, y] of [
              [-85, 75, -70],
              [-10, 15, 10],
              [-290, -100, 90],
            ])
              R(`M${x1},${y}q10,-10 20,0t20,0t20,0` + (x2 - x1 > 70 ? 't20,0t20,0t20,0' : ''), '#e8435e', 6)
        })
        o(1400, h, 'Hoy', '#a5344a', ['Hola, Diego:', 'Detectamos un acceso', 'inusual en tu cuenta.'], () => {
          if (T > n - 0.3) R(caja(-190, -132, 150, 64, 14), '#e8a24a', 6)
        })
        if (T > pr - 0.3)
          cartel(960, 960, 1.25 * pp(pr - 0.3), 'Bien escrito no es real', {
            i: 'alerta',
            c1: '#a5344a',
            c2: '#6a1f38',
          })
      })
    },
    () => {
      const m = p('mira'),
        b = p('botón'),
        a = p('apuntar')
      L.noche('#141a44', '#2c3070', '#4a3a6a', '140,190,255', 0.35)
      cam(() => {
        per('diego', 330, 510, 1.05, { boca: 's', mira: 0.7, cej: T > a ? 0.7 : 0, pose: 'apuntaD' })
        con(
          () => {
            F(caja(-330, -90, 660, 180, 90), lg(0, -90, 0, 90, '#ff7d8e', '#c22f50'))
            letra('Verificar ahora', 0, 4, 70)
            F('M0,0V74L20,58L34,90L50,82L36,52L62,50Z', '#fff')
          },
          { x: 1180, y: 440, s: pp(A + 0.2) },
        )
        if (T > m - 0.2) {
          const g = pp(m - 0.2)
          R('M1180,540V620', '#ffd27a', 8)
          con(
            () => {
              F(caja(-470, -70, 940, 140, 26), '#fff6e2')
              ic('enlace', -400, 0, 0.9, '#c22f50', '#fff6e2')
              letra(T > a - 0.3 ? 'premios-gratis.xyz' : '¿A dónde lleva?', -330, 3, 56, {
                al: 'left',
                w: 600,
                c: T > a - 0.3 ? '#c22f50' : '#2a2350',
              })
            },
            { x: 1180, y: 690, s: g },
          )
        }
        if (T > a)
          (malo(1610, 620, a + 0.2, 1.2),
            cartel(1180, 880, 1.15 * pp(a + 0.2), 'No es tu universidad', {
              i: 'alerta',
              c1: '#a5344a',
              c2: '#6a1f38',
            }))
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
      const pr = p('préstame'),
        l = p('llama.'),
        n = p('No'),
        e = p('entrado')
      L.cuarto()
      cam(() => {
        per('diego', 400, 500, 1.07, { boca: hablan(l - 0.3, n), cej: 0.5, mira: 0.7, pose: 'tel' })
        if (T < l - 0.4) {
          telf(1160, 620, 1.6, () => {
            F(caja(-98, -203, 196, 50, 0), '#141a3c')
            letra('Vale', 0, -166, 22)
            con(
              () => {
                F(caja(-88, -46, 176, 92, 18), '#e8607a')
                letra('Préstame dinero,', 0, -16, 20)
                letra('¡es urgente!', 0, 14, 22)
              },
              { y: -60, s: pp(pr - 0.3) },
            )
          })
        } else {
          const f = T > n
          per('vale', 1500, 500, 1.05, {
            boca: hablan(n - 0.1, n + 1.4),
            cej: 0.7,
            mira: -0.7,
            pose: f && T < e ? 'para' : 'tel',
          })
          R(`M560,${420}Q960,${250 + sin(T * 3) * 10} 1350,420`, 'rgba(110,231,183,.75)', 8)
          if (f) globo(1230, 330, pp(n - 0.1), '¡Yo no fui!')
          if (T > e - 0.4) {
            con(
              () => {
                F(caja(-160, -105, 320, 210, 20), '#3a1430')
                silueta(-60, 10, 0.42, { k: '#0c0a1e' })
                ic('llave', 70, 0, 1.1, '#ffd27a')
              },
              { x: 960, y: 640, s: pp(e - 0.4) },
            )
            cartel(960, 830, 1.1 * pp(e), 'Cuenta usada por otro', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
          }
        }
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
      const c0 = p('contraseña'),
        k = p('código'),
        n = p('no'),
        r = p('real')
      L.cuarto()
      cam(() => {
        per('diego', 430, 500, 1.08, {
          boca: T > r ? 's' : 't',
          cej: T > n ? 0 : 0.6,
          mira: 0.7,
          pose: T > n - 0.2 ? 'para' : 'tel',
        })
        silueta(1600, 470, 1.25, { k: '#0c0e24' })
        if (T < n - 0.1)
          globo(1310, 330, pp(A + 0.3), T < k - 0.4 ? '¿Tu contraseña?' : '¿Tu código?', { c: '#ffd9df' })
        telf(960, 620, 1.15, () => {
          ic('candado', 0, -110, 0.9, '#ffd27a')
          letra('Tu código', 0, -30, 28, { w: 600 })
          F(caja(-84, 0, 168, 70, 16), '#fff')
          letra(T > k - 0.3 ? '4 8 2 1' : '••••', 0, 38, 40, { c: '#2a2350' })
        })
        if (T > n - 0.2) {
          const u = ent(n - 0.2, 0.5)
          con(() => escd(0, 0, 0.7, { i: 'candado', c: '#2a8ab0', lz: '120,200,255' }), { x: 1260, y: 620, s: u })
          if (T < r) malo(1600, 300, n + 0.2, 1.1)
        }
        if (T > r - 0.2)
          cartel(960, 980, 1.2 * pp(r - 0.2), 'Nadie de soporte lo pide', {
            i: 'escudo',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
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
      const r = p('responde'),
        c0 = p('Contestar'),
        a = p('activa.')
      L.biblio()
      cam(() => {
        per('diego', 360, 500, 1.05, { boca: 's', mira: 0.7, cej: T > c0 ? 0.5 : 0, pose: T > c0 ? 'para' : 'mesa' })
        if (T < c0 - 0.3) {
          laptop(1080, 900, 1.6, () => {
            F(caja(-232, -145, 464, 290, 0), '#f4eee2')
            letra('Responder', -200, -105, 34, { al: 'left', c: '#2a2350' })
            F(caja(-205, -70, 410, 130, 12), '#fff')
            letra('¡Sé que es un engaño!', -185, -30, 30, { al: 'left', w: 600, c: '#5a5270' })
            F(caja(60, 80, 145, 48, 24), '#c22f50')
            letra('Enviar', 132, 105, 26)
          })
          malo(1400, 765, r + 0.3, 1.1)
        } else {
          const u = eio(cl(T, c0, c0 + 0.9))
          silueta(1540, 480, 1.25, { k: '#0c0a1e' })
          if (u < 1) sobre(lerp(640, 1380, u), 620 - sin(u * PI) * 220, 0.55, 0, { r: u * 0.6 })
          if (T > c0 + 0.9)
            globo(1230, 330, 1.15 * pp(c0 + 0.9), T > a - 0.3 ? '¡Cuenta activa!' : 'Alguien contestó…', {
              c: '#ffb8c0',
            })
          if (T > a) luz(1540, 560, 420, '255,80,100', 0.5)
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
      const d = p('descargó'),
        x = p('desconecta'),
        i0 = p('internet,'),
        a = p('ayuda')
      L.cuarto()
      cam(() => {
        per('diego', 330, 500, 1.05, {
          boca: T > a ? 's' : 't',
          cej: T < x ? 1 : 0.3,
          mira: 0.7,
          pose: T > x - 0.3 ? 'apuntaD' : 'cabeza',
        })
        const off = sua(x + 0.2, 0.4)
        laptop(1000, 900, 1.4, () => {
          if (T < x) F(caja(-232, -145, 464, 290, 0), `rgba(160,30,60,${0.5 + 0.3 * sin(T * 9)})`)
          ic('alerta', 0, -40, 1.4, '#ffd27a')
          letra(off > 0.5 ? 'Sin conexión' : 'Archivo abierto', 0, 70, 38)
        })
        con(
          () => {
            for (let i = 0; i < 3; i++)
              con(
                () => {
                  const r = 40 + i * 44
                  R(
                    `M${-r * 0.75},${-r * 0.7}A${r},${r} 0 0 1 ${r * 0.75},${-r * 0.7}`,
                    off > 0.5 ? '#6a7090' : '#6ee7b7',
                    18,
                  )
                },
                { a: off > 0.5 ? 1 : 0.4 + 0.6 * ((T * 2 - i * 0.3) % 1) },
              )
            F(circ(0, 4, 17), off > 0.5 ? '#6a7090' : '#6ee7b7')
            if (off > 0) R(`M-90,-130L${lerp(-90, 90, off)},${lerp(-130, 40, off)}`, '#ff6b7d', 16)
          },
          { x: 1570, y: 480, s: 1.3 * pp(d - 0.2) },
        )
        son('clic', x + 0.2)
        if (T > a - 0.3) {
          per('noa', lerp(2200, 1620, ent(a - 0.3, 0.7)), 540, 1.0, { boca: 's', mira: -0.7, pose: 'altoI' })
          cartel(1000, 370, 1.15 * pp(a), 'Pide ayuda antes de seguir', {
            i: 'grupo',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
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
      const e = p('evidencia.'),
        n = p('no'),
        l = p('limpiar'),
        s = p('Solo')
      L.oficina()
      cam(() => {
        per('diego', 360, 490, 1.05, { boca: 's', mira: 0.7, pose: T > l - 0.8 && T < s ? 'para' : 'dice' })
        if (T < n - 0.3) {
          const u = eio(cl(T, A + 0.6, e))
          caj(1200, 950, 1.15, 'Evidencia', sua(e, 0.4), { c: '#c77a24' })
          if (u < 1)
            sobre(lerp(760, 1200, u), lerp(480, 740, u) - sin(u * PI) * 160, 0.7 * (1 - 0.35 * u), 0, {
              sello: '#c22f50',
              si: 'alerta',
              r: u * 0.4,
            })
          if (T > e + 0.4) listo(1440, 680, e + 0.4)
        } else if (T < s - 0.2) {
          silueta(1560, 470, 1.2, { k: '#0c0a1e' })
          globo(1240, 330, 1.05 * pp(n), ['Yo limpio tu cuenta', 'por $50'], { c: '#ffb8c0' })
          if (T > l) malo(1450, 260, l + 0.2, 1.4)
        } else {
          luz(1150, 560, 560, '110,230,180', 0.4)
          escd(1150, 560, 1.1 * pp(s - 0.1), { i: 'check' })
          cartel(1150, 900, 1.3 * pp(s + 0.3), 'Soporte oficial', {
            i: 'mic',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        }
      })
    },
    () => {
      const m = p('misma.'),
        r = p('robada'),
        pu = p('puertas.')
      L.noche('#121738', '#262c62', '#4a3560', '120,170,255', 0.35)
      cam(() => {
        const N = ['Correo', 'Redes', 'Notas', 'Tienda']
        if (T < r - 0.5) {
          per('diego', 300, 510, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD' })
          N.forEach((t2, j) => {
            const x = 760 + j * 320,
              f = sua(m - 0.6 + j * 0.35, 0.4)
            con(
              () => {
                F(caja(-125, -60, 250, 120, 22), '#33428a')
                letra(t2, 0, 3, 42)
              },
              { x, y: 430, s: pp(A + 0.3 + j * 0.1, j % 2 ? 0 : 'pop') },
            )
            llave(
              x,
              680,
              1.25 * pp(A + 0.5 + j * 0.1, 0),
              f * PI * 2,
              f < 0.5 ? '#c98a4a' : ['#ffd257', '#6ee7b7', '#7dd3fc', '#ff9aa8'][j],
            )
            if (f >= 1) listo(x + 100, 560, m - 0.2 + j * 0.35, 0.6)
          })
        } else {
          silueta(330, 480, 1.15, { k: '#0c0a1e' })
          N.forEach((t2, j) =>
            puerta(700 + j * 310, 930, 0, { w: 230, h: 430, c: ['#8a3a50', '#2a6a7c', '#7a5a2a', '#5b3a8a'][j] }),
          )
          const q = cl(T, r, pu + 0.3) * 3.99,
            j = Math.min(3, q | 0)
          llave(700 + j * 310 + Math.min(1, (q - j) * 3) * 20 - 20, 740, 1.2, 1.57 + sin(T * 14) * 0.12, '#c98a4a')
          for (let i = 0; i <= j; i++)
            if (q - i > 0.6) malo(815 + i * 310, 470, r + ((i + 0.6) / 3.99) * (pu + 0.3 - r), 0.9)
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
    () => {
      const I = [
          ['persona', '¿Quién escribe?', p('escribe?,'), '#2a7a9c'],
          ['reloj', '¿Por qué tanta prisa?', p('prisa?,'), '#a5344a'],
          ['enlace', '¿A dónde lleva?', p('lleva?,'), '#c77a24'],
          ['llave', '¿Qué me pide?', p('pide?'), '#7a4aa0'],
        ],
        d = p('diez')
      L.cuarto()
      cam(() => {
        per('diego', 310, 500, 1.03, { boca: T > I[3][2] ? 'r' : 's', mira: 0.7, pose: 'apuntaD' })
        I.forEach(([i, t2, a, k], j) => {
          const g = pp(a - 0.5)
          if (g > 0)
            con(
              () => {
                F(caja(-410, -66, 820, 132, 28), k)
                ic(i, -330, 0, 0.95, '#ffe9c0', k)
                letra(t2, -255, 3, 50, { al: 'left' })
                if (T > a + 0.3) ic('check', 350, 0, 0.75, '#fff')
              },
              { x: 1080, y: 380 + j * 157, s: g },
            )
        })
        if (T > d - 0.3) {
          const z = pp(d - 0.3)
          con(
            () => {
              F(circ(0, 0, 105), '#fff6e2')
              R(circ(0, 0, 105), '#1f8a66', 12)
              letra('10', 0, -14, 84, { c: '#2a2350' })
              letra('segundos', 0, 48, 30, { w: 600, c: '#5a5270' })
            },
            { x: 1680, y: 600, s: z },
          )
        }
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
