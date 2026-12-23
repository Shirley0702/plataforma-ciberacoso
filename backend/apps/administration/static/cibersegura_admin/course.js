/* CS-76 Editor de cursos: convierte el formulario largo en una lista de actividades
   y muestra una a la vez. Al guardar se envían todas, como en el formulario original. */
addEventListener('DOMContentLoaded', () => {
  'use strict'

  const form = document.querySelector('.course-editor #content-main > form')
  const group = form?.querySelector('.inline-group')
  const details = form?.querySelector('fieldset.module')
  if (!group || !details) return

  const STORAGE_KEY = `course-pane:${location.pathname}`
  const lessons = () => [...group.querySelectorAll('.inline-related:not(.empty-form)')]
  const field = (lesson, name) => lesson.querySelector(`[name$="-${name}"]`)
  const read = (lesson, name) => {
    const input = field(lesson, name)
    if (!input) return ''
    return input.tagName === 'SELECT' ? input.selectedOptions[0]?.textContent ?? '' : input.value
  }
  const hasErrors = (pane) => Boolean(pane.querySelector('.errorlist'))

  const layout = document.createElement('div')
  layout.className = 'course-layout'
  const nav = document.createElement('nav')
  nav.className = 'panel-card lesson-nav'
  nav.setAttribute('aria-label', 'Partes del curso')
  const content = document.createElement('div')
  details.before(layout)
  content.append(details, group, form.querySelector('.submit-row'))
  layout.append(nav, content)

  let shown = details

  const makeButton = (pane, icon, title, note) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.innerHTML = `<span class="tile"><svg class="icon" aria-hidden="true"><use href="#i-${icon}"/></svg></span><span><span></span><small></small></span>`
    button.querySelector('span > span').textContent = title
    button.querySelector('small').textContent = note
    if (pane === shown) button.setAttribute('aria-current', 'true')
    button.classList.toggle('has-errors', hasErrors(pane))
    button.classList.toggle('is-removed', Boolean(field(pane, 'DELETE')?.checked))
    button.addEventListener('click', () => show(pane))
    return button
  }

  const renderNav = () => {
    const items = [makeButton(details, 'settings', 'Datos del curso', hasErrors(details) ? 'Revisa los campos marcados' : 'Título, descripción y orden')]
    let list = document.createElement('div')
    let moduleNumber = 0
    items.push(list)
    lessons().forEach((lesson, index) => {
      const isVideo = field(lesson, 'interaction_type')?.value === 'video'
      if (isVideo || !moduleNumber) {
        moduleNumber += 1
        const heading = document.createElement('h2')
        heading.textContent = `Módulo ${moduleNumber}`
        list.append(heading)
      }
      const note = hasErrors(lesson) ? 'Revisa los campos marcados' : `${read(lesson, 'interaction_type')} · ${read(lesson, 'duration_minutes')} min`
      list.append(makeButton(lesson, isVideo ? 'video' : 'piece', read(lesson, 'title') || 'Actividad nueva', note))
      lesson.querySelector('h3 > b').textContent = `Actividad ${index + 1} de ${lessons().length}`
    })
    const add = group.querySelector('.add-row a')
    if (add) {
      const button = makeButton(document.createElement('div'), 'piece', 'Añadir actividad', '')
      button.classList.add('add-lesson')
      button.addEventListener('click', () => add.click())
      items.push(button)
    }
    const { scrollTop } = nav
    nav.replaceChildren(...items)
    nav.scrollTop = scrollTop
  }

  const show = (pane) => {
    if (pane !== details && !group.contains(pane)) return
    const changed = pane !== shown
    shown = pane
    for (const item of [details, ...lessons()]) {
      item.hidden = item !== pane
      item.classList.add('course-pane')
      item.classList.toggle('is-new', changed && item === pane)
    }
    renderNav()
    sessionStorage.setItem(STORAGE_KEY, pane === details ? '' : field(pane, 'id')?.value ?? '')
  }
  // Con un id vacío («Datos del curso») debe ser undefined para que siga la cadena de ??.
  const byId = (id) => (id ? lessons().find((lesson) => field(lesson, 'id')?.value === id) : undefined)

  form.addEventListener('input', renderNav)
  form.addEventListener('change', renderNav)
  document.addEventListener('formset:added', (event) => {
    const orders = lessons().filter((lesson) => lesson !== event.target).map((lesson) => Number(read(lesson, 'order')) || 0)
    field(event.target, 'order').value = Math.max(0, ...orders) + 1
    show(event.target)
    field(event.target, 'title').focus()
  })
  document.addEventListener('formset:removed', () => show(group.contains(shown) ? shown : details))

  const requested = location.hash.match(/^#actividad-(\d+)$/)?.[1]
  const first = [details, ...lessons()].find(hasErrors)
    ?? byId(requested)
    ?? byId(sessionStorage.getItem(STORAGE_KEY))
    ?? details
  show(first)
  first.classList.remove('is-new')
  // inlines.js crea el enlace para añadir después de cargar la página.
  addEventListener('load', renderNav)
})
