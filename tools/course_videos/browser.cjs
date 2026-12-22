// Abre el escenario en Chromium y lee las líneas de tiempo
const fs = require('fs'),
  path = require('path'),
  { pathToFileURL } = require('url')

const ROOT = path.resolve(__dirname, '../..')
const WORK = path.join(__dirname, '.narrative-render')
const PUBLIC = path.join(ROOT, 'frontend/public/assets/course-videos/narrative')
const { chromium } = require(require.resolve('@playwright/test', { paths: [path.join(ROOT, 'frontend')] }))

const timeline = (slug) => JSON.parse(fs.readFileSync(path.join(WORK, 'timelines', `${slug}.json`), 'utf8'))
const slugs = () => {
  const pedidos = process.argv.slice(2)
  return pedidos.length
    ? pedidos
    : Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, 'scripts.json'), 'utf8')))
}
const launch = () =>
  chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--allow-file-access-from-files'],
  })
const stage = async (browser, scale) => {
  const page = await browser.newPage()
  page.on('pageerror', (error) => {
    throw error
  })
  await page.goto(`${pathToFileURL(path.join(__dirname, 'stage/stage.html')).href}?s=${scale}`)
  return page
}

module.exports = { PUBLIC, WORK, launch, slugs, stage, timeline }
