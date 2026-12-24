export interface ProfileForm {
  full_name: string
  birth_date: string
  university: string
}

/** Mismas reglas que valida el servidor al cambiar la contraseña. */
export function getPasswordRules(password: string) {
  const rules = [
    { label: '10 caracteres o más', ok: password.length >= 10 },
    { label: 'Una mayúscula', ok: /[A-Z]/.test(password) },
    { label: 'Una minúscula', ok: /[a-z]/.test(password) },
    { label: 'Un número', ok: /\d/.test(password) },
    { label: 'Un símbolo (!?#…)', ok: /[^A-Za-z0-9]/.test(password) },
  ]
  return { rules, passed: rules.filter((rule) => rule.ok).length }
}
