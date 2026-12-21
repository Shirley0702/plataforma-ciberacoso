// Dibuja cada cuadro y compone el MP4 final. Uso: node render.cjs slug [escala] [páginas]
const fs = require('fs'),
  path = require('path'),
  { spawn, execFileSync } = require('child_process'),
  { pathToFileURL } = require('url'),
  HERE = __dirname,
  ROOT = path.resolve(HERE, '../..'),
  WORK = path.join(HERE, '.narrative-render')
const { chromium } = require(require.resolve('@playwright/test', { paths: [path.join(ROOT, 'frontend')] }))
;(async () => {
  const [, , sl, s = '1', KK = '4'] = process.argv,
    OUT = path.join(ROOT, `frontend/public/assets/course-videos/narrative/videos/${sl}-narrativo.mp4`),
    D = JSON.parse(fs.readFileSync(path.join(WORK, 'timelines', `${sl}.json`))),
    K = +KK,
    N = Math.round(D.dur * 30),
    T = Date.now()
  const b = await chromium.launch({
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    }),
    dir = path.join(WORK, 'frames', sl)
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
  await Promise.all(
    [...Array(K).keys()].map(async (w) => {
      const p = await b.newPage()
      p.on('pageerror', (e) => console.log('ERR', e.message))
      await p.goto(pathToFileURL(path.join(HERE, 'stage/stage.html')).href + '?s=' + s)
      await p.evaluate((d) => ready(d), D)
      for (let i = Math.floor((N * w) / K); i < Math.floor((N * (w + 1)) / K); i++) {
        const d = await p.evaluate(async (t) => {
          await cuadro(t)
          return cv.toDataURL('image/jpeg', 0.93)
        }, i / 30)
        fs.writeFileSync(`${dir}/${String(i).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'))
      }
    }),
  )
  await b.close()
  const sc = (Date.now() - T) / 1000
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-framerate',
    '30',
    '-i',
    `${dir}/%05d.jpg`,
    '-i',
    path.join(WORK, 'sound', `${sl}.wav`),
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-tune',
    'animation',
    '-crf',
    '26',
    '-pix_fmt',
    'yuv420p',
    '-vf',
    'scale=out_color_matrix=bt709:out_range=tv',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-g',
    '60',
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    '-movflags',
    '+faststart',
    '-shortest',
    OUT,
  ])
  fs.rmSync(dir, { recursive: true })
  console.log(sl, N, 'cuadros', sc.toFixed(0) + 's', (fs.statSync(OUT).size / 1e6).toFixed(1) + 'MB')
})()
