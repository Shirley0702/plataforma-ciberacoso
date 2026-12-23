/** Desplaza lo mínimo para que el elemento se vea; si ya se ve, no mueve la página. */
export function bringIntoView(element: HTMLElement | null) {
  if (!element?.scrollIntoView) return
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' })
}
