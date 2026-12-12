import { useEffect, useRef, useState } from 'react'
import type { InteractionConfig, InteractionResponse } from '../../types'
import { PuzzleIcon } from '../PuzzleIcon'

interface VideoExperienceProps {
  viewingPrompt: string
  config: InteractionConfig
  completed: boolean
  feedback?: string
  saving: boolean
  onCompletion: (
    completed: boolean,
    responseOverride?: InteractionResponse,
  ) => Promise<void>
}

export function VideoExperience({
  viewingPrompt,
  config,
  completed,
  feedback,
  saving,
  onCompletion,
}: VideoExperienceProps) {
  const completionRequested = useRef(false)
  const completionHandler = useRef(onCompletion)
  const [trackingError, setTrackingError] = useState('')

  useEffect(() => {
    completionHandler.current = onCompletion
  }, [onCompletion])

  const completeNativeVideo = () => {
    if (completed || completionRequested.current) return
    completionRequested.current = true
    void completionHandler.current(true, { watched: true })
      .finally(() => {
        completionRequested.current = false
      })
  }

  return (
    <div className="video-experience">
      <div className="video-learning-callout">
        <span aria-hidden="true">▶</span>
        <p>{viewingPrompt}</p>
      </div>
      <div className="video-frame">
        <video
          src={config.video_url ?? ''}
          title={config.video_title ?? 'Video educativo'}
          poster={config.poster_url}
          controls
          playsInline
          preload="metadata"
          onEnded={completeNativeVideo}
          onError={() => setTrackingError('No se pudo cargar el video. Comprueba tu conexión e inténtalo nuevamente.')}
        />
      </div>
      <div className="video-meta">
        <p>
          {config.source_country
            ? `${config.source_label ?? 'Contenido educativo'} · ${config.source_country}. Se marcará como visto al llegar al final.`
            : 'El video se marcará como visto automáticamente al llegar al final.'}
        </p>
      </div>
      <div
        className={`video-completion-card ${completed ? 'completed' : ''}`}
        role="status"
        aria-label={completed ? 'Video visto hasta el final' : 'Falta ver el video hasta el final'}
      >
        <span className="video-task-pill done">
          <PuzzleIcon name="check" size={18} />
          <small>Hecho:</small>
          <strong>Ver</strong>
        </span>
        <span className={`video-task-pill requirement ${completed ? 'done' : ''}`}>
          {completed && <PuzzleIcon name="check" size={18} />}
          <small>{completed ? 'Hecho:' : 'Por hacer:'}</small>
          <strong>{saving ? 'Guardando avance…' : completed ? 'Visto hasta el final' : 'Ver hasta el final'}</strong>
        </span>
      </div>
      {trackingError && <p className="video-tracking-error" role="alert">{trackingError}</p>}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
    </div>
  )
}
