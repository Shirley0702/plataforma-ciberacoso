import { describe, expect, it } from 'vitest'
import type { CourseUnit } from '../types'
import { courseProgress } from './courseProgress'

const unit = (completed: boolean[], certified = false) => ({
  lessons: completed.map((done) => ({ completed: done })),
  certificate: certified ? {} : null,
}) as unknown as CourseUnit

describe('avance del curso', () => {
  it('no llega al 100 % mientras falte la evaluación final', () => {
    expect(courseProgress(unit([true, true, true]))).toEqual({ completed: 3, total: 4, percentage: 75 })
  })

  it('llega al 100 % con el certificado', () => {
    expect(courseProgress(unit([true, true, true], true)).percentage).toBe(100)
  })

  it('sin curso todavía, el avance es cero', () => {
    expect(courseProgress(undefined).percentage).toBe(0)
  })
})
