// Dibuja los cuadros y compone los MP4 y sus portadas. Uso: node render.cjs [slug …]
// Trabaja por tramos de 10 s y omite los que ya existen: si se interrumpe, basta con repetir la orden.
// Si cambia un dibujo o una línea de tiempo, borra .narrative-render/segments/<slug>.
const fs = require('fs'),
  path = require('path'),
  { execFileSync, spawn } = require('child_process')
const { PUBLIC, WORK, launch, slugs, stage, timeline } = require('./browser.cjs')

const FPS = 30,
  TRAMO = 300,
  PAGINAS = +(process.env.PAGES || 4),
  // SECONDS_LIMIT deja de tomar tramos nuevos pasado ese tiempo
  LIMITE = +(process.env.SECONDS_LIMIT || Infinity) * 1000,
  INICIO = Date.now()
// Escena que mejor presenta cada video y en qué punto de ella se toma la portada
const PORTADA = {
  'autoridad-limites': [1, 0.9],
  'autoridad-apoyo': [14, 0.92],
  'pares-presion': [3, 0.45],
  'pares-apoyo': [5, 0.6],
  'digital-consentimiento': [1, 0.95],
  'digital-control': [3, 0.4],
  'diversidad-derechos': [0, 0.93],
  'diversidad-apoyo': [8, 0.93],
  'prevencion-phishing': [1, 0.95],
  'prevencion-cuentas': [2, 0.95],
}
const carpeta = (slug) => path.join(WORK, 'segments', slug)

async function tramo(page, { datos, archivo, desde, hasta }) {
  const ffmpeg = spawn(
    'ffmpeg',
    [
      ...['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-'],
      ...['-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-pix_fmt', 'yuv420p'],
      ...['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'],
      ...[
        '-c:v',
        'libx264',
        '-threads',
        '1',
        '-preset',
        'medium',
        '-crf',
        '23',
        '-g',
        '60',
        '-f',
        'mp4',
        `${archivo}.tmp`,
      ],
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  )
  const listo = new Promise((ok, mal) => ffmpeg.on('close', (c) => (c ? mal(Error(`ffmpeg terminó con ${c}`)) : ok())))
  for (let i = desde; i < hasta; i++) {
    const url = await page.evaluate((t) => {
      cuadro(t)
      return cv.toDataURL('image/jpeg', 0.93)
    }, i / FPS)
    if (!ffmpeg.stdin.write(Buffer.from(url.split(',')[1], 'base64')))
      await new Promise((sigue) => ffmpeg.stdin.once('drain', sigue))
  }
  ffmpeg.stdin.end()
  await listo
  fs.renameSync(`${archivo}.tmp`, archivo)
}

function componer(slug) {
  const lista = path.join(carpeta(slug), 'lista.txt'),
    salida = path.join(PUBLIC, 'videos', `${slug}-narrativo.mp4`),
    partes = fs.readdirSync(carpeta(slug)).filter((f) => f.endsWith('.mp4'))
  fs.writeFileSync(
    lista,
    partes
      .sort()
      .map((f) => `file '${f}'`)
      .join('\n'),
  )
  // Sin mezcla nueva se conserva, sin recomprimir, el sonido del video publicado
  const mezcla = path.join(WORK, 'sound', `${slug}.wav`),
    nueva = fs.existsSync(mezcla),
    temporal = path.join(carpeta(slug), 'final.tmp')
  execFileSync('ffmpeg', [
    ...['-y', '-v', 'error', '-f', 'concat', '-i', lista, '-i', nueva ? mezcla : salida],
    ...['-map', '0:v', '-map', '1:a', '-c:v', 'copy'],
    ...(nueva ? ['-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '128k'] : ['-c:a', 'copy']),
    ...['-movflags', '+faststart', '-shortest', '-f', 'mp4', temporal],
  ])
  fs.copyFileSync(temporal, salida)
  fs.rmSync(temporal)
  console.log(slug, (fs.statSync(salida).size / 1e6).toFixed(1), 'MB')
}

;(async () => {
  const videos = slugs(),
    cola = [],
    browser = await launch()
  for (const slug of videos) {
    const datos = timeline(slug),
      total = Math.round(datos.dur * FPS)
    fs.mkdirSync(carpeta(slug), { recursive: true })
    for (let desde = 0, n = 0; desde < total; desde += TRAMO, n++) {
      const archivo = path.join(carpeta(slug), `${String(n).padStart(3, '0')}.mp4`)
      if (!fs.existsSync(archivo)) cola.push({ datos, archivo, desde, hasta: Math.min(total, desde + TRAMO) })
    }
  }
  await Promise.all(
    Array.from({ length: PAGINAS }, async () => {
      const page = await stage(browser, 2 / 3)
      let actual
      while (cola.length && Date.now() - INICIO < LIMITE) {
        const trabajo = cola.shift()
        if (actual !== trabajo.datos.slug) await page.evaluate((d) => ready(d), trabajo.datos)
        actual = trabajo.datos.slug
        await tramo(page, trabajo)
      }
    }),
  )
  const page = await stage(browser, 2 / 3)
  for (const slug of videos) {
    const datos = timeline(slug),
      [n, avance] = PORTADA[slug],
      { a, b } = datos.E[n]
    await page.evaluate((d) => ready(d), datos)
    const url = await page.evaluate(
      (t) => {
        sinTexto = true
        cuadro(t)
        sinTexto = false
        return cv.toDataURL('image/jpeg', 0.88)
      },
      a + (b - a) * avance,
    )
    fs.writeFileSync(path.join(PUBLIC, 'posters', `${slug}-narrativo.jpg`), Buffer.from(url.split(',')[1], 'base64'))
  }
  await browser.close()
  if (cola.length) return console.log(`Faltan ${cola.length} tramos: repite la orden`)
  videos.forEach(componer)
})()
