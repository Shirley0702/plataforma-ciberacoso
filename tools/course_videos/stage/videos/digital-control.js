{
  const mensajeria = (x, y, s, n0, o = {}) =>
    telf(x, y, s, () => {
      for (let i = 0; i < 8; i++) {
        const y = 150 - ((T * (o.v ?? 150) + i * 75) % 560)
        F(caja(i % 2 ? -80 : -50, y, 130, 46, 16), i % 2 ? '#ff6b7d' : '#ff9aa8')
      }
    })
  const ojo = (x, y, s, mx, my, ab = 1) =>
    con(
      () => {
        luz(0, 0, 300, '255,70,100', 0.7)
        const q = () => `M-150,0Q0,${-150 * ab} 150,0Q0,${150 * ab} -150,0Z`
        F(q(), '#f6ecf0')
        c.save()
        c.clip(new Path2D(q()))
        F(circ(mx * 42, my * 22, 56), rg(mx * 42, my * 22, 56, '#ff8a5a', '#c2264a'))
        F(circ(mx * 48, my * 25, 26), '#190a18')
        F(circ(mx * 48 - 12, my * 25 - 12, 9), '#fff')
        c.restore()
        R(q(), '#3a0f2c', 14)
      },
      { x, y, s },
    )

  // número del paso, arriba a la izquierda
  const paso = (n) =>
    con(
      () => {
        F(circ(0, 0, 62), '#c77a24')
        R(circ(0, 0, 62), '#ffe2b0', 6)
        letra(String(n), 0, 4, 72)
      },
      { x: 190, y: 330, s: pp(A + 0.3) },
    )
  const alerta = (z) => {
    F(caja(-232, -145, 464, 290, 0), `rgba(160,30,60,${0.55 + 0.25 * z})`)
    ic('alerta', 0, -60, 1.25, '#ffd27a', '#8a1f38')
    letra('Nuevo ingreso', 0, 24, 38)
    letra('Equipo desconocido', 0, 70, 28, { w: 600 })
  }
  V['digital-control'] = [
    () => {
      const s = p('teléfono'),
        q = [p('¿dónde'), p('con', 1), p('¿por')],
        m = p('tres'),
        z = sua(s, 1.3)
      L.sala()
      cam(
        () => {
          const b = T > s ? 't' : 'r'
          per('mateo', 420, 455, 0.92, { mira: 0.6, boca: b, pose: 'mesa' })
          per('luis', 1520, 445, 0.92, { mira: -0.6, boca: b, pose: 'mesa' })
          per('vale', 740, 470, 0.9, { mira: 0.7, boca: b, pose: 'mesa' })
          per('killa', 1130, 450, 0.98, { mira: T > s ? 0.6 : -0.5, cej: T > s ? 1 : 0, boca: b, pose: 'mesa' })
          fijo('mesaest', -300, 780, W + 600, 620, () => {
            const z = caja(-300, 800, W + 600, 600, 0)
            F(z, lg(0, 800, 0, 1150, '#8a4b35', '#4a2430'))
            mancha(z, 0.7, 2.2)
            F(caja(-300, 800, W + 600, 12, 0), '#c4764c')
            for (const [x, y, a, k] of [
              [430, 885, 0.05, '#f0e3c8'],
              [760, 900, -0.08, '#e7d6b8'],
              [1540, 890, -0.04, '#f0e3c8'],
            ])
              con(
                () => {
                  F('M-120,-30L-4,-20V48L-140,38Z', k)
                  F('M120,-30L4,-20V48L140,38Z', mez2(k, -0.08))
                  for (let i = 0; i < 4; i++)
                    R(`M-110,${-14 + i * 13}L-20,${-6 + i * 13}M110,${-14 + i * 13}L20,${-6 + i * 13}`, '#a48f79', 3)
                },
                { x, y, r: a },
              )
            for (const [x, k] of [
              [600, '#28a6a8'],
              [1360, '#e5a13a'],
            ]) {
              F(caja(x - 32, 842, 64, 70, 10), k)
              R(`M${x + 32},858q30,4 0,36`, k, 9)
              F(circ(x, 843, 32, 9), mez2(k, -0.4))
            }
          })
          const su = T > s,
            vb = su ? sin(T * 70) * 5 * (sin(T * 5) > -0.2 ? 1 : 0) : 0,
            x = 1160 + vb,
            y = 905
          if (su) {
            son('vibra', s)
            son('vibra', m - 0.4)
            for (let i = 0; i < 3; i++) {
              const k = ((T - s) * 1.1 + i / 3) % 1
              con(() => R(circ(x, y, 90 + k * 260, 30 + k * 90), '#ff8294', 7), { a: (1 - k) * 0.7 })
            }
            luz(x, y - 20, 330, '255,90,120', 0.75)
          }
          con(
            () => {
              F(caja(-82, -30, 164, 64, 18), '#0a0b14')
              F(caja(-72, -24, 144, 48, 12), su ? '#ffd9df' : '#1b2140')
              if (su) {
                F(caja(-52, -10, 70, 8, 4), '#d63a58')
                F(caja(-52, 6, 44, 7, 3), '#d63a58')
              }
            },
            { x, y },
          )
          ;[
            ['¿Dónde estás?', -330, -250],
            ['¿Con quién?', 300, -270],
            ['¿Por qué no contestas?', -300, -130],
          ].forEach(([t2, dx, dy], i) => {
            const k = pp(q[i])
            if (k > 0)
              burbuja(
                x + dx * Math.min(1, 0.3 + ent(q[i], 0.7)),
                y + dy * Math.min(1, 0.2 + ent(q[i], 0.7)),
                0.85 * k,
                t2,
                { r: (i - 1) * 0.05 },
              )
          })
          for (let i = 0; i < 3; i++) {
            const k = pp(m + i * 0.25)
            if (k > 0)
              burbuja(x + 250 + i * 35, y - 190 + i * 70, 0.7 * k, ['¿Y?', 'Responde', '¡Ya!'][i], {
                r: 0.06 * (i - 1),
              })
          }
        },
        { z: lerp(1, 1.22, z), x: lerp(960, 1090, z), y: lerp(540, 640, z) },
      )
    },
    () => {
      const a = p('Ahora'),
        e = p('exigencias.'),
        d = p('minutos,'),
        x2 = p('explicaciones.'),
        k = sua(a, 0.5)
      L.noche(
        mez('#1c2150', '#0d1030', k),
        mez('#3a3a72', '#2a1740', k),
        mez('#7a5a5a', '#521d3c', k),
        T < a ? '255,190,120' : '214,58,100',
        0.45,
      )
      cam(() => {
        per('killa', 960, 500, 1.18, { boca: T < a ? 's' : 't', cej: k, pose: 'movil', mira: sin(T) * 0.4 })
        telf(960, 820, 0.42, () => corz(0, 0, 0.6, 1, T < a ? undefined : '#7a2040'), { de: 'killa' })
        luz(960, 800, 330, T < a ? '255,190,130' : '255,110,130', 0.5)
        ;[
          ['¿Llegaste bien?', 430, 430, A + 0.8],
          ['Cuídate mucho', 1490, 400, A + 1.7],
          ['¿Comiste?', 420, 620, A + 2.4],
        ].forEach(([t2, x, y, t0], i) => {
          const g = pp(t0)
          if (g > 0) {
            const t3 = ['¿Dónde estás?', 'Contéstame', 'Mándame foto'][i]
            const f = cl(T, a + i * 0.3, a + i * 0.3 + 0.3)
            con(
              () => {
                burbuja(0, 0, 1.2, f > 0.5 ? t3 : t2, f > 0.5 ? {} : { c1: '#e8a24a', c2: '#b86a2a' })
              },
              { x: x + temb(e, 10), y, s: 1, sx: 1 },
            )
          }
          if (T > a) son('golpe', a + i * 0.3, 0.5)
        })
        if (T > d - 0.8) {
          const g = pp(d - 0.8)
          reloj(1480, 680, 1.25 * g, (T - d) * 2.4, { m: '#e8435e' })
          if (T > x2)
            for (let i = 0; i < 3; i++)
              R(
                circ(1480, 680, 120 + ((T * 1.5 + i / 3) % 1) * 80),
                `rgba(255,107,125,${1 - ((T * 1.5 + i / 3) % 1)})`,
                7,
              )
        }
      })
    },
    () => {
      L.cafe()
      const r = p('revisa'),
        n = p('Le', 1),
        m = p('molestarle.')
      osc(0.2)
      cam(() => {
        per('killa', 430, 480, 1.05, { boca: 't', cej: 1, mira: 0.8, pose: T > n ? 'cruz' : 'pecho' })
        silueta(1480, 430, 1.35, { k: '#0f1028' })
        R('M1370,640Q1220,700 1080,660', '#0f1028', 70)
        const k = sua(r - 0.3, 0.8)
        telf(
          lerp(640, 1010, k),
          lerp(700, 620, k),
          0.95,
          () => {
            if (T > r + 0.4) {
              ;[
                ['globo', 'Mensajes'],
                ['camara', 'Fotos'],
                ['pin', 'Mapa'],
              ].forEach(([i, t2], j) => {
                const a = r + 0.5 + j * 0.45
                if (T > a) {
                  F(caja(-84, -140 + j * 100, 168, 84, 16), '#3a4788')
                  ic(i, -48, -98 + j * 100, 0.5, '#ffd27a', '#3a4788')
                  letra(t2, 26, -97 + j * 100, 22, { w: 600 })
                  son('clic', a)
                }
              })
            } else ic('candado', 0, 0, 1.3, '#ffd27a')
          },
          { r: lerp(-0.1, 0.05, k) },
        )
        if (T > r + 0.4) {
          const g = (T * 1.1) % 2,
            y = 520 + Math.abs(g - 1) * 190
          luz(1010, y, 150, '255,120,130', 0.6)
          R(`M920,${y}H1100`, '#ff6b7d', 6)
        }
        if (T > n && T < Z) globo(1180, 310, pp(n), ['Si no escondes nada…'], { c: '#ffd9df' })
        if (T > m) malo(1460, 310, m, 0.9)
      })
    },
    () => {
      L.cuarto({ k: 0.6 })
      const a = p('alerta:'),
        am = p('amiga'),
        x2 = p('extraño'),
        v = p('no', 1)
      const z = T > a ? (sin(T * 9) + 1) / 2 : 0
      cam(
        () => {
          luz(1120, 560, 800, '255,60,80', 0.45 * z)
          per('killa', 360, 490, 1.08, {
            boca: 't',
            cej: T > a ? 1 : 0,
            mira: 0.7,
            pose: T > am ? 'cabeza' : T > a ? 'para' : 'mesa',
          })
          const k = sua(am - 0.3, 0.7)
          laptop(
            lerp(1160, 900, k),
            930,
            lerp(1.6, 1.15, k),
            () => {
              if (T > a) alerta(z)
            },
            { lz: '255,90,110' },
          )
          son('alarma', a)
          if (k > 0) {
            per('vale', lerp(2200, 1600, k), 490, 1.05, {
              boca: hablan(am, x2 + 1, 't'),
              cej: 0.7,
              mira: -0.7,
              pose: 'movil',
            })
            telf(1600, 790, 0.4, () => ic('alerta', 0, 0, 1.4, '#ffd27a'), { de: 'vale' })
            if (T > x2 - 0.2) globo(1330, 330, pp(x2 - 0.2), ['¿Tú me', 'enviaste esto?'])
            if (T > v)
              cartel(900, 985, 1.05 * pp(v), 'Killa no lo envió', {
                i: 'cruz',
                c1: '#a5344a',
                c2: '#6a1f38',
                ki: '#fff',
              })
          }
        },
        { x: 960 + temb(a, 8) },
      )
    },
    () => {
      const cu = p('culpa'),
        n = p('Nadie')
      L.noche('#10122e', '#241c48', '#4a2a48', '150,160,255', 0.3)
      const k = sua(cu, 0.9)
      if (k > 0) luz(960, 600, 900, '255,190,110', 0.4 * k)
      cam(() => {
        const y0 = lerp(560, 520, k)
        per('killa', 960, y0, 1.2, {
          boca: k > 0.6 ? 's' : 't',
          cej: 1 - k,
          ojos: k < 0.3 ? 'c' : 0,
          inc: 0.09 * (1 - k),
          pose: k > 0.6 ? 'pecho' : 'abajo',
        })
        const v = cae(A + 0.4, 700),
          sal = eo(cl(T, cu, cu + 0.8))
        con(
          () => {
            F('M-190,-70Q-200,60 -150,90H150Q200,60 190,-70Q0,-110 -190,-70Z', '#4a4468')
            R('M-60,-80A60,50 0 0 1 60,-80', '#4a4468', 20)
            letra('Culpa', 0, 14, 72)
          },
          { x: 960 + sal * 700, y: y0 - 190 + v - sin(sal * PI) * 120, r: sal * 1.3, a: 1 - cl(sal, 0.8, 1) },
        )
        if (T > n) {
          for (let i = 0; i < 5; i++) {
            const q = ((T - n) * 0.5 + i / 5) % 1
            corz(960 + sin(i * 2 + T) * 260, 860 - q * 520, 0.2 + 0.08 * (i % 3), sin(q * PI))
          }
          cartel(960, 330, 1.2 * pp(n + 0.4), 'No es tu culpa', {
            i: 'corazon',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        }
      })
    },
    () => {
      const n = p('No'),
        pr = p('prisa.'),
        pl = p('Primero')
      L.noche('#141a44', '#2c3070', '#4a3a6a', '140,190,255', 0.35)
      cam(() => {
        const q = (sin((T - A) * 1.8 - PI / 2) + 1) / 2,
          k = sua(pl - 0.3, 0.7)
        if (T < pl)
          for (let i = 0; i < 3; i++)
            con(() => F(circ(lerp(960, 480, k), 600, 220 + i * 100 + q * 80), '#7dd3fc'), {
              a: (0.12 - 0.03 * i) * (1 - k),
            })
        per('killa', lerp(T < n ? 960 : 620, 430, k), 500, 1.1, {
          boca: 's',
          ojos: T < n ? 'c' : 0,
          mira: 0.6,
          pose: T < n ? 'pecho' : T < pl ? 'para' : 'dice',
        })
        if (T > n - 0.2 && k < 1)
          con(
            () => {
              telf(0, 0, 1.25, () => {
                ic('alerta', 0, -90, 1.1, '#ffd27a')
                letra('Alerta', 0, -20, 30)
                F(caja(-84, 30, 168, 60, 30), '#e8435e')
                letra('Ver enlace', 0, 61, 26)
              })
              if (T > n + 0.5) {
                R(circ(0, 75, 115), '#e8435e', 16)
                R('M-80,-5L80,155', '#e8435e', 16)
              }
            },
            { x: 1280, y: 600, s: pp(n - 0.2) * (1 - k) },
          )
        son('mal', n + 0.5)
        if (k > 0)
          hoja(1240, 620, 1.45 * pp(pl - 0.2), {
            t: 'Mi plan',
            tt: 44,
            n: 0,
            w: 470,
            h: 440,
            fn: () => {
              ;['Proteger el acceso', 'Cerrar sesiones', 'Guardar evidencia', 'Reportar y pedir apoyo'].forEach(
                (t2, i) => {
                  const g = pp(pl + 0.3 + i * 0.4, 'lapiz')
                  if (g > 0)
                    con(
                      () => {
                        F(circ(0, 0, 30), ['#c77a24', '#2a7a9c', '#1f8a66', '#a5344a'][i])
                        letra(String(i + 1), 0, 2, 36)
                        letra(t2, 48, 2, 33, { al: 'left', w: 600, c: '#2a2350' })
                      },
                      { x: -184, y: -92 + i * 82, s: g },
                    )
                },
              )
            },
          })
      })
    },
    () => {
      const r = p('red'),
        e = p('equipo'),
        s = p('seguro,'),
        o = p('otras'),
        q = p('Si')
      L.ciudad()
      osc(0.45)
      cam(() => {
        per('killa', 340, 500, 1.06, { boca: 't', cej: 0.6, mira: 0.7, pose: T > e ? 'para' : 'dice' })
        if (T < q) {
          ;[
            ['nube', 'Red pública', 860, r],
            ['laptop', 'Equipo raro', 1400, e],
          ].forEach(([i, t2, x, a]) => {
            ficha(x, 560, 1.25 * pp(a - 0.1), i, t2, { c: '#6a3a58', luz: 0.35, lz: '255,90,110' })
            if (T > a + 0.4) malo(x + 170, 390, a + 0.4)
          })
        } else {
          laptop(
            980,
            900,
            1.4,
            () => {
              letra('Nueva clave', 0, -80, 34, { w: 600 })
              F(caja(-170, -40, 340, 80, 18), '#fff')
              for (let i = 0; i < 8; i++) F(circ(-133 + i * 38, 0, 11), '#2a2350')
            },
            { lz: '255,90,110' },
          )
          const u = eio(cl(T, o - 0.5, o + 0.6))
          silueta(1640, 480, 1.2, { k: '#0c0e24' })
          if (T > s) llave(lerp(980, 1560, u), lerp(720, 680, u) - sin(u * PI) * 180, 1.3 * pp(s), -1.2 * u)
          if (T > o + 0.6) luz(1580, 680, 260, '255,80,100', 0.7)
        }
      })
    },
    () => {
      L.lab()
      const cb = p('equipo'),
        co = p('correo,'),
        ab = p('abre')
      cam(() => {
        paso(1)
        per('killa', 310, 490, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD' })
        const k = sua(co - 0.5, 0.7)
        laptop(lerp(1050, 1050, k), 900, 1.35, () => {
          F(caja(-170, -60, 340, 90, 18), '#fff')
          for (let i = 0; i < 8; i++) {
            const a = cb + i * 0.16
            if (T > a) {
              F(circ(-133 + i * 38, -15, 11), '#2a2350')
              son('tecla', a, 0.5)
            }
          }
          letra('Nueva clave', 0, -100, 30, { w: 600 })
          if (T > cb + 1.4) ic('check', 0, 86, 0.8, '#58e0a6')
        })
        if (k > 0) {
          osc(0.55 * k)
          ;[
            ['sobre', 'Correo', 960],
            ['grupo', 'Redes', 1300],
            ['libro', 'Notas', 1560],
            ['casa', 'Banco', 1790],
          ].forEach(([i, t2, x], j) => {
            const a = j ? ab + j * 0.22 : co - 0.4,
              g = pp(a)
            if (j && T > ab)
              R(
                `M1090,560L${lerp(1090, x - 90, ent(ab + j * 0.2, 0.3))},${lerp(560, [0, 360, 600, 400][j], ent(ab + j * 0.2, 0.3))}`,
                '#ffd27a',
                7,
              )
            ficha(j ? x - 60 : 960, [560, 360, 640, 420][j], (j ? 0.62 : 1.05) * g, i, t2, {
              c: j ? '#33428a' : '#c77a24',
              luz: j ? 0.2 : 0.7,
            })
          })
          llave(700, 600, 1.8 * pp(co - 0.2), 1.57 + sin(T * 3) * 0.05)
        }
      })
    },
    () => {
      const u = p('única.'),
        d = p('dos'),
        c0 = p('cambia'),
        r = p('repetida'),
        v = p('varias')
      L.noche('#121738', '#262c62', '#4a3560', '120,170,255', 0.35)
      cam(() => {
        per('killa', 300, 510, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD' })
        if (T < r - 0.4) {
          ;[
            ['sobre', 'Correo', 900],
            ['grupo', 'Redes', 1460],
          ].forEach(([i, t2, x], j) => {
            const on = pp(j ? d - 0.6 : A + 0.3)
            ficha(x, 450, 0.95 * on, i, t2, { c: j ? '#7a4aa0' : '#c77a24', luz: 0.3 })
            if (on > 0) {
              const f = sua(c0 + 0.1 + j * 0.4, 0.5)
              llave(x, lerp(790, 760, f), 1.3 * on, f * PI * 2, f < 0.5 ? '#c98a4a' : ['#ffd257', '#6ee7b7'][j])
              if (f >= 1) listo(x + 170, 310, c0 + 0.6 + j * 0.4)
            }
          })
          if (T < d - 0.4) {
            F(caja(620, 930, 780, 90, 24), '#fff6e2')
            const s = 'luna-Verde-27-tren-azul',
              n = Math.floor(s.length * cl(T, A + 0.5, u + 0.4))
            letra(s.slice(0, n), 660, 978, 50, { al: 'left', w: 600, c: '#2a2350' })
          }
        } else {
          llave(700, 640, 2 * pp(r - 0.4), 1.57, '#c98a4a')
          for (let i = 0; i < 4; i++) {
            const a = v - 0.2 + i * 0.22,
              x = 1000 + i * 225
            puerta(x, 900, sua(a, 0.4) * 0.9, { w: 180, h: 380, c: ['#8a3a50', '#2a6a7c', '#7a5a2a', '#5b3a8a'][i] })
            if (T > a) luz(x + 90, 720, 170, '255,190,110', 0.4)
          }
        }
      })
    },
    () => {
      const r = p('reenvíos.'),
        e = p('escondida,'),
        c1 = p('copia'),
        t2 = p('todo')
      L.lab()
      cam(() => {
        const k = sua(e - 0.5, 0.7)
        per('killa', 320, 500, 1.04, { boca: 's', cej: T > e ? 0.8 : 0, mira: 0.7, pose: T > e ? 'piensa' : 'apuntaD' })
        laptop(980, 900, 1.55, () => {
          F(caja(-232, -145, 464, 290, 0), '#f4eee2')
          letra('Reenvíos', -200, -105, 34, { al: 'left', c: '#2a2350' })
          F(caja(-205, -70, 410, 64, 12), '#e6dac6')
          letra('Avisar a mi teléfono', -185, -37, 26, { al: 'left', w: 600, c: '#5a5270' })
          if (k > 0)
            con(() => {
              F(caja(-205, 10, 410 * k, 64, 12), '#ffd0d0')
              c.save()
              c.clip(caja(-205, 10, 410 * k, 64, 12))
              letra('Copiar todo a: x9@…', -185, 43, 26, { al: 'left', c: '#c22f50' })
              c.restore()
            }, {})
        })
        if (T > e - 0.6)
          lupa(lerp(700, 1090, k), lerp(500, 860, k), 0.62, () => {
            F(circ(0, 0, 120), '#ffd9d4')
            ic('ojo', 0, 0, 1.4, '#c22f50', '#ffd9d4')
          })
        if (T > c1 - 0.2) {
          silueta(1690, 470, 0.95, { k: '#0c0e24' })
          for (let i = 0; i < 4; i++) {
            const u = ((T - c1) * 0.7 + i / 4) % 1
            if (T > c1 + i * 0.25)
              sobre(lerp(1230, 1640, u), lerp(620, 660, u) - sin(u * PI) * 130, 0.32, 0, { sello: '#c22f50', r: u })
          }
        }
        if (T > t2 + 0.2) malo(1440, 520, t2 + 0.3, 1.2)
      })
    },
    () => {
      L.lab()
      const ci = p('cierra'),
        cb = p('Cambiar'),
        e = p('entró.')
      cam(() => {
        if (T < cb - 0.3) {
          paso(2)
          per('killa', 330, 490, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD' })
          ;[
            ['tel', 'Mi teléfono', 1],
            ['laptop', 'Mi computadora', 1],
            ['laptop', 'Equipo desconocido', 0],
            ['tel', 'Otro teléfono', 0],
          ].forEach(([i, t2, mio], j) => {
            const k = pp(A + 0.4 + j * 0.15),
              f = mio ? 0 : sua(p('sesiones') + 0.2 + (j - 2) * 0.6, 0.4)
            if (k > 0)
              con(
                () => {
                  F(caja(-430, -60, 860, 120, 22), mez(mio ? '#2a5a7c' : '#8a2f4a', '#23264a', f))
                  ic(i, -360, 0, 0.75, '#ffe2b0', '#2a5a7c')
                  letra(t2, -290, 2, 42, { al: 'left', w: 600 })
                  if (mio) ic('check', 360, 0, 0.8, '#6ee7b7')
                  else {
                    F(caja(215, -34, 190, 68, 34), f > 0.5 ? '#4a5378' : '#e8435e')
                    letra(f > 0.5 ? 'Cerrada' : 'Cerrar', 310, 2, 32, { w: 600 })
                  }
                },
                { x: 1190, y: 350 + j * 150, s: k * 0.98, a: 1 - f * 0.4 },
              )
            if (!mio) son('clic', p('sesiones') + 0.3 + (j - 2) * 0.6)
          })
        } else {
          osc(0.35)
          const k = pp(cb - 0.3, 'golpe')
          con(
            () => {
              F('M-520,-250L0,-430L520,-250Z', '#8a3a50')
              F(caja(-460, -250, 920, 560, 10), lg(0, -250, 0, 310, '#ffcf82', '#c77a4a'))
              F(caja(-460, 290, 920, 20, 0), '#5a2a38')
            },
            { x: 960, y: 680, s: k },
          )
          if (k > 0) {
            silueta(1160, 560, 0.95, { k: '#0c0e24' })
            puerta(700, 990, 0, { w: 220, h: 400, c: '#2a5a8a' })
            cand(700, 850, 0.55 * pp(cb + 0.3), 1, { c: '#3fd092' })
            if (T > e - 0.3) {
              cartel(1160, 390, 1.15 * pp(e - 0.3), 'Sigue dentro', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
              ic('duda', 1420, 560, 0.001, '#fff')
            }
          }
        }
      })
    },
    () => {
      L.lab()
      const ap = p('aplicaciones'),
        u = p('usa,'),
        b = p('borra'),
        t1 = p('teléfono'),
        s = p('suyo.')
      cam(() => {
        per('killa', 330, 490, 1.05, { boca: 's', mira: 0.7, pose: 'apuntaD' })
        if (T < b - 0.2)
          [
            ['balon', 'Juego viejo', '#c77a24'],
            ['musica', 'Karaoke', '#7a4aa0'],
            ['camara', 'Filtros', '#a5344a'],
          ].forEach(([i, t2, k], j) => {
            const g = eo(cl(T, u - 0.2 + j * 0.2, u + 0.5 + j * 0.2))
            con(() => ficha(0, 0, 0.95 * pp(ap - 0.3 + j * 0.15), i, t2, { c: k, luz: 0.25, tt: 36 }), {
              x: 800 + j * 380,
              y: 560 + g * g * 700,
              r: g * 0.6,
              a: 1 - g * 0.6,
            })
            if (T < u)
              con(
                () => {
                  F(circ(0, 0, 34), '#e8435e')
                  ic('cruz', 0, 0, 0.5, '#fff')
                },
                { x: 930 + j * 380, y: 405, s: pp(ap + 0.3 + j * 0.15) },
              )
            son('basura', u + j * 0.2, 0.6)
          })
        else {
          cartel(1180, 340, 1.1, 'Teléfonos de recuperación', { i: 'recarga' })
          ;[
            ['•• •• 482', 'Mío', 1],
            ['•• •• 917', 'No es mío', 0],
          ].forEach(([n, t2, m], j) => {
            const g = m ? 0 : eo(cl(T, s, s + 0.7))
            con(
              () => {
                F(caja(-400, -80, 800, 160, 28), m ? '#2a5a7c' : '#8a2f4a')
                ic('tel', -320, 0, 1, '#ffe2b0', '#2a5a7c')
                letra(n, -240, 2, 48, { al: 'left', w: 600 })
                letra(t2, 120, 2, 40, { al: 'left', c: m ? '#6ee7b7' : '#ffb0ba' })
                if (m) ic('check', 340, 0, 0.7, '#6ee7b7')
                else ic('cruz', 350, 0, 0.6, '#ffb0ba')
              },
              { x: 1180 + g * 900, y: 500 + j * 210, s: pp(b - 0.1 + j * 0.3), r: g * 0.2, a: 1 - g * 0.5 },
            )
          })
          if (T > s + 0.4) listo(1560, 400, s + 0.5)
          son('basura', s)
        }
      })
    },
    () => {
      const s = p('segundo'),
        g = p('guarda'),
        r = p('robada'),
        b = p('basta.')
      L.noche('#121738', '#262c62', '#3f3560', '110,170,255', 0.35)
      cam(() => {
        per('killa', 300, 510, 1.02, { boca: T > b ? 'r' : 's', mira: 0.7, pose: 'dice' })
        puerta(1130, 950, 0, { w: 360, h: 620, c: '#2a5a8a' })
        cand(1030, 820, 0.52 * pp(A + 0.3), 1)
        cand(1210, 820, 0.52 * pp(s - 0.2, 'golpe'), sua(s + 0.1, 0.3), { c: '#3fd092' })
        if (T > g)
          hoja(680, 600, 0.95 * pp(g), {
            t: 'Códigos',
            tt: 38,
            n: 0,
            w: 300,
            h: 340,
            r: -0.05,
            fn: () => {
              ;['4821', '7705', '3390'].forEach((z, i) => {
                if (T > g + 0.3 + i * 0.3) letra(z, 0, -50 + i * 70, 44, { w: 600, c: '#2a2350' })
                son('lapiz', g + 0.3 + i * 0.3)
              })
            },
          })
        if (T > p('otro')) cartel(680, 850, 0.95 * pp(p('otro')), 'En otro lugar', { i: 'casa' })
        if (T > r - 0.9) {
          const k = ent(r - 0.9, 0.8)
          silueta(lerp(2200, 1700, k), 480, 1.15, { k: '#0c0e24' })
          llave(1530, 690, 1.05 * pp(r - 0.1, 'llave'), -1.2, '#c98a4a')
        }
        if (T > b - 0.2) malo(1130, 450, b - 0.2, 1.4)
      })
    },
    () => {
      const s = p('solicitud'),
        r = p('rechaza.'),
        m = p('muchos'),
        n = p('no', 1)
      L.sala({ k: 0.7 })
      cam(() => {
        per('killa', 380, 500, 1.08, {
          boca: T > n ? 's' : 't',
          cej: T < r ? 0.7 : 0,
          mira: 0.7,
          pose: T > n ? 'para' : T > r ? 'apuntaD' : 'piensa',
        })
        const vb = T > m && T < n ? sin(T * 45) * 5 : 0
        telf(1080 + vb, 620, 1.45, () => {
          if (T < m) {
            ic('alerta', 0, -120, 0.9, '#ffd27a')
            letra('¿Eres tú?', 0, -46, 34)
            F(caja(-84, 10, 168, 56, 28), '#4a5378')
            letra('Aceptar', 0, 40, 28)
            F(caja(-84, 82, 168, 56, 28), T > r ? '#e8435e' : '#a5344a')
            letra('Rechazar', 0, 112, 28)
          } else
            for (let i = 0; i < 5; i++) {
              const g = ent(m + i * 0.18, 0.25)
              if (g > 0) {
                F(caja(-92, -190 + i * 76, 184 * g, 64, 14), T > n ? '#3a4060' : '#a5344a')
                if (g > 0.9) letra('¿Eres tú?', 0, -157 + i * 76, 24)
              }
            }
        })
        if (T > s && T < m) luz(1080, 600, 420, '255,90,110', (0.35 * (sin(T * 8) + 1)) / 2)
        if (T > r - 0.05 && T < m) malo(1250, 785, r, 1)
        for (let i = 0; i < 5; i++) son('vibra', m + i * 0.18, 0.5)
        if (T > n) cartel(1500, 560, 1.25 * pp(n + 0.1), 'No acepto', { i: 'mano', c1: '#a5344a', c2: '#6a1f38' })
      })
    },
    () => {
      L.biblio()
      const g = p('guarda'),
        f = p('fecha'),
        h = p('hora,'),
        s = p('privada.'),
        so = p('soporte.')
      cam(() => {
        paso(3)
        per('killa', 300, 530, 0.98, { boca: 's', mira: 0.7, pose: 'dice' })
        laptop(800, 900, 1.05, () => alerta((sin(T * 6) + 1) / 2), { lz: '255,90,110' })
        const ci = sua(s, 0.4)
        caj(1420, 960, 1.1, 'Evidencia', ci, { c: '#c77a24' })
        for (let i = 0; i < 4; i++) {
          const a = g + 0.2 + i * 0.4,
            u = eio(cl(T, a, a + 0.7))
          if (u > 0 && u < 1)
            con(
              () => {
                F(caja(-90, -58, 180, 116, 10), '#a5344a')
                ic('alerta', -46, 0, 0.6, '#ffd27a', '#a5344a')
                F(caja(-6, -20, 76, 12, 6), '#ffd9df')
                F(caja(-6, 8, 54, 12, 6), '#ffd9df')
              },
              { x: lerp(800, 1420, u), y: lerp(700, 740, u) - sin(u * PI) * 260, r: u * 0.4 - 0.1 },
            )
          son('foto', a, 0.6)
        }
        if (T > f - 0.2) cal(1230, 430, 0.62 * pp(f - 0.2), 'MAR', '14', { r: -0.05 })
        if (T > h - 0.2) reloj(1480, 430, 0.85 * pp(h - 0.2), 1.2)
        if (ci >= 1) listo(1670, 690, s + 0.5)
        if (T > so - 0.4)
          cartel(1420, 1000, 1 * pp(so - 0.4), 'Para el soporte', {
            i: 'lupa',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      })
    },
    () => {
      const k0 = p('captura.'),
        h = p('hora'),
        l = p('lugar'),
        q = p('pasó.')
      L.lab()
      osc(0.25)
      cam(() => {
        per('killa', 330, 500, 1.04, { boca: 's', mira: 0.7, pose: 'dice' })
        const u = sua(k0 + 0.3, 0.7),
          f = () => {
            F(caja(-330, -190, 660, 380, 22), '#7a2440')
            ic('laptop', -230, -90, 1, '#ffd9df', '#7a2440')
            letra('Equipo desconocido', -150, -88, 44, { al: 'left' })
            F(caja(-290, -20, 580, 3, 0), 'rgba(255,255,255,.3)')
            ic('reloj', -250, 50, 0.7, '#ffd27a', '#7a2440')
            letra('03:14 de la mañana', -190, 52, 38, { al: 'left', w: 600 })
            ic('pin', -250, 125, 0.7, '#ffd27a', '#7a2440')
            letra('Otra ciudad', -190, 127, 38, { al: 'left', w: 600 })
            if (T > h) R(caja(-300, 14, 600, 72, 16), '#ffd27a', 5)
            if (T > l) R(caja(-300, 90, 600, 72, 16), '#ffd27a', 5)
          }
        con(f, { x: 1150, y: 560, s: pp(A + 0.2) * lerp(1, 1.08, u) })
        if (T > k0 - 0.1) {
          const m = ent(k0 - 0.1, 0.3)
          for (const [a, b] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ])
            R(
              `M${1150 + a * (400 + 80 * (1 - m))},${560 + b * (170 + 60 * (1 - m))}V${560 + b * (250 + 60 * (1 - m))}H${1150 + a * (310 + 80 * (1 - m))}`,
              '#fff',
              12,
            )
        }
        if (T > k0 && T < k0 + 0.2) {
          c.fillStyle = `rgba(255,255,255,${0.8 - (T - k0) * 4})`
          c.fillRect(-300, -300, W + 600, H + 600)
        }
        son('foto', k0)
        if (T > k0 + 0.4) listo(1500, 350, k0 + 0.5, 1.1)
        if (T > q - 0.3)
          cartel(1150, 930, 1.2 * pp(q - 0.3), 'Ayuda a entender qué pasó', {
            i: 'lupa',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      })
    },
    () => {
      L.patio()
      const cc = p('contactos'),
        m = p('mi'),
        n = p('no'),
        r = p('recientes.')
      cam(() => {
        per('killa', 360, 480, 1.08, { boca: hablan(m - 0.2, r + 0.6), mira: 0.7, pose: 'dice' })
        const P = [
          ['vale', 1010],
          ['mateo', 1340],
          ['luis', 1670],
        ]
        P.forEach(([q, x], i) =>
          per(q, x, 530, 0.9, {
            boca: T > n ? 's' : 't',
            cej: T > n ? 0.2 : 0.7,
            mira: -0.6,
            pose: T > n + 0.4 ? 'para' : 'tel',
          }),
        )
        P.forEach(([, x], i) => {
          const k = pp(cc - 0.4 + i * 0.15, 'hoja')
          if (k > 0) sobre(x, 360, 0.55 * k, 0, { sello: '#c22f50', si: 'alerta', r: sin(T * 3 + i) * 0.05 })
          if (T > n + 0.4 + i * 0.2) malo(x + 80, 300, n + 0.4 + i * 0.2, 0.6)
        })
        if (T > m - 0.2)
          globo(
            640,
            310,
            pp(m - 0.2),
            T < n - 0.1 ? ['Usaron mi cuenta', 'sin permiso'] : ['No abran los', 'mensajes recientes'],
            { d: -1 },
          )
      })
    },
    () => {
      L.lab()
      const r = p('reporta'),
        d = p('dirección'),
        n = p('Nunca')
      cam(() => {
        paso(4)
        per('killa', 360, 520, 1.02, { boca: T > n ? 's' : 's', mira: 0.7, pose: T > n ? 'para' : 'apuntaD' })
        laptop(1130, 930, 1.65, () => {
          F(caja(-232, -145, 464, 290, 0), '#eef4f0')
          F(caja(-210, -128, 420, 44, 22), '#fff')
          R(caja(-210, -128, 420, 44, 22), '#1f8a66', 4)
          ic('candado', -184, -106, 0.3, '#1f8a66', '#fff')
          const s = 'soporte-oficial.com',
            q = Math.max(0, Math.min(s.length, Math.floor((T - d + 0.2) * 13)))
          letra(s.slice(0, q), -160, -105, 24, { al: 'left', w: 600, c: '#2a2350' })
          for (let i = 0; i < 8; i++) son('tecla', d - 0.2 + i * 0.16, 0.4)
          ic('escudo', -150, -30, 0.6, '#1f8a66', '#eef4f0')
          letra('Reportar un caso', -105, -28, 30, { al: 'left', c: '#2a2350' })
          if (T > d + 1.2) {
            F(caja(-150, 30, 300, 64, 32), '#1f8a66')
            letra('Caso recibido', 0, 63, 28)
          }
        })
        son('clic', d + 1.2)
        if (T > d + 1.2 && T < n) listo(1500, 460, d + 1.3, 1.1)
        if (T > n - 0.1) {
          osc(0.82)
          con(
            () => {
              F(caja(-210, -80, 420, 160, 28), '#33428a')
              letra('• • • •', 0, 4, 90)
            },
            { x: 1130, y: 450, s: pp(n - 0.1) },
          )
          cand(1130, 760, 0.5 * pp(n + 0.2), 1)
          cartel(1130, 930, 1.15 * pp(p('entrega')), 'El código no se comparte', { c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      const n = p('número'),
        u = p('universidad,'),
        t2 = p('tecnología.')
      L.oficina()
      cam(() => {
        const k = sua(u - 0.4, 0.7)
        per('killa', lerp(560, 430, k), 480, 1.06, {
          boca: hablan(u, t2 + 0.5),
          mira: 0.7,
          pose: T < u ? 'mesa' : 'dice',
        })
        hoja(lerp(1150, 900, k), 620, lerp(1.25, 0.85, k), {
          t: 'Mi caso',
          tt: 44,
          n: 0,
          w: 400,
          h: 360,
          r: -0.04,
          fn: () => {
            c.save()
            const f = cl(T, n, n + 0.8)
            c.clip(caja(-170, -60, 340 * f + 0.1, 110, 0))
            letra('N.º 5082', -160, 0, 72, { al: 'left', c: '#a5344a' })
            c.restore()
            if (f > 0 && f < 1) lapiz(-160 + 320 * f, 20)
            son('lapiz', n)
          },
        })
        mesa(900)
        if (k > 0) {
          per('noa', lerp(2200, 1500, k), 480, 1.06, { boca: 's', mira: -0.7, pose: T > t2 ? 'altoI' : 'mesa' })
          mesa(900)
          if (T > t2 - 0.3) cartel(1500, 960, 1.15 * pp(t2 - 0.3), 'Área de tecnología', { i: 'laptop' })
          if (T > u) globo(700, 300, pp(u), 'Caso 5082', { d: -1 })
        }
      })
    },
    () => {
      const a = p('amenaza'),
        d = p('dinero?'),
        n = p('No'),
        b = p('borra'),
        m = p('más.')
      L.noche('#12102a', '#33163a', '#5a1d3a', '255,70,100', 0.4)
      cam(
        () => {
          per('killa', 400, 500, 1.08, { boca: T > n ? 's' : 't', cej: 1, mira: 0.7, pose: T > n ? 'para' : 'pecho' })
          if (T < b - 0.4) {
            silueta(1540, 460, 1.3, { k: '#0c0a1e' })
            if (T < n) globo(1230, 320, pp(a), T < d - 0.3 ? 'Lo voy a publicar' : 'Dame dinero', { c: '#ffb8c0' })
            if (T > n - 0.1) {
              con(
                () => {
                  F(caja(-130, -75, 260, 150, 16), '#1f8a66')
                  R(caja(-112, -57, 224, 114, 10), '#bfe8d6', 5)
                  letra('$', 0, 4, 90, { c: '#e6fff4' })
                },
                { x: 980, y: 620, s: pp(n - 0.1), r: -0.06 },
              )
              malo(1080, 540, n + 0.3, 1.4)
            }
          } else {
            for (let i = 0; i < 6; i++) {
              const g = pp(b - 0.3 + i * 0.14, i % 2 ? 0 : 'pop')
              con(
                () => {
                  F(caja(-90, -110, 180, 220, 10), '#fff6e6')
                  F(caja(-74, -94, 148, 140, 4), '#7a2440')
                  ic('persona', 0, -24, 0.9, '#ff9aa8', '#7a2440')
                },
                { x: 900 + (i % 3) * 250, y: 460 + ((i / 3) | 0) * 270, r: ((i % 3) - 1) * 0.06, s: g },
              )
            }
            if (T > m - 0.5)
              cartel(1150, 960, 1.25 * pp(m - 0.5), 'Pagar no lo detiene', {
                i: 'alerta',
                c1: '#a5344a',
                c2: '#6a1f38',
              })
          }
        },
        { x: 960 + temb(a, 8) },
      )
    },
    () => {
      L.oficina()
      const e = p('escucha'),
        n = p('No'),
        pr = p('pruebas')
      cam(() => {
        per('killa', 560, 480, 1.08, { boca: hablan(A + 0.4, n), cej: 0.7, mira: 0.7, pose: 'dice' })
        per('vale', 1360, 480, 1.08, { boca: 's', mira: -0.7, pose: T > e ? 'pecho' : 'mesa', inc: -0.05 })
        mesa(870)
        globo(870, 330, pp(A + 0.6), '', { w: 220, h: 120, d: -1, fn: () => puntos() })
        if (T > e && T < n) {
          corz(1130, 360, 0.55 * pp(e, 'nota') * (1 + 0.05 * sin(T * 6)))
        }
        if (T > n) {
          ficha(1130, 440, 0.85 * pp(n), 'carpeta', 'Pruebas', { c: '#5a6596' })
          rayon(1010, 330, 1250, 550, pr + 0.1)
          if (T > p('ayuda.'))
            cartel(1130, 700, 1.1 * pp(p('ayuda.')), 'Tu palabra basta', {
              i: 'corazon',
              c1: '#1f8a66',
              c2: '#125a48',
              ki: '#fff',
            })
        }
      })
    },
    () => {
      const l = p('pasos'),
        a = p('anota'),
        n = p('No'),
        e = p('Entre')
      L.sala()
      cam(() => {
        per('killa', 440, 490, 1.04, { boca: 's', mira: 0.7, pose: 'mesa' })
        per('vale', 1500, 490, 1.04, { boca: hablan(l - 0.4, a), mira: -0.7, pose: T > a ? 'mesa' : 'dice' })
        mesa(890)
        laptop(
          640,
          930,
          0.95,
          () => {
            for (let i = 0; i < 3; i++) {
              F(caja(-190, -110 + i * 76, 380, 58, 12), '#33428a')
              if (T > l + i * 0.5) ic('check', 150, -81 + i * 76, 0.55, '#6ee7b7')
            }
          },
          {},
        )
        hoja(1180, 640, 0.9, {
          t: 'Pasos',
          tt: 42,
          n: 0,
          w: 340,
          h: 400,
          r: 0.04,
          fn: () => {
            ;['Correo', 'Sesiones', 'Segundo paso'].forEach((t2, i) => {
              letra(t2, -100, -70 + i * 80, 34, { al: 'left', w: 600, c: '#2a2350' })
              F(circ(-135, -72 + i * 80, 16), T > l + i * 0.5 ? '#1f8a66' : '#cdbfae')
              son('clic', l + i * 0.5)
            })
          },
        })
        if (T > n && T < e) cartel(960, 340, 1.2 * pp(n), 'Lo privado sigue privado', { i: 'candado' })
        if (T > e)
          cartel(960, 340, 1.2 * pp(e), 'Entre dos es más fácil', {
            i: 'grupo',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      })
    },
    () => {
      L.sala()
      const it = [
          ['pin', 'Ubicación', p('ubicación,')],
          ['camara', 'Cámara', p('cámara')],
          ['mic', 'Micrófono', p('micrófono.')],
        ],
        d = p('Desactivan')
      cam(() => {
        per('killa', 330, 480, 1.02, { boca: 's', mira: 0.7, pose: T > d ? 'apuntaD' : 'mesa' })
        per('vale', 1610, 480, 1.02, { boca: hablan(A, d), mira: -0.7, pose: 'mesa' })
        mesa(900)
        laptop(960, 935, 1.65, () => {
          it.forEach(([i, t2, a], j) => {
            const k = pp(a)
            if (k <= 0) return
            const on = 1 - sua(d + 0.3 + j * 0.45, 0.25)
            son('clic', d + 0.35 + j * 0.45)
            con(
              () => {
                F(caja(-205, -36, 410, 72, 16), '#3a4788')
                ic(i, -160, 0, 0.5, '#ffd27a', '#3a4788')
                letra(t2, -115, 2, 30, { al: 'left', w: 600 })
                interr(140, 0, 0.42, on, '#e8435e')
              },
              { y: -88 + j * 88, s: k },
            )
          })
        })
      })
    },
    () => {
      const o = p('plan.'),
        q = p('Quitar'),
        c1 = p('compañía.'),
        n = p('nueve,')
      if (T < n - 1.2) {
        L.oficina()
        cam(() => {
          per('killa', 430, 480, 1.05, { boca: 's', mira: 0.7, cej: T > q && T < c1 ? 1 : 0.2, pose: 'mesa' })
          per('rosa', 1500, 480, 1.05, { boca: hablan(A, c1), mira: -0.7, pose: 'dice' })
          if (T > c1 - 0.4)
            per('vale', lerp(-200, 200, ent(c1 - 0.4, 0.7)), 490, 0.98, { boca: 's', mira: 0.7, pose: 'abrazaD' })
          mesa(870)
          hoja(960, 600, 1.0, {
            t: 'Mi plan',
            n: 0,
            w: 420,
            h: 500,
            fn: () => {
              ;['Avisar a alguien', 'Guardar pruebas', 'Quitar accesos', 'No hacerlo sola'].forEach((t2, i) => {
                const a = [A + 0.9, A + 1.5, q + 0.3, c1][i],
                  k = pp(a)
                if (k > 0) {
                  con(
                    () => {
                      F(caja(-20, -20, 40, 40, 8), i == 2 && T < c1 ? '#e8a24a' : '#1f8a66')
                      ic(i == 2 && T < c1 ? 'alerta' : 'check', 0, 0, 0.42, '#fff')
                    },
                    { x: -160, y: -110 + i * 86, s: k },
                  )
                  letra(t2, -120, -108 + i * 86, 32, { al: 'left', w: 600, c: '#2a2350' })
                }
              })
            },
          })
        })
      } else nueveuno('killa', 'vale', n, 0, '')
    },
    () => {
      const f = p('funcionó'),
        m = p('mejorar.'),
        n = p('No'),
        cu = p('cuidarse.')
      L.cielo(0.35)
      cam(() => {
        per('killa', 430, 490, 1.04, {
          boca: T > cu - 0.6 ? 'r' : 's',
          mira: T < n ? 0.7 : 0,
          pose: T > n ? 'pecho' : 'dice',
          som: 0.3,
        })
        if (T < n - 0.2)
          hoja(1220, 600, 1.3, {
            t: 'Lo que aprendí',
            tt: 40,
            n: 0,
            w: 480,
            h: 420,
            fn: () => {
              ;[
                ['Cerrar sesiones', f, 'check', '#1f8a66'],
                ['Pedir ayuda', f + 0.5, 'check', '#1f8a66'],
                ['Claves distintas', m - 0.1, 'recarga', '#c77a24'],
              ].forEach(([t2, a, i, k], j) => {
                const g = pp(a - 0.1, 'lapiz')
                if (g > 0)
                  con(
                    () => {
                      F(circ(0, 0, 26), k)
                      ic(i, 0, 0, 0.42, '#fff', k)
                      letra(t2, 46, 2, 36, { al: 'left', w: 600, c: '#2a2350' })
                    },
                    { x: -190, y: -70 + j * 88, s: g },
                  )
              })
            },
          })
        else {
          const g = pp(n)
          corz(1230, 560, 1.5 * g * (1 + 0.03 * sin(T * 4)))
          if (T > cu - 0.5) {
            escd(1230, 580, 1.05 * pp(cu - 0.5), { i: 'corazon' })
            chispa(1230, 560, cu, 20)
          }
        }
      })
    },
    () =>
      repaso('killa', [
        ['candado', 'Protege el acceso', p('Protege')],
        ['carpeta', 'Guarda evidencia', p('guarda')],
        ['grupo', 'Pide apoyo', p('pide')],
      ]),
    () => {
      const t2 = p('tiempo.'),
        u = p('Tu'),
        v = p('tuyos.')
      L.cielo(sua(A + 0.3, 3))
      cam(() => {
        const k = sua(t2 - 0.6, 0.8)
        per('killa', 960, 480, 0.98, {
          boca: T > u ? 'r' : 's',
          som: 0.3,
          pose: T > v ? 'alto' : T > u ? 'pecho' : 'abajo',
        })
        if (T < u + 0.4)
          telf(
            1330,
            600,
            0.8,
            () => {
              F(caja(-100, -205, 200, 410, 24), `rgba(8,10,30,${k})`)
              if (k < 0.4) for (let i = 0; i < 4; i++) F(caja(-70, -120 + i * 70, 140, 48, 14), '#ff6b7d')
              if (k > 0.8) ic('nube', 0, 0, 0.9, '#ffd27a')
            },
            { r: 0.08 },
          )
        if (T > u) {
          reloj(560, 430, 1.05 * pp(u), T * 0.8)
          cand(1380, 640, 0.62 * pp(p('privacidad')), 1, { c: '#2aa5b4' })
        }
        if (T > v) chispa(960, 520, v, 26)
      })
    },
  ]
}
