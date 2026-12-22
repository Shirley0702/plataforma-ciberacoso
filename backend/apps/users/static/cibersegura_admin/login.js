/* CS-74 Acceso de administración «Cristal». El formulario funciona sin este archivo;
   aquí se añaden la validación en vivo, el mazo de tarjetas y el fondo de luz. */
(() => {
  'use strict'

  const root = document.documentElement
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const darkScheme = matchMedia('(prefers-color-scheme: dark)')
  const isDark = () => root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && darkScheme.matches)

  // --- Formulario ---
  const form = document.getElementById('login-form')
  const username = document.getElementById('id_username')
  const password = document.getElementById('id_password')
  const reveal = document.querySelector('.reveal')
  const capsLock = document.getElementById('caps-lock')
  const submitText = document.querySelector('.submit-text')
  const messages = new Map([
    [username, 'Escribe tu nombre de usuario.'],
    [password, 'Escribe tu contraseña.'],
  ])

  const setError = (input, message) => {
    document.getElementById(input.getAttribute('aria-describedby').split(' ')[0]).textContent = message
    if (message) input.setAttribute('aria-invalid', 'true')
    else input.removeAttribute('aria-invalid')
  }
  const validate = (input) => {
    const value = input === password ? input.value : input.value.trim()
    setError(input, value ? '' : messages.get(input))
    return Boolean(value)
  }
  const markReady = () => username.parentElement.classList.toggle('is-ready', Boolean(username.value.trim()))
  const setSubmitting = (submitting) => {
    form.classList.toggle('is-submitting', submitting)
    submitText.textContent = submitting ? 'Verificando…' : 'Entrar al panel'
  }

  form.noValidate = true
  username.addEventListener('input', () => { setError(username, ''); markReady() })
  password.addEventListener('input', () => setError(password, ''))
  password.addEventListener('keyup', (event) => {
    const active = event.getModifierState && event.getModifierState('CapsLock')
    capsLock.textContent = active ? 'Bloq Mayús está activado' : ''
  })
  password.addEventListener('blur', () => { capsLock.textContent = '' })

  reveal.hidden = false
  reveal.addEventListener('click', () => {
    const show = password.type === 'password'
    password.type = show ? 'text' : 'password'
    reveal.setAttribute('aria-pressed', String(show))
    reveal.querySelector('use').setAttribute('href', show ? '#i-eye-off' : '#i-eye')
  })

  form.addEventListener('submit', (event) => {
    if (form.classList.contains('is-submitting')) { event.preventDefault(); return }
    const invalid = [username, password].filter((input) => !validate(input))
    if (invalid.length) {
      event.preventDefault()
      invalid[0].focus()
      return
    }
    password.type = 'password'
    setSubmitting(true)
  })
  // Al volver con el botón «Atrás» el navegador puede restaurar la página a medio enviar.
  addEventListener('pageshow', () => { setSubmitting(false); markReady() })

  // --- Mazo de tarjetas ---
  const STEP = 3200
  const cards = [...document.querySelectorAll('.card')]
  const dots = [...document.querySelectorAll('.dots i')]
  let front = 0

  const layout = (leaving) => {
    cards.forEach((card, index) => {
      const position = (index - front + cards.length) % cards.length
      card.classList.toggle('is-front', position === 0)
      card.classList.toggle('is-leaving', card === leaving)
      card.classList.toggle('is-hidden', position > 3)
      card.style.setProperty('--o', Math.min(position, 4))
    })
    dots.forEach((dot, index) => dot.classList.toggle('is-on', index === front))
  }
  const nextCard = () => {
    const leaving = cards[front]
    front = (front + 1) % cards.length
    layout(leaving)
    setTimeout(() => {
      // Vuelve al fondo de la pila sin que se vea el recorrido.
      leaving.classList.add('is-parked')
      leaving.classList.remove('is-leaving')
      void leaving.offsetWidth
      leaving.classList.remove('is-parked')
    }, 760)
  }

  const radar = document.querySelector('.radar-shape')
  const waves = [...document.querySelectorAll('.waves path')]
  const drawCharts = (time) => {
    if (cards[2].classList.contains('is-front')) {
      radar.setAttribute('points', [0, 1, 2, 3, 4].map((index) => {
        const angle = -Math.PI / 2 + (index * Math.PI * 2) / 5
        const radius = 58 * (.62 + .3 * Math.sin(time * 1.1 + index * 1.9))
        return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`
      }).join(' '))
    }
    if (time === 0 || cards[3].classList.contains('is-front')) {
      waves.forEach((path, index) => {
        let d = ''
        for (let x = 0; x <= 320; x += 8) {
          d += `${x ? 'L' : 'M'}${x} ${(38 + 22 * Math.sin(x * .026 + time * .9) * Math.cos(index * .38 + x * .009)).toFixed(1)}`
        }
        path.setAttribute('d', d)
      })
    }
  }

  // --- Fondo de luz: lo dibuja silk.js. Sin WebGL queda el degradado del CSS. ---
  const canvas = document.querySelector('.silk')
  const drawSilk = window.createSilk(canvas, isDark) || (() => {})
  canvas.addEventListener('webglcontextlost', () => { canvas.style.visibility = 'hidden' })

  // --- Reloj único: se detiene con el botón, con «reducir movimiento» o al ocultar la pestaña. ---
  const pause = document.querySelector('.pause')
  let paused = false
  let frame = 0
  let elapsed = 0
  let lastTick = 0
  let cardClock = 0
  let averageDelta = 0
  let silkMoves = true

  const draw = () => { if (silkMoves) drawSilk(elapsed); drawCharts(elapsed) }
  const tick = (now) => {
    frame = requestAnimationFrame(tick)
    if (now - lastTick < 30) return
    const delta = now - lastTick
    lastTick = now
    elapsed += Math.min(delta, 100) / 1000
    cardClock += delta
    // En equipos lentos el fondo se queda quieto para que escribir siga siendo fluido.
    averageDelta = averageDelta ? averageDelta * .95 + Math.min(delta, 400) * .05 : 33
    if (averageDelta > 90) silkMoves = false
    if (cardClock >= STEP) { cardClock = 0; nextCard() }
    draw()
  }
  const syncMotion = () => {
    cancelAnimationFrame(frame)
    frame = 0
    pause.hidden = reducedMotion.matches
    root.classList.toggle('is-paused', paused)
    pause.setAttribute('aria-label', paused ? 'Reanudar animación' : 'Pausar animación')
    if (paused || reducedMotion.matches || document.hidden) { draw(); return }
    lastTick = performance.now()
    frame = requestAnimationFrame(tick)
  }

  root.style.setProperty('--step', `${STEP}ms`)
  document.querySelector('.deck').classList.add('is-live')
  layout()
  draw()
  pause.addEventListener('click', () => { paused = !paused; syncMotion() })
  document.addEventListener('visibilitychange', syncMotion)
  reducedMotion.addEventListener('change', syncMotion)
  darkScheme.addEventListener('change', () => { drawSilk(elapsed) })
  addEventListener('resize', () => { if (!frame || !silkMoves) drawSilk(elapsed) })
  syncMotion()
})()
