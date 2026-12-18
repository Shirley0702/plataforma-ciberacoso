import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const applicationStyles = readFileSync(
  resolve(process.cwd(), 'src/shared/styles/application.css'),
  'utf8',
)

describe('escala tipográfica global', () => {
  it('define una sola escala para las pantallas y la reutiliza en el curso', () => {
    expect(applicationStyles).toContain('--type-page-title: 1.375rem;')
    expect(applicationStyles).toContain('--type-section-title: 1.125rem;')
    expect(applicationStyles).toContain('--type-body: .875rem;')
    expect(applicationStyles).toContain('--type-small: .75rem;')
    expect(applicationStyles).toContain('--type-lead: var(--type-body);')
    expect(applicationStyles).toContain('--type-label: var(--type-small);')
    expect(applicationStyles).toContain('--type-button: var(--type-body);')
    expect(applicationStyles).toContain('h1 { font-size: var(--type-page-title);')
    expect(applicationStyles).toContain('.btn { border-radius: 12px; font-size: var(--type-button);')
    expect(applicationStyles).toContain('--course-type-page-title: var(--type-page-title);')
    expect(applicationStyles).toContain('--course-type-body: var(--type-body);')
    expect(applicationStyles).toContain('--course-type-meta: var(--type-body);')
    expect(applicationStyles).toContain('--course-type-label: var(--type-small);')
    expect(applicationStyles).toContain('.learning-activity { width: 100%;')
  })

  it('evita tamaños fluidos que rompan la consistencia entre páginas', () => {
    expect(applicationStyles).not.toMatch(/font-size:\s*clamp\(/)
  })

  it('adapta las cuadrículas al ancho real de cada actividad', () => {
    expect(applicationStyles).toContain('container: course-activity / inline-size;')
    expect(applicationStyles).toContain('@container course-activity (max-width: 820px)')
    expect(applicationStyles).toContain('@container course-activity (max-width: 560px)')
  })

  it('acopla el progreso al lado derecho sin recortar los textos', () => {
    expect(applicationStyles).toContain('--course-progress-dock-width: 288px;')
    expect(applicationStyles).toContain('.course-focus .main-content { margin-right: var(--course-progress-dock-width); margin-left: 78px; }')
    expect(applicationStyles).toContain('.course-focus.course-navigation-active .main-content { margin-right: 0; margin-left: 268px; }')
    expect(applicationStyles).toContain('.course-focus.course-navigation-active .course-progress-panel { visibility: hidden;')
    expect(applicationStyles).toContain('.course-progress-panel { position: fixed; inset: 0 0 0 auto;')
    expect(applicationStyles).toContain('.course-progress-panel-header { position: sticky; top: 0;')
    expect(applicationStyles).toContain('.course-progress-current strong { color: var(--color-text-main);')
    expect(applicationStyles).toContain('.module-item-copy strong { color: inherit; font-size: var(--course-type-body);')
  })
})
