V['diversidad-apoyo'] = [
  () => {
    L.patio()
    const f = p('fuera'),
      d = p('diga'),
      n = p('No')
    cam(() => {
      per('lia', 560, 480, 1.08, { boca: hablan(A + 0.5, n), cej: 1, mira: 0.7, pose: 'pecho' })
      per('sam', 1360, 480, 1.08, { boca: 's', cej: 0.4, mira: -0.7, pose: T > d ? 'pecho' : 'abajo' })
      if (T < d - 0.4) {
        const k = pp(f - 1)
        con(
          () => {
            F(caja(-210, -140, 420, 260, 34), '#fff6e6')
            F('M20,110L90,170L96,110Z', '#fff6e6')
            for (let i = 0; i < 4; i++) F(circ(-120 + i * 62, -30, 28), ['#2f7a5c', '#3a6ab0', '#d8803a', '#c8506a'][i])
            R(circ(-28, -30, 142, 84), '#8a7a92', 6)
            const q = sua(f, 0.7)
            F(circ(lerp(70, 168, q), lerp(-30, 70, q), 28), '#efa8a0')
          },
          { x: 960, y: 330, s: 0.95 * k },
        )
      } else {
        con(
          () => {
            F(circ(0, 0, 92), '#33428a')
            ic('silencio', 0, 0, 0.0001)
            ic('globo', 0, -4, 1, '#ffe2b0', '#33428a')
            cand(0, 74, 0.16, 1)
          },
          { x: 960, y: 380, s: pp(d - 0.4) },
        )
      }
      if (T > n) {
        for (let i = 0; i < 3; i++)
          corz(620 + i * 0 + sin(T * 2 + i) * 60, 840 - (((T - n) * 0.35 + i / 3) % 1) * 330, 0.16, 0.8)
      }
    })
  },
  () => {
    const e = p('equivocarse.'),
      u = p('escuchar.'),
      n = p('No'),
      b = p('busca')
    L.oficina()
    cam(() => {
      per('lia', 420, 480, 1.05, { boca: hablan(u, 99), cej: 0.7, mira: 0.7, pose: T > u ? 'dice' : 'mesa' })
      per('sam', 1400, 480, 1.12, {
        boca: T > u ? 's' : 't',
        cej: T > u ? 0 : 1,
        mira: T > u ? -0.7 : sin(T * 2) * 0.6,
        pose: T > u ? 'piensa' : 'mesa',
      })
      mesa(870)
      if (T < u)
        for (let i = 0; i < 4; i++) {
          const k = pp(A + 0.8 + i * 0.35)
          con(
            () => {
              F(circ(0, 0, 56), i % 2 ? '#a5344a' : '#6a4a8f')
              ic(['duda', 'alerta', 'globo', 'cruz'][i], 0, 0, 0.65, '#fff', i % 2 ? '#a5344a' : '#6a4a8f')
            },
            { x: 1130 + i * 150, y: 360 - (i % 3 == 0 ? 0 : 60) + sin(T * 2 + i) * 8, s: k },
          )
        }
      else {
        for (let i = 0; i < 4; i++) {
          const q = ((T - u) * 0.5 + i / 4) % 1
          con(
            () => {
              F(circ(0, 0, 26), ['#ffd27a', '#7dd3fc', '#ff9aa8', '#6ee7b7'][i])
            },
            { x: lerp(620, 1260, q), y: 520 - sin(q * PI) * 150, a: sin(q * PI) },
          )
        }
        if (T > n) {
          cartel(960, 300, 1 * pp(n), 'Interrumpir', { c1: '#6a3a58', c2: '#42243e' })
          rayon(840, 300, 1080, 300, n + 0.4)
        }
        if (T > b) {
          cartel(960, 400, 1 * pp(b), 'Arreglarlo ya', { c1: '#6a3a58', c2: '#42243e' })
          rayon(830, 400, 1090, 400, b + 0.4)
        }
      }
    })
  },
  () => {
    L.patio()
    const q = p('Pregunta:', 1),
      a = p('necesitas?,'),
      b = p('compañía'),
      d = p('espacio?')
    cam(() => {
      per('sam', 480, 480, 1.08, { boca: hablan(A + 0.3, 99), mira: 0.7, pose: T > q ? 'dice' : 'abajo' })
      per('lia', 1440, 480, 1.08, {
        boca: T > d ? 's' : 't',
        cej: T > q ? 0.3 : 1,
        mira: -0.7,
        pose: T > b ? 'piensa' : 'pecho',
      })
      if (T < q) {
        burbuja(960, 400, 1.15 * pp(A + 0.4), '¿Por qué no reaccionaste?', { c1: '#8a5a9a', c2: '#54326a' })
        rayon(690, 400, 1230, 400, p('reaccionó.') - 0.1)
      } else {
        globo(800, 300, pp(a - 0.4), '¿Qué necesitas?', { d: -1 })
        ficha(810, 560, 0.82 * pp(b), 'grupo', 'Compañía', { c: '#c77a24', luz: 0.4 })
        ficha(1110, 560, 0.82 * pp(d), 'nube', 'Espacio', { c: '#2a7a9c', luz: 0.4, lz: '140,210,255' })
      }
    })
  },
  () => {
    const d = p('decisión'),
      v = p('vivió.'),
      m = p('mando.')
    L.noche('#161638', '#33275a', '#6a3a50', '255,190,120', 0.4)
    cam(() => {
      const k = sua(d - 0.2, 1),
        c1 = T > m - 1
      per('sam', 500, 500, 1.12, { boca: 's', mira: 0.7, pose: k < 1 ? 'dice' : 'pecho' })
      per('lia', 1420, 500, 1.12, { boca: T > v ? 'r' : 's', cej: 1 - k, mira: -0.7, pose: k >= 1 ? 'dice' : 'abajo' })
      const x = lerp(720, 1215, k),
        y = lerp(690, 700, k) - sin(k * PI) * 230
      luz(x, y, 230, '255,220,130', 0.8)
      con(
        () => {
          F(caja(-105, -46, 210, 92, 46), '#33428a')
          R('M-62,-18V18M-80,0H-44', '#ffd27a', 12)
          F(circ(44, -10, 11), '#ff6b7d')
          F(circ(70, 10, 11), '#6ee7b7')
        },
        { x, y, s: 1.25 * pp(A + 0.4), r: sin(k * PI * 2) * 0.5 },
      )
      if (T > v) chispa(1215, 700, v, 18)
      if (c1) {
        cartel(960, 350, 1.15 * pp(m - 1), 'Tomar el mando', { c1: '#6a3a58', c2: '#42243e' })
        rayon(780, 350, 1140, 350, m)
      }
    })
  },
  () => {
    const co = p('Contarlos'),
      d = p('defender'),
      x2 = p('expone.')
    L.noche('#121434', '#2c2050', '#5a2a48', '255,120,130', 0.3)
    cam(() => {
      per('lia', 480, 510, 1.08, { boca: 't', cej: 1, mira: 0.6, pose: T > x2 ? 'cabeza' : 'pecho' })
      const ab = sua(co, 0.7)
      con(
        () => {
          F(caja(-170, -230, 340, 460, 18), '#5b3a8a')
          F(caja(-150, -214, 310, 428, 8), '#fff6e2')
          con(
            () => {
              F(caja(0, -230, 340, 460, 18), lg(0, 0, 340, 0, '#7a4ac0', '#4a2a78'))
              if (ab < 0.5) {
                ic('corazon', 170, -40, 1.1, '#ffd27a')
                letra('Mi historia', 170, 60, 40)
              }
            },
            { x: -170, sx: 1 - ab * 1.0, s: 1 },
          )
        },
        { x: 960, y: 640 },
      )
      if (ab < 0.6) cand(1110, 900, 0.3, 1 - ab)
      if (T > co)
        for (let i = 0; i < 9; i++) {
          const a = co + 0.4 + i * 0.28,
            k = cl(T, a, a + 1.8)
          if (k > 0)
            con(
              () => {
                F(caja(-54, -66, 108, 132, 8), '#fff6e2')
                ic(['corazon', 'casa', 'persona', 'sobre', 'camara'][i % 5], 0, 0, 0.7, '#a5344a', '#fff6e2')
              },
              {
                x: lerp(980, 1330 + (i % 4) * 150, eo(k)),
                y: lerp(600, 330 + (i % 3) * 230, eo(k)),
                r: sin(i + k * 3) * 0.3,
                s: rebote(cl(k, 0, 0.2)),
              },
            )
          son('hoja', a, 0.6)
        }
      if (T > d)
        for (let i = 0; i < 3; i++) ic('ojo', 1400 + i * 170, 960 - (i % 2) * 30, 0.8 * pp(d + i * 0.15), '#ff9aa8')
      if (T > x2) ic('alerta', 960, 320, 1.5 * pp(x2), '#ffb03a')
    })
  },
  () => {
    L.aula()
    const s = p('Sam'),
      e = p('ese'),
      h = p('Habla'),
      n = p('no', 1)
    cam(() => {
      per('noa', 330, 490, 0.95, { boca: T < e + 0.6 ? 'r' : 't', mira: 0.6, pose: T < s ? 'apuntaD' : 'mesa' })
      per('teo', 1620, 500, 0.92, { boca: 't', cej: 1, mira: -0.4, pose: 'mesa' })
      per('iris', 1330, 500, 0.92, { boca: 't', mira: -0.3, pose: 'mesa' })
      const k = sua(s - 0.2, 0.6)
      per('sam', 930, lerp(520, 440, k), 1.12, { boca: hablan(e, h), mira: -0.7, pose: k > 0.6 ? 'para' : 'mesa' })
      mesa(890)
      if (T < e)
        for (let i = 0; i < 3; i++) {
          const u = ((T - A) * 0.6 + i / 3) % 1
          con(() => risa(0, 0, 0.5, '#c8506a'), {
            x: lerp(480, k > 0.3 ? 760 : 1500, u),
            y: 400 - sin(u * PI) * 110,
            a: sin(u * PI),
          })
        }
      if (T > e && T < h) globo(760, 300, 0.95 * pp(e), ['Ese comentario', 'no ayuda'], { d: 1 })
      if (T > h) {
        cartel(960, 300, 1.05 * pp(h), 'Lo que se dijo', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
        if (T > n)
          (cartel(960, 0 + 395, 1.05 * pp(p('ataca')), 'La persona', { c1: '#6a3a58', c2: '#42243e' }),
            rayon(850, 395, 1070, 395, p('ataca') + 0.4))
      }
    })
  },
  () => {
    L.aula()
    const h = p('escuchemos'),
      i2 = p('idea.'),
      po = p('pocas'),
      cm = p('cambian')
    cam(() => {
      const k = sua(h, 1)
      per('sam', 480, 470, 1.08, { boca: hablan(A + 0.8, po), mira: 0.7, pose: T > h ? 'apuntaD' : 'dice' })
      per('teo', 1400, 470, 1.05, {
        boca: T > i2 ? 'h' : 't',
        cej: T > h ? 0 : 1,
        mira: T > i2 ? 0 : -0.5,
        pose: T > i2 ? 'dice' : 'mesa',
      })
      per('iris', 1690, 520, 0.85, { boca: 's', mira: -0.6, pose: 'mesa' })
      per('noa', 200, 520, 0.85, { boca: 's', mira: 0.6, pose: 'mesa' })
      mesa(890)
      const mx = lerp(620, 1180, k),
        my = lerp(560, 620, k) - sin(k * PI) * 200
      con(
        () => {
          ic('mic', 0, 0, 1.6, '#ffe2b0')
        },
        { x: mx, y: my, r: sin(k * PI) * 0.5 },
      )
      luz(mx, my, 180, '255,210,130', 0.6)
      if (T > i2) {
        bomb(1400, 330, 0, 0, 0, { s: 0.0001 })
        ic('globo', 1180, 360, 0, '#fff')
        con(
          () => {
            luz(0, 0, 260, '255,210,120', 0.8)
            F(circ(0, -10, 70), '#ffe08a')
            F(caja(-30, 56, 60, 34, 8), '#8f97c4')
            R('M-20,20V-10L0,10L20,-10V20', '#c77a24', 7)
          },
          { x: 1090, y: 360, s: pp(i2) },
        )
        if (T > cm) chispa(1090, 360, cm, 22)
      }
    })
  },
  () => {
    L.pasillo()
    const pr = p('privado.'),
      es = p('espectáculo.'),
      l = p('Le')
    cam(() => {
      const k = ent(A, 1.3)
      if (T < l - 0.2) {
        if (T > pr)
          con(
            () => {
              F('M-190,-170H190L150,20H-150Z', '#a5344a')
              for (let i = 0; i < 5; i++) F(circ(-130 + i * 65, -95, 24), '#ffd27a')
              R('M-150,20V190M150,20V190', '#8f5a3c', 14)
              letra('Público', 0, -20, 0)
              rayon(-220, -200, 220, 190, es, 0.35, '#fff')
            },
            { x: 1590, y: 480, s: 0.9 * pp(pr) },
          )
      }
      per('lia', 1100, 490, 1.05, { boca: T > l ? 's' : 't', cej: T > l ? 0.3 : 1, mira: -0.7, pose: 'pecho' })
      per('sam', lerp(200, 620, k), 490, 1.05, {
        boca: hablan(l, 99),
        mira: 0.7,
        paso: k < 1,
        pose: T > l ? 'dice' : 'abajo',
      })
      luz(860, 560, 560, '255,190,110', 0.35)
      if (T > l) globo(830, 310, pp(l), T > p('quiere') ? ['¿Quieres', 'hablar?'] : '¿Cómo estás?', { d: -1 })
    })
  },
  () => {
    const e = p('Es'),
      ab = p('espacio'),
      h = p('hable.')
    L.noche('#161638', '#33275a', '#5a3450', '255,190,120', 0.35)
    cam(() => {
      const k = sua(p('es', 1) - 0.2, 0.9)
      foco(1160, k, '255,210,140', 960)
      per('sam', lerp(960, 430, k), 500, 1.08, {
        boca: T < p('persona.') ? 'h' : 's',
        mira: 0.6,
        pose: k > 0.5 ? 'apuntaD' : 'abajo',
      })
      per('lia', lerp(1330, 1160, k), 510, 1.12, {
        boca: T > h ? 'h' : T > ab ? 's' : 't',
        cej: 1 - k,
        mira: 0,
        sil: 0.55 * (1 - k),
        pose: T > h ? 'dice' : 'abajo',
      })
      if (k < 0.2) {
        globo(1130, 340, pp(A + 0.5), '', { w: 240, h: 120, d: -1, fn: () => puntos() })
        if (T > p('hablar')) malo(1250, 290, p('persona.') - 0.2, 0.9)
      }
      if (T > h) {
        for (let i = 0; i < 3; i++)
          R(
            circ(1160, 600, 220 + ((T * 0.8 + i / 3) % 1) * 330),
            `rgba(255,226,176,${0.7 * (1 - ((T * 0.8 + i / 3) % 1))})`,
            8,
          )
        globo(1500, 360, pp(h), 'Quiero decir algo', { d: 1 })
      }
    })
  },
  () => {
    L.biblio()
    const it = [
        ['grupo', 'Grupos', p('grupos'), '#c77a24'],
        ['corazon', 'Bienestar', p('bienestar'), '#a5344a'],
        ['escudo', 'Protección', p('protección.'), '#1f7a86'],
      ],
      s = p('sin')
    cam(() => {
      per('sam', 330, 490, 1.05, { boca: hablan(s - 1.6, 99), mira: 0.7, pose: 'apuntaD' })
      it.forEach(([i, t2, a, k], j) => {
        const u = ent(a - 0.1, 0.5)
        ficha(lerp(700 + j * 380, 760 + j * 370, u), lerp(330, 540, u), 1.05 * pp(a - 0.1), i, t2, { c: k, luz: 0.35 })
      })
      if (T < it[0][2])
        lupa(1100 + sin(T * 1.6) * 380, 470 + cos(T * 2) * 70, 1.1, () => libros(-120, -110, 240, 220, 5))
      if (T > s) {
        cartel(1130, 870, 1.1 * pp(s), 'Prometer resultados', { c1: '#6a3a58', c2: '#42243e' })
        rayon(920, 870, 1340, 870, s + 0.5)
      }
    })
  },
  () => {
    L.pasillo({ sin: [3] })
    const e = p('elige'),
      en = p('entrar.'),
      c1 = p('corto')
    cam(() => {
      const k = sua(A + 0.3, 2.4),
        k2 = sua(en - 0.2, 1.4)
      puerta(1290, 850, sua(e, 0.8) * 0.85, { t: 'Orientación', w: 270, h: 490 })
      for (let i = 0; i < 12; i++)
        con(() => F(circ(240 + i * 88, 1000 + (i % 2) * 14, 15, 8), '#ffd27a'), {
          a: cl(T, A + 0.3 + i * 0.12, A + 0.6 + i * 0.12) * 0.8,
        })
      per('sam', lerp(220, 760, k) + k2 * 120, 500, 1.05, {
        boca: 's',
        mira: 0.7,
        paso: k < 1 || (k2 > 0 && k2 < 1),
        pose: 'abajo',
      })
      per('lia', lerp(460, 1020, k) + k2 * 170, 500, 1.05, {
        boca: T > e ? 's' : 't',
        cej: T > e ? 0 : 0.8,
        mira: 0.6,
        paso: k < 1 || (k2 > 0 && k2 < 1),
        pose: T > e && T < en ? 'para' : 'abajo',
      })
      if (T > e && T < p('Ir'))
        cartel(960, 310, 1.1 * pp(e), 'Ella elige cuándo', { i: 'reloj', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      if (T > c1) corz(960, 320, 0.42 * pp(c1, 'nota'))
    })
  },
  () => {
    L.oficina()
    const h = p('habla'),
      l = p('lado.'),
      s = p('Si'),
      m = p('mira')
    cam(() => {
      per('sam', 260, 490, 1.02, { boca: 's', mira: T > m ? 0.9 : 0.5, pose: 'mesa' })
      per('lia', 690, 480, 1.08, { boca: T > s && T < m + 0.4 ? 's' : hablan(h, 99), mira: 0.7, pose: 'dice' })
      per('rosa', 1500, 480, 1.08, { boca: T > s && T < m ? 'h' : 's', mira: -0.7, pose: T > s ? 'apuntaI' : 'mesa' })
      mesa(880)
      if (T < s) globo(960, 310, pp(h), '', { w: 230, h: 120, d: -1, fn: () => puntos() })
      else if (T < m) globo(1250, 310, pp(s), '¿Y tú, Sam?')
      if (T > m) {
        const k = ent(m, 0.6)
        R(`M350,430Q480,350 ${lerp(350, 600, k)},${lerp(430, 420, k)}`, '#ffd27a', 10)
        globo(960, 310, pp(m + 0.5), 'Yo respondo', { d: -1 })
      }
      luz(480, 620, 420, '255,200,120', 0.25 * ent(l))
    })
  },
  () => nueveuno('sam', 'lia', p('nueve,'), 0, ''),
  () => {
    L.aula()
    const it = [
      ['estrella', 'Crédito', p('crédito,'), 'hoja', '#c77a24'],
      ['', 'Acceso', p('acceso'), 'llave', '#2a7a9c'],
      ['', 'Lugar', p('lugar'), 'globo', '#1f8a66'],
    ]
    cam(() => {
      per('noa', 300, 490, 1, { boca: 's', mira: 0.6, cej: 0.4, pose: 'ofrece' })
      per('lia', 1620, 490, 1.02, {
        boca: T > it[2][2] ? 'r' : 's',
        mira: -0.6,
        pose: T > it[0][2] ? 'ofrece' : 'mesa',
      })
      per('teo', 610, 520, 0.85, { boca: 's', mira: 0.4, pose: 'mesa' })
      mesa(890)
      it.forEach(([, t2, a, i, k], j) => {
        const u = sua(a - 0.1, 0.9)
        if (T > a - 0.4)
          ficha(
            lerp(430, 1000 + j * 180 - j * 0, u) + 0,
            lerp(640, 430, u) - sin(u * PI) * 160,
            0.62 * pp(a - 0.4),
            i,
            t2,
            { c: k, luz: 0.4, tt: 44 },
          )
      })
    })
  },
  () => {
    L.aula()
    const it = [
        ['globo', 'Turnos', p('turnos')],
        ['corazon', 'Respeto', p('respeto')],
        ['candado', 'Privacidad', p('información')],
      ],
      d = p('disculpa'),
      cb = p('cambia')
    cam(() => {
      per('sam', 260, 500, 1, { boca: 's', mira: 0.6, pose: 'mesa' })
      per('iris', 1660, 500, 1, { boca: 's', mira: -0.6, pose: 'mesa' })
      mesa(900)
      if (T < d - 0.4) {
        letra('Nuestros acuerdos', 960, 320, 52, { c: '#fff4d8' })
        it.forEach(([i, t2, a], j) => {
          const k = pp(a - 0.1, 'tiza')
          if (k > 0)
            con(
              () => {
                ic(i, -170, 0, 0.8, '#ffe08a', '#235a50')
                letra(t2, -100, 2, 54, { al: 'left', w: 600, c: '#fff4d8' })
                ic('check', 250, 0, 0.6, '#8ff0c0')
              },
              { x: 960, y: 420 + j * 100, s: k },
            )
        })
      } else {
        globo(960, 370, pp(d - 0.4), 'Lo siento', { d: -1 })
        if (T > cb - 0.5) {
          R('M960,470V540M930,515L960,548L990,515', '#ffd27a', 12)
          cartel(960, 620, 1.3 * pp(cb - 0.3), 'y cambio lo que hago', {
            i: 'recarga',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
          chispa(960, 620, cb + 0.3)
        }
      }
    })
  },
  () =>
    repaso('sam', [
      ['globo', 'Escucha', p('Escucha,')],
      ['duda', 'Pregunta', p('pregunta')],
      ['grupo', 'Acompaña', p('acompaña.')],
    ]),
  () => {
    const e = p('estereotipo'),
      s = p('soledad.')
    L.cielo(sua(A + 0.6, 3))
    cam(() => {
      per('lia', 960, 490, 0.95, { boca: T > s - 0.5 ? 'r' : 's', som: 0.3, pose: 'pecho' })
      ;[
        ['sam', 650, 0.3],
        ['mateo', 360, 0.7],
        ['killa', 1270, 0.5],
        ['diego', 1570, 0.9],
      ].forEach(([n, x, d], i) => {
        const k = ent(A + 0.8 + d * 1.4, 1.2)
        per(n, lerp(x < 960 ? -250 : 2170, x, k), 505, 0.86, {
          boca: 'r',
          mira: x < 960 ? 0.6 : -0.6,
          som: 0.3,
          paso: k < 0.9 && n != 'diego',
          pose: T > s && i % 2 ? 'altoD' : 'abajo',
        })
      })
      if (T > e - 0.6 && T < s + 1.2) {
        con(
          () => {
            F(caja(-190, -44, 380, 88, 12), '#6a7090')
            letra('Estereotipo', 0, 2, 50, { c: '#1c1c30' })
          },
          {
            x: 960 + sua(e + 0.4, 1.2) * 0,
            y: 330,
            s: pp(e - 0.6),
            a: 1 - sua(e + 0.5, 0.7),
            r: sua(e + 0.4, 0.8) * 0.3,
          },
        )
      }
      if (T > s) (corz(960, 320, 0.42 * pp(s, 'nota')), chispa(960, 320, s, 20))
    })
  },
]
