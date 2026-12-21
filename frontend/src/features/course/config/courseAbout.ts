export interface CourseSkill {
  label: string
  icon: string
}

const COURSE_SKILLS: Record<string, CourseSkill[]> = {
  'acoso-vertical': [
    { label: 'Distinguir retroalimentación de presión', icon: 'observe' },
    { label: 'Registrar hechos con privacidad', icon: 'document' },
    { label: 'Consultar canales de apoyo', icon: 'support' },
    { label: 'Tomar decisiones con acompañamiento', icon: 'compass' },
  ],
  'acoso-horizontal': [
    { label: 'Reconocer presión grupal repetida', icon: 'group' },
    { label: 'Poner límites con seguridad', icon: 'boundary' },
    { label: 'Acompañar sin investigar', icon: 'person' },
    { label: 'Proteger la privacidad de otras personas', icon: 'shield' },
  ],
  'acoso-tecnologico': [
    { label: 'Aplicar consentimiento digital', icon: 'key' },
    { label: 'Controlar el alcance de una publicación', icon: 'broadcast' },
    { label: 'Recuperar cuentas comprometidas', icon: 'sessions' },
    { label: 'Conservar evidencia sin difundirla', icon: 'document' },
  ],
  'acoso-vulnerabilidad': [
    { label: 'Reconocer barreras de participación', icon: 'observe' },
    { label: 'Evitar suposiciones sobre identidades', icon: 'balance' },
    { label: 'Intervenir sin quitar protagonismo', icon: 'person' },
    { label: 'Reparar acceso, crédito y oportunidades', icon: 'opportunity' },
  ],
  'fundamentos-preventivos': [
    { label: 'Detectar mensajes engañosos', icon: 'clue' },
    { label: 'Verificar por canales oficiales', icon: 'shield' },
    { label: 'Proteger cuentas y accesos', icon: 'key' },
    { label: 'Crear una rutina digital sostenible', icon: 'repeat' },
  ],
}

const DEFAULT_SKILLS: CourseSkill[] = [
  { label: 'Reconocer señales', icon: 'observe' },
  { label: 'Comparar alternativas', icon: 'balance' },
  { label: 'Practicar respuestas seguras', icon: 'reply' },
  { label: 'Ordenar un plan de acción', icon: 'route' },
]

export function getCourseSkills(slug: string): CourseSkill[] {
  return COURSE_SKILLS[slug] ?? DEFAULT_SKILLS
}
