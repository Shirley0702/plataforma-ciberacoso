import { useEffect, useMemo, useRef, useState } from 'react'
import type { InteractionConfig, InteractionResponse } from '../../types'
import {
  buildTrackedVideoUrl,
  loadYouTubePlayerApi,
  type YouTubePlayerInstance,
  YOUTUBE_VIDEO_ENDED,
} from '../../services/youtubePlayer'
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
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const completionRequested = useRef(false)
  const completionHandler = useRef(onCompletion)
  const [trackingError, setTrackingError] = useState('')
  const isYouTubeVideo = (config.video_url ?? '').includes('youtube')
  const trackedVideoUrl = useMemo(
    () => isYouTubeVideo
      ? buildTrackedVideoUrl(config.video_url ?? '')
      : (config.video_url ?? ''),
    [config.video_url, isYouTubeVideo],
  )

  useEffect(() => {
    completionHandler.current = onCompletion
  }, [onCompletion])

  useEffect(() => {
    if (!isYouTubeVideo || completed || !iframeRef.current) return
    let disposed = false
    let player: YouTubePlayerInstance | null = null

    void loadYouTubePlayerApi()
      .then((youtube) => {
        if (disposed || !iframeRef.current) return
        player = new youtube.Player(iframeRef.current, {
          events: {
            onStateChange: (event) => {
              if (event.data !== YOUTUBE_VIDEO_ENDED || completionRequested.current) return
              completionRequested.current = true
              void completionHandler.current(true, { watched: true })
                .finally(() => {
                  completionRequested.current = false
                })
            },
          },
        })
      })
      .catch(() => {
        if (!disposed) {
          setTrackingError('No se pudo activar el seguimiento automático. Recarga la página antes de continuar.')
        }
      })

    return () => {
      disposed = true
      player?.destroy()
    }
  }, [completed, isYouTubeVideo, trackedVideoUrl])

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
        {isYouTubeVideo ? (
          <iframe
            ref={iframeRef}
            src={trackedVideoUrl}
            title={config.video_title ?? 'Video educativo'}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <video
            src={trackedVideoUrl}
            title={config.video_title ?? 'Video educativo'}
            poster={config.poster_url}
            controls
            playsInline
            preload="metadata"
            onEnded={completeNativeVideo}
            onError={() => setTrackingError('No se pudo cargar el video. Comprueba tu conexión e inténtalo nuevamente.')}
          >
            {config.captions_url && (
              <track
                default
                kind="captions"
                src={config.captions_url}
                srcLang="es"
                label="Español"
              />
            )}
          </video>
        )}
      </div>
      <div className="video-meta">
        <p>
          {config.source_country
            ? `${config.source_label ?? 'Contenido educativo'} · ${config.source_country}. Se marcará como visto al llegar al final.`
            : 'El video no se reproduce automáticamente y utiliza el modo de privacidad mejorada de YouTube.'}
        </p>
        {config.video_watch_url && (
          <a href={config.video_watch_url} target="_blank" rel="noreferrer">
            Ver en {config.source_label ?? 'la fuente original'}
          </a>
        )}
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
