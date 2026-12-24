export interface ProfileForm {
  full_name: string
  birth_date: string
  university: string
  academic_program: string
  bio: string
}

const PROFILE_FIELDS: { field: keyof ProfileForm; label: string }[] = [
  { field: 'full_name', label: 'nombre' },
  { field: 'birth_date', label: 'fecha de nacimiento' },
  { field: 'university', label: 'universidad' },
  { field: 'academic_program', label: 'carrera' },
]

/** Porcentaje del perfil con datos y lo que falta. La foto cuenta como un campo; «Acerca de mí» es opcional. */
export function getProfileCompletion(profile: ProfileForm, hasPhoto: boolean) {
  const missing = PROFILE_FIELDS
    .filter(({ field }) => !profile[field].trim())
    .map(({ label }) => label)
  if (!hasPhoto) missing.push('foto')
  const total = PROFILE_FIELDS.length + 1
  return {
    percentage: Math.round(((total - missing.length) / total) * 100),
    missing,
  }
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
