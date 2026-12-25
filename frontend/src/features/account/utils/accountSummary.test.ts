import { describe, expect, it } from 'vitest'
import { formatBirthDate, getPasswordRules } from './accountSummary'

describe('accountSummary', () => {
  it('marca las reglas de contraseña que se cumplen', () => {
    expect(getPasswordRules('abc').passed).toBe(1)
    expect(getPasswordRules('Segura-2026!').passed).toBe(5)
  })

  it('muestra la fecha de nacimiento sin cambiar el día', () => {
    expect(formatBirthDate('2003-05-04')).toBe('04/05/2003')
    expect(formatBirthDate(null)).toBe('')
  })
})
