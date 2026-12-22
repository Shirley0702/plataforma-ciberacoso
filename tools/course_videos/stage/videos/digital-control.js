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
        per('killa', 960, 500, 1.18, { boca: T < a ? 's' : 't', cej: k, pose: 'tel', mira: sin(T) * 0.4 })
        telf(960, 820, 0.42, () => corz(0, 0, 0.6, 1, T < a ? undefined : '#7a2040'))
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
      const s = p('sigue'),
        n = p('Nadie'),
        CA = [
          [150, 880],
          [620, 880],
          [620, 600],
          [1180, 600],
          [1180, 880],
          [1700, 880],
        ],
        Lg = []
      let tt = 0
      for (let i = 1; i < CA.length; i++) {
        const d = Math.hypot(CA[i][0] - CA[i - 1][0], CA[i][1] - CA[i - 1][1])
        Lg.push(d)
        tt += d
      }
      const en = (u) => {
        let d = u * tt
        for (let i = 0; i < Lg.length; i++) {
          if (d <= Lg[i]) return [lerp(CA[i][0], CA[i + 1][0], d / Lg[i]), lerp(CA[i][1], CA[i + 1][1], d / Lg[i])]
          d -= Lg[i]
        }
        return CA[5]
      }
      const u = 0.1 + 0.66 * cl(T, A, Z),
        [kx, ky] = en(u),
        ox = 1610,
        oy = 330,
        f = ent(s, 0.5)
      camara(lerp(960, kx, 0.25), lerp(560, ky, 0.2), 1.08 + LO * 0.01, () => {
        L.ciudad()
        if (f > 0)
          con(
            () => {
              const an = Math.atan2(ky - oy, kx - ox),
                d = Math.hypot(kx - ox, ky - oy)
              c.translate(ox, oy)
              c.rotate(an)
              c.fillStyle = lg(0, 0, d + 120, 0, 'rgba(255,90,110,.75)', 'rgba(255,90,110,.28)')
              c.beginPath()
              c.moveTo(20, -12)
              c.lineTo(d, -135)
              c.arc(d, 0, 135, -PI / 2, PI / 2)
              c.lineTo(20, 12)
              c.fill()
            },
            { a: f, m: 'screen' },
          )
        c.setLineDash([4, 24])
        let d = `M${CA[0]}`
        for (let i = 1; i <= 60; i++) d += `L${en((u * i) / 60)}`
        R(d, '#ffd27a', 11)
        c.setLineDash([])
        for (let i = 0; i < 3; i++) {
          const k = (T * 0.8 + i / 3) % 1
          con(() => R(circ(kx, ky, 40 + k * 130), f > 0.3 ? '#ff6b7d' : '#7fd4ff', 6), { a: (1 - k) * 0.8 })
        }
        F(circ(kx, ky + 8, 30, 14), 'rgba(0,0,0,.45)')
        con(
          () => {
            F('M0,0C-64,-70 -78,-104 -78,-138A78,78 0 1 1 78,-138C78,-104 64,-70 0,0Z', f > 0.3 ? '#e8435e' : '#2aa5b4')
            const q = circ(0, -138, 62)
            c.save()
            c.clip(q)
            F(q, '#ffe2b0')
            persona('killa', 0, -150, 0.62, {
              id: 'kpin',
              boca: T > n ? 't' : 's',
              cej: T > n ? 1 : 0,
              mira: 0.4,
              som: 0.25,
            })
            c.restore()
          },
          { x: kx, y: ky - Math.abs(sin(T * 6)) * 7 },
        )
        if (f > 0) {
          const an = Math.atan2(ky - oy, kx - ox)
          son('grave', s)
          ojo(ox, oy, rebote(cl(T, s, s + 0.45)), cos(an), sin(an))
        }
      })
      dato(T, p('ubicación'), 99, 560, 960, '', 'Ubicación activa', '#ff9aa8')
      if (T > n) {
        con(
          () => {
            F(caja(-300, -90, 600, 180, 30), 'rgba(10,11,28,.9)')
            R(caja(-300, -90, 600, 180, 30), 'rgba(255,255,255,.2)', 3)
            letra('¿Permiso de Killa?', 0, -36, 40, { w: 600 })
            F(caja(-120, 8, 240, 62, 31), '#a5344a')
            letra('Nunca se pidió', 0, 40, 30, { w: 600 })
          },
          { x: 1380, y: 920, s: pp(n + 0.2) },
        )
      }
    },
    () => {
      L.cuarto()
      const e = p('enojos'),
        v = p('verlo.'),
        s = e
      cam(() => {
        per('killa', 960, 520, 1.12, {
          boca: T < e ? 's' : 't',
          cej: T < e ? 0 : 1,
          ojos: T > v - 0.8 ? 'c' : 0,
          mira: T < e ? -0.8 : 0.8,
          pose: 'piensa',
        })
        const fo = (x, y, a, r, m) => {
          const k = pp(a, 'foto')
          if (k > 0)
            con(
              () => {
                F(caja(-150, -130, 300, 290, 10), m ? '#fff6e6' : '#c9bccb')
                const q = caja(-130, -110, 260, 190, 4)
                F(q, lg(0, -110, 0, 80, m ? '#ffcf82' : '#3a2a58', m ? '#e8845a' : '#7a2440'))
                c.save()
                c.clip(q)
                if (m == 1) {
                  per('killa', -50, -10, 0.42, { id: 'kf', boca: 'r', mira: 0.5, pie: 0 })
                  silueta(66, 20, 0.55, { k: '#8a3a50' })
                }
                if (m == 2) {
                  corz(-50, -10, 0.5)
                  corz(50, -30, 0.35)
                  ic('musica', 40, 40, 0.6, '#fff')
                }
                if (m == 0) {
                  silueta(0, 10, 0.7, { k: '#1a1230' })
                  R('M60,-90L30,-50L62,-46L26,0', '#ffd257', 9)
                }
                if (m == -1) {
                  for (let i = 0; i < 3; i++) F(caja(-80 + i * 20, -80 + i * 48, 120, 34, 12), '#e8435e')
                }
                c.restore()
              },
              { x, y, s: k, r: r + sin(T + x) * 0.015 },
            )
        }
        fo(330, 430, p('buenos'), -0.1, 1)
        fo(560, 760, p('momentos,'), 0.06, 2)
        fo(1400, 430, e, 0.08, 0)
        fo(1620, 740, p('responde.'), -0.07, -1)
      })
    },
    () => {
      L.cuarto()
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
      const l = p('límite.'),
        a = p('amenazas'),
        k = p('castigos.'),
        u = p('Un')
      L.noche('#141233', '#3a1a3e', '#6a2038', '255,70,90', 0.4 + 0.15 * sin(T * 9) * (T < u ? 1 : 0))
      cam(() => {
        per('killa', 560, 500, 1.15, {
          boca: T < l + 0.6 && T > l - 0.4 ? 'h' : 't',
          cej: 0.8,
          mira: 0.7,
          pose: T > l - 0.5 ? 'para' : 'abajo',
        })
        const g = ent(l, 0.4)
        if (T > l - 0.5) {
          con(() => F(caja(830, 1000 - 640 * ent(l - 0.5, 0.5), 16, 640 * ent(l - 0.5, 0.5), 8), '#ffd27a'))
          luz(838, 680, 300, '255,210,122', 0.5)
        }
        const e = T < u ? 1 + 0.05 * sin(T * 30) : 1 - 0.12 * sua(u, 0.6)
        silueta(1420 + temb(l, 16), 470, 1.5 * e * (0.8 + 0.2 * g), { k: '#0e0f26' })
        if (T > l && T < u + 0.4)
          for (let i = 0; i < 5; i++) {
            const z = (T - l) * 1.4 - i * 0.2
            const q = z % 1
            if (z > 0)
              con(
                () => {
                  R('M0,0L-40,30L-14,36L-60,84', '#ff6b7d', 13)
                },
                { x: lerp(1270, 860, q), y: 380 + i * 90, s: 1, a: 1 - q },
              )
          }
        if (T > a)
          [
            ['Amenazas', a, 470],
            ['Castigos', k, 610],
          ].forEach(([t2, t0, y]) => {
            cartel(1420, y, 1.25 * pp(t0), t2, { i: 'alerta', c1: '#a5344a', c2: '#6a1f38' })
            rayon(1240, y, 1600, y, t0 + 0.4, 0.3, '#fff', 9)
          })
      })
    },
    () => {
      const cs = p('clases'),
        am = p('amistades.'),
        c2 = p('Cada')
      L.patio({ k: 0.8 })
      cam(() => {
        const X = [
          ['mateo', 330, cs + 0.3],
          ['vale', 620, am - 0.2],
          ['luis', 1560, am + 0.3],
        ]
        const al = T > am
        per('killa', 1010, 480, 1.05, { boca: 't', cej: 1, mira: -0.6, pose: 'abajo' })
        X.forEach(([n, x, a], i) => {
          const k = sua(a, 1.6),
            d = x < 960 ? -1 : 1
          per(n, x + d * k * 420, 480, 0.95 * (1 - k * 0.12), {
            boca: T > a ? 't' : 'r',
            mira: -d * 0.6,
            pose: T > a ? 'altoD' : 'abajo',
            paso: k > 0 && k < 1,
          })
        })
        if (T > cs - 0.8 && T < am - 0.2) {
          const g = pp(cs - 0.8)
          ficha(760, 330, 0.62 * g, 'libro', 'Clase', { c: '#c77a24' })
          if (T > cs) rayon(660, 240, 860, 430, cs)
        }
        R(`M1010,900C1100,${1000} 1300,1010 ${1960},930`, '#8f97c4', 12)
        for (let i = 0; i < 14; i++) F(circ(1040 + i * 68, 905 + 90 * sin((i + 1) * 0.28), 13, 8), '#5a6596')
        if (T > c2) {
          ;['Cine', 'Fútbol', 'Estudio'].forEach((t2, i) => {
            const a = c2 + 0.3 + i * 0.65,
              k = pp(a)
            if (k > 0) {
              cartel(560 + i * 400, 330 + (i % 2) * 60, 1.15 * k, t2, { i: ['play', 'balon', 'libro'][i] })
              if (T > a + 0.5) rayon(440 + i * 400, 330 + (i % 2) * 60, 680 + i * 400, 330 + (i % 2) * 60, a + 0.5)
            }
          })
        }
      })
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
      const it = [
          ['recarga', 'Se repite', A + 0.5],
          ['ojo', 'Controla', p('controla')],
          ['alerta', 'Da miedo', p('miedo,')],
        ],
        n = p('no'),
        k = p('control.')
      L.noche('#1a1238', '#4a1c44', '#6a2038', '255,90,120', 0.35)
      cam(() => {
        it.forEach(([i, t2, a], j) => {
          const u = sua(n - 0.3, 0.6)
          ficha(lerp(480 + j * 480, 960, u), lerp(520, 640, u), 0.98 * pp(a, 'golpe') * (1 - u * 0.95), i, t2, {
            c: '#a5344a',
            luz: 0.4,
            lz: '255,90,110',
          })
        })
        if (T > n - 0.1) {
          const g = cl(T, k, k + 0.14)
          luz(960, 620, 700, '255,60,90', 0.5)
          con(
            () => {
              const b = lerp(-230, -92, eo(cl(T, k - 0.1, k + 0.1)))
              if (T > k - 0.12) R(`M-64,${b + 20}V${b - 50}A64,64 0 0 1 64,${b - 50}V${b + 20}`, '#b9c0dc', 28)
              const h = F(corazon, lg(0, -110, 0, 120, mez('#ff97a6', '#c9405a', g), mez('#e0405f', '#5a1230', g)))
              mancha(h, 0.5)
              if (g) {
                F(circ(0, -22, 22), '#1c0616')
                F('M-10,-16L-18,42H18L10,-16Z', '#1c0616')
              }
            },
            { x: 960 + temb(k), y: 640, s: 2.2 * pp(n - 0.1) },
          )
          for (let i = 0; i < 11; i++) {
            const q = cl(T, k - 0.1 + Math.abs(i - 5) * 0.02, k + 0.1 + Math.abs(i - 5) * 0.02)
            if (q > 0) {
              const x = 60 + i * 180
              F(
                caja(x - 17, lerp(-1300, 0, q * q) - 60, 34, 1220, 0),
                lg(x - 17, 0, x + 17, 0, '#7c86ad', '#3a4270', '#151936'),
              )
            }
          }
          son('metal', k)
        }
      })
    },
    () => {
      L.cuarto()
      const n = p('nombre'),
        v = p('Verlo'),
        e = p('escrito')
      cam(() => {
        per('killa', 430, 500, 1.08, { boca: T > v ? 's' : 't', cej: T > v ? 0.2 : 0.8, mira: 0.7, pose: 'apuntaD' })
        hoja(1130, 620, 1.45, {
          w: 440,
          n: 0,
          fn: () => {
            const f = ['Me vigila', 'Se enoja si digo no', 'Me aleja de mi gente']
            f.forEach((t2, i) => {
              const a = A + 0.7 + i * 0.75,
                k = cl(T, a, a + 0.6)
              if (k > 0) {
                son('lapiz', a)
                c.save()
                c.clip(caja(-190, -190 + i * 70, 390 * k, 60, 0))
                letra(t2, -180, -160 + i * 70, 34, { al: 'left', c: '#2a2350', w: 600 })
                c.restore()
                if (k < 1) lapiz(-180 + 370 * k, -150 + i * 70)
              }
            })
            if (T > v) {
              const k = pp(e - 0.2, 'golpe')
              con(
                () => {
                  F(caja(-170, -52, 340, 104, 14), '#a5344a')
                  letra('Es control', 0, 2, 52)
                },
                { x: 0, y: 110, s: k, r: -0.05 },
              )
            }
          },
        })
        if (T > e) luz(1130, 790, 420, '255,190,120', 0.5)
      })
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
      L.cuarto()
      const g = p('guarda'),
        f = p('fechas.'),
        s = p('segura.')
      cam(() => {
        per('killa', 300, 500, 1.02, { boca: 's', mira: 0.7, pose: 'dice' })
        telf(700, 600, 1.15, () => {
          for (let i = 0; i < 5; i++)
            F(caja(i % 2 ? -78 : -40, -150 + i * 66, 118, 48, 14), i % 2 ? '#ff6b7d' : '#ff9aa8')
        })
        const ci = sua(s + 0.5, 0.4)
        caj(1400, 960, 1.15, 'Pruebas', ci, { c: '#c77a24' })
        for (let i = 0; i < 5; i++) {
          const a = g + i * 0.28,
            u = eio(cl(T, a, a + 0.6))
          if (u > 0 && u < 1)
            burbuja(
              lerp(700, 1400, u),
              lerp(480 + i * 40, 700, u) - sin(u * PI) * 260,
              0.7,
              ['¿Dónde estás?', 'Contesta', '¡Ya!', '¿Con quién?', 'Llámame'][i],
              { r: u * 0.4 - 0.1 },
            )
          if (T > a) son('foto', a, 0.6)
        }
        if (ci >= 1) listo(1650, 680, s + 0.9)
        if (T > f - 1)
          [
            ['MAR', '3'],
            ['MAR', '9'],
            ['MAR', '14'],
          ].forEach(([a, b], i) => cal(1140 + i * 230, 440, 0.62 * pp(f - 1 + i * 0.3), a, b, { r: (i - 1) * 0.06 }))
      })
    },
    () => {
      L.sala()
      const cb = p('cambia'),
        co = p('correo,'),
        ab = p('abre')
      cam(() => {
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
      L.cuarto()
      const f = p('familia.'),
        s = p('sola.'),
        c1 = p('Contarlo'),
        pe = p('peso')
      cam(() => {
        luz(960, 600, 700, '255,190,110', 0.25 + 0.3 * sua(s - 0.5, 0.8))
        per('killa', 960, 490, 1.08, {
          boca: hablan(A + 0.4, f + 0.5, T > pe ? 'r' : 's'),
          cej: T > pe ? 0 : 0.6,
          mira: T < s ? -0.5 : 0,
          pose: 'pecho',
        })
        const k = ent(f - 0.2, 0.8),
          k2 = ent(s - 0.5, 0.8)
        per('rosa', lerp(-200, 560, k), 480, 1.08, { boca: 's', mira: 0.7, pose: 'abrazaD', id: 'mama' })
        per('luis', lerp(2100, 1370, k2), 470, 1.1, { boca: 's', mira: -0.7, pose: 'abrazaI', id: 'papa' })
        const v = sua(pe, 1.6)
        con(
          () => {
            F('M-110,-50Q-120,40 -90,60H90Q120,40 110,-50Q0,-80 -110,-50Z', '#4a4468')
            R('M-36,-60A36,32 0 0 1 36,-60', '#4a4468', 14)
            for (const q of [-60, 0, 60])
              R(`M${q},-60C${q},-140 ${q * 1.6},-170 ${q * 1.7},-210`, 'rgba(255,255,255,.5)', 3)
            for (const [q, z] of [
              [-102, '#ff6b7d'],
              [0, '#ffd27a'],
              [102, '#6ee7b7'],
            ])
              F(circ(q, -250, 46, 54), z)
          },
          { x: 1130 + v * 700, y: 400 - v * 330, s: 0.95 * (T > c1 - 0.2 ? pp(c1 - 0.2) : 0) },
        )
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
    () =>
      repaso('killa', [
        ['globo', 'Cuéntalo', p('Contarlo,')],
        ['carpeta', 'Guarda evidencia', p('guardar')],
        ['candado', 'Protege tus cuentas', p('proteger')],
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
