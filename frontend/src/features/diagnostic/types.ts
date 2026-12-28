export interface DiagnosticOption {
  id: number
  label: string
}

export interface DiagnosticQuestion {
  id: number
  text: string
  options: DiagnosticOption[]
}

export type PreparationLevel = 'high' | 'medium' | 'initial'

export interface PreparationDimension {
  key: string
  label: string
  percentage: number
  level: PreparationLevel
  level_label: string
}

export interface Preparation {
  percentage: number
  level: PreparationLevel
  level_label: string
  dimensions: PreparationDimension[]
  recommendations: {
    key: string
    label: string
    text: string
    action: 'course' | 'guidance' | 'resources'
  }[]
}

export interface DiagnosticResult {
  id: number
  /** Las evaluaciones hechas con las preguntas anteriores no tienen nivel. */
  preparation: Preparation | null
}
