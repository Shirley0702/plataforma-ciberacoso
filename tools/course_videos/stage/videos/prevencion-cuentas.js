{
  const CT = [
    ['sobre', 'Correo', '#c77a24'],
    ['grupo', 'Redes', '#7a4aa0'],
    ['libro', 'Notas', '#2a7a9c'],
    ['carpeta', 'Archivos', '#1f8a66'],
  ]
  V['prevencion-cuentas'] = [
    () => {
      L.cuarto()
      const m = p('misma'),
        n = p('ninguna.'),
        c1 = p('cómodo,')
      cam(() => {
        per('diego', 360, 500, 1.08, { boca: T > n ? 'r' : 's', mira: 0.7, pose: 'dice' })
        CT.forEach(([i, t2, k], j) => {
          const x = 820 + j * 290
          ficha(x, 430, 0.8 * pp(A + 0.5 + j * 0.18, j < 2 ? 'pop' : 0), i, t2, { c: k, luz: 0.2, tt: 38 })
          const a = m + j * 0.2,
            u = ent(a, 0.5)
          if (T > a) llave(lerp(560, x, u), lerp(700, 680, u) - sin(u * PI) * 80, 1.05, lerp(-2, 0, u))
          son('llave', a)
        })
        if (T > n - 0.3) cartel(1255, 880, 1.15 * pp(n - 0.3), 'Una sola clave', { i: 'llave' })
        if (T > c1) {
          luz(360, 560, 420, '255,200,130', 0.3)
        }
      })
    },
    () => {
      L.cuarto({ k: 0.6 })
      const a = p('alerta:'),
        e = p('entró'),
        f = p('fue'),
        q = p('qué')
      const z = T > a ? (sin(T * 9) + 1) / 2 : 0
      cam(
        () => {
          luz(1220, 560, 800, '255,60,80', 0.45 * z)
          per('diego', 420, 500, 1.1, {
            boca: T > a ? 't' : 's',
            cej: T > a ? 1 : 0,
            mira: 0.7,
            pose: T > f && T < q - 0.6 ? 'para' : 'mesa',
          })
          laptop(
            1220,
            930,
            1.6,
            () => {
              if (T > a) {
                F(caja(-232, -145, 464, 290, 0), `rgba(160,30,60,${0.55 + 0.25 * z})`)
                ic('alerta', 0, -60, 1.25 * pp(a, 'alarma'), '#ffd27a', '#8a1f38')
                letra('Nuevo ingreso', 0, 24, 38)
                if (T > e) letra('Equipo desconocido', 0, 70, 28, { w: 600 })
              } else {
                F(caja(-180, -90, 360, 40, 10), '#3a4788')
                F(caja(-180, -30, 260, 40, 10), '#3a4788')
              }
            },
            { lz: T > a ? '255,90,110' : '140,180,255' },
          )
          if (T > q - 0.4)
            [
              ['sobre', 1560, 330],
              ['camara', 1700, 480],
              ['libro', 1760, 650],
            ].forEach(([i, x, y], j) =>
              con(
                () => {
                  F(circ(0, 0, 62), '#5a2442')
                  ic(i, 0, 0, 0.7, '#ff9aa8', '#5a2442')
                  ic('duda', 46, -46, 0.5, '#ffd27a')
                },
                { x, y, s: pp(q - 0.4 + j * 0.22) },
              ),
            )
        },
        { x: 960 + temb(a, 8) },
      )
    },
    () => {
      L.pasillo({ sin: [0, 1, 2, 3, 4] })
      const l = p('llave'),
        ab = p('abría'),
        it = [
          ['Correo', p('correo,')],
          ['Redes', p('redes')],
          ['Notas', p('notas.')],
        ]
      cam(() => {
        ;['#8a3a50', '#2a6a7c', '#7a5a2a'].forEach((k, i) => {
          const d = sua(ab + 0.15 + i * 0.3, 0.6)
          son('puerta', ab + 0.15 + i * 0.3, 0.7)
          puerta(850 + i * 340, 850, d * 0.88, { w: 240, h: 470, c: k, t: T > it[i][1] - 0.2 ? it[i][0] : null })
        })
        per('diego', 420, 480, 1.1, { boca: 't', cej: 0.8, mira: 0.7, pose: T > l ? 'dice' : 'abajo' })
        if (T > l) {
          luz(655, 560, 220, '255,220,130', 0.7)
          llave(655 + sin(T * 2) * 6, 560, 1.35 * pp(l), 0.2)
        }
        if (T > it[0][1] - 0.8) {
          const k = ent(it[0][1] - 0.8, 2.4)
          silueta(lerp(1980, 1130, k), 600, 0.92, { k: '#0c0e24' })
        }
      })
    },
    () => {
      L.noche('#141a44', '#2c3070', '#4a3a6e', '140,190,255', 0.35)
      const d = p('distinta'),
        f = p('filtra,'),
        s = p('salvo.')
      cam(() => {
        const Q = ['#ffd257', '#c4b5fd', '#7dd3fc', '#6ee7b7']
        CT.forEach(([i, t2, k], j) => {
          const x = 360 + j * 400,
            r = j == 0 && T > f
          ficha(x, 480, 1.02 * pp(A + 0.4 + j * 0.12, j < 2 ? 'pop' : 0), i, t2, {
            c: r ? '#7a2038' : k,
            luz: r ? 0.6 : 0.25,
            lz: r ? '255,80,100' : undefined,
            tt: 36,
            r: r ? temb(f, 0.05) : 0,
          })
          const a = d + j * 0.24
          llave(x, 820, 1.3 * pp(a, 'llave'), 0, r ? '#8a7a92' : Q[j])
          if (T > f && j) escd(x + 130, 340, 0.3 * pp(s - 0.7 + j * 0.15), { luz: 0.3 })
        })
        if (T > f) {
          malo(490, 340, f, 1)
          R('M330,770L372,800L340,840L380,880', '#141230', 9)
        }
      })
    },
    () => {
      const f = p('frase'),
        s = p('sin'),
        c0 = p('Cambiar'),
        fa = p('fácil')
      L.cuarto()
      cam(() => {
        per('diego', 330, 500, 1.05, { boca: T > fa ? 't' : 's', mira: 0.7, pose: 'dice' })
        if (T < c0 - 0.2) {
          con(
            () => {
              F(caja(-560, -75, 1120, 150, 30), '#fff6e2')
              const x = 'nube-verde-baila-con-tres-gatos',
                n = Math.floor(x.length * cl(T, f - 0.2, f + 1.4))
              letra(x.slice(0, n), -515, 3, 62, { al: 'left', w: 600, c: '#2a2350' })
              for (let i = 0; i < 9; i++) son('tecla', f - 0.2 + i * 0.17, 0.4)
            },
            { x: 1210, y: 500, s: 0.98 * pp(A + 0.2) },
          )
          if (T > s - 0.2)
            ['2004', 'Diego'].forEach((t2, i) => {
              const a = s + 0.1 + i * 0.45
              con(
                () => {
                  F(caja(-140, -50, 280, 100, 20), '#7a3050')
                  letra(t2, 0, 3, 50)
                },
                { x: 1000 + i * 400, y: 730, s: pp(a - 0.1) },
              )
              if (T > a + 0.2) rayon(890 + i * 400, 690, 1110 + i * 400, 770, a + 0.2)
            })
        } else {
          ;['gato1', 'gato2', 'gato3'].forEach((t2, i) => {
            const g = pp(c0 - 0.1 + i * 0.35)
            con(
              () => {
                F(caja(-200, -60, 400, 120, 24), '#fff6e2')
                letra('gato', -50, 3, 62, { w: 600, c: '#2a2350' })
                letra(String(i + 1), 70, 3, 62, { c: '#e8435e' })
              },
              { x: 1000, y: 400 + i * 160, s: g },
            )
          })
          if (T > fa - 0.4) {
            silueta(1590, 520, 1.05, { k: '#0c0a1e' })
            globo(1450, 330, 0.95 * pp(fa - 0.2), '¿gato4?', { c: '#ffb8c0' })
          }
        }
      })
    },
    () => {
      L.cuarto()
      const g = p('gestor'),
        m = p('maestra,'),
        e = p('El'),
        q = p('guarda')
      cam(() => {
        per('diego', 330, 500, 1.05, {
          boca: T > g ? 's' : 't',
          cej: T > g ? 0 : 0.7,
          mira: 0.6,
          pose: T > g ? 'apuntaD' : 'piensa',
        })
        if (T < g - 0.2)
          for (let i = 0; i < 6; i++)
            llave(
              560 + i * 170,
              400 + (i % 2) * 120 + sin(T * 2 + i) * 14,
              0.75 * pp(A + 0.2 + i * 0.1, i < 3 ? 'llave' : 0),
              sin(T + i) * 0.5,
              ['#ffd257', '#c4b5fd', '#7dd3fc', '#6ee7b7', '#ff9aa8', '#ffb07a'][i],
            )
        else {
          const op = sua(e - 0.2, 0.6)
          con(
            () => {
              const b = caja(-300, -300, 600, 600, 50)
              somb(() => F(b, '#000'))
              F(b, lg(-300, -300, 300, 300, '#5a6ab8', '#28305c'))
              mancha(b, 0.6)
              F(caja(-250, -250, 500, 500, 34), '#161b3c')
              if (op > 0)
                for (let i = 0; i < 9; i++) {
                  const a = e + 0.3 + i * 0.16
                  if (T > a)
                    llave(
                      -150 + (i % 3) * 150,
                      -150 + ((i / 3) | 0) * 150,
                      0.62 * pp(a, i % 2 ? 0 : 'llave'),
                      0,
                      [
                        '#ffd257',
                        '#c4b5fd',
                        '#7dd3fc',
                        '#6ee7b7',
                        '#ff9aa8',
                        '#ffb07a',
                        '#a7f3d0',
                        '#fde68a',
                        '#93c5fd',
                      ][i],
                    )
                }
              con(() => {
                const w2 = 500 * (1 - op)
                if (w2 > 6) {
                  F(caja(-250, -250, w2, 500, 34), lg(-250, -250, 250, 250, '#7585d8', '#3a4688'))
                  if (w2 > 250) {
                    R(circ(-250 + w2 / 2, 0, 110), '#c9d0ea', 20)
                    for (let i = 0; i < 4; i++)
                      con(() => R('M0,-60V-140', '#c9d0ea', 16), { x: -250 + w2 / 2, r: (i * PI) / 2 + T * 0.6 })
                    F(circ(-250 + w2 / 2, 0, 40), '#ffd27a')
                  }
                }
              }, {})
            },
            { x: 1120, y: 620, s: 0.98 * pp(g - 0.2, 'golpe') },
          )
          if (T > m - 0.8 && T < e + 0.4) {
            const u = sua(e - 0.8, 0.7)
            llave(lerp(1580, 1200, u), lerp(520, 620, u), 2.1 * pp(m - 0.8, 'llave'), lerp(0.2, 1.57, u))
            if (u < 0.3) cartel(1580, 800, 1 * pp(m - 0.4), 'Clave maestra', {})
          }
        }
      })
    },
    () => {
      const v = p('vista,'),
        ch = p('chat.'),
        e = p('elegir'),
        c0 = p('confiable.')
      L.cuarto()
      cam(() => {
        per('diego', 330, 500, 1.05, { boca: T > c0 ? 'r' : 's', mira: 0.7, pose: T > e ? 'piensa' : 'dice' })
        if (T < e - 0.6) {
          con(
            () => {
              F('M-140,-140H140V100L100,140H-140Z', '#ffd257')
              letra('Mi clave:', 0, -60, 46, { c: '#5a4a10' })
              letra('gato1', 0, 20, 66, { c: '#2a2350' })
            },
            { x: 900, y: 570, s: 1.15 * pp(v - 0.7), r: -0.05 },
          )
          if (T > v) malo(1060, 430, v, 1.2)
          telf(1450, 600, 1.2 * pp(ch - 0.6), () => {
            F(caja(-86, -60, 172, 92, 18), '#2a8ab0')
            letra('Mi clave es', 0, -32, 24, { w: 600 })
            letra('gato1', 0, 4, 32)
          })
          if (T > ch) malo(1580, 430, ch, 1.2)
        } else {
          const u = sua(c0 - 0.9, 0.7)
          con(
            () => {
              F(caja(-200, -230, 400, 460, 40), lg(0, -230, 0, 230, '#2a5a8a', '#1a2f5a'))
              ic('candado', 0, -60, 2, '#ffd27a', '#1a2f5a')
              letra('Gestor', 0, 110, 64)
            },
            { x: 1160, y: 590, s: pp(e - 0.5) },
          )
          lupa(lerp(1560, 1200, u), lerp(420, 530, u), 1.05 * pp(e), () => {
            F(circ(0, 0, 120), '#e4f5ec')
            ic(T > c0 - 0.2 ? 'check' : 'ojo', 0, 0, 1.5, '#1f8a66', '#e4f5ec')
          })
          if (T > c0)
            cartel(1160, 930, 1.2 * pp(c0), 'Con buena reputación', {
              i: 'escudo',
              c1: '#1f8a66',
              c2: '#125a48',
              ki: '#fff',
            })
        }
      })
    },
    () => {
      L.noche('#121738', '#262c62', '#3f3560', '110,170,255', 0.35)
      const s = p('segundo'),
        r = p('roben'),
        t2 = p('teléfono.'),
        u = p('Es')
      cam(() => {
        per('diego', 330, 510, 1.02, { boca: T > t2 ? 'r' : 's', mira: 0.7, pose: 'tel' })
        puerta(1010, 950, 0, { w: 380, h: 640, c: '#2a5a8a' })
        cand(1110, 820, 0.52 * pp(A + 0.4), 1)
        cand(1290, 820, 0.52 * pp(s, 'golpe'), sua(s + 0.3, 0.3), { c: '#3fd092' })
        if (T > r - 0.3) {
          const k = ent(r - 0.3, 0.8)
          silueta(lerp(2200, 1690, k), 480, 1.15, { k: '#0c0e24' })
          llave(1530, 690, 1.05 * pp(r + 0.2, 'llave'), -1.2, '#c98a4a')
          if (T > r + 0.8) malo(1200, 430, r + 0.9, 1.3)
        }
        if (T > t2 - 0.8)
          telf(660, 610, 0.95 * pp(t2 - 0.8), () => {
            letra('¿Eres tú?', 0, -90, 30)
            F(caja(-76, -30, 152, 60, 30), '#1fae74')
            letra('Sí, soy yo', 0, 2, 24)
            F(caja(-76, 50, 152, 60, 30), '#a5344a')
            letra('No', 0, 82, 24)
          })
        if (T > u)
          for (let i = 0; i < 2; i++)
            R(
              circ(1200, 700, 330 + ((T * 0.6 + i / 2) % 1) * 110),
              `rgba(110,231,183,${0.8 * (1 - ((T * 0.6 + i / 2) % 1))})`,
              8,
            )
      })
    },
    () => {
      const a = p('aplicación'),
        c0 = p('cambian')
      L.sala()
      cam(() => {
        per('diego', 400, 500, 1.06, { boca: T > c0 ? 'r' : 's', mira: 0.7, pose: 'ofrece' })
        const n = [482913, 750264, 193847, 628105, 374519, 905236][Math.floor(Math.max(0, T - A) * 1.15) % 6],
          q = (Math.max(0, T - A) * 1.15) % 1
        telf(1150, 610, 1.65 * pp(a - 0.6), () => {
          ic('escudo', 0, -130, 0.9, '#6ee7b7')
          letra('Tu código', 0, -58, 24, { w: 600 })
          con(() => letra(String(n).replace(/(\d{3})/, '$1 '), 0, 0, 50), { y: 0, s: q < 0.12 ? 0.8 + q * 1.6 : 1 })
          R(circ(0, 96, 38), 'rgba(255,255,255,.2)', 9)
          c.beginPath()
          c.arc(0, 96, 38, -PI / 2, -PI / 2 + 2 * PI * (1 - q))
          c.strokeStyle = '#ffd27a'
          c.lineWidth = 9
          c.stroke()
        })
        if (T > c0) con(() => ic('recarga', 0, 0, 1.8, '#ffd27a'), { x: 1540, y: 600, r: T * 1.6, s: pp(c0) })
      })
    },
    () => {
      L.cuarto()
      const pa = p('papel,'),
        l = p('lejos'),
        pi = p('pierde.')
      cam(() => {
        per('diego', 330, 500, 1.05, { boca: 's', mira: 0.7, pose: 'apuntaD' })
        const k = sua(l, 1),
          h = lerp(960, 730, k)
        hoja(h, 610, 1.25, {
          t: 'Códigos',
          tt: 40,
          n: 0,
          w: 360,
          h: 440,
          r: -0.03,
          fn: () => {
            ;['4821 · 0937', '7705 · 1264', '3390 · 8851', '6148 · 2073'].forEach((z, i) => {
              const a = pa - 1.5 + i * 0.3,
                q = cl(T, a, a + 0.35)
              if (q > 0) {
                son('lapiz', a)
                c.save()
                c.clip(caja(-170, -130 + i * 76, 340 * q, 64, 0))
                letra(z, -140, -98 + i * 76, 40, { al: 'left', w: 600, c: '#2a2350' })
                c.restore()
                if (q < 1) lapiz(-140 + 280 * q, -80 + i * 76)
              }
            })
          },
        })
        if (T > l) {
          const f = T > pi - 0.6 ? cl(T, pi - 0.6, pi + 0.2) : 0
          telf(lerp(1330, 1640, k), 540 + f * f * 900, 0.95, () => ic('sobre', 0, 0, 0.001), { r: 0.08 + f * 1.2 })
          if (k > 0.9 && f == 0) {
            R('M1010,960H1500M1040,935L1010,960L1040,985M1470,935L1500,960L1470,985', '#ffd27a', 9)
            letra('Lejos', 1255, 915, 40, { w: 600, c: '#ffe2b0' })
          }
        }
        if (T > pi) listo(950, 400, pi + 0.1)
      })
    },
    () => {
      L.sala()
      const it = [
          ['tel', 'Mi teléfono', p('teléfono,')],
          ['laptop', 'Mi computadora', p('computadora')],
          ['duda', 'Uno más', p('uno')],
        ],
        b = p('sesión')
      cam(() => {
        per('diego', 330, 490, 1.05, {
          boca: T > it[2][2] ? 't' : 's',
          cej: T > it[2][2] ? 1 : 0,
          mira: 0.7,
          pose: 'apuntaD',
        })
        if (T < it[0][2] - 0.4) {
          lupa(1160 + sin(T * 1.7) * 260, 600 + cos(T * 2.1) * 80, 1.5 * pp(A + 0.4), () => {
            F(circ(0, 0, 120), '#26356f')
            ic(['tel', 'laptop', 'tel'][Math.floor(T * 1.3) % 3], 0, 0, 1.1, '#ffd27a', '#26356f')
          })
        } else
          it.forEach(([i, t2, a], j) => {
            const k = pp(a - 0.1, j == 2 ? 'mal' : 'pop'),
              m = j < 2
            con(
              () => {
                if (!m) luz(0, 0, 460, '255,80,110', 0.4 * (0.6 + 0.4 * sin(T * 7)))
                F(caja(-430, -70, 860, 140, 24), m ? '#2a5a7c' : '#8a2f4a')
                ic(i, -350, 0, 0.85, '#ffe2b0', m ? '#2a5a7c' : '#8a2f4a')
                letra(t2, -270, 2, 46, { al: 'left', w: 600 })
                ic(m ? 'check' : 'alerta', 350, 0, 0.85, m ? '#6ee7b7' : '#ffd27a', '#8a2f4a')
              },
              { x: 1180, y: 420 + j * 180, s: k },
            )
          })
      })
    },
    () => {
      L.sala()
      const cc = p('cierra.')
      osc(0.3)
      cam(() => {
        per('diego', 330, 490, 1.05, { boca: T > cc ? 'r' : 't', cej: T > cc ? 0 : 0.8, mira: 0.7, pose: 'apuntaD' })
        const f = sua(cc + 0.1, 0.4)
        luz(1180, 600, 560, '255,80,110', 0.45 * (1 - f))
        con(
          () => {
            F(caja(-470, -210, 940, 420, 36), mez('#8a2f4a', '#23264a', f))
            R(caja(-470, -210, 940, 420, 36), 'rgba(255,255,255,.2)', 4)
            ic('laptop', -310, -50, 1.7, '#ffe2b0', '#8a2f4a')
            letra('Equipo desconocido', -190, -80, 50, { al: 'left', w: 600 })
            letra('Sesión abierta', -190, -10, 38, { al: 'left', w: 600, c: f > 0.5 ? '#8a93b8' : '#ffd27a' })
            if (f > 0.5) R('M-190,-10H70', '#fff', 5)
            F(caja(-190, 60, 400, 96, 48), f > 0.5 ? '#1f8a66' : '#e8435e')
            letra(f > 0.5 ? 'Cerrada' : 'Cerrar sesión', 10, 110, 42)
          },
          { x: 1180, y: 600, s: pp(A + 0.1) * (1 - 0.05 * sin(cl(T, cc, cc + 0.2) * PI)) },
        )
        const m = ent(A + 0.8, 0.9)
        if (T < cc + 0.6)
          con(
            () => {
              F('M0,0V70L18,54L30,82L44,76L32,48L56,46Z', '#fff')
              R('M0,0V70L18,54L30,82L44,76L32,48L56,46Z', '#1c2346', 5)
            },
            { x: lerp(1600, 1230, m), y: lerp(960, 710, m), s: 1.2 },
          )
        son('clic', cc)
        if (f >= 1) listo(1630, 400, cc + 0.5, 1.2)
      })
    },
    () => {
      const c0 = p('conectadas.'),
        j = p('juego'),
        v = p('ver'),
        f = p('contactos.')
      L.cuarto()
      cam(() => {
        per('diego', 330, 500, 1.05, {
          boca: T > v ? 't' : 's',
          cej: T > v ? 0.7 : 0,
          mira: 0.7,
          pose: T > f ? 'apuntaD' : 'piensa',
        })
        const out = eo(cl(T, f + 0.2, f + 0.9))
        if (T > v - 0.4) {
          for (let i = 0; i < 5; i++) {
            const a = v - 0.3 + i * 0.12
            con(
              () => {
                F(circ(0, 0, 52), '#33428a')
                ic('persona', 0, 0, 0.8, '#ffd27a', '#33428a')
              },
              { x: 1560, y: 350 + i * 135, s: 0.95 * pp(a, i % 2 ? 0 : 'pop') },
            )
            if (out < 0.3)
              R(`M1190,590L${lerp(1190, 1500, ent(a, 0.4))},${lerp(590, 350 + i * 135, ent(a, 0.4))}`, '#ff8a9a', 5)
          }
        }
        con(() => ficha(0, 0, 1.25 * pp(j - 0.3), 'balon', 'Juego viejo', { c: '#c77a24', luz: 0.2 }), {
          x: 1050,
          y: 590 + out * 620,
          r: out * 0.5,
        })
        if (T > j + 0.4 && out == 0) cartel(1050, 830, 1 * pp(j + 0.4), 'Sin abrir: 1 año', { i: 'reloj' })
        son('basura', f + 0.2)
      })
    },
    () => {
      L.cuarto()
      const co = p('correo'),
        te = p('teléfono'),
        v = p('volver'),
        f = p('falla.')
      cam(() => {
        per('diego', 330, 500, 1.05, { boca: T > v ? 'r' : 's', mira: 0.7, pose: 'dice' })
        const k = sua(v - 0.4, 0.7)
        ;[
          ['sobre', 'Correo', co, 'diego@…'],
          ['tel', 'Teléfono', te, '•• •• 482'],
        ].forEach(([i, t2, a, z], j) => {
          const q = pp(a)
          if (q > 0)
            con(
              () => {
                F(caja(-330, -105, 660, 210, 30), j ? '#7a4aa0' : '#c77a24')
                ic(i, -225, 0, 1.35, '#ffe9c0', j ? '#7a4aa0' : '#c77a24')
                letra(t2, -120, -32, 46, { al: 'left', w: 600 })
                letra(z, -120, 34, 38, { al: 'left', w: 600, c: '#fff0d0' })
                listo(270, 0, a + 0.7, 0.7)
              },
              { x: lerp(1130, 860, k), y: 460 + j * 260, s: q * lerp(1, 0.72, k) },
            )
        })
        if (k > 0) {
          puerta(1430, 900, sua(v + 0.4, 0.9) * 0.85, { w: 280, h: 560, t: 'Mi cuenta', c: '#2a6a8c' })
          R('M1120,590H1360M1330,560L1362,590L1330,620', 'rgba(255,210,122,.95)', 12)
        }
      })
    },
    () => {
      const s = p('seguridad.'),
        r = p('redes,'),
        m = p('mascota,'),
        c0 = p('contestarla.')
      L.sala()
      cam(() => {
        con(
          () => {
            F(caja(-330, -230, 660, 460, 26), '#fff6e2')
            letra('Pregunta de seguridad', 0, -160, 42, { w: 600, c: '#5a5270' })
            letra('¿Cómo se llama', 0, -70, 50, { c: '#2a2350' })
            letra('tu mascota?', 0, -10, 50, { c: '#2a2350' })
            F(caja(-250, 70, 500, 90, 18), '#e6dac6')
            if (T > c0 - 0.6) letra('Pelusa', 0, 118, 56, { c: '#c22f50' })
          },
          { x: 560, y: 600, s: 0.98 * pp(s - 0.8) },
        )
        if (T > r - 0.4)
          telf(1290, 610, 1.55 * pp(r - 0.4), () => {
            F(caja(-90, -140, 180, 190, 14), lg(0, -140, 0, 50, '#8ac0e0', '#e8c27a'))
            F(circ(0, -20, 44, 40), '#e8a24a')
            F('M-40,-44L-34,-90L-8,-58ZM40,-44L34,-90L8,-58Z', '#e8a24a')
            for (const z of [-1, 1]) F(circ(z * 15, -26, 5), '#2a1a10')
            F(circ(0, -12, 5), '#7a3a30')
            letra('Mi Pelusa ♥', 0, 90, 28)
          })
        if (T > c0 - 0.6) {
          silueta(1700, 520, 0.95, { k: '#0c0a1e' })
          malo(870, 730, c0 - 0.1, 1.3)
        }
        if (T > m) luz(1290, 560, 330, '255,210,130', 0.35)
      })
    },
    () => {
      const I = [
          ['calend', 'Fechas', p('fechas,')],
          ['reloj', 'Horarios', p('horarios')],
          ['pin', 'Lugares', p('lugares.')],
        ],
        n = p('No'),
        s = p('Solo')
      L.ciudad()
      cam(() => {
        osc(0.2)
        per('diego', 330, 500, 1.05, { boca: T > s ? 'r' : 's', mira: 0.7, pose: 'apuntaD' })
        I.forEach(([i, t2, a], j) => {
          const g = pp(a - 0.3),
            f = sua(s - 0.2 + j * 0.25, 0.4)
          if (g > 0) {
            ficha(800 + j * 380, 540, 1.08 * g, i, t2, { c: f > 0.5 ? '#1f8a66' : '#a5344a', luz: 0.25, tt: 38 })
            con(
              () => {
                F(circ(0, 0, 50), f > 0.5 ? '#1f8a66' : '#e8435e')
                ic(f > 0.5 ? 'candado' : 'ojo', 0, 0, 0.7, '#fff', f > 0.5 ? '#1f8a66' : '#e8435e')
              },
              { x: 925 + j * 380, y: 390, s: g },
            )
            son('clic', s + j * 0.25)
          }
        })
        if (T > s)
          cartel(1180, 850, 1.25 * pp(s), 'Compartir con intención', {
            i: 'mano',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      })
    },
    () => {
      L.cuarto()
      const co = p('código,'),
        e = p('entrega.'),
        nu = p('nunca'),
        cu = p('Cuelga,'),
        o = p('oficial.')
      cam(() => {
        per('diego', 400, 500, 1.08, {
          boca: T > e - 0.6 && T < e + 0.4 ? 'h' : 's',
          cej: T < e ? 0.7 : 0,
          mira: 0.7,
          pose: T < cu ? 'para' : 'dice',
        })
        if (T < cu) {
          silueta(1600, 470, 1.25, { k: '#0c0e24' })
          con(
            () => {
              F('M-90,-60Q0,-120 90,-60L78,-20Q0,-60 -78,-20Z', '#c22f50')
              letra('?', 0, 24, 90, { c: '#ffd27a' })
            },
            { x: 1600, y: 480, s: 0.001 },
          )
          globo(1230, 340, pp(co - 1), ['Soy de soporte.', 'Dame tu código'], { c: '#ffd9df' })
          if (T > e - 0.7) {
            con(
              () => {
                F(caja(-150, -60, 300, 120, 22), '#33428a')
                letra('• • • •', 0, 4, 64)
              },
              { x: 830, y: 640, s: pp(e - 0.7) },
            )
            cand(960, 770, 0.3 * pp(e - 0.3), 1)
          }
          if (T > nu) malo(1600, 450, nu, 1.6)
        } else {
          telf(1180, 600, 1.4, () => {
            F(caja(-98, -203, 196, 406, 24), T < cu + 1 ? '#4a1c38' : '#12384a')
            letra(T < cu + 1 ? 'Desconocido' : 'Soporte oficial', 0, -120, 22)
            if (T > cu + 1) ic('escudo', 0, -40, 1, '#6ee7b7', '#12384a')
            con(
              () => {
                F(circ(0, 0, 46), T < cu + 0.9 ? '#e8435e' : '#1fae74')
                ic('tel', 0, 0, 0.5, '#fff', '#1fae74')
              },
              { x: 0, y: 110, s: 1 + 0.06 * sin(T * 8) },
            )
          })
          son('clic', cu + 0.8)
          if (T > o) listo(1420, 330, o, 1.1)
        }
      })
    },
    () => {
      const s = p('solicitud'),
        r = p('rechaza.'),
        e = p('entra'),
        v = p('revisa.')
      L.cuarto()
      cam(() => {
        per('diego', 350, 500, 1.06, {
          boca: T > v ? 'r' : 's',
          cej: T < r ? 0.7 : 0,
          mira: 0.7,
          pose: T < r ? 'piensa' : 'apuntaD',
        })
        const k = sua(e - 0.2, 0.7),
          x = lerp(1160, 780, k)
        con(
          () =>
            telf(0, 0, lerp(1.5, 1.05, k), () => {
              ic('alerta', 0, -125, 0.9, '#ffd27a')
              letra('¿Eres tú?', 0, -50, 34)
              letra('Nuevo acceso', 0, -12, 22, { w: 600 })
              F(caja(-84, 20, 168, 56, 28), '#4a5378')
              letra('Aceptar', 0, 50, 28)
              F(caja(-84, 92, 168, 56, 28), T > r ? '#e8435e' : '#a5344a')
              letra('Rechazar', 0, 122, 28)
            }),
          { x: x + (T < r ? sin(T * 40) * 3 : 0), y: 620, s: pp(s - 0.2) },
        )
        if (T > s && T < r) luz(1160, 600, 500, '255,80,100', (0.4 * (sin(T * 8) + 1)) / 2)
        if (T > r) malo(x + lerp(150, 110, k), lerp(760, 720, k), r, 1)
        son('clic', r)
        if (k > 0)
          laptop(1400, 900, 1.45 * pp(e - 0.1), () => {
            F(caja(-232, -145, 464, 290, 0), '#eef4f0')
            F(caja(-210, -128, 420, 44, 22), '#fff')
            R(caja(-210, -128, 420, 44, 22), '#1f8a66', 4)
            ic('candado', -184, -106, 0.3, '#1f8a66', '#fff')
            const z = 'universidad.edu',
              q = Math.max(0, Math.min(z.length, Math.floor((T - e - 0.3) * 12)))
            letra(z.slice(0, q), -160, -105, 26, { al: 'left', w: 600, c: '#2a2350' })
            ;['Tu teléfono', 'Tu computadora'].forEach((t2, i) => {
              letra(t2, -180, -28 + i * 62, 30, { al: 'left', w: 600, c: '#2a2350' })
              if (T > v - 0.5 + i * 0.25) ic('check', 170, -30 + i * 62, 0.6, '#1f8a66', '#eef4f0')
            })
            letra('Todo en orden', 0, 112, 30, { c: T > v + 0.2 ? '#1f8a66' : '#eef4f0' })
          })
      })
    },
    () => {
      const m = p('muchas'),
        c0 = p('cansancio.'),
        n = p('No'),
        k0 = p('cambia')
      L.cuarto({ k: 0.6 })
      cam(() => {
        const f = T > n - 0.2
        per('diego', 400, 500, 1.08, {
          boca: f ? 's' : 't',
          cej: f ? 0 : 0.8,
          ojos: T > c0 - 0.6 && !f ? 'c' : 0,
          mira: 0.7,
          pose: f ? 'para' : 'cabeza',
        })
        if (T < k0 - 0.3) {
          telf(1130 + (f ? 0 : sin(T * 42) * 5), 610, 1.6, () => {
            for (let i = 0; i < 5; i++) {
              const a = m - 0.2 + i * 0.28,
                g = pp(a, 'vibra')
              if (g > 0)
                con(
                  () => {
                    F(caja(-92, -32, 184, 64, 14), f ? '#3a4060' : '#a5344a')
                    letra('¿Aceptar?', 0, 2, 28)
                  },
                  { y: -155 + i * 76, s: g },
                )
            }
          })
          if (f) malo(1330, 420, n, 1.6)
        } else {
          llave(1130, 620, 2.3 * pp(k0 - 0.3), sua(k0, 0.6) * PI * 2, T > k0 + 0.3 ? '#6ee7b7' : '#c98a4a')
          if (T > k0 + 0.7) chispa(1130, 620, k0 + 0.7, 18)
          cartel(1130, 910, 1.25 * pp(k0 + 0.3), 'Clave nueva', {
            i: 'llave',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        }
      })
    },
    () => {
      L.noche('#141a44', '#2a3468', '#3a4a6a', '140,200,255', 0.35)
      const co = p('copias'),
        d = p('daña'),
        pe = p('pierde', 1)
      cam(() => {
        laptop(520, 860, 1.35, () => {
          ;[
            ['hoja', -130],
            ['camara', 0],
            ['libro', 130],
          ].forEach(([i, x]) => ic(i, x, 0, 0.95, '#ffd27a', '#26356f'))
          if (T > d) {
            F(caja(-232, -145, 464, 290, 0), 'rgba(10,8,24,.8)')
            R('M-150,-145L-20,-10L-90,60L40,145M-20,-10L200,-90', '#ff6b7d', 7)
          }
        })
        const nx = 1400,
          ny = 430
        con(
          () => {
            luz(0, 0, 480, '150,210,255', 0.5)
            F(
              'M-210,120A120,120 0 0 1 -200,-110A170,170 0 0 1 120,-150A150,150 0 0 1 200,120Z',
              lg(0, -220, 0, 120, '#8ac8f0', '#3a6aa8'),
            )
            ic('escudo', 0, -20, 1.2, '#fff', '#4a80b8')
          },
          { x: nx, y: ny + sin(T) * 8, s: pp(A + 0.5) },
        )
        con(
          () => {
            const b = caja(-130, -90, 260, 180, 20)
            F(b, '#4a5378')
            F(caja(-100, 40, 200, 14, 7), '#2a3050')
            F(circ(90, -50, 10), '#6ee7b7')
            letra('Disco', 0, -24, 40, { w: 600 })
          },
          { x: nx, y: 810, s: pp(A + 0.8) },
        )
        for (let i = 0; i < 9; i++) {
          const a = co + i * 0.3,
            u = eio(cl(T, a, a + 0.9)),
            y = i % 2 ? 760 : 470
          if (u > 0 && u < 1)
            con(
              () => {
                F(caja(-40, -48, 80, 96, 8), '#fff6e2')
                ic(['hoja', 'camara', 'libro'][i % 3], 0, 0, 0.55, '#33428a', '#fff6e2')
              },
              { x: lerp(600, nx - 40, u), y: lerp(620, y, u) - sin(u * PI) * 140, r: u * 0.4 },
            )
          if (T > a && i < 6) son('hoja', a, 0.5)
        }
        if (T > pe) (listo(1620, 320, pe, 1.1), listo(1560, 730, pe + 0.2, 0.9))
        if (T > d) malo(840, 460, d, 1)
      })
    },
    () => {
      const a = p('abre'),
        c0 = p('comprobar'),
        f = p('funciona.'),
        u = p('Una'),
        n = p('no')
      L.cuarto()
      cam(() => {
        per('diego', 330, 500, 1.05, {
          boca: T > f && T < u ? 'r' : T > n ? 't' : 's',
          cej: T > n ? 0.6 : 0,
          mira: 0.7,
          pose: 'apuntaD',
        })
        const caso = (x, ok, t0) =>
          con(
            () => {
              F(caja(-190, -120, 380, 240, 28), lg(0, -120, 0, 120, '#3a4a8a', '#222c5a'))
              F(caja(-60, -150, 120, 40, 10), '#aab2d0')
              F(circ(130, 70, 14), ok ? '#6ee7b7' : '#ff6b7d')
              ic(ok ? 'carpeta' : 'equis', 0, -10, 1.6, ok ? '#ffd27a' : '#ff8a9a')
            },
            { x, y: 560, s: 1.15 * pp(t0) },
          )
        if (T < u - 0.2) {
          caso(1140, 1, a - 0.3)
          if (T > c0)
            for (let i = 0; i < 3; i++) {
              const g = ent(c0 + i * 0.2, 0.6)
              con(
                () => {
                  F(caja(-60, -76, 120, 152, 10), '#fff6e2')
                  for (let j = 0; j < 4; j++) F(caja(-40, -46 + j * 28, 80, 10, 5), '#c9b8a0')
                },
                { x: 1140 + (i - 1) * 230, y: lerp(520, 300, g), s: 0.9 * g },
              )
            }
          if (T > f - 0.2) listo(1390, 680, f - 0.1, 1.3)
        } else {
          caso(1140, 0, u - 0.1)
          if (T > n)
            cartel(1140, 860, 1.25 * pp(n + 0.2), 'Copia dañada', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      const b = p('bloqueo'),
        a = p('actualizaciones'),
        m = p('mensajes'),
        l = p('localizarlo')
      L.sala()
      cam(() => {
        per('diego', 330, 500, 1.05, { boca: T > l ? 'r' : 's', mira: 0.7, pose: 'ofrece' })
        const k = sua(l - 0.8, 0.6)
        telf(lerp(960, 1000, k), 610, 1.5 * pp(A + 0.3), () => {
          if (T < a - 0.3 || T >= l - 0.6) {
            ic('candado', 0, -110, 1.1, '#ffd27a')
            for (let i = 0; i < 4; i++)
              F(circ(-48 + i * 32, -30, 10), T > b + i * 0.12 ? '#fff' : 'rgba(255,255,255,.25)')
          } else if (T < m - 0.3) {
            con(() => ic('recarga', 0, 0, 1.4, '#6ee7b7'), { y: -60, r: T * 2 })
            letra('Al día', 0, 60, 34)
          } else {
            F(caja(-88, -90, 176, 70, 14), '#3a4788')
            ic('candado', -58, -55, 0.42, '#ffd27a', '#3a4788')
            letra('Mensaje oculto', 16, -54, 18, { w: 600 })
            F(caja(-88, -8, 176, 70, 14), '#3a4788')
            ic('candado', -58, 27, 0.42, '#ffd27a', '#3a4788')
            letra('Mensaje oculto', 16, 28, 18, { w: 600 })
          }
        })
        ;[
          ['Bloqueo', b],
          ['Actualizado', a],
          ['Oculto', m],
        ].forEach(([t2, q], j) => {
          const g = pp(q) * (1 - k)
          if (g > 0)
            con(
              () => {
                F(caja(-220, -56, 440, 112, 56), '#1f8a66')
                ic('check', -160, 0, 0.7, '#fff')
                letra(t2, -105, 3, 46, { al: 'left' })
              },
              { x: 1490, y: 430 + j * 150, s: g },
            )
        })
        if (k > 0) {
          con(
            () => {
              F(caja(-250, -220, 500, 440, 30), '#2c4a5a')
              for (let i = 0; i < 4; i++) {
                R(`M-250,${-130 + i * 100}H250`, '#3f6474', 16)
                R(`M${-170 + i * 115},-220V220`, '#3f6474', 16)
              }
              for (let i = 0; i < 3; i++) {
                const q = (T * 0.8 + i / 3) % 1
                con(() => R(circ(40, 20, 30 + q * 140), '#ffd27a', 7), { a: 1 - q })
              }
              ic('pin', 40, -10, 1.4, '#ff6b7d')
            },
            { x: 1510, y: 590, s: k },
          )
        }
      })
    },
    () => {
      const m = p('minutos'),
        b = p('bastan')
      L.cuarto()
      cam(() => {
        per('diego', 360, 500, 1.08, { boca: T > b ? 'r' : 's', mira: 0.7, pose: T > b ? 'apuntaD' : 'abajo' })
        if (T < m - 0.4) reloj(1200, 600, 3 * pp(A + 0.3), T * 0.8)
        else {
          con(
            () => {
              F(caja(-260, -280, 520, 580, 30), '#fff6e2')
              F(caja(-260, -280, 520, 120, [30, 30, 0, 0]), '#d63a58')
              letra('Cada mes', 0, -216, 58)
              reloj(0, 70, 1.3, T * 0.8)
            },
            { x: 940, y: 640, s: pp(m - 0.4) },
          )
          ;[
            ['tel', 'Sesiones', p('sesiones,'), '#2a7a9c'],
            ['mano', 'Permisos', p('permisos'), '#c77a24'],
            ['recarga', 'Actualizaciones', p('actualizaciones.'), '#1f8a66'],
          ].forEach(([i, t2, a, k], j) => {
            const g = pp(a - 0.1)
            if (g > 0)
              con(
                () => {
                  F(caja(-280, -70, 560, 140, 28), k)
                  ic(i, -205, 0, 0.9, '#ffe9c0', k)
                  letra(t2, -130, 3, 44, { al: 'left' })
                  if (T > a + 0.4) ic('check', 235, 0, 0.6, '#fff')
                },
                { x: 1530, y: 420 + j * 190, s: g },
              )
          })
        }
      })
    },
    () => {
      const g = p('guarda'),
        s = p('soporte'),
        e = p('emergencia,'),
        b = p('buscarlo')
      L.sala()
      cam(() => {
        per('diego', 380, 500, 1.06, { boca: T > b ? 'r' : 's', mira: 0.7, pose: T > e ? 'tel' : 'dice' })
        con(
          () => {
            F(caja(-300, -250, 600, 500, 30), '#33428a')
            F(caja(-300, -250, 600, 90, [30, 30, 0, 0]), '#1f8a66')
            letra('Contactos', 0, -202, 46)
            ;[
              ['Vale', 'persona'],
              ['Mamá', 'corazon'],
              ['Soporte oficial', 'escudo'],
            ].forEach(([t2, i], j) => {
              const a = j < 2 ? A + 0.3 : s - 0.3,
                q = pp(a, j == 2 ? 'golpe' : 0)
              if (q > 0)
                con(
                  () => {
                    F(caja(-265, -50, 530, 100, 20), j == 2 ? '#c77a24' : '#46559c')
                    ic(i, -210, 0, 0.7, '#ffe9c0')
                    letra(t2, -155, 3, 42, { al: 'left' })
                    if (j == 2 && T > s + 0.3) ic('check', 220, 0, 0.6, '#fff')
                  },
                  { y: -85 + j * 118, s: q },
                )
            })
          },
          { x: 1180, y: 600, s: 0.98 * pp(A + 0.1) },
        )
        if (T > e - 0.4) {
          luz(1180, 751, 360, '255,200,120', 0.35 + 0.2 * sin(T * 6))
          cartel(1180, 940, 1.15 * pp(b - 0.3), 'Listo desde antes', {
            i: 'check',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        }
      })
    },
    () => {
      L.noche('#10183c', '#22346a', '#3a3a66', '110,220,200', 0.35)
      const it = [
          ['llave', 'Clave única', '#2a7a9c'],
          ['tel', 'Segundo paso', '#1f8a66'],
          ['laptop', 'Sesiones', '#c77a24'],
          ['nube', 'Copias', '#7a4aa0'],
        ],
        f = p('falla,')
      cam(
        () => {
          it.forEach(([i, t2, k], j) => {
            const a = p('protegida') - 0.6 + j * 0.4,
              R0 = 430 - j * 78,
              q = pp(a),
              ro = j == 0 && T > f
            if (q > 0) {
              con(
                () => {
                  if (ro) {
                    c.setLineDash([90, 70])
                  }
                  R(circ(0, 0, R0), ro ? '#7a4058' : k, 40)
                  c.setLineDash([])
                  R(circ(0, 0, R0 + 20), 'rgba(255,255,255,.2)', 3)
                },
                { x: 960, y: 600, s: q, r: T * (j % 2 ? 0.08 : -0.08) },
              )
            }
          })
          con(
            () => {
              luz(0, 0, 240, '255,210,130', 0.7)
              F(circ(0, 0, 120), '#33428a')
              c.save()
              c.clip(circ(0, 0, 120))
              persona('diego', 0, 10, 0.95, { id: 'dcirc', boca: 'r', mira: 0.1 })
              c.restore()
            },
            { x: 960, y: 600, s: pp(A + 0.2) },
          )
          it.forEach(([i, t2, k], j) => {
            const a = p('protegida') - 0.6 + j * 0.4
            cartel(j % 2 ? 1610 : 310, j < 2 ? 420 : 760, 1 * pp(a + 0.1, 0), t2, {
              i,
              c1: j == 0 && T > f ? '#6a3a58' : k,
              c2: mez2(k, -0.4),
            })
          })
          if (T > f) {
            malo(560, 340, f, 0.9)
            if (T > p('quedan'))
              [1, 2, 3].forEach((j) => listo(j % 2 ? 1610 : 310, j < 2 ? 330 : 670, p('quedan') + j * 0.12, 0.55))
          }
        },
        { y: 560 },
      )
    },
    () => {
      const b = p('borra'),
        o = p('olvidada'),
        v = p('vigila.')
      L.noche('#10122e', '#262050', '#4a2a48', '255,170,110', 0.3)
      cam(() => {
        if (T < o - 0.6) {
          per('diego', 330, 500, 1.05, { boca: 's', mira: 0.7, pose: 'apuntaD' })
          ;['Foro 2015', 'Tienda', 'Blog'].forEach((t2, j) => {
            const u = eo(cl(T, b + 0.4 + j * 0.35, b + 1 + j * 0.35))
            con(
              () => {
                F(caja(-170, -70, 340, 140, 24), '#5a5f88')
                letra(t2, 0, 3, 48)
              },
              {
                x: 820 + j * 400,
                y: 520 + u * 600,
                s: pp(A + 0.2 + j * 0.12, j ? 0 : 'pop'),
                r: u * 0.5,
                a: 1 - u * 0.5,
              },
            )
            son('basura', b + 0.4 + j * 0.35, 0.7)
          })
        } else {
          puerta(960, 950, sua(o, 1.6) * 0.75, { w: 320, h: 600, c: '#5a4a5e' })
          for (let i = 0; i < 6; i++)
            R(`M${800 + i * 12},350q${40 + i * 10},${40 + i * 18} ${110 + i * 16},0`, 'rgba(220,220,240,.25)', 3)
          if (T > v - 1) {
            const u = sua(v - 1, 1.6)
            silueta(lerp(1900, 1430, u), 560, 1.0, { k: '#0a0818' })
          }
          cartel(960, 1000, 1.1 * pp(o + 0.2), 'Cuenta olvidada', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
        }
      })
    },
    () => {
      L.sala()
      const a = p('ayudarse'),
        s = p('sin'),
        e = p('escribe')
      cam(() => {
        per('diego', 330, 490, 1.03, {
          boca: hablan(A, e),
          mira: 0.7,
          pose: T > e - 0.5 ? 'cruz' : 'dice',
          ojos: T > e - 0.5 ? 'c' : 0,
        })
        per('iris', 1590, 490, 1.05, { boca: T > a ? 'r' : 's', mira: -0.7, pose: 'mesa' })
        mesa(900)
        laptop(960, 945, 1.6, () => {
          F(caja(-180, -20, 360, 76, 18), '#fff')
          letra('Crea tu clave', 0, -80, 36, { w: 600 })
          for (let i = 0; i < 9; i++) {
            const b = e + i * 0.15
            if (T > b) {
              F(circ(-145 + i * 36, 18, 11), '#2a2350')
              son('tecla', b, 0.5)
            }
          }
          if (T > e + 1.5) ic('check', 0, 100, 0.75, '#58e0a6')
        })
        if (T > s - 0.2 && T < e - 0.6) {
          llave(960, 330, 1.1 * pp(s - 0.2, 'llave'), 1.57)
          rayon(850, 240, 1070, 420, s + 0.4)
        }
      })
    },
    () =>
      repaso('diego', [
        ['llave', 'Claves únicas', p('Claves')],
        ['tel', 'Segundo paso', p('segundo')],
        ['laptop', 'Revisión', p('revisión.')],
      ]),
    () => {
      const h = p('hábitos,'),
        pf = p('perfecta')
      L.cielo(sua(A + 0.4, 3))
      cam(() => {
        per('diego', 960, 480, 0.98, { boca: T > h - 0.6 ? 'r' : 's', som: 0.3, pose: T > h ? 'altoD' : 'abajo' })
        if (T < p('Los'))
          con(
            () => {
              escd(0, 0, 0.7, { c: '#6a7090', luz: 0.1, i: 'duda' })
            },
            { x: 1430, y: 520, s: pp(pf - 0.2), a: 1 - sua(p('existe.'), 0.7) },
          )
        else {
          ;[
            ['llave', 500, 560],
            ['tel', 640, 380],
            ['laptop', 1290, 380],
            ['nube', 1430, 560],
          ].forEach(([i, x, y], j) =>
            bomb(x, y, 74, 1, () => ic(i, 0, 0, 0.78, '#8a3a2c', '#ffd08a'), { s: pp(h - 0.5 + j * 0.16, 'luz') }),
          )
          if (T > h) chispa(960, 460, h + 0.2, 24)
        }
      })
    },
  ]
}
