// Pregunta a cada escena qué efectos de sonido usa y cuándo. Uso: node effects.cjs [slug …]
const fs = require('fs'),
  path = require('path')
const { WORK, launch, slugs, stage, timeline } = require('./browser.cjs')

;(async () => {
  const browser = await launch()
  const page = await stage(browser, 0.05)
  for (const slug of slugs()) {
    const efectos = await page.evaluate(async (datos) => {
      await ready(datos)
      return ruidos()
    }, timeline(slug))
    fs.writeFileSync(path.join(WORK, 'effects', `${slug}.json`), JSON.stringify(efectos))
    console.log(slug, efectos.length, 'efectos')
  }
  await browser.close()
})()
