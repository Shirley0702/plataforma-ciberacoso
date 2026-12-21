import { tokenStorage } from '../../../shared/api/httpClient'
import { QuickExitButton } from '../../../shared/components/QuickExitButton'

function quickExit() {
  tokenStorage.clear()
  window.location.replace('https://www.google.com/')
}

/** Salida rápida del curso: botón visible en la barra superior. */
export function CourseSafetyBanner() {
  return (
    <QuickExitButton className="course-quick-exit" onExit={quickExit} />
  )
}
