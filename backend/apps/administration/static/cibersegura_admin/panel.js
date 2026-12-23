/* CS-76 Panel de administración. Todo funciona sin este archivo; aquí se añaden el
   movimiento, el menú del móvil, el resumen lateral y el aviso de cambios sin guardar. */
(() => {
  'use strict'

  const root = document.documentElement
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const darkScheme = matchMedia('(prefers-color-scheme: dark)')
  const isDark = () => root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && darkScheme.matches)

  // --- Menú del móvil y desplegables ---
  const menuToggle = document.querySelector('.menu-toggle')
  document.querySelector('.sidebar')?.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menuToggle?.getAttribute('aria-expanded') !== 'true') return
    menuToggle.click()
    menuToggle.focus()
  })
  menuToggle?.addEventListener('click', () => {
    const open = document.querySelector('.sidebar').classList.toggle('is-menu-open')
    menuToggle.setAttribute('aria-expanded', String(open))
  })
  const dropdowns = [...document.querySelectorAll('.dropdown')]
  document.addEventListener('click', (event) => {
    dropdowns.forEach((dropdown) => { if (!dropdown.contains(event.target)) dropdown.open = false })
  })
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    dropdowns.filter((dropdown) => dropdown.open).forEach((dropdown) => {
      dropdown.open = false
      dropdown.querySelector('summary').focus()
    })
  })

  // --- Nombre accesible de los campos que están dentro de tablas ---
  const labelTableFields = (scope) => scope.querySelectorAll('td :is(input:not([type="hidden"]), select, textarea)').forEach((input) => {
    if (input.labels?.length || input.hasAttribute('aria-label')) return
    const row = input.closest('tr')
    const heading = input.closest('table').tHead?.rows[0]?.cells[input.closest('td').cellIndex]
    const subject = row.querySelector('th a')?.textContent ?? `fila ${row.sectionRowIndex + 1}`
    input.setAttribute('aria-label', `${heading?.textContent.trim() || 'Campo'}, ${subject.trim()}`)
  })
  labelTableFields(document)
  document.addEventListener('formset:added', (event) => labelTableFields(event.target.parentElement))

  // --- Resumen lateral de participantes ---
  const summary = document.querySelector('.participant-summary')
  const people = [...document.querySelectorAll('[data-participant]')]
  const sideBySide = matchMedia('(min-width: 1241px)')
  const markShown = (person) => people.forEach((item) => item.closest('tr').classList.toggle('is-shown', item === person))
  if (summary && people.length) {
    const syncShown = () => markShown(sideBySide.matches ? people[0] : null)
    syncShown()
    sideBySide.addEventListener('change', syncShown)
    let lastRequest = 0
    people.forEach((person) => person.closest('tr').addEventListener('click', async (event) => {
      const newTab = event.ctrlKey || event.metaKey || event.shiftKey
      // En pantallas angostas no hay resumen: el nombre abre la ficha, como cualquier enlace.
      if (event.target.closest('input') || newTab || !sideBySide.matches) return
      event.preventDefault()
      const request = ++lastRequest
      try {
        const response = await fetch(person.dataset.participant, { headers: { 'X-Requested-With': 'fetch' } })
        if (!response.ok || response.redirected) throw new Error('summary')
        const html = await response.text()
        if (request !== lastRequest) return
        summary.innerHTML = html
        summary.classList.remove('is-new')
        void summary.offsetWidth
        summary.classList.add('is-new')
        markShown(person)
      } catch {
        location.href = person.closest('a').href
      }
    }))
  }

  // --- Cambios sin guardar ---
  const form = document.querySelector('.change-form #content-main > form')
  const status = form?.querySelector('.save-status')
  if (status && form.querySelector('.submit-row [type="submit"]')) {
    const cancel = form.querySelector('.closelink')
    let submitting = false
    const markDirty = () => {
      if (form.classList.contains('is-dirty')) return
      form.classList.add('is-dirty')
      status.textContent = 'Tienes cambios sin guardar'
      if (cancel) cancel.textContent = 'Descartar'
    }
    form.addEventListener('input', markDirty)
    form.addEventListener('change', markDirty)
    document.addEventListener('formset:added', markDirty)
    document.addEventListener('formset:removed', markDirty)
    cancel?.addEventListener('click', (event) => {
      if (!form.classList.contains('is-dirty')) return
      event.preventDefault()
      submitting = true
      location.reload()
    })
    form.addEventListener('submit', () => { submitting = true })
    addEventListener('beforeunload', (event) => {
      if (form.classList.contains('is-dirty') && !submitting) event.preventDefault()
    })
  }

  // --- Cifras que cuentan hasta su valor ---
  const counters = [...document.querySelectorAll('[data-count]')]
  if (counters.length && !reducedMotion.matches) {
    const started = performance.now()
    const count = (now) => {
      const progress = Math.min(Math.max((now - started) / 1200, 0), 1)
      counters.forEach((item) => { item.textContent = Math.round(item.dataset.count * (1 - (1 - progress) ** 3)) })
      if (progress < 1) requestAnimationFrame(count)
    }
    requestAnimationFrame(count)
  }

  // --- Fondo de luz: se detiene con el botón, con «reducir movimiento» o al ocultar la pestaña. ---
  const canvas = document.querySelector('.silk')
  if (!canvas) return
  const drawSilk = window.createSilk(canvas, isDark) || (() => {})
  canvas.addEventListener('webglcontextlost', () => { canvas.style.visibility = 'hidden' })
  const toggle = document.querySelector('.motion-toggle')
  const STORAGE_KEY = 'panel-motion'
  let paused = localStorage.getItem(STORAGE_KEY) === 'paused'
  let frame = 0
  let elapsed = 0
  let lastTick = 0
  let averageDelta = 0
  let silkMoves = true

  const tick = (now) => {
    if (!silkMoves) { frame = 0; return }
    frame = requestAnimationFrame(tick)
    if (now - lastTick < 45) return
    const delta = now - lastTick
    lastTick = now
    elapsed += Math.min(delta, 100) / 1000
    // En equipos lentos el fondo se queda quieto para que el panel siga siendo fluido.
    averageDelta = averageDelta ? averageDelta * .95 + Math.min(delta, 400) * .05 : 50
    if (averageDelta > 110) silkMoves = false
    drawSilk(elapsed)
  }
  const syncMotion = () => {
    cancelAnimationFrame(frame)
    frame = 0
    root.classList.toggle('is-paused', paused)
    if (toggle) {
      toggle.hidden = reducedMotion.matches
      toggle.setAttribute('aria-label', paused ? 'Reanudar animación' : 'Pausar animación')
      toggle.querySelector('use').setAttribute('href', paused ? '#i-video' : '#i-pause')
    }
    drawSilk(elapsed)
    if (paused || reducedMotion.matches || document.hidden || !silkMoves) return
    lastTick = performance.now()
    frame = requestAnimationFrame(tick)
  }
  toggle?.addEventListener('click', () => {
    paused = !paused
    localStorage.setItem(STORAGE_KEY, paused ? 'paused' : 'playing')
    syncMotion()
  })
  document.addEventListener('visibilitychange', syncMotion)
  reducedMotion.addEventListener('change', syncMotion)
  const redraw = () => { if (!frame) drawSilk(elapsed) }
  darkScheme.addEventListener('change', redraw)
  addEventListener('resize', redraw)
  new MutationObserver(redraw).observe(root, { attributeFilter: ['data-theme'] })
  syncMotion()
})()
