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
    L.cuarto()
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
    L.cuarto()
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
  () => nueveuno('mateo', 'lia', p('nueve,'), p('avisa'), 'Avisa a la universidad'),
  () =>
    repaso('mateo', [
      ['persona', 'Acércate', p('Acércate,')],
      ['globo', 'Escucha', p('escucha')],
      ['grupo', 'Ofrece opciones', p('ofrece')],
    ]),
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
