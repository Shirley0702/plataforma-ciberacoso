export type InteractionType =
  | 'video'
  | 'guided'
  | 'decision'
  | 'matching'
  | 'practice'
  | 'classification'
  | 'toolkit'
  | 'completion'
  | 'safety_plan'

export interface InteractionCard {
  id: string
  title: string
  prompt: string
  body: string
  options: InteractionOption[]
}

export interface InteractionOption {
  id: string
  label: string
  feedback: string
  recommended?: boolean
  follow_up_prompt?: string
  follow_up_options?: InteractionOption[]
  principle?: string
}

export interface ApplicationPuzzleSlot {
  id: string
  label: string
  prompt: string
  options: InteractionOption[]
}

export interface InteractionItem {
  id: string
  label: string
  detail: string
  visual?: string
  category?: string
  recommended?: boolean
}

export interface InteractionCategory {
  id: string
  label: string
  description: string
}

export interface InteractionConfig {
  cards?: InteractionCard[]
  options?: InteractionOption[]
  application_slots?: ApplicationPuzzleSlot[]
  items?: InteractionItem[]
  categories?: InteractionCategory[]
  completion_message?: string
  completion_feedback?: string
  privacy_note?: string
  video_url?: string
  poster_url?: string
  captions_url?: string
  video_title?: string
  source_label?: string
  source_country?: string
}

export interface InteractionResponse {
  selected_items?: string[]
  chosen_option?: string
  matches?: Record<string, string>
  classifications?: Record<string, string>
  watched?: boolean
}

export interface LearningItem {
  id: number
  title: string
  summary: string
  content: string
  interaction_type: InteractionType
  duration_minutes: number
  interaction_prompt: string
  interaction_config: InteractionConfig
  interaction_response: InteractionResponse
  completed: boolean
}

export interface ModuleQuizQuestion {
  id: number
  text: string
  options: { id: number; label: string }[]
}

export interface QuizResult {
  id?: number
  score_percentage: number
  passed: boolean
  /** Aciertos por módulo; vacío en intentos anteriores a este dato. */
  module_scores?: { module: number; correct: number; total: number }[]
  attempts_left?: number | null
  retry_at?: string | null
  certificate?: CertificateData | null
}

export interface CertificateData {
  verification_code: string
  download_url: string
  issued_at?: string
}

export interface CourseUnit {
  id: number
  title: string
  slug: string
  description: string
  order: number
  priority: number
  duration_minutes: number
  lessons: LearningItem[]
  quiz_unlocked: boolean
  quiz_questions: ModuleQuizQuestion[]
  latest_quiz: QuizResult | null
  certificate: CertificateData | null
}
