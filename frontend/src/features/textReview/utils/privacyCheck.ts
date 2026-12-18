export type PersonalDataKind = 'correo' | 'teléfono' | 'usuario'

const PATTERNS: { kind: PersonalDataKind; pattern: RegExp }[] = [
  { kind: 'correo', pattern: /[^\s@]+@[^\s@]+\.[^\s@]+/ },
  { kind: 'teléfono', pattern: /\+?\d(?:[\s-]?\d){6,}/ },
  { kind: 'usuario', pattern: /(?:^|\s)@[\w.]{2,}/ },
]

/** Datos que parecen identificar a alguien. El aviso es orientativo y no bloquea el envío. */
export function findPersonalData(text: string): PersonalDataKind[] {
  return PATTERNS.filter(({ pattern }) => pattern.test(text)).map(({ kind }) => kind)
}
