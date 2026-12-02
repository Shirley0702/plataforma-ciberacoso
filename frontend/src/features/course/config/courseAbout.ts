const COURSE_SKILLS: Record<string, string[]> = {
  'acoso-vertical': [
    'Distinguir retroalimentación de presión',
    'Registrar hechos con privacidad',
    'Consultar canales de apoyo',
    'Tomar decisiones con acompañamiento',
  ],
  'acoso-horizontal': [
    'Reconocer presión grupal repetida',
    'Poner límites con seguridad',
    'Acompañar sin investigar',
    'Proteger la privacidad de otras personas',
  ],
  'acoso-tecnologico': [
    'Aplicar consentimiento digital',
    'Controlar el alcance de una publicación',
    'Recuperar cuentas comprometidas',
    'Conservar evidencia sin difundirla',
  ],
  'acoso-vulnerabilidad': [
    'Reconocer barreras de participación',
    'Evitar suposiciones sobre identidades',
    'Intervenir sin quitar protagonismo',
    'Reparar acceso, crédito y oportunidades',
  ],
  'fundamentos-preventivos': [
    'Detectar mensajes engañosos',
    'Verificar por canales oficiales',
    'Proteger cuentas y accesos',
    'Crear una rutina digital sostenible',
  ],
}

const DEFAULT_SKILLS = [
  'Reconocer señales',
  'Comparar alternativas',
  'Practicar respuestas seguras',
  'Ordenar un plan de acción',
]

export function getCourseSkills(slug: string): string[] {
  return COURSE_SKILLS[slug] ?? DEFAULT_SKILLS
}
