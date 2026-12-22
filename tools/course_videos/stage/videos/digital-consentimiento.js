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
    L.cuarto()
    const c1 = p('confías'),
      d = p('contraseña.'),
      u = p('duda.')
    cam(() => {
      per('killa', 520, 490, 1.12, {
        boca: T > u - 0.5 ? 't' : 's',
        cej: T > d ? 0.8 : 0,
        mira: 0.6,
        pose: T > u - 0.8 ? 'piensa' : 'tel',
      })
      if (T < u - 0.8) telf(520, 795, 0.4, () => corz(0, 0, 0.55))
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
    L.cuarto()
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
        per('teo', 420, 480, 1.05, { boca: 's', mira: 0.7, pose: 'tel' })
        telf(420, 775, 0.36, () => ic('camara', 0, 0, 1.2, '#ffd27a'))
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
    L.sala()
    const r = p('revisa'),
      ci = p('Cierra')
    cam(() => {
      per('killa', 300, 490, 1.02, { boca: 's', mira: 0.7, pose: 'apuntaD' })
      if (T < r) {
        cand(1100, 900, 1.35, sua(A + 1.4, 0.3), { dig: cl(T, A + 0.4, A + 1.5) })
        if (T > A + 1.7) listo(1370, 560, A + 1.7)
      } else {
        const it = [
          ['tel', 'Mi teléfono', 1],
          ['laptop', 'Mi computadora', 1],
          ['tel', 'Teléfono viejo', 0],
          ['laptop', 'Equipo del aula', 0],
        ]
        it.forEach(([i, t2, mio], j) => {
          const k = pp(r + 0.1 + j * 0.2),
            f = mio ? 0 : sua(ci + 0.5 + (j - 2) * 0.6, 0.5)
          if (k > 0)
            con(
              () => {
                F(caja(-430, -60, 860, 120, 22), mez(mio ? '#2a5a7c' : '#6a3a58', '#23264a', f))
                ic(i, -360, 0, 0.75, '#ffe2b0', mio ? '#2a5a7c' : '#6a3a58')
                letra(t2, -290, 2, 42, { al: 'left', w: 600 })
                if (mio) ic('check', 360, 0, 0.8, '#6ee7b7')
                else {
                  F(caja(230, -34, 170, 68, 34), f > 0.5 ? '#4a5378' : '#e8435e')
                  letra(f > 0.5 ? 'Cerrada' : 'Cerrar', 315, 2, 30, { w: 600 })
                }
              },
              { x: 1190, y: 350 + j * 150, s: k * 0.98, a: 1 - f * 0.45 },
            )
          if (!mio) son('clic', ci + 0.6 + (j - 2) * 0.6)
        })
      }
    })
  },
  () => {
    L.cuarto()
    const f = p('fecha,'),
      m = p('mostrarlos.')
    cam(() => {
      per('killa', 300, 500, 1.02, { boca: 's', mira: 0.7, pose: 'dice' })
      const k = sua(p('copia'), 0.9)
      telf(740, 600, 1.2, () => {
        for (let i = 0; i < 5; i++)
          F(caja(i % 2 ? -78 : -40, -150 + i * 66, 118, 48, 14), i % 2 ? '#ff6b7d' : '#ff9aa8')
      })
      if (k > 0) {
        const u = sua(m - 0.2, 0.6)
        con(
          () => {
            hoja(0, 0, 1.1, {
              n: 0,
              w: 320,
              h: 460,
              fn: () => {
                for (let i = 0; i < 5; i++)
                  F(caja(i % 2 ? -120 : -40, -170 + i * 66, 160, 46, 12), i % 2 ? '#ff6b7d' : '#ffa8b4')
              },
            })
            if (T > f) cal(170, 170, 0.62 * pp(f), 'ABR', '12', { r: 0.1 })
          },
          { x: lerp(740, 1200, k), y: 600 - sin(k * PI) * 60, s: 1 },
        )
        son('foto', p('copia'))
        if (T > f + 0.5) cand(1580, 860, 0.75 * pp(f + 0.5), sua(f + 0.8, 0.3), { c: '#2aa5b4' })
        if (u > 0) listo(1580, 480, m)
      }
    })
  },
  () => {
    L.oficina()
    const h = p('Contarlo'),
      b = p('buscar'),
      mi = p('mirada'),
      o = p('ordenar')
    cam(() => {
      per('killa', 500, 480, 1.08, { boca: hablan(A + 0.3, mi), cej: T > b ? 0.2 : 0.8, mira: 0.7, pose: 'dice' })
      per('vale', 1420, 480, 1.08, { boca: hablan(mi, 99), mira: -0.7, pose: T > mi ? 'dice' : 'piensa' })
      mesa(870)
      if (T < mi) {
        globo(820, 330, pp(A + 0.5), '', { w: 220, h: 120, d: -1, fn: () => puntos() })
        if (T > h && T < b)
          (cartel(1080, 540, 1.1 * pp(h), 'Traicionar', { c1: '#6a3a58', c2: '#42243e' }),
            rayon(950, 540, 1210, 540, p('nadie:')))
        if (T > b)
          cartel(1000, 540, 1.2 * pp(b), 'Buscar apoyo', { i: 'corazon', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      } else {
        const k = sua(o, 1.1),
          r = rnd(5)
        ;['#ff6b7d', '#ffd27a', '#6ee7b7', '#7dd3fc', '#c4b5fd', '#ffa86a'].forEach((q, i) => {
          const x0 = 960 + (r() - 0.5) * 380,
            y0 = 480 + (r() - 0.5) * 300,
            a0 = (r() - 0.5) * 3
          con(
            () => {
              F(caja(-52, -52, 104, 104, 20), q)
              ic(['nube', 'duda', 'corazon', 'alerta', 'globo', 'reloj'][i], 0, 0, 0.65, '#2a2350', q)
            },
            {
              x: lerp(x0, 840 + (i % 3) * 125, k),
              y: lerp(y0, 440 + ((i / 3) | 0) * 130, k),
              r: a0 * (1 - k),
              s: pp(mi + i * 0.07, i < 3 ? 'pop' : 0),
            },
          )
        })
      }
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
    const c1 = p('clave.'),
      aq = p('aunque'),
      e = p('entrar.')
    L.noche('#121738', '#262c62', '#3f3560', '110,170,255', 0.35)
    cam(() => {
      per('killa', 330, 510, 1.02, { boca: 's', mira: 0.7, pose: 'pecho' })
      puerta(1050, 950, 0, { w: 380, h: 640, c: '#2a5a8a' })
      cand(1160, 820, 0.55 * pp(A + 0.9), 1)
      cand(1330, 820, 0.55 * pp(p('segundo')), sua(p('segundo') + 0.2, 0.3), { c: '#3fd092' })
      if (T > aq - 0.2) {
        const k = ent(aq - 0.2, 0.8)
        silueta(lerp(2200, 1680, k), 480, 1.15, { k: '#0c0e24' })
        llave(1540, 700, 1.05 * pp(aq + 0.4), -1.2, '#c98a4a')
        if (T > e - 0.6) {
          luz(1330, 760, 320, '255,80,100', 0.6 * (0.6 + 0.4 * sin(T * 12)))
          malo(1240, 420, e - 0.3, 1.5)
        }
      } else {
        telf(640, 690, 0.62 * pp(p('segundo')), () => {
          letra('¿Eres tú?', 0, -60, 34)
          F(caja(-60, 10, 120, 64, 32), '#1fae74')
          letra('Sí', 0, 43, 34)
        })
      }
    })
  },
  () =>
    repaso('killa', [
      ['mano', '¿Tengo permiso?', p('¿tengo')],
      ['persona', '¿Para quién?', p('¿para')],
      ['recarga', '¿Se puede retirar?', p('¿se')],
    ]),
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
