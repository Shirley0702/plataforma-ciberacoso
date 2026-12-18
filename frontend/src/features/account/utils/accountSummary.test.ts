import { describe, expect, it } from 'vitest'
import { getPasswordRules, getProfileCompletion } from './accountSummary'

describe('accountSummary', () => {
  it('calcula el porcentaje del perfil y lo que falta', () => {
    const result = getProfileCompletion({
      full_name: 'Ana Pérez',
      birth_date: '2005-03-14',
      university: ' ',
      academic_program: '',
      bio: 'Hola',
    }, false)
    expect(result.percentage).toBe(50)
    expect(result.missing).toEqual(['universidad', 'carrera', 'foto'])
  })

  it('marca las reglas de contraseña que se cumplen', () => {
    expect(getPasswordRules('abc').passed).toBe(1)
    expect(getPasswordRules('Segura-2026!').passed).toBe(5)
  })
})
