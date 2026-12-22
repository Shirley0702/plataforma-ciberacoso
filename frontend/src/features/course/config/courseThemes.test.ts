import { describe, expect, it } from 'vitest'
import { COURSE_THEME_BY_SLUG, getCourseMarkClass, getCourseThemeClass } from './courseThemes'

describe('identidad visual de las rutas', () => {
  it('asigna un tema distinto a cada uno de los cinco tipos de curso', () => {
    const expectedThemes = {
      'acoso-vertical': 'course-theme-authority',
      'acoso-horizontal': 'course-theme-peers',
      'acoso-tecnologico': 'course-theme-digital',
      'acoso-vulnerabilidad': 'course-theme-diversity',
      'fundamentos-preventivos': 'course-theme-prevention',
    }
    const themeClasses = Object.values(COURSE_THEME_BY_SLUG)
    expect(themeClasses).toHaveLength(5)
    expect(new Set(themeClasses).size).toBe(5)
    for (const [slug, themeClass] of Object.entries(expectedThemes)) {
      expect(getCourseThemeClass(slug)).toBe(themeClass)
    }
  })

  it('da la marca de color del curso sin activar el tema de toda la página', () => {
    expect(getCourseMarkClass('acoso-vulnerabilidad')).toBe('course-mark-diversity')
    expect(getCourseMarkClass('otro-curso')).toBe('')
    expect(getCourseMarkClass()).toBe('')
  })
})
