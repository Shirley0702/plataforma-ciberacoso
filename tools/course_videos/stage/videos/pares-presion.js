V['pares-presion'] = [
  () => {
    L.patio()
    const r = p('risas'),
      e = p('escriben')
    cam(
      () => {
        per('vale', 430, 470, 0.95, { boca: 'r', mira: 0.6, pose: T > r ? 'ofrece' : 'mesa', b: 0 })
        per('noa', 1490, 470, 0.95, { boca: 'r', mira: -0.6, pose: T > r ? 'cabeza' : 'mesa' })
        per('teo', 1200, 450, 0.95, { boca: T > r ? 'r' : 's', mira: -0.6, pose: 'mesa', luz: [-1, LZ, 0.4] })
        per('mateo', 800, 450, 1, { boca: 'r', mira: 0.5, pose: T > r ? 'dice' : 'mesa' })
        mesa(850, '#6a5a86')
        laptop(620, 960, 0.5, () => ic('hoja', 0, 0, 1.4))
        laptop(1310, 960, 0.5, () => ic('hoja', 0, 0, 1.4))
        for (let i = 0; i < 6; i++) {
          const a = e + i * 0.22,
            k = pp(a)
          if (k > 0)
            con(
              () => {
                F(
                  caja(-60, -36, 120, 72, [28, 28, i % 2 ? 28 : 6, i % 2 ? 6 : 28]),
                  ['#ffd27a', '#6ee7b7', '#7dd3fc', '#ff9aa8'][i % 4],
                )
                ic(['corazon', 'musica', 'balon', 'check'][i % 4], 0, 0, 0.5, '#2a2350')
              },
              { x: 520 + i * 175, y: 330 + (i % 2) * 70 - eo(cl(T, a, a + 2)) * 50 + sin(T * 2 + i) * 6, s: k },
            )
        }
      },
      { z: 1.0 },
    )
  },
  () => {
    const r = p('rechazan'),
      m = p('molesta.'),
      o = p('opinar,'),
      pr = p('prueban'),
      d = p('desacuerdo.')
    L.aula()
    cam(() => {
      per('mateo', 400, 490, 1.05, {
        boca: T < o ? (T > m ? 't' : 's') : hablan(o, pr, 'r'),
        cej: T > m && T < o ? 0.8 : 0,
        mira: 0.7,
        pose: T > o ? 'dice' : T > r ? 'cruz' : 'ofrece',
      })
      per('vale', 1280, 490, 1.02, { boca: hablan(r - 0.3, m, hablan(o + 0.5, pr, 's')), mira: -0.7, pose: 'dice' })
      per('teo', 1620, 490, 1.02, { boca: T > pr ? 'r' : 's', mira: -0.7, pose: 'abajo' })
      mesa(880, '#6a5a86')
      hoja(lerp(680, 760, sua(pr - 0.3, 0.6)), 640, 0.62 * pp(A + 0.4), {
        t: 'Idea A',
        tt: 58,
        n: 3,
        gr: 14,
        w: 340,
        h: 380,
      })
      if (T > r && T < o) malo(780, 540, r + 0.2, 0.9)
      if (T > pr - 0.4) {
        hoja(1040, 640, 0.62 * pp(pr - 0.4), { t: 'Idea B', tt: 58, n: 3, gr: 14, w: 340, h: 380 })
        listo(760, 820, pr + 0.1, 0.9)
        listo(1040, 820, pr + 0.3, 0.9)
      }
      if (T > d - 0.5)
        cartel(900, 340, 1.25 * pp(d - 0.5), 'Desacuerdo, no presión', {
          i: 'globo',
          c1: '#1f8a66',
          c2: '#125a48',
          ki: '#fff',
        })
    })
  },
  () => {
    L.patio({ k: 0.6 })
    const s = p('diferente.') - 0.4,
      k = sua(s, 1.2),
      h = p('de')
    osc(0.45 * k)
    cam(
      () => {
        const j = lerp(0, 1, k)
        per('vale', lerp(430, 300, j), 470, 0.95, {
          boca: 'r',
          mira: 0.8,
          pose: T > h ? 'apuntaD' : 'mesa',
          luz: [1, LZ, 0.3],
        })
        per('teo', lerp(1200, 1330, j), 450, 0.95, { boca: 'r', mira: -0.8, pose: 'mesa' })
        per('noa', lerp(1490, 1640, j), 470, 0.95, { boca: 'r', mira: -0.8, pose: T > h ? 'apuntaI' : 'mesa' })
        if (k > 0) foco(830, k * 0.8, '150,170,255', 860)
        per('mateo', 830, 460, 1.05, {
          boca: k > 0.4 ? 't' : 'r',
          cej: k,
          mira: lerp(0.5, -0.2, k),
          pose: 'mesa',
          inc: 0.05 * k,
        })
        mesa(850, '#6a5a86')
      },
      { z: lerp(1, 1.12, k), x: lerp(960, 850, k) },
    )
  },
  () => {
    L.noche('#141233', '#35204e', '#6a2c4a', '255,110,130', 0.35)
    const d = p('duda.'),
      s = p('sensible,'),
      j = p('jugando.')
    cam(() => {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * PI * 2 + T * 0.12,
          x = 960 + cos(a) * 700,
          y = 560 + sin(a) * 270
        risa(x, y, 0.8 + 0.25 * sin(a), ['#e39a27', '#3a6ab0', '#c8506a', '#2f7a5c'][i % 4], 0.55 + 0.35 * sin(a))
      }
      per('mateo', 960, 500, 1.2, { boca: 't', cej: 1, mira: sin(T * 1.2) * 0.8, pose: T > d ? 'cabeza' : 'abajo' })
      const q = pp(d)
      if (q > 0)
        con(
          () => {
            ic('duda', 0, 0, 1.5, '#ffd27a')
          },
          { x: 1230, y: 330 + sin(T * 2) * 8, s: q },
        )
      if (T > s) burbuja(470, 560, 1.2 * pp(s), '¡Qué sensible!', { r: -0.06 })
      if (T > j) burbuja(1450, 610, 1.2 * pp(j), 'Es jugando', { r: 0.05 })
    })
  },
  () => {
    L.noche('#10112c', '#231c46', '#3c2450', '120,140,255', 0.25)
    const m = p('misma')
    cam(() => {
      foco(960, sua(m, 0.4), '255,120,130', 1010)
      const xs = [300, 630, 960, 1290, 1620],
        go = xs.map((_, i) => A + 0.5 + i * 0.42)
      xs.forEach((x, i) => {
        i == 2
          ? per('mateo', x, 560, 0.86, { boca: 't', cej: 1, pose: 'abajo', luz: [1, LZ, 0.2] })
          : silueta(x, 600, 1.05, { k: '#30305e' })
      })
      xs.forEach((x, i) => {
        for (let n = 0; n < 3; n++) {
          const a = A + 0.3 + i * 0.28 + n * 0.75
          let X = x
          const k = cl(T, a, a + 0.6)
          if (k <= 0) continue
          X = lerp(x, 960, eio(cl(k, 0.2, 0.9)))
          risa(
            X,
            lerp(250, 430, k * k),
            0.42,
            ['#e39a27', '#3a6ab0', '#c8506a', '#2f7a5c', '#8a5ac0'][i],
            1 - cl(T, a + 0.6, a + 0.8),
          )
          if (k >= 1) son('golpe', a + 0.6, 0.5)
        }
      })
    })
  },
  () => {
    const c0 = p('compartida'),
      pa = p('pare.'),
      s = p('sola'),
      y = p('ya')
    L.patio({ k: T < p('Si') ? 1 : 0.6 })
    cam(() => {
      const b = T > p('Si')
      if (!b) {
        ;['vale', 'mateo', 'teo', 'noa'].forEach((n, i) =>
          per(n, 330 + i * 420, 490, 1, {
            boca: T > pa - 1 && i == 1 ? 'h' : 'r',
            mira: i < 2 ? 0.5 : -0.5,
            pose: T > pa - 0.6 && i == 1 ? 'para' : 'dice',
            b: 0,
          }),
        )
        if (T > c0)
          cartel(960, 950, 1.2 * pp(c0), 'Todos la disfrutan', {
            i: 'corazon',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
        if (T > pa - 0.5) globo(990, 310, pp(pa - 0.5), 'Ya, paren', { d: -1 })
      } else {
        osc(0.4)
        per('mateo', 960, 540, 1.12, { boca: 't', cej: 1, pose: 'pecho' })
        for (let i = 0; i < 6; i++)
          risa(
            300 + (i % 2 ? 1 : 0) * 1320 + ((i >> 1) % 2 ? 60 : -60),
            330 + (i >> 1) * 230,
            0.75,
            ['#6a4a8f', '#3a5a9a', '#8a3a5a'][i % 3],
            0.85,
          )
        foco(960, ent(p('Si'), 0.5), '255,170,170', 980)
        if (T > s)
          con(
            () => {
              F(caja(-150, -85, 300, 170, 16), '#fff6e2')
              letra('Costo', 0, -36, 42, { c: '#6a5f80', w: 600 })
              letra('Solo él', 0, 30, 54, { c: '#c22f50' })
            },
            { x: 960, y: 330, s: pp(s) },
          )
        if (T > y)
          cartel(960, 990, 1.2 * pp(y), 'Ya no es broma', { i: 'cruz', c1: '#a5344a', c2: '#6a1f38', ki: '#fff' })
      }
    })
  },
  () => {
    const d = p('Se'),
      L2 = p('fotos.')
    L.cuarto()
    osc(0.25)
    cam(() => {
      const vac = sua(p('reuniones.') - 0.5, 1)
      ;[
        ['vale', 330],
        ['luis', 640],
        ['noa', 950],
      ].forEach(([n, x], i) => {
        per(n, x - 60, 430, 0.62, { boca: 'r', mira: 0.4, pose: 'mesa' })
      })
      F(caja(130, 680, 1040, 225, [0, 0, 12, 12]), lg(0, 680, 0, 905, '#6a382c', '#3a2030'))
      F(caja(110, 665, 1080, 22, 8), '#8a4b35')
      cal(650, 820, 0.9, 'HOY', '15')
      per('mateo', 1540, 480, 1, {
        boca: 't',
        cej: 1,
        mira: -0.4,
        pose: T > d ? 'movil' : 'abajo',
        luz: [-1, '160,180,255', 0.4],
      })
      con(
        () => {
          R('M1290,250V1000', 'rgba(200,210,255,.5)', 6)
        },
        { a: 0.8 },
      )
      const a = pp(A + 0.6)
      if (T > p('avisarle')) {
        const k = ent(p('avisarle'), 0.6)
        con(() => ic('campana', 0, 0, 1.2, '#8f97c4'), { x: 1290, y: 480, s: k })
        R('M1235,425L1345,535', '#e8435e', 16)
      }
      if (T > d) {
        telf(
          1540,
          790,
          0.4,
          () => {
            F(caja(-80, -150, 160, 120, 8), '#ffd27a')
            for (let i = 0; i < 3; i++) F(circ(-46 + i * 46, -80, 20), ['#a5344a', '#2f7a5c', '#c8506a'][i])
            F(caja(-80, 0, 160, 120, 8), '#ff9aa8')
            for (let i = 0; i < 3; i++) F(circ(-46 + i * 46, 70, 20), ['#a5344a', '#2f7a5c', '#c8506a'][i])
          },
          { de: 'mateo' },
        )
        luz(1540, 760, 300, '255,220,170', 0.5)
      }
      if (T > L2 - 0.2)
        for (let i = 0; i < 3; i++) {
          const k = pp(L2 - 0.2 + i * 0.18, 'foto')
          con(
            () => {
              F(caja(-95, -85, 190, 190, 6), '#fff6e6')
              F(caja(-80, -70, 160, 120, 3), ['#c97a4a', '#5b6ab0', '#a5506b'][i])
              for (let q = 0; q < 3; q++) F(circ(-44 + q * 44, 0, 20), ['#e8c098', '#a9693f', '#6e4430'][q])
            },
            { x: 1380 + i * 165, y: 370 - (i % 2) * 30, s: k, r: (i - 1) * 0.12 },
          )
        }
    })
  },
  () => {
    L.suave('#141a44', '#2a2f66', '#3a2a55', '140,170,255', 0.35)
    const b = p('borran') + 0.1,
      d = p('desaparece.') - 0.5
    cam(() => {
      const k = sua(b, 1.5)
      laptop(860, 900, 1.75, () => {
        F(caja(-215, -130, 430, 275, 6), '#fff6e2')
        letra('Trabajo en grupo', 0, -100, 26, { c: '#2a2350' })
        for (let i = 0; i < 3; i++) {
          F(circ(-180, -58 + i * 72, 17), ['#a5344a', '#e39a27', '#2f7a5c'][i])
          const w2 = i == 1 ? 1 - k : 1
          F(caja(-150, -76 + i * 72, 330 * w2, 14, 5), i == 1 ? '#e8b34a' : '#b9a8bc')
          F(caja(-150, -54 + i * 72, 250 * w2, 14, 5), i == 1 ? '#e8b34a' : '#cfc2cc')
        }
        if (k > 0 && k < 1)
          con(
            () => {
              F(caja(-30, -44, 60, 88, 8), '#ff9aa8')
              F(caja(-30, 10, 60, 34, 8), '#4a78d0')
            },
            { x: lerp(190, -150, k) + sin(T * 30) * 8, y: -58 + 72 - 8, r: 0.35 },
          )
        if (k >= 1) R(caja(-160, -88 + 72, 350, 60, 6), '#e8435e', 3)
      })
      const r = rnd(4)
      if (k > 0)
        for (let i = 0; i < 46; i++) {
          const u = T - b - r() * 1.5
          if (u > 0 && u < 2.4)
            con(() => F(caja(-7, -5, 14, 10, 2), '#f0a830'), {
              x: lerp(1180, 620, r()) + u * 90 * (r() - 0.2),
              y: 570 + u * u * 150 - u * 60,
              r: u * 4,
              a: 1 - u / 2.4,
            })
        }
      per('mateo', 1560, 520, 1.02, { boca: 't', cej: 1, mira: -0.9, pose: T > p('Nadie') ? 'ofrece' : 'abajo' })
      if (k >= 1) malo(1180, 430, b + 1.6, 1.1)
    })
  },
  () => {
    L.noche('#0d1030', '#2a1740', '#521d3c', '214,58,100', 0.4)
    const m = p('chat.'),
      q = p('Cuando'),
      l = p('llegan')
    cam(
      () => {
        telf(960, 570, 1.75, () => {
          const its = [
              [A + 0.5, 'Mira esto', 0],
              [A + 1.1, '¡Qué risa!', 0],
              [m, 'Es él otra vez', 0],
              [q + 0.4, 'Paren, por favor', 1],
            ],
            r = ['¡Ay, ya!', 'Exagerado', 'Otra vez', 'Mírenlo', 'Llorón']
          for (let i = 0; i < 10; i++) its.push([l + i * 0.17, r[i % 5], 0])
          let n = its.filter((z) => T >= z[0]).length
          its.forEach(([a, t2, yo], i) => {
            if (T < a) return
            const y = 150 - (n - 1 - i) * 50 + (1 - ent(its[n - 1][0], 0.18)) * 50
            con(
              () => {
                const w2 = mide(t2, 600, 19) + 26
                F(caja(yo ? 90 - w2 : -90, -19, w2, 38, 14), yo ? '#e39a27' : '#d63a58')
                letra(t2, yo ? 90 - w2 / 2 : -90 + w2 / 2, 1, 19, { w: 600 })
              },
              { y },
            )
            son('pop', a, 0.7)
          })
          F(caja(-98, -203, 196, 54, 0), '#141a3c')
          letra('Grupo', 0, -164, 18)
        })
        ;[
          ['vale', 250, 560],
          ['noa', 1690, 560],
        ].forEach(([n, x, y], i) =>
          per(n, x, y, 0.95, { boca: 'r', mira: i ? -0.7 : 0.7, pose: 'tel', luz: [i ? -1 : 1, '255,130,150', 0.5] }),
        )
        if (T > l)
          for (let i = 0; i < 14; i++) {
            const a = l + i * 0.15,
              k = cl(T, a, a + 1.4)
            if (k > 0 && k < 1)
              burbuja(
                960 + (i % 2 ? 1 : -1) * lerp(150, 560, k),
                lerp(700, 280, k) + (i % 3) * 60,
                0.7 * pp(a),
                ['¡Uy!', 'Otra', 'Mira'][i % 3],
                { a: 1 - cl(k, 0.7, 1), r: ((i % 5) - 2) * 0.06 },
              )
          }
      },
      { x: 960 + temb(l, 8) },
    )
  },
  () => {
    L.suave('#10122e', '#2a2048', '#50283f', '255,140,120', 0.3)
    const j = p('Juntas,'),
      re = p('repetición')
    cam(() => {
      const k = sua(j, 0.9),
        its = [
          ['calend', 'No le avisan'],
          ['hoja', 'Borran su parte'],
          ['globo', 'Se burlan'],
        ]
      its.forEach(([i, t2], n) => {
        const x = lerp(400 + n * 560, 560 + n * 400, k),
          y = 560
        if (k > 0.5 && n < 2) {
          const g = cl(k, 0.5, 1)
          R(`M${x + 150},${y}h${(400 - 300) * g}`, '#ff6b7d', 16)
        }
        ficha(x, y, lerp(0.72, 1.08, k) * pp(A + 0.4 + n * 0.5), i, t2, {
          w: 310,
          c: k > 0.5 ? '#a5344a' : '#33428a',
          luz: k * 0.5,
          lz: '255,90,110',
          tt: 34,
        })
      })
      const g = pp(re)
      if (g > 0) {
        R(caja(375, 370, 1170, 385, 40), `rgba(255,210,122,${cl(T, re, re + 0.3)})`, 8)
        cartel(960, 790, 1.1 * g, 'Un patrón', { c1: '#a5344a', c2: '#6a1f38', i: 'alerta' })
      }
      per('mateo', 960, 960, 0.62, { boca: 't', cej: 1, b: 0 })
    })
  },
  () => {
    const m = p('maneja'),
      r = p('reparte'),
      po = p('poder'),
      re = p('responder')
    L.suave('#141233', '#33205a', '#5a2a5a', '190,130,255', 0.35)
    cam(() => {
      const k = ent(po - 0.3, 0.7)
      con(
        () => {
          F('M-360,0H360V260H-360Z', lg(0, 0, 0, 260, '#5b3a8a', '#2f1f55'))
          F(caja(-390, -18, 780, 36, 10), '#7a55b0')
        },
        { x: 1240, y: lerp(1300, 860, k) },
      )
      per('teo', 1240, lerp(500, 340, k), 1.02, { boca: 's', mira: -0.6, pose: 'cruz' })
      ;[
        ['globo', 'El chat', 980, m, '#a5344a'],
        ['hoja', 'Las tareas', 1500, r, '#c77a24'],
      ].forEach(([i, t2, x, a, c1]) => {
        ficha(x, lerp(560, 400, k), 0.72 * pp(a), i, t2, { c: c1, luz: 0.3 })
        if (T > a + 0.3) llave(x + (x < 1240 ? -150 : 150), lerp(600, 440, k), 0.8 * pp(a + 0.3), 0)
      })
      per('mateo', 380, lerp(500, 590, k), lerp(1.05, 0.92, k), {
        boca: 't',
        cej: k,
        mira: 0.7,
        pose: T > re ? 'pecho' : 'abajo',
      })
      if (T > re)
        con(
          () => {
            globo(0, 0, 1, '', { w: 200, h: 120, d: -1, fn: () => puntos() })
          },
          { x: 590, y: 400, s: pp(re) },
        )
      if (T > po - 0.1) cartel(1240, 960, 1.25 * pp(po), 'Tiene más poder', { i: 'candado' })
    })
  },
  () => {
    const l = p('lejos,'),
      f = p('falta'),
      r = p('rutina'),
      s = p('señal.')
    if (T < f - 0.2) L.aula({ k: 0.7 })
    else L.cuarto()
    cam(() => {
      if (T < f - 0.2) {
        const u = eio(cl(T, A + 0.6, l + 0.6))
        ;['vale', 'teo', 'noa'].forEach((n, i) =>
          per(n, 980 + i * 300, 500, 0.95, { boca: 'r', mira: 0.4, pose: 'mesa', b: 0 }),
        )
        per('mateo', lerp(700, 230, u), 510, 1, {
          paso: u > 0 && u < 1,
          boca: 't',
          cej: 0.8,
          mira: -0.4,
          pose: 'abajo',
        })
      } else {
        per('mateo', 360, 510, 1.06, { boca: 't', cej: 0.8, mira: 0.7, pose: 'pecho' })
        ;['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].forEach((d, i) => {
          const a = f + 0.1 + i * 0.25,
            g = pp(a - 0.1, i % 2 ? 0 : 'pop')
          if (g > 0)
            con(
              () => {
                F(caja(-95, -120, 190, 240, 18), '#fff6e2')
                F(caja(-95, -120, 190, 64, [18, 18, 0, 0]), '#33428a')
                letra(d, 0, -88, 38)
                if (i < 2) ic('check', 0, 28, 1.1, '#1f8a66')
                else R('M-40,-12L40,68M40,-12L-40,68', '#e8435e', 14)
              },
              { x: 780 + i * 225, y: 560, s: g },
            )
        })
        if (T > s - 0.6)
          cartel(1230, 850, 1.3 * pp(s - 0.6), 'También es una señal', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
      }
    })
  },
  () => {
    L.ciudad(1)
    osc(0.25)
    const o = p('otra'),
      q = p('salir')
    cam(
      () => {
        const N = [[960, 560]]
        const r = rnd(12)
        for (let i = 0; i < 34; i++) N.push([120 + r() * 1700, 300 + r() * 740])
        const pr = (i) => (i == 0 ? -1 : i < 4 ? 0 : i < 13 ? 1 + ((i - 4) % 3) : 4 + ((i - 13) % 9))
        const t0 = (i) =>
          i == 0 ? A + 0.3 : i < 4 ? A + 0.8 + (i - 1) * 0.2 : i < 13 ? o + (i - 4) * 0.13 : o + 1.4 + (i - 13) * 0.11
        N.forEach((_, i) => {
          const f = pr(i)
          if (f >= 0) {
            const a = t0(i) - 0.3,
              k = eio(cl(T, a, a + 0.3))
            if (k > 0) {
              const [x, y] = N[i],
                [u, v] = N[f]
              R(`M${u},${v}L${lerp(u, x, k)},${lerp(v, y, k)}`, '#ff6b7d', 5)
            }
          }
        })
        N.forEach(([x, y], i) => {
          const k = pp(t0(i), i < 13 ? 'pop' : 0, 0.6)
          if (k > 0) {
            luz(x, y, 130, '255,90,120', 0.5)
            telf(x, y, (i ? 0.24 : 0.42) * k, () => {
              F(caja(-70, -90, 140, 140, 10), '#ffd27a')
              F(circ(0, -30, 34), '#7d4b32')
              F('M-50,50C-50,10 50,10 50,50Z', '#e39a27')
            })
          }
        })
        const n = N.filter((_, i) => T > t0(i)).length
        dato(T, o, 99, 960, 960, String(n), n > 1 ? 'copias' : 'copia', '#ff9aa8')
      },
      { z: lerp(1.25, 1, sua(A, 3)) },
    )
  },
  () => {
    L.pasillo()
    osc(0.15)
    const s = p('si'),
      f = p('fuera.'),
      n = p('Nadie')
    cam(() => {
      per('luis', 590, 470, 1, { boca: hablan(s, f + 0.4), mira: 0.8, pose: 'apuntaD', cej: 0 })
      per('noa', 270, 490, 0.95, { boca: 's', mira: 0.8, pose: 'cruz' })
      per('mateo', 1360, 480, 1.05, { boca: 't', cej: 1, mira: -0.8, pose: 'movil' })
      telf(1360, 775, 0.4, () => ic('candado', 0, 0, 1.3, '#ffd27a'), { de: 'mateo' })
      if (T > s) globo(790, 330, 1 * pp(s), ['Si no lo das,', 'quedas fuera'], { d: -1, c: '#ffd9df' })
      const k = cl(T, f, f + 0.2)
      if (k > 0) {
        for (let i = 0; i < 4; i++)
          F(
            caja(900, lerp(-900, 840 - i * 150, cl(T, f - 0.1 + i * 0.09, f + 0.2 + i * 0.09)), 150, 140, 8),
            ['#7a4a68', '#8f5a74', '#6a4060', '#8a5570'][i],
          )
        son('golpe', f + 0.3)
      }
      if (T > n) {
        const q = pp(n + 0.2)
        con(
          () => {
            F(circ(0, 0, 130), '#fff6e6')
            corz(-0, 0, 0.0001)
            ic('ojo', 0, 0, 1.4, '#a5344a', '#fff6e6')
            R('M-85,85L85,-85', '#e8435e', 20)
            R(circ(0, 0, 120), '#e8435e', 20)
          },
          { x: 1660, y: 470, s: q },
        )
      }
    })
  },
  () => {
    const f = p('foto'),
      s = p('sacan'),
      u = p('Una'),
      d = p('depender')
    L.suave('#141233', '#33205a', '#5a2a4a', '255,120,140', 0.3)
    cam(() => {
      per('mateo', 330, 510, 1.05, { boca: 't', cej: 0.8, mira: 0.7, pose: T > d - 0.6 ? 'para' : 'abajo' })
      const v = sua(d - 0.3, 0.6),
        x1 = lerp(860, 800, v),
        x2 = lerp(1420, 1480, v)
      ficha(x1, 560, 1.25 * pp(f - 0.2), 'camara', 'Su foto', { c: '#a5344a', luz: 0.3, lz: '255,90,110' })
      ficha(x2, 560, 1.25 * pp(s + 0.2), 'globo', 'Chat del proyecto', { c: '#2a7a9c', luz: 0.3, tt: 30 })
      if (T > s + 0.5 && v < 0.5) {
        for (let i = 0; i < 5; i++) R(circ(lerp(x1 + 170, x2 - 170, i / 4), 560, 34, 20), '#b9c0dc', 12)
        son('metal', s + 0.5)
      }
      if (v > 0.3) {
        for (const z of [-1, 1])
          for (let i = 0; i < 2; i++)
            con(() => R(circ(0, 0, 34, 20), '#7a83a8', 12), {
              x: 1140 + z * (70 + i * 56),
              y: 560 + v * 30 * (2 - i),
              r: z * 0.4 * v,
            })
        chispa(1140, 560, d, 12)
        cartel(1140, 890, 1.25 * pp(d), 'Son cosas separadas', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    const n = p('no.'),
      mi = p('miedo'),
      li = p('libre.') - 0.1
    L.suave('#1a1a48', '#3a2a5e', '#7a3f50', '255,190,110', 0.4)
    cam(() => {
      const k = T > n
      per('mateo', 800, 500, 1.25, {
        boca: k && T < n + 0.6 ? 'h' : 's',
        mira: 0.6,
        cej: 0,
        pose: k ? 'para' : 'abajo',
      })
      if (k)
        for (let i = 0; i < 3; i++) {
          const u = cl(T, n + i * 0.15, n + 1.3 + i * 0.15)
          if (u > 0 && u < 1) con(() => R(circ(985, 640, 60 + u * 330), '#ffd27a', 12), { a: 1 - u })
        }
      silueta(1610 + eo(cl(T, n, n + 0.8)) * 90, 560, 1.15, { k: '#2a2c5a' })
      if (k) globo(1120, 350, 1.25 * pp(n), 'No', { d: -1 })
      const m = pp(mi)
      if (m > 0) {
        const x = lerp(1300, 1300, 1)
        F(caja(1180, 860, 0, 0, 0), '#000')
        cartel(1330, 800, 1.35 * m, 'Sí por miedo', { c1: '#5a3a58', c2: '#3a2442' })
        rayon(1110, 800, 1550, 800, p('elegir.'))
      }
      if (T > li) cartel(1330, 935, 1.35 * pp(li), 'Sí libre', { c1: '#1f8a66', c2: '#125a48', i: 'check', ki: '#fff' })
    })
  },
  () => {
    L.patio()
    const e = p('escuchan,'),
      co = p('corrigen'),
      d = p('devuelven'),
      im = p('importante')
    cam(() => {
      per('luis', 520, 470, 1.05, {
        boca: hablan(co, d, 's'),
        cej: T < d ? 0.8 : 0,
        mira: 0.7,
        pose: T > d ? 'dice' : 'mesa',
      })
      per('mateo', 1330, 470, 1.05, { boca: T > d + 0.6 ? 'r' : 's', mira: -0.7, pose: T > d + 0.5 ? 'pecho' : 'mesa' })
      per('vale', 920, 440, 0.85, { boca: 's', mira: 0.4, pose: 'mesa' })
      mesa(850, '#6a5a86')
      if (T > e && T < co)
        for (let i = 0; i < 3; i++) {
          const u = (T * 1.2 + i / 3) % 1
          con(() => R(`M${1240 - u * 330},${440 - 60}q-40,60 0,120`, '#ffd27a', 9), { a: 1 - u })
        }
      if (T > co && T < d + 0.4) globo(690, 310, pp(co), 'Me equivoqué', { d: -1 })
      const k = sua(d, 0.8)
      if (T > d - 0.2) {
        hoja(lerp(730, 1180, k), lerp(700, 730, k) - sin(k * PI) * 150, 0.42, { n: 5, r: lerp(-0.2, 0.1, k) })
        if (k >= 1) listo(1270, 640, d + 0.9, 0.8)
      }
      if (T > im) dato(T, im, 99, 930, 960, '', 'Reparar también se aprende', '#6ee7b7')
    })
  },
  () => {
    const n = p('no'),
      e = p('sensible.'),
      r = p('reconocer'),
      s = p('sin')
    L.patio()
    cam(() => {
      const g = T > e + 0.3
      per('teo', 1330, 490, 1.08, {
        boca: hablan(A + 0.5, e + 0.2, hablan(r, 99)),
        mira: -0.7,
        pose: g ? 'pecho' : 'cruz',
        cej: g ? 0.4 : -0.3,
      })
      per('mateo', 540, 490, 1.06, { boca: g && T > r + 1 ? 's' : 't', cej: g ? 0.1 : 0.7, mira: 0.7, pose: 'abajo' })
      if (!g) {
        globo(1030, 320, 1.05 * pp(n), ['Perdón, pero eres', 'muy sensible'], { c: '#ffd9df' })
        if (T > e - 0.2) malo(1210, 250, e - 0.2, 1.1)
      } else {
        globo(1030, 320, 1.05 * pp(r - 0.2), ['Me burlé de ti.', 'Estuvo mal.'], {})
        listo(1200, 250, r + 0.3, 1)
        if (T > s + 0.4)
          cartel(935, 930, 1.2 * pp(s + 0.4), 'Sin culpar a quien pidió parar', {
            i: 'corazon',
            c1: '#1f8a66',
            c2: '#125a48',
            ki: '#fff',
          })
      }
    })
  },
  () => {
    L.sala()
    const s = p('silencia'),
      g = p('guarda'),
      pu = p('publicarlas.'),
      n = p('No')
    cam(() => {
      per('mateo', 330, 500, 1.05, { boca: 's', mira: 0.6, pose: 'dice' })
      telf(790, 610, 1.35, () => {
        for (let i = 0; i < 6; i++) {
          const y = 140 - (((T < s + 0.3 ? T * 160 : s * 160 + 48) + i * 70) % 420)
          F(caja(i % 2 ? -78 : -40, y, 118, 42, 14), T < s + 0.3 ? '#ff6b7d' : '#5a6399')
        }
      })
      if (T < s + 0.3)
        for (let i = 0; i < 2; i++)
          R(circ(790, 610, 260 + ((T * 2 + i * 0.5) % 1) * 70), `rgba(255,107,125,${1 - ((T * 2 + i * 0.5) % 1)})`, 7)
      const k = pp(s)
      if (k > 0)
        con(
          () => {
            F(circ(0, 0, 84), '#33428a')
            ic('silencio', 0, 0, 1, '#fff', '#33428a')
          },
          { x: 960, y: 350, s: k },
        )
      const ci = sua(pu - 0.2, 0.4)
      caj(1420, 960, 1.05, 'Capturas', ci, { fn: () => 0 })
      for (let i = 0; i < 4; i++) {
        const a = g + 0.2 + i * 0.3,
          u = eio(cl(T, a, a + 0.6))
        if (u > 0 && u < 1)
          con(
            () => {
              F(caja(-60, -100, 120, 200, 10), '#fff6e6')
              for (let q = 0; q < 4; q++) F(caja(q % 2 ? -10 : -46, -80 + q * 42, 56, 26, 8), '#ff6b7d')
            },
            { x: lerp(860, 1420, u), y: lerp(560, 700, u) - sin(u * PI) * 230, r: u * 0.5, s: 1 - u * 0.2 },
          )
        if (T > a) son('foto', a)
      }
      if (ci >= 1) listo(1640, 690, pu + 0.3)
    })
  },
  () => {
    const I = [
      ['escudo', '¿Es seguro?', p('seguro?,'), '#2a7a9c'],
      ['lupa', '¿Qué quiero lograr?', p('lograr?,'), '#c77a24'],
      ['grupo', '¿Quién me apoya?', p('apoyar?'), '#1f8a66'],
    ]
    L.biblio()
    cam(() => {
      per('mateo', 360, 500, 1.08, { boca: 's', mira: 0.7, pose: 'piensa' })
      I.forEach(([i, t2, a, k], j) => {
        const g = pp(a - 0.5)
        if (g > 0)
          con(
            () => {
              F(caja(-430, -78, 860, 156, 32), k)
              F(circ(-340, 0, 52), 'rgba(255,255,255,.18)')
              ic(i, -340, 0, 1, '#ffe9c0', k)
              letra(t2, -255, 4, 54, { al: 'left' })
            },
            { x: 1210 + (j - 1) * 40, y: 390 + j * 200, s: g },
          )
      })
    })
  },
  () => {
    const e = p('entera:'),
      f = p('fechas,'),
      n = p('nombres'),
      l = p('enlaces,'),
      s = p('sin'),
      o = p('orden.')
    L.lab()
    cam(() => {
      per('mateo', 320, 510, 1.03, { boca: 's', mira: 0.7, pose: 'apuntaD' })
      con(
        () => {
          F(caja(-330, -370, 660, 720, 28), '#f4eee2')
          ;[
            ['Teo · 8 mar', '¿Todavía lloras?'],
            ['Vale · 9 mar', 'Bórrenlo del grupo'],
            ['Teo · 11 mar', 'chat.app/g/7731'],
          ].forEach(([a, b], i) => {
            const y = -300 + i * 215
            F(caja(-290, y, 580, 185, 20), i % 2 ? '#e3dcf4' : '#dfe8f4')
            letra(a, -260, y + 48, 34, { al: 'left', c: '#5a4a9a' })
            letra(b, -260, y + 118, 42, { al: 'left', w: 600, c: '#2a2350' })
          })
        },
        { x: 980, y: 640, s: 0.98 * pp(e - 0.6) },
      )
      for (const [a, x, y, w] of [
        [f, 870, 389, 130],
        [n, 768, 598, 96],
        [l, 890, 888, 330],
      ])
        if (T > a) R(caja(x - w / 2 - 14, y - 34, w + 28, 68, 20), '#e8435e', 7)
      if (T > s)
        con(
          () => {
            lapiz(-30, 40, 1.3)
            R('M-70,-70L70,70', '#e8435e', 14)
          },
          { x: 1500, y: 480, s: pp(s) },
        )
      if (T > o - 0.4)
        cartel(1560, 760, 1.15 * pp(o - 0.4), 'En orden', { i: 'check', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
    })
  },
  () => {
    const c0 = p('contraataca.'),
      a = p('agranda'),
      d = p('dañar')
    L.noche('#1a1238', '#3a1c48', '#6a2038', '255,100,90', 0.35)
    cam(() => {
      const k = ent(a - 0.2, 1.2)
      per('mateo', 400, 510, 1.08, {
        boca: T < c0 + 0.8 ? 't' : 's',
        cej: 0.6,
        mira: 0.7,
        pose: T > c0 - 0.3 ? 'para' : 'tel',
      })
      if (T < p('Publicar') - 0.1) {
        telf(1180, 610, 1.35, () => {
          F(caja(-88, -70, 176, 80, 18), '#e8435e')
          letra('Ahora verán', 0, -28, 27)
          F(caja(-88, 150, 176, 42, 20), '#c22f50')
          letra('Enviar', 0, 172, 24)
        })
        malo(1310, 770, c0, 1.2)
      } else {
        const r = lerp(70, 260, k)
        luz(1250, 600, r * 2.4, '255,120,60', 0.6)
        for (let i = 0; i < 9; i++) {
          const q = (T * 0.9 + i * 0.31) % 1,
            an = i * 0.7
          con(() => F('M0,40C-50,14 -30,-36 0,-80C30,-36 50,14 0,40Z', ['#ff7a3a', '#ffb03a', '#ffd257'][i % 3]), {
            x: 1250 + Math.cos(an) * r * 0.55,
            y: 660 + sin(an) * r * 0.3 - q * 60,
            s: (r / 85) * (1 - q * 0.4),
            a: 1 - q * 0.7,
          })
        }
        if (T > d - 0.3)
          ['noa', 'luis'].forEach((n, i) =>
            per(n, i ? 1650 : 850, 560, 0.85, { boca: 't', cej: 1, mira: i ? -0.7 : 0.7, pose: 'cabeza' }),
          )
        if (T > a)
          cartel(1250, 960, 1.2 * pp(a), 'Más fuego no lo apaga', { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
      }
    })
  },
  () => {
    L.oficina()
    const o = p('Otra'),
      m = p('mirada'),
      pa = p('patrón.'),
      f = p('amistad,'),
      fa = p('familia'),
      b = p('bienestar')
    cam(() => {
      per('mateo', 500, 480, 1.05, { boca: hablan(A + 0.3, o), cej: 0.8, mira: 0.7, pose: 'dice' })
      per('rosa', 1420, 480, 1.05, { boca: T > f ? 'r' : 's', mira: -0.7, pose: 'piensa' })
      mesa(860)
      if (T < f) {
        const k = ent(A + 0.8)
        con(
          () => {
            const q = [
              [0, 0],
              [-95, -55],
              [95, -50],
              [-80, 70],
              [90, 75],
            ]
            q.forEach(([x, y], i) => {
              if (T > pa && i) R(`M0,0L${x},${y}`, '#ffd27a', 9)
            })
            q.forEach(([x, y], i) => F(circ(x, y, i ? 26 : 36), i ? '#d63a58' : '#e39a27'))
          },
          { x: 960, y: 520, s: 1.5 * k },
        )
        if (T > m)
          lupa(lerp(1180, 960, sua(m, 0.7)), 520 + sin(T * 2) * 8, 1.45, () => {
            F(circ(0, 0, 120), '#dfe9ff')
            ;[
              [0, 0],
              [-62, -36],
              [62, -33],
              [-53, 47],
              [60, 50],
            ].forEach(([x, y], i) => {
              if (i) R(`M0,0L${x},${y}`, '#ffb03a', 9)
              F(circ(x, y, i ? 20 : 28), i ? '#d63a58' : '#e39a27')
            })
          })
      } else
        [
          [f, 'corazon', 'Amistad'],
          [fa, 'casa', 'Familia'],
          [b, 'escudo', 'Bienestar'],
        ].forEach(([a, i, t2], n) =>
          ficha(725 + n * 235, 590, 0.7 * pp(a), i, t2, { c: ['#a5344a', '#c77a24', '#1f7a86'][n], luz: 0.4 }),
        )
    })
  },
  () => {
    const n = p('no'),
      v = p('ver'),
      r = p('repeticiones,'),
      h = p('hacer.')
    L.oficina()
    cam(() => {
      per('mateo', 400, 480, 1.05, { boca: T > h - 0.4 ? 'r' : 's', mira: 0.7, pose: 'mesa' })
      per('noa', 1580, 480, 1.05, { boca: hablan(v - 0.3, h), mira: -0.7, pose: 'dice' })
      mesa(880)
      hoja(985, 600, 1.2, {
        t: 'Marzo',
        tt: 44,
        n: 0,
        w: 420,
        h: 420,
        fn: () => {
          for (let i = 0; i < 20; i++) {
            const x = -150 + (i % 5) * 75,
              y = -80 + ((i / 5) | 0) * 72,
              m = [2, 5, 8, 11, 14, 17].includes(i)
            F(caja(x - 28, y - 28, 56, 56, 10), m && T > v + 0.05 * i ? '#e8435e' : '#e6dac6')
          }
          if (T > r)
            for (const i of [2, 5, 8, 11, 14, 17])
              R(circ(-150 + (i % 5) * 75, -80 + ((i / 5) | 0) * 72, 40), '#a5344a', 5)
        },
      })
      if (T > r) cartel(985, 960, 1.2 * pp(r), 'No fue solo un día', { i: 'recarga', c1: '#a5344a', c2: '#6a1f38' })
    })
  },
  () => {
    L.pasillo()
    const a1 = p('no'),
      b = p('paren.'),
      d = p('miedo'),
      co = p('compañía.')
    cam(() => {
      const mx = 700
      const k = T > a1
      per('luis', 1480 + eo(cl(T, b, b + 0.7)) * 70, 490, 1, {
        boca: k ? 't' : 'r',
        mira: -0.7,
        pose: k ? 'abajo' : 'apuntaI',
      })
      per('noa', 1740 + eo(cl(T, b, b + 0.7)) * 60, 500, 0.95, { boca: k ? 't' : 'r', mira: -0.7, pose: 'cruz' })
      if (T > d) {
        const u = ent(co - 0.3, 0.8)
        per('vale', lerp(-150, 430, u), 490, 1, { boca: 's', mira: 0.6, pose: 'abrazaD' })
      }
      per('mateo', mx, 480, 1.1, { boca: hablan(a1, b + 0.5), mira: 0.7, pose: k ? 'para' : 'abajo' })
      if (k && T < d) globo(900, 310, 1 * pp(a1), ['No autorizo eso.', 'Paren.'], { d: -1 })
      if (T > b) R('M1130,1000V430', 'rgba(0,0,0,0)', 1)
      const l = eo(cl(T, b, b + 0.4))
      if (l > 0) {
        con(() => F(caja(1140, 1000 - 620 * l, 16, 620 * l, 8), '#ffd27a'), { a: 0.95 })
        luz(1148, 700, 330, '255,210,122', 0.6 * l)
        son('nota', b)
      }
    })
  },
  () => {
    const I = [
        ['silencio', 'Dejar de difundir', p('difundir,'), '#2a7a9c'],
        ['hoja', 'Devolver la información', p('información'), '#c77a24'],
        ['check', 'Cumplir acuerdos', p('acuerdos'), '#1f8a66'],
      ],
      d = p('decide')
    L.patio({ k: 0.8 })
    cam(() => {
      if (T < d - 0.5) {
        per('teo', 330, 500, 1.04, { boca: 's', cej: 0.4, mira: 0.7, pose: 'ofrece' })
        I.forEach(([i, t2, a, k], j) => {
          const g = pp(a - 0.3)
          if (g > 0)
            con(
              () => {
                F(caja(-400, -70, 800, 140, 30), k)
                ic(i, -320, 0, 0.95, '#ffe9c0', k)
                letra(t2, -245, 4, 46, { al: 'left' })
                if (T > a + 0.4) ic('check', 345, 0, 0.7, '#fff')
              },
              { x: 1190, y: 400 + j * 180, s: g },
            )
        })
      } else {
        per('mateo', 960, 490, 1.08, { boca: 's', mira: sin(T * 1.5) * 0.6, pose: 'piensa' })
        ;['vale', 'teo'].forEach((n, i) => per(n, 1420 + i * 280, 510, 0.9, { boca: 's', mira: -0.6, pose: 'abajo' }))
        per('noa', 330, 510, 0.95, { boca: 'r', mira: 0.6, pose: 'altoD' })
        cartel(960, 960, 1.25 * pp(d), 'Él decide', { i: 'mano', c1: '#1f8a66', c2: '#125a48', ki: '#fff' })
      }
    })
  },
  () => {
    const q = sua(p('Alejarse') + 0.2, 3.4),
      o = p('Hay')
    L.patio({ k: lerp(0.5, 1.3, q) })
    cam(
      () => {
        con(
          () => {
            silueta(250, 560, 0.9)
            silueta(430, 580, 0.85)
            silueta(90, 590, 0.85)
          },
          { a: 1 - q * 0.5 },
        )
        const x = lerp(520, 1130, q)
        if (T > o - 0.5) {
          const u = ent(o - 0.4, 0.8)
          per('lia', 1420, 500, 0.9, { boca: 'r', mira: -0.7, pose: T > o + 0.6 ? 'altoD' : 'abajo', b: 0 })
          per('sam', 1690, 500, 0.9, { boca: 'r', mira: -0.6, pose: 'abajo' })
        }
        for (let i = 0; i < 9; i++) {
          const u = x - 60 - i * 62
          if (u > 470) con(() => F(circ(u, 1010 + (i % 2) * 16, 14, 8), '#ffd27a'), { a: 0.9 - i * 0.08 })
        }
        per('mateo', x, 440, 0.86, { pie: 1, paso: q < 1, boca: q > 0.8 ? 'r' : 's', mira: 0.6, pose: 'abajo' })
        luz(1560, 560, 620, '255,200,120', 0.6 * q)
      },
      { x: lerp(860, 1040, q) },
    )
  },
  () => {
    const I = [
        ['recarga', 'Se repite', p('repite,'), '#a5344a'],
        ['llave', 'Hay poder', p('poder,'), '#7a4aa0'],
        ['mano', 'No puedes negarte', p('negarte'), '#c77a24'],
        ['calend', 'Cambia tu vida', p('vida.'), '#2a7a9c'],
      ],
      b = p('busca')
    L.suave('#141840', '#2c2c62', '#5a3a5e', '255,190,120', 0.35)
    cam(() => {
      I.forEach(([i, t2, a, k], j) => {
        const u = sua(p('juntas,') - 0.3, 0.7),
          x = 300 + j * 440
        ficha(lerp(x, 960 + (x - 960) * 0.88, u), lerp(540, 500, u), 1.12 * pp(a - 0.2), i, t2, {
          c: k,
          luz: 0.3,
          tt: 34,
          w: 330,
        })
      })
      if (T > b - 0.2) {
        per('mateo', 820, 830, 0.75, { boca: 's', mira: 0.6 })
        per('rosa', 1110, 830, 0.75, { boca: 'r', mira: -0.6, pose: 'abrazaI' })
      }
    })
  },
  () => {
    const g = p('dignidad.')
    L.cielo(sua(A + 0.3, 2.5))
    cam(() => {
      ;[
        ['lia', 430, 'altoD'],
        ['vale', 1490, 'altoD'],
        ['sam', 700, 'abajo'],
        ['diego', 1230, 'abajo'],
      ].forEach(([n, x, po], i) =>
        per(n, x, 510, 0.78, {
          boca: 'r',
          mira: x < 960 ? 0.5 : -0.5,
          pose: T > g ? po : 'abajo',
          som: 0.3,
        }),
      )
      per('mateo', 960, 480, 0.86, { pie: 1, boca: 'r', pose: T > g ? 'pecho' : 'abajo', som: 0.3 })
      const k = pp(g, 'nota')
      if (k > 0) {
        luz(960, 690, 220, '255,220,130', 0.8)
        corz(935, 672, 0.26 * k, 1, '#ffd257')
        chispa(960, 680, g, 20)
      }
    })
  },
]
