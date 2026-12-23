export interface User {
  username: string
  email: string
  full_name: string
  birth_date: string | null
  age: number | null
  university: string
  academic_program: string
  bio: string
  avatar_url: string
  /** Ya respondió la evaluación: hasta entonces no se le muestran cursos. */
  has_diagnostic: boolean
}
