import { useEffect, useRef, useState } from 'react'
import type { InteractionConfig, InteractionResponse } from '../../types'

interface VideoExperienceProps {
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
        >
          {config.captions_url && (
            <track kind="captions" src={config.captions_url} srcLang="es-EC" label="Español" />
          )}
        </video>
      </div>
      {/* El botón «Siguiente» ya dice qué falta; aquí solo se anuncia a lectores de pantalla. */}
      <p className="visually-hidden" role="status">
        {saving ? 'Guardando avance…' : completed ? 'Visto · ya puedes seguir' : 'Mira hasta el final para seguir'}
      </p>
      {config.source_country && (
        <p className="video-credit">{`${config.source_label ?? 'Contenido educativo'} · ${config.source_country}.`}</p>
      )}
      {trackingError && <p className="video-tracking-error" role="alert">{trackingError}</p>}
      {feedback && <div className="activity-feedback" role="status">{feedback}</div>}
    </div>
  )
}
