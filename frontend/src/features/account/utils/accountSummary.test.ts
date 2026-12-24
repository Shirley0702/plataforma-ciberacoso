import { describe, expect, it } from 'vitest'
import { getPasswordRules } from './accountSummary'

describe('accountSummary', () => {
  it('marca las reglas de contraseña que se cumplen', () => {
    expect(getPasswordRules('abc').passed).toBe(1)
    expect(getPasswordRules('Segura-2026!').passed).toBe(5)
  })
})
