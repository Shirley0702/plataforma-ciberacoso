import type { CourseSummary } from '../../shared/types/courseSummary'

export interface TextReviewResult {
  result_id: number
  possible_signals: boolean
  attention_level: 'low' | 'moderate' | 'high'
  title: string
  guidance: string
  contexts_considered: string[]
  recommendations: string[]
  recommended_unit: (CourseSummary & { id: number }) | null
  created_at: string
  privacy_notice: string
}

