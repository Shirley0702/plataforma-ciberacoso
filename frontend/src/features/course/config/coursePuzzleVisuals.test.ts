import { describe, expect, it } from 'vitest'
import { getCoursePuzzleVisual } from './coursePuzzleVisuals'

describe('recursos visuales de los puzzles', () => {
  it('asigna imágenes diferentes a las cuatro mecánicas de cada módulo', () => {
    const firstModuleSources = [
      getCoursePuzzleVisual('acoso-vertical', 'guided').src,
      getCoursePuzzleVisual('acoso-vertical', 'decision').src,
      getCoursePuzzleVisual('acoso-vertical', 'matching').src,
      getCoursePuzzleVisual('acoso-vertical', 'practice').src,
    ]
    const secondModuleSources = [
      getCoursePuzzleVisual('acoso-vertical', 'classification').src,
      getCoursePuzzleVisual('acoso-vertical', 'toolkit').src,
      getCoursePuzzleVisual('acoso-vertical', 'completion').src,
      getCoursePuzzleVisual('acoso-vertical', 'safety_plan').src,
    ]

    expect(new Set(firstModuleSources)).toHaveLength(4)
    expect(new Set(secondModuleSources)).toHaveLength(4)
    expect([...firstModuleSources, ...secondModuleSources]).toEqual(expect.arrayContaining([
      '/assets/course-puzzles/authority-v3.jpg',
      '/assets/course-puzzles/authority/sequence-v2.jpg',
    ]))
    expect([...firstModuleSources, ...secondModuleSources].every((source) => /-v\d+\.jpg$/.test(source))).toBe(true)
  })

  it('muestra la pista del video que corresponde a cada bloque de actividades', () => {
    const conceptCue = getCoursePuzzleVisual('acoso-tecnologico', 'decision').videoCue
    const responseCue = getCoursePuzzleVisual('acoso-tecnologico', 'matching').videoCue

    expect(conceptCue).toContain('permiso claro')
    expect(responseCue).toContain('protege el correo')
    expect(conceptCue).not.toBe(responseCue)
  })
})
