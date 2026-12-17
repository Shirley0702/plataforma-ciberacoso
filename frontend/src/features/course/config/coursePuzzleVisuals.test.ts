import { describe, expect, it } from 'vitest'
import { getCoursePuzzleVisual } from './coursePuzzleVisuals'

describe('recursos visuales de los puzzles', () => {
  it('asigna un atlas ilustrado diferente a cada actividad de los dos módulos', () => {
    const kinds = [
      'guided',
      'decision',
      'matching',
      'practice',
      'classification',
      'toolkit',
      'completion',
      'safety_plan',
    ] as const
    const sources = kinds.map((kind) => getCoursePuzzleVisual('acoso-vertical', kind).src)

    expect(new Set(sources)).toHaveLength(8)
    expect(sources).toEqual(expect.arrayContaining([
      '/assets/course-videos/narrative/atlases/autoridad-limites-narrativo/act-01.png',
      '/assets/course-videos/narrative/atlases/autoridad-apoyo-narrativo/act-04.png',
    ]))
    expect(sources.every((source) => /\/act-0[1-4]\.png$/.test(source))).toBe(true)
  })

  it('mantiene atlas propios para las cinco rutas personalizadas', () => {
    const slugs = [
      'acoso-vertical',
      'acoso-horizontal',
      'acoso-tecnologico',
      'acoso-vulnerabilidad',
      'fundamentos-preventivos',
    ]
    const sources = slugs.flatMap((slug) => [
      getCoursePuzzleVisual(slug, 'guided').src,
      getCoursePuzzleVisual(slug, 'classification').src,
    ])

    expect(new Set(sources)).toHaveLength(10)
  })

  it('muestra en cada módulo la pista de su propio video', () => {
    const moduleOneCues = (['guided', 'decision', 'matching', 'practice'] as const)
      .map((kind) => getCoursePuzzleVisual('acoso-tecnologico', kind).videoCue)
    const moduleTwoCues = (['classification', 'toolkit', 'completion', 'safety_plan'] as const)
      .map((kind) => getCoursePuzzleVisual('acoso-tecnologico', kind).videoCue)

    expect(moduleOneCues.every((cue) => cue.includes('permiso claro'))).toBe(true)
    expect(moduleTwoCues.every((cue) => cue.includes('protege el correo'))).toBe(true)
  })
})
