// Dibuja las imágenes de las actividades. Uso: node pieces.cjs [curso[/actividad] …]
const fs = require('fs'),
  path = require('path')
const { PUBLIC, launch, stage } = require('./browser.cjs')

const ESCALA = 0.5 // 960 × 540
const ESCALA_ESCENAS = 5 / 6 // 1600 × 900: las escenas de Inicio ocupan toda la portada

;(async () => {
  const pedidos = process.argv.slice(2),
    browser = await launch(),
    abrir = async (escala) => {
      const page = await stage(browser, escala)
      await page.addScriptTag({ path: path.join(__dirname, 'stage/pieces.js') })
      await page.evaluate(() => prepararPiezas())
      return page
    },
    page = await abrir(ESCALA),
    escenas = await abrir(ESCALA_ESCENAS)
  const claves = (await page.evaluate(() => Object.keys(PIEZAS))).filter(
    (clave) => !pedidos.length || pedidos.some((pedido) => clave.startsWith(pedido)),
  )
  for (const clave of claves) {
    const url = await (clave.startsWith('inicio/') ? escenas : page).evaluate((k) => pieza(k), clave),
      archivo = path.join(PUBLIC, 'pieces', `${clave}.webp`)
    fs.mkdirSync(path.dirname(archivo), { recursive: true })
    fs.writeFileSync(archivo, Buffer.from(url.split(',')[1], 'base64'))
  }
  await browser.close()
  console.log(`${claves.length} imágenes`)
})()
