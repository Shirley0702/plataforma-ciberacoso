// Dibuja las imágenes de las actividades. Uso: node pieces.cjs [curso[/actividad] …]
const fs = require('fs'),
  path = require('path')
const { PUBLIC, launch, stage } = require('./browser.cjs')

const ESCALA = 0.5 // 960 × 540

;(async () => {
  const pedidos = process.argv.slice(2),
    browser = await launch(),
    page = await stage(browser, ESCALA)
  await page.addScriptTag({ path: path.join(__dirname, 'stage/pieces.js') })
  await page.evaluate(() => prepararPiezas())
  const claves = (await page.evaluate(() => Object.keys(PIEZAS))).filter(
    (clave) => !pedidos.length || pedidos.some((pedido) => clave.startsWith(pedido)),
  )
  for (const clave of claves) {
    const url = await page.evaluate((k) => pieza(k), clave),
      archivo = path.join(PUBLIC, 'pieces', `${clave}.webp`)
    fs.mkdirSync(path.dirname(archivo), { recursive: true })
    fs.writeFileSync(archivo, Buffer.from(url.split(',')[1], 'base64'))
  }
  await browser.close()
  console.log(`${claves.length} imágenes`)
})()
