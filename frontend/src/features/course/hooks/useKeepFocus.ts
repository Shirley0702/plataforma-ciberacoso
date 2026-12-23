import { useEffect, useRef } from 'react'
import type { FocusEvent } from 'react'

const isUsable = (element: Element | null) => Boolean(element?.isConnected && !element.matches(':disabled'))
const firstControl = (root: Element | null | undefined) => (
  root?.querySelector<HTMLElement>('button:not(:disabled, .puzzle-hint-button), [tabindex="0"]') ?? null
)

/**
 * Al jugar, el control que se acaba de usar puede desactivarse o desaparecer y el navegador
 * suelta el foco. Este hook lo devuelve al mismo control, a su fila o al siguiente disponible.
 */
export function useKeepFocus<Element extends HTMLElement>(nextSelector: string) {
  const ref = useRef<Element>(null)
  const last = useRef<HTMLElement | null>(null)
  const lost = useRef(false)

  // Sin dependencias: cualquier cambio del puzzle puede desactivar el control en uso.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const root = ref.current
      const active = document.activeElement
      // Aquí puede que el foco siga un instante en el control ya desactivado.
      const elsewhere = active !== document.body && active !== root && isUsable(active)
      if (!root || !last.current || elsewhere) return
      if (isUsable(last.current)) {
        if (lost.current) last.current.focus({ preventScroll: true })
        lost.current = false
        return
      }
      lost.current = true
      const row = last.current.isConnected ? last.current.closest('li') : null
      const next = root.querySelector<HTMLElement>(nextSelector) ?? firstControl(row) ?? firstControl(root) ?? root
      next.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  })

  const onFocusCapture = (event: FocusEvent<HTMLElement>) => {
    if (event.target === ref.current) return
    last.current = event.target
    lost.current = false
  }

  return { ref, onFocusCapture }
}
