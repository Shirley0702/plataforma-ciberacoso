// Hoja de contactos para revisar un video sin renderizarlo. Uso: node preview.cjs slug [cuadros por escena] [escena …]
const fs = require('fs'),
  path = require('path'),
  { execFileSync } = require('child_process')
const { WORK, launch, stage, timeline } = require('./browser.cjs')

;(async () => {
  const [slug, n = '3', ...escenas] = process.argv.slice(2)
  const datos = timeline(slug),
    carpeta = path.join(WORK, 'preview', slug),
    browser = await launch(),
    page = await stage(browser, 0.25)
  await page.evaluate((d) => ready(d), datos)
  fs.rmSync(carpeta, { recursive: true, force: true })
  fs.mkdirSync(carpeta, { recursive: true })
  let q = 0
  for (const [i, escena] of datos.E.entries()) {
    if (escenas.length && !escenas.includes(String(i))) continue
    for (let j = 0; j < +n; j++) {
      const t = escena.a + (escena.b - escena.a) * ((j + 0.8) / (+n + 0.1))
      const url = await page.evaluate((t) => {
        cuadro(t)
        return cv.toDataURL('image/jpeg', 0.9)
      }, t)
      fs.writeFileSync(
        path.join(carpeta, `${String(q++).padStart(3, '0')}.jpg`),
        Buffer.from(url.split(',')[1], 'base64'),
      )
    }
  }
  await browser.close()
  const salida = `${carpeta}.jpg`
  execFileSync('ffmpeg', [
    ...['-y', '-v', 'error', '-i', path.join(carpeta, '%03d.jpg')],
    ...['-vf', `tile=${n}x${Math.ceil(q / +n)}`, '-frames:v', '1', salida],
  ])
  console.log(salida)
})()
