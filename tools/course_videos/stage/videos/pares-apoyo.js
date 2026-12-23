V['pares-apoyo'] = [
  () => {
    L.patio()
    const an = p('Antes'),
      ah = p('Ahora'),
      se = p('se', 1)
    osc(0.3 * (1 - (T > an && T < ah ? 1 : 0)))
    cam(() => {
      const m = T > an && T < ah
      if (m) {
        ;[
          ['noa', 420],
          ['teo', 760],
          ['iris', 1260],
        ].forEach(([n, x], i) => per(n, x, 470, 0.9, { boca: 'r', mira: 0.5, pose: 'mesa' }))
        per('lia', 1010, 470, 0.95, { boca: 'r', mira: -0.5, pose: 'ofrece' })
        mesa(870, '#6a5a86')
        for (let i = 0; i < 3; i++)
          globo(520 + i * 330, 300 + (i % 2) * 40, 0.75 * pp(an + 0.2 + i * 0.3), '', {
            w: 160,
            h: 90,
            fn: () => puntos(['#2f7a5c', '#e39a27', '#c8506a'][i]),
          })
      } else {
        const k = T > se ? sua(se, 1.3) : 0
        ;[
          ['noa', 300],
          ['teo', 500],
        ].forEach(([n, x]) => per(n, x, 470, 0.72, { boca: 'r', mira: 0.3, pose: 'abajo', sil: 0.35 }))
        luz(1290, 640, 360, '150,170,255', 0.35)
        per('lia', lerp(1290, 1800, k), 480, 0.95, {
          boca: 't',
          cej: 1,
          mira: T > se ? 0.8 : -0.3,
          pose: 'pecho',
          paso: k > 0 && k < 1,
          luz: [-1, '160,180,255', 0.4],
        })
        per('mateo', 760, 480, 1, { boca: 's', cej: 0.8, mira: 0.8, pose: 'piensa' })
        if (T > ah) reloj(1590, 340, 0.8 * pp(ah), (T - ah) * 3)
      }
    })
  },
  () => {
    const e = p('enseguida.'),
      n = p('no'),
      pr = p('privacidad'),
      s = p('seguridad.')
    L.patio()
    cam(() => {
      const k = ent(e - 0.6, 0.5) * (1 - sua(n - 0.3, 0.5))
      per('mateo', lerp(520, 760, k), 480, 1.08, {
        paso: k > 0.05 && k < 0.95,
        boca: T < n ? 'h' : 's',
        cej: T < n ? -0.4 : 0.2,
        mira: 0.7,
        pose: T < n ? 'para' : 'piensa',
      })
      if (T < pr - 0.5) {
        if (T > n - 0.3)
          con(
            () => {
              F(circ(0, 0, 96), '#33428a')
              R(circ(0, 0, 96), '#ffd27a', 7)
              for (const z of [-1, 1]) F(caja(z * 30 - 14, -44, 28, 88, 8), '#fff')
            },
            { x: 1250, y: 470, s: pp(n - 0.3, 'golpe') },
          )
      } else {
        ficha(1080, 560, 1.15 * pp(pr - 0.3), 'candado', 'Privacidad', { c: '#2a7a9c', luz: 0.3 })
        ficha(1500, 560, 1.15 * pp(s - 0.3), 'escudo', 'Seguridad', { c: '#1f8a66', luz: 0.3 })
      }
    })
  },
  () => {
    L.patio()
    const n = p('noté'),
      e = p('estoy'),
      s = p('solas,'),
      k = ent(A, 1.1)
    cam(() => {
      const X = lerp(420, 820, k)
      per('lia', 1300, 480, 1.05, { boca: T > e ? 's' : 't', cej: T > e ? 0.3 : 1, mira: -0.7, pose: 'pecho' })
      per('mateo', X, 480, 1.08, { boca: hablan(n, s), mira: 0.7, paso: k < 1, pose: T > e ? 'pecho' : 'abajo' })
      if (T > n && T < s) globo(1000, 310, pp(n), T > e ? ['Estoy aquí'] : ['Noté algo', 'y me preocupó'], { d: -1 })
      const q = sua(s - 0.1, 0.6)
      if (q > 0) {
        con(() => {
          for (const g of [0, 1]) {
            const x = g ? lerp(2300, 1640, q) : lerp(-400, 280, q)
            for (let i = 0; i < 4; i++)
              F(
                caja(x - 170 + i * 88, 200, 84, 900, 8),
                lg(x - 170 + i * 88, 0, x - 86 + i * 88, 0, '#6a2a50', '#3a1838'),
              )
          }
        })
        luz(1050, 560, 560, '255,190,110', 0.35 * q)
      }
    })
  },
  () => {
    const I = [
        ['Sí', p('sí,'), '#1f8a66'],
        ['Después', p('después,'), '#c77a24'],
        ['Ahora no', p('no'), '#7a4aa0'],
      ],
      t2 = p('tres')
    L.patio()
    cam(() => {
      osc(0.2)
      per('lia', 420, 490, 1.06, { boca: 's', mira: 0.7, pose: 'piensa' })
      I.forEach(([x, a, k], j) => {
        const g = pp(a - 0.1)
        if (g > 0)
          con(
            () => {
              F(caja(-170, -120, 340, 240, [40, 40, 40, 8]), k)
              letra(x, 0, -8, 60)
              if (T > t2 + j * 0.25) ic('check', 0, 74, 0.8, '#fff')
            },
            { x: 850 + j * 400, y: 540, s: g },
          )
        son('clic', t2 + j * 0.25)
      })
      if (T > t2)
        cartel(1250, 860, 1.2 * pp(t2 + 0.6), 'Todas están bien', {
          i: 'corazon',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
    })
  },
  () => {
    L.noche('#16143a', '#33204e', '#5a2c50', '255,130,120', 0.3)
    const c1 = p('culpa,'),
      q = ['¿Por qué no hablaste?', '¿Por qué te quedaste?', '¿Y no hiciste nada?']
    cam(() => {
      per('lia', 960, 500, 1.15, { boca: 't', cej: 1, mira: 0, pose: 'pecho' })
      q.forEach((t2, i) => {
        const a = p('interroga,') - 0.3 + i * 0.75,
          x = [470, 1450, 1430][i],
          y = [420, 400, 640][i],
          k = pp(a)
        if (k > 0) {
          const f = sua(c1 + 0.7 + i * 0.12, 0.5)
          con(
            () => {
              con(() => burbuja(0, 0, 1.15 * k, t2, { c1: '#8a5a9a', c2: '#54326a' }))
              rayon(-270, 0, 270, 0, a + 0.55 + 0.3 * i)
            },
            { x, y: y + f * 500, r: f * 0.5, a: 1 - f },
          )
        }
      })
      if (T > c1) {
        const k = pp(c1, 'golpe') * (1 - cl(T, c1 + 1.4, c1 + 1.8))
        con(
          () => {
            F('M-90,-60L90,-60L120,90H-120Z', '#4a4468')
            R('M-34,-60A34,34 0 0 1 34,-60', '#4a4468', 18)
            letra('culpa', 0, 24, 56)
          },
          { x: 960, y: 320, s: k },
        )
      }
      if (T > p('intención.')) corz(960, 330, 0.8 * pp(p('intención.')), 1)
    })
  },
  () => {
    L.oficina()
    const h = p('habla,'),
      e = p('escucha.'),
      i2 = p('interrumpe,')
    cam(() => {
      per('lia', 560, 480, 1.08, { boca: hablan(h, i2 + 1.5), cej: 0.6, mira: 0.7, pose: 'dice' })
      per('mateo', 1360, 480, 1.08, { boca: 's', mira: -0.7, inc: -0.04 + 0.03 * sin(T * 2.4), pose: 'piensa' })
      mesa(870)
      for (let i = 0; i < 4; i++) {
        const u = (T - h) * 0.45 + i / 4
        const k = u % 1
        if (u > 0)
          con(
            () => {
              F(circ(0, 0, 30), ['#ffd27a', '#7dd3fc', '#ff9aa8', '#6ee7b7'][i])
              ic(
                ['globo', 'corazon', 'nube', 'globo'][i],
                0,
                0,
                0.4,
                '#2a2350',
                ['#ffd27a', '#7dd3fc', '#ff9aa8', '#6ee7b7'][i],
              )
            },
            { x: lerp(700, 1290, k), y: 480 - sin(k * PI) * 130, a: sin(k * PI) * 1 },
          )
      }
      if (T > e) {
        const k = pp(e, 'nota')
        luz(1360, 700, 220, '255,140,150', 0.6)
        corz(1360, 705, 0.3 * k * (1 + 0.06 * sin(T * 6)))
      }
      if (T > i2) {
        const k = pp(i2)
        con(
          () => {
            F(circ(0, 0, 70), '#fff6e6')
            ic('globo', 0, 0, 0.8, '#a5344a', '#fff6e6')
          },
          { x: 1660, y: 420, s: k },
        )
        rayon(1605, 365, 1715, 475, i2 + 0.3)
      }
    })
  },
  () => {
    const a = p('gracias'),
      b = p('pasó'),
      d = p('sola.')
    L.patio({ k: 0.8 })
    cam(() => {
      per('mateo', 480, 480, 1.08, { boca: hablan(a - 0.1, d + 0.3), mira: 0.7, pose: T > d - 1 ? 'pecho' : 'dice' })
      per('lia', 1440, 480, 1.08, {
        boca: T > d - 0.3 ? 'r' : 's',
        cej: T > d - 0.3 ? 0 : 0.6,
        mira: -0.7,
        pose: 'pecho',
      })
      const t2 = T < b - 0.4 ? 'Gracias por contármelo' : T < d - 1.5 ? 'Merece atención' : 'No estás sola'
      globo(860, 330, 1.2 * pp(a - 0.1), t2, { d: -1 })
      for (let i = 0; i < 3; i++) {
        const g = [a, b, d - 1][i]
        if (T > g) corz(860 + i * 100, 760, 0.32 * pp(g + 0.3, 'nota'))
      }
    })
  },
  () => {
    L.noche('#0f1130', '#2c1a48', '#5a2348', '255,110,130', 0.35)
    const im = p('imagen'),
      v = p('vergüenza,'),
      q = p('quién')
    cam(() => {
      per('lia', lerp(960, 960, 1), 560, 1.15, {
        boca: 't',
        cej: 1,
        ojos: T > v ? 'c' : 0,
        pose: T > v ? 'cabeza' : 'pecho',
        inc: T > v ? 0.05 : 0,
      })
      for (let i = 0; i < 8; i++) {
        const a = im + i * 0.2,
          g = (i / 8) * PI * 2 + T * 0.25,
          k = pp(a, 'foto')
        if (k > 0) {
          const x = 960 + cos(g) * 620,
            y = 560 + sin(g) * 250
          con(
            () => {
              F(caja(-80, -80, 160, 170, 8), '#fff6e6')
              F(caja(-66, -66, 132, 108, 4), '#c97a4a')
              F(circ(0, -20, 26), '#b57548')
              F('M-40,42C-40,6 40,6 40,42Z', '#efe3cf')
              R('M-34,-50L34,18M34,-50L-34,18', 'rgba(232,67,94,.85)', 10)
            },
            { x, y, s: (0.75 + 0.2 * sin(g)) * k, r: sin(g * 2) * 0.12, a: 0.75 + 0.25 * sin(g) },
          )
        }
      }
      if (T > q)
        for (let i = 0; i < 14; i++) {
          const r = rnd(i + 3),
            x = 80 + r() * 1760,
            y = 250 + r() * 760,
            k = pp(q + i * 0.09, i < 6 ? 'pop' : 0)
          if (Math.abs(x - 960) > 260 && (T * 1.3 + i) % 4 > 0.25) ic('ojo', x, y, 0.75 * k, '#ffd27a', '#1c1436')
        }
    })
  },
  () => {
    L.cafe()
    const n = p('reenvía,'),
      g = p('Cada'),
      d = p('daño.')
    cam(() => {
      per('mateo', 430, 490, 1.08, {
        boca: T > n ? 's' : 't',
        cej: 0.7,
        mira: 0.7,
        pose: T > n && T < g ? 'para' : 'tel',
      })
      const m = T < g
      if (m) {
        telf(960, 600, 1.35, () => {
          F(caja(-78, -150, 156, 170, 10), '#fff6e6')
          F(caja(-68, -140, 136, 120, 5), '#c97a4a')
          F(circ(0, -92, 26), '#b57548')
          F('M-40,-20C-40,-60 40,-60 40,-20Z', '#efe3cf')
          F(caja(-78, 60, 156, 56, 28), T > n ? '#5a6399' : '#e8435e')
          letra('Reenviar', 0, 89, 24)
        })
        if (T > n) {
          rayon(850, 680, 1070, 760, n + 0.1, 0.3, '#fff')
          malo(1130, 700, n + 0.35)
        }
      } else {
        let tot = 0
        for (let i = 0; i < 5; i++)
          for (let j = 0; j <= i; j++) {
            const a = g + 0.2 + i * 0.45 + j * 0.05,
              k = pp(a, j ? 0 : 'golpe', 0.4)
            tot++
            if (k > 0)
              con(
                () => {
                  F(caja(-54, -54, 108, 108, 8), mez('#ff9aa8', '#c22f50', i / 4))
                  ic('enlace', 0, 0, 0.7, '#fff')
                },
                { x: 1240 + (j - i / 2) * 128, y: 410 + i * 120, s: k },
              )
          }
        if (T > d - 0.3) cartel(1240, 280 - 0, 1, 'Más grande cada vez', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
      }
      if (m && T > A + 0.4) {
        luz(960, 600, 420, '255,130,140', 0.3)
      }
    })
  },
  () => {
    const pa = p('pasillos.'),
      r = p('rumores.'),
      n = p('Su'),
      f = p('grupo.')
    L.pasillo()
    cam(() => {
      if (T < n - 0.2) {
        const P = [330, 740, 1180, 1590]
        ;['vale', 'teo', 'noa', 'luis'].forEach((q, i) =>
          per(q, P[i], 510, 0.98, {
            boca: T > r - 1.2 + i * 0.2 ? 'h' : 's',
            mira: i % 2 ? -0.7 : 0.7,
            pose: 'dice',
            b: 0,
          }),
        )
        for (let i = 0; i < 3; i++) {
          const g = pp(r - 1 + i * 0.3)
          globo((P[i] + P[i + 1]) / 2, 330, g, ['¿Supiste?', 'Dicen que…', '¡No puede ser!'][i], {
            c: '#ffd9df',
            d: i % 2 ? 1 : -1,
          })
        }
        if (T > r) cartel(960, 960, 1.3 * pp(r), 'Rumor', { i: 'mega', c1: '#a5344a', c2: '#6a1f38' })
      } else {
        per('lia', 620, 490, 1.08, { boca: 's', mira: 0.5, pose: 'pecho' })
        con(
          () => {
            F(caja(-200, -140, 400, 280, 18), '#c77a24')
            F(caja(-190, -130, 190, 260, 10), '#fff6e2')
            F(caja(0, -130, 190, 260, 10), '#fdeedd')
            letra('Su', -95, -10, 54, { c: '#2a2350' })
            letra('historia', 95, -10, 44, { c: '#2a2350' })
          },
          { x: 1220, y: 580, s: 1.2 * pp(n) },
        )
        cand(1220, 850, 0.5 * pp(n + 0.6), sua(n + 0.9, 0.3), { c: '#2aa5b4' })
      }
    })
  },
  () => {
    const s = p('sola'),
      pr = p('privada'),
      f = p('fecha.'),
      n = p('No')
    L.lab()
    cam(() => {
      per('mateo', 330, 500, 1.05, { boca: 's', mira: 0.7, pose: 'apuntaD' })
      if (T < n - 0.2) {
        hoja(1040, 590, 1.25 * pp(s - 0.3), {
          t: 'Prueba',
          tt: 48,
          n: 0,
          w: 320,
          h: 400,
          fn: () => {
            for (let i = 0; i < 3; i++)
              F(caja(i % 2 ? -110 : -140, -90 + i * 72, 220, 50, 14), i % 2 ? '#ff9aa8' : '#ff6b7d')
          },
        })
        if (T > pr - 0.2) cand(1260, 830, 0.62 * pp(pr - 0.2), sua(pr + 0.1, 0.3), { c: '#2aa5b4' })
        if (T > f - 0.3) cal(1480, 470, 0.8 * pp(f - 0.3), 'MAY', '6', { r: 0.05 })
      } else
        for (let i = 0; i < 6; i++) {
          const x = 760 + i * 200
          telf(x, 600, 0.62 * pp(n - 0.2 + i * 0.08, i % 2 ? 0 : 'pop'), () => {
            F(caja(-80, -120, 160, 150, 12), '#ff8a9a')
          })
          if (T > n + 0.7 + i * 0.1) malo(x + 50, 460, n + 0.7 + i * 0.1, 0.6)
        }
    })
  },
  () => {
    L.patio()
    const q = p('Le'),
      g = p('guardar'),
      h = p('hablar'),
      d = p('descansar.')
    cam(() => {
      per('mateo', 430, 480, 1.08, { boca: hablan(q, g), mira: 0.7, pose: 'dice' })
      per('lia', 1500, 480, 1.08, { boca: 's', cej: 0.4, mira: -0.7, pose: T > g ? 'piensa' : 'pecho' })
      if (T < q) {
        const k = pp(A + 0.6)
        con(
          () => {
            F('M0,-90L20,-28L86,-28L33,10L53,74L0,36L-53,74L-33,10L-86,-28L-20,-28Z', '#ffd257')
          },
          { x: 960, y: 470, s: k, r: sin(T * 3) * 0.1 },
        )
        rayon(860, 380, 1060, 570, p('arreglar.'), 0.3)
      } else if (T < g) globo(790, 300, pp(q), ['¿Qué quieres', 'hacer?'], { d: -1 })
      else
        [
          [g, 'carpeta', 'Guardar pruebas', '#1f7a86'],
          [h, 'globo', 'Hablar', '#c77a24'],
          [d, 'nube', 'Descansar', '#6a4a9f'],
        ].forEach(([a, i, t2, k], n) =>
          ficha(690 + n * 275, 430 + (n % 2) * 60, 0.82 * pp(a), i, t2, { c: k, luz: 0.4, tt: 32 }),
        )
    })
  },
  () => {
    const b = p('bien.'),
      e = p('escribirle')
    L.biblio()
    cam(() => {
      per('lia', 620, 520, 1.12, { boca: T > b ? 's' : 't', cej: T > b ? 0 : 0.8, mira: 0.5, pose: 'piensa' })
      const a = ent(p('tiempo'), 0.6)
      con(
        () => {
          F('M-90,-150H90M-90,150H90', '#000')
          F(caja(-110, -165, 220, 26, 8), '#8f5a3c')
          F(caja(-110, 139, 220, 26, 8), '#8f5a3c')
          const v =
            'M-86,-139H86C86,-50 20,-30 14,0C20,30 86,50 86,139H-86C-86,50 -20,30 -14,0C-20,-30 -86,-50 -86,-139Z'
          F(v, 'rgba(200,220,255,.25)')
          const k = ((T - A) * 0.14) % 1
          c.save()
          c.clip(new Path2D(v))
          F(caja(-90, lerp(-120, -8, k), 180, 130 - lerp(0, 112, k), 0), '#ffc95e')
          F(`M-90,139L0,${lerp(130, 40, k)}L90,139Z`, '#ffc95e')
          F(caja(-3, -10, 6, 150, 0), '#ffc95e')
          c.restore()
          R(v, '#d9e4ff', 6)
        },
        { x: 1060, y: 560, s: 1.15 * a },
      )
      if (T > b) listo(1230, 390, b)
      if (T > e) {
        telf(1500, 620, 1.05 * pp(e), () => {
          letra('Mateo', 0, -150, 26)
          F(caja(-86, -110, 150, 96, 16), '#e39a27')
          letra('Escríbeme', -11, -78, 22, { w: 600 })
          letra('cuando quieras', -11, -46, 18, { w: 600 })
          corz(40, 40, 0.16)
        })
        per('mateo', 1790, 560, 0.8, { boca: 's', mira: -0.7, pose: 'abajo' })
      }
    })
  },
  () => {
    L.pasillo({ sin: [0, 1, 2, 3, 4] })
    const d = p('decidir'),
      o = p('opciones.'),
      k = sua(p('Es', 1) - 0.2, 0.8)
    cam(() => {
      ;[360, 820, 1280].forEach((x, i) => {
        const u = k > 0 ? sua(o - 0.7 + i * 0.28, 0.6) : 0
        son('puerta', o - 0.7 + i * 0.28, 0.5)
        puerta(x, 850, u * 0.82, {
          w: 240,
          h: 470,
          c: ['#8a3a50', '#2a6a7c', '#7a5a2a'][i],
          lz: ['255,150,150', '140,220,255', '255,210,130'][i],
        })
      })
      const f = k
      per('lia', lerp(960, 960, f), 540, 0.95, {
        boca: T > o ? 'r' : 't',
        cej: 1 - f,
        mira: sin(T * 1.6) * 0.8 * f,
        pose: 'abajo',
      })
      per('mateo', lerp(1130, 1500, f), 540, 0.95, { boca: 's', mira: -0.7, pose: f > 0.4 ? 'pecho' : 'apuntaI' })
      if (T > d && T < p('Es', 1)) {
        rayon(920, 760, 1080, 900, d + 0.2, 0.3)
      }
    })
  },
  () => {
    const s = p('sorpresa'),
      r = p('represalias,'),
      pe = p('pruebas.'),
      d = p('decide')
    L.pasillo({ k: 0.7 })
    cam(() => {
      if (T < d - 0.5) {
        per('mateo', 430, 490, 1.06, { boca: 't', cej: -0.4, mira: 0.7, pose: 'apuntaD' })
        silueta(1520, 470, 1.2, { k: '#17142e' })
        if (T < r - 0.5) malo(970, 560, s, 1.6)
        else {
          ficha(850, 520, 0.95 * pp(r - 0.4), 'alerta', 'Represalias', {
            c: '#a5344a',
            luz: 0.3,
            lz: '255,80,100',
            tt: 36,
          })
          ficha(1190, 520, 0.95 * pp(pe - 0.6), 'hoja', 'Se pierden', { c: '#5a6596', tt: 36 })
        }
      } else {
        per('mateo', 620, 490, 1.08, { boca: 's', mira: 0.7, pose: 'ofrece' })
        per('lia', 1300, 490, 1.08, { boca: 'h', mira: -0.7, pose: 'dice' })
        cartel(960, 930, 1.3 * pp(d), 'Se decide con ella', { i: 'grupo', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    L.aula()
    const v = p('vuelven'),
      n = p('no')
    cam(
      () => {
        per('noa', 330, 480, 0.95, { boca: 'r', mira: 0.5, pose: 'mesa' })
        per('teo', 640, 470, 0.95, { boca: 'r', mira: 0.4, pose: 'mesa' })
        per('iris', 960, 480, 0.95, { boca: 'r', mira: -0.4, pose: T > v ? 'cabeza' : 'mesa' })
        const k = sua(n - 0.2, 0.7)
        per('mateo', 1480, lerp(500, 430, k), 1.1, {
          boca: k > 0.6 ? 'h' : 't',
          cej: 0.7,
          mira: -0.8,
          pose: k > 0.4 ? 'para' : 'mesa',
        })
        mesa(880)
        ;[
          ['#c8506a', 430],
          ['#3a6ab0', 720],
          ['#d8803a', 1040],
        ].forEach(([q, x], i) => {
          const u = T - v - i * 0.2
          if (u > 0) {
            son('pop', v + i * 0.2)
            const f = k
            risa(
              x + sin(T * 2 + i) * 10,
              320 + (i % 2) * 40 + f * 40,
              0.62 * rebote(cl(u, 0, 0.35)) * (1 - f * 0.5),
              q,
              1 - f * 0.65,
            )
          }
        })
        if (k > 0) luz(1480, 560, 520, '255,200,120', 0.45 * k)
      },
      { x: lerp(960, 1060, sua(n, 0.8)), z: lerp(1.0, 1.1, sua(n, 0.8)) },
    )
  },
  () => {
    L.aula()
    const l = p('no'),
      i2 = p('insulta'),
      h = p('Habla')
    cam(() => {
      per('mateo', 560, 460, 1.15, { boca: hablan(l, i2), mira: 0.7, pose: 'para' })
      per('lia', 250, 520, 0.9, { boca: 's', mira: 0.6, pose: 'mesa' })
      per('noa', 1330, 490, 0.98, { boca: T > l + 0.8 ? 't' : 'r', mira: -0.7, pose: 'mesa' })
      per('teo', 1640, 490, 0.98, { boca: T > l + 0.8 ? 't' : 's', mira: -0.7, pose: 'mesa' })
      mesa(890)
      if (T > p('permiso') && T < l) listo(330, 360, p('permiso'), 0.8)
      if (T > l && T < i2) globo(830, 310, 0.95 * pp(l), ['No compartamos', 'imágenes sin permiso'], { d: -1 })
      const k = ent(l, 0.5)
      if (T > l) {
        luz(1060, 650, 300, '255,210,122', 0.5 * k)
        con(() => F(caja(1052, 900 - 560 * k, 16, 560 * k, 8), '#ffd27a'), { a: 0.95 })
      }
      if (T > i2) {
        cartel(960, 360, 1.15 * pp(i2), 'Insultar', { c1: '#6a3a58', c2: '#42243e' })
        rayon(840, 360, 1080, 360, i2 + 0.4)
      }
      if (T > h)
        cartel(960, 480, 1.15 * pp(h), 'Nombrar lo que pasa', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
    })
  },
  () => {
    const c0 = p('cuenta'),
      s = p('siente.'),
      d = p('Defender')
    L.sala()
    cam(() => {
      per('mateo', 360, 500, 1.06, { boca: T > d ? 'r' : 's', mira: 0.7, pose: 'tel' })
      telf(1080, 620, 1.6, () => {
        F(caja(-98, -203, 196, 50, 0), '#141a3c')
        letra('Grupo', 0, -166, 22)
        if (T < d - 0.2) {
          F(caja(-88, -60, 176, 96, 18), '#e8607a')
          letra(T < s - 0.5 ? 'Hablé con ella y…' : 'Se siente muy…', 0, -12, 19, { w: 600 })
          if (T > c0) R(`M-80,-12H${lerp(-80, 80, cl(T, s, s + 0.4))}`, '#fff', 6)
        } else
          con(
            () => {
              F(caja(-88, -60, 176, 96, 18), '#1f8a66')
              letra('No compartan fotos', 0, -28, 18)
              letra('sin permiso', 0, 2, 18)
            },
            { s: pp(d - 0.2) },
          )
      })
      if (T > s && T < d - 0.2) malo(1300, 560, s + 0.2, 1.2)
      if (T > d + 0.3) escd(1510, 600, 0.8 * pp(d + 0.3), { i: 'candado', c: '#2a8ab0', lz: '120,200,255' })
    })
  },
  () => {
    L.aula()
    const b = p('borra'),
      d = p('disculpa.'),
      r2 = p('repetirlo')
    cam(() => {
      per('teo', 380, 470, 1, { boca: T > d ? 'h' : 't', mira: 0.6, pose: 'mesa', cej: 0.6 })
      per('noa', 720, 480, 0.98, { boca: T > d ? 's' : 't', mira: 0.6, pose: T > d ? 'pecho' : 'mesa' })
      per('lia', 1540, 480, 1.02, { boca: T > d + 0.5 ? 's' : 't', cej: T > d ? 0.2 : 1, mira: -0.7, pose: 'pecho' })
      mesa(880)
      const k = sua(b, 0.9)
      if (T < d + 0.2) {
        con(
          () => {
            F(caja(-110, -110, 220, 230, 10), '#fff6e6')
            F(caja(-92, -92, 184, 150, 5), '#c97a4a')
            F(circ(0, -30, 36), '#b57548')
            F('M-56,58C-56,8 56,8 56,58Z', '#efe3cf')
          },
          { x: 1120, y: lerp(500, 760, k * k), s: 1 - 0.75 * k, r: k * 2.4, a: 1 - cl(k, 0.8, 1) },
        )
        con(
          () => {
            F('M-70,-90H70L56,90H-56Z', '#4a5a9a')
            F(caja(-84, -112, 168, 26, 8), '#6a7ac0')
            for (const x of [-28, 0, 28]) R(`M${x},-66L${x * 0.8},66`, '#2c3670', 7)
          },
          { x: 1120, y: 830, s: 0.95 * pp(A + 0.3) },
        )
        son('basura', b + 0.8)
      } else {
        globo(660, 310, pp(d), 'Lo siento', { d: -1 })
        if (T > r2) {
          const q = ent(r2, 0.6)
          cartel(1120, 640, 1.1 * pp(r2), 'No repetirlo', { i: 'recarga', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
          corz(1120, 430, 0.75)
          R('M1108,340L1128,400L1106,440L1124,490', `rgba(120,20,50,${1 - sua(r2 + 0.3, 0.9)})`, 9)
          if (T > r2 + 1.2) chispa(1120, 430, r2 + 1.2)
        } else {
          corz(1120, 430, 0.75)
          R('M1108,340L1128,400L1106,440L1124,490', 'rgba(120,20,50,.9)', 9)
        }
      }
    })
  },
  () => {
    L.oficina()
    const it = [
        ['amistad,', 'corazon', 'Amistad', '#a5344a'],
        ['bienestar,', 'escudo', 'Bienestar', '#1f7a86'],
        ['soporte', 'laptop', 'Soporte', '#3a5ab0'],
        ['apoyo', 'libro', 'Académico', '#c77a24'],
      ],
      e = p('elegir')
    cam(() => {
      const n = T > e ? 1 + (Math.floor((T - e) * 1.4) % 4) : -1
      it.forEach(([w2, i, t2, k], j) => {
        const s = n >= 0 && (j == 1 || (j == 2 && T > e + 0.7))
        ficha(450 + j * 340, 470, 0.95 * pp(p(w2)), i, t2, { c: k, sel: s, luz: s ? 0.8 : 0.25, tt: 34 })
      })
      per('mateo', 330, 760, 0.9, { boca: hablan(A, e), mira: 0.7, pose: 'ofrece' })
      per('lia', 1590, 760, 0.9, { boca: 's', mira: -0.7, pose: T > e ? 'apuntaI' : 'piensa' })
      if (T > e) listo(905, 340, e + 0.3, 0.7)
      if (T > e + 0.7) listo(1245, 340, e + 0.8, 0.7)
    })
  },
  () => {
    const n = p('no'),
      a = p('adivina:'),
      q = p('pregunta,'),
      ac = p('acepta')
    L.cafe()
    cam(() => {
      per('mateo', 400, 490, 1.05, { boca: hablan(q - 0.2, ac), mira: 0.7, pose: T < q ? 'piensa' : 'ofrece' })
      per('lia', 1560, 490, 1.05, { boca: hablan(ac - 0.4, ac + 0.8), mira: -0.7, pose: 'dice' })
      const I = [
        ['globo', '#c77a24'],
        ['grupo', '#1f8a66'],
        ['libro', '#2a7a9c'],
        ['nube', '#7a4aa0'],
      ]
      if (T < q - 0.2)
        I.forEach(([i, k], j) =>
          con(
            () => {
              F(circ(0, 0, 88), k)
              ic(i, 0, 0, 1.1, '#ffe9c0', k)
            },
            { x: 800 + (j % 2) * 330, y: 430 + (j >> 1) * 250 + sin(T * 2 + j) * 8, s: pp(A + 0.4 + j * 0.2) },
          ),
        )
      else {
        globo(740, 330, pp(q - 0.2), '¿Qué necesitas?', { d: -1 })
        if (T > ac - 0.4) globo(1240, 440, pp(ac - 0.4), 'Hoy, espacio')
        if (T > ac + 0.5)
          cartel(980, 900, 1.25 * pp(ac + 0.4), 'Y está bien', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    const o = p('orientación.'),
      h = p('pero'),
      an = p('Antes')
    L.pasillo({ sin: [3] })
    cam(() => {
      puerta(1290, 850, sua(o, 1) * 0.75, { t: 'Orientación', w: 260, h: 480 })
      const k = sua(o - 0.6, 2.2)
      per('lia', lerp(420, 980, k), 500, 1, {
        boca: hablan(h, an + 3),
        mira: 0.6,
        paso: k < 1,
        pose: k < 1 ? 'abajo' : 'dice',
      })
      per('mateo', lerp(170, 660, k), 500, 1, { boca: 's', mira: 0.7, paso: k < 1, pose: 'abajo' })
      if (T > an) {
        hoja(300, 480, 0.78 * pp(an), { t: 'Quiero contar', n: 4, g: cl(T, an + 0.3, an + 2.6), lapiz: 1, r: -0.06 })
      }
    })
  },
  () => {
    const n = p('notas'),
      h = p('hacerle'),
      l = p('lugar.')
    L.oficina()
    cam(() => {
      per('mateo', 330, 490, 1.02, { boca: 's', mira: 0.7, pose: 'mesa' })
      per('lia', 800, 480, 1.05, { boca: hablan(h - 0.3, 99), mira: 0.7, pose: 'dice' })
      per('rosa', 1530, 480, 1.05, { boca: 's', mira: -0.7, pose: 'mesa' })
      mesa(880)
      hoja(330, 900, 0.42 * pp(n - 0.3), { t: 'Notas', tt: 60, n: 4, gr: 16, w: 380, h: 300 })
      if (T > n && T < h) lapiz(360 + sin(T * 9) * 40, 880, 0.8)
      son('lapiz', n)
      if (T > h) globo(1100, 320, pp(h), 'Yo lo cuento', { d: -1 })
      if (T > l - 0.4)
        cartel(960, 990, 1.1 * pp(l - 0.4), 'Ella habla, él acompaña', {
          i: 'corazon',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
    })
  },
  () => {
    const h = p('hora'),
      s = p('sumar'),
      pe = p('pesa')
    L.sala()
    cam(() => {
      if (T < s - 0.4) {
        per('mateo', 560, 490, 1.08, { boca: hablan(h - 0.6, h + 1), mira: 0.7, pose: 'dice' })
        reloj(1250, 560, 2 * pp(h - 0.4), 3)
        cartel(1250, 880, 1.15 * pp(h), 'De 5 a 7 puedo', { i: 'reloj' })
      } else {
        const y = lerp(520, 450, sua(pe - 0.3, 0.7)),
          N = ['mateo', 'vale', 'noa', 'luis']
        N.forEach((n, i) => {
          const a = i ? s - 0.2 + i * 0.3 : s - 1
          per(n, [420, 780, 1140, 1500][i], lerp(1300, 540, ent(a, 0.6)), 0.95, {
            boca: T > pe ? 'r' : 's',
            pose: 'alto',
            b: 0,
          })
        })
        con(
          () => {
            F(caja(-660, -52, 1320, 104, 40), lg(0, -52, 0, 52, '#7a5ab8', '#4a3080'))
            letra('Apoyo', 0, 3, 60)
          },
          { x: 960, y: y - 100 + (1 - ent(s + 0.6, 0.5)) * 30, s: pp(s - 0.3) },
        )
      }
    })
  },
  () => {
    const e = p('escribe:'),
      q = p('¿quieres'),
      n = p('No'),
      s = p('Solo')
    L.cuarto()
    cam(() => {
      per('lia', 430, 500, 1.08, { boca: T > s - 0.5 ? 'r' : 's', mira: 0.6, pose: 'movil' })
      telf(430, 800, 0.4, () => corz(0, 0, 0.6), { de: 'lia' })
      telf(1150, 620, 1.65, () => {
        F(caja(-98, -203, 196, 50, 0), '#141a3c')
        letra('Mateo', 0, -166, 22)
        con(
          () => {
            F(caja(-88, -34, 176, 68, 18), '#e8a24a')
            letra('Pensé en ti', 0, 2, 26, { c: '#2a2350' })
          },
          { y: -90, s: pp(e + 0.2) },
        )
        con(
          () => {
            F(caja(-88, -46, 176, 92, 18), '#e8a24a')
            letra('¿Compañía', 0, -16, 24, { c: '#2a2350' })
            letra('o espacio?', 0, 16, 24, { c: '#2a2350' })
          },
          { y: 10, s: pp(q) },
        )
      })
      if (T > n && T < s) cartel(1560, 560, 1.1 * pp(n), 'Sin exigir novedades', { i: 'silencio' })
      if (T > s) {
        luz(1150, 600, 520, '255,200,130', 0.4)
        corz(1540, 560, 0.95 * pp(s, 'nota') * (1 + 0.05 * sin(T * 4)))
      }
    })
  },
  () => nueveuno('mateo', 'lia', p('nueve,'), p('avisa'), 'Avisa a la universidad'),
  () =>
    repaso('mateo', [
      ['persona', 'Acércate', p('Acércate,')],
      ['globo', 'Escucha', p('escucha')],
      ['grupo', 'Ofrece opciones', p('ofrece')],
    ]),
  () => {
    const a = p('amenaza'),
      v = p('salvo.'),
      h = p('Ahí'),
      e = p('explica')
    L.noche('#1a1238', '#4a1c3a', '#6a2038', '255,80,90', 0.35)
    cam(() => {
      const z = (sin(T * 9) + 1) / 2
      if (T < h - 0.3) {
        luz(960, 560, 900, '255,60,70', 0.35 * z)
        ficha(660, 560, 1.3 * pp(a - 0.4), 'alerta', 'Amenaza creíble', {
          c: '#a5344a',
          luz: 0.4,
          lz: '255,80,100',
          tt: 34,
          w: 340,
        })
        ficha(1260, 560, 1.3 * pp(v - 1.2), 'persona', 'No está a salvo', {
          c: '#7a2f5a',
          luz: 0.4,
          lz: '255,80,100',
          tt: 34,
          w: 340,
        })
      } else {
        per('mateo', 480, 490, 1.08, { boca: 'h', cej: 0.4, mira: 0.7, pose: 'movil' })
        telf(480, 790, 0.4, () => letra('9-1-1', 0, 0, 60), { de: 'mateo' })
        per('lia', 1420, 490, 1.08, { boca: 's', cej: 0.5, mira: -0.7, pose: 'pecho' })
        if (T > h)
          con(
            () => {
              F(caja(-180, -90, 360, 180, 36), '#d63a58')
              letra('9-1-1', 0, 4, 100)
            },
            { x: 950, y: 560, s: pp(h) },
          )
        if (T > e) globo(820, 320, pp(e), ['Llamo porque', 'me importas'], { d: -1 })
      }
    })
  },
  () => {
    const s = p('solo.')
    L.cielo(sua(A + 0.2, 2.6))
    cam(() => {
      const k = ent(A, 1.4)
      per('lia', 860, 490, 0.95, { boca: 'r', mira: 0.5, som: 0.3, pose: 'pecho' })
      per('mateo', lerp(1500, 1090, k), 480, 0.95, {
        boca: 'r',
        mira: -0.5,
        som: 0.3,
        paso: k < 0.9,
        pose: k > 0.9 ? 'abrazaI' : 'abajo',
      })
      if (T > s - 0.6)
        [
          ['sam', 430, s - 0.6],
          ['iris', 1500, s - 0.4],
        ].forEach(([n, x, a]) =>
          per(n, lerp(x < 960 ? -200 : 2100, x, ent(a, 1)), 510, 0.82, {
            boca: 'r',
            mira: x < 960 ? 0.6 : -0.6,
            som: 0.3,
            pose: 'altoD',
          }),
        )
      if (T > s) {
        corz(975, 300, 0.4 * pp(s, 'nota'))
        chispa(975, 300, s, 18)
      }
    })
  },
]
