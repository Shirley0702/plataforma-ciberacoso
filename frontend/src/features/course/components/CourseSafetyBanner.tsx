import { useEffect } from 'react'
import { tokenStorage } from '../../../shared/api/httpClient'
import { QuickExitButton } from '../../../shared/components/QuickExitButton'

function quickExit() {
  tokenStorage.clear()
  window.location.replace('https://www.google.com/')
}

/** Salida rápida del curso: botón visible y tecla Escape. */
export function CourseSafetyBanner() {
  useEffect(() => {
    const handleQuickExit = (event: KeyboardEvent) => {
      if (event.key === 'Escape') quickExit()
    }
    window.addEventListener('keydown', handleQuickExit)
    return () => window.removeEventListener('keydown', handleQuickExit)
  }, [])

  return (
    <QuickExitButton className="course-quick-exit" onExit={quickExit} />
  )
}
