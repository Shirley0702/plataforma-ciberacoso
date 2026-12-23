import { useEffect, useRef } from 'react'
import { bringIntoView } from '../utils/bringIntoView'

/**
 * Lleva el foco al título del bloque cuando cambia el paso (no en la primera carga). Así quien
 * usa teclado o lector de pantalla sigue en lo nuevo, y en el celular se empieza a leer por arriba.
 * Mientras `step` sea undefined se considera que la vista aún está cargando.
 */
export function useFocusOnChange<Block extends HTMLElement>(step: string | number | undefined) {
  const ref = useRef<Block>(null)
  const previous = useRef(step)

  useEffect(() => {
    if (previous.current === step) return
    const isFirstLoad = previous.current === undefined
    previous.current = step
    const title = ref.current?.querySelector<HTMLElement>('h2') ?? ref.current
    if (isFirstLoad || !title) return
    title.tabIndex = -1
    title.focus({ preventScroll: true })
    bringIntoView(title)
  }, [step])

  return ref
}
