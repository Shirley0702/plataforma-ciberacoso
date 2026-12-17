import { useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'

const DRAG_THRESHOLD = 6

interface DragStart {
  pieceId: string
  element: HTMLElement
  x: number
  y: number
  moved: boolean
}

interface ActiveDrag {
  pieceId: string
  dx: number
  dy: number
  zoneId: string | null
}

interface UsePieceDragOptions {
  disabled?: boolean
  onDrop: (pieceId: string, zoneId: string) => void
}

function zoneAtPoint(x: number, y: number, dragged: HTMLElement) {
  if (typeof document.elementsFromPoint !== 'function') return null
  for (const element of document.elementsFromPoint(x, y)) {
    if (dragged.contains(element)) continue
    const zone = element.closest<HTMLElement>('[data-drop-zone]')
    if (zone) return zone.dataset.dropZone ?? null
  }
  return null
}

/**
 * Permite mover piezas de un puzzle arrastrándolas (ratón o toque) o, de forma
 * accesible, tomándolas con clic/Enter y soltándolas con clic/Enter en un hueco.
 */
export function usePieceDrag({ disabled = false, onDrop }: UsePieceDragOptions) {
  const [heldId, setHeldId] = useState<string | null>(null)
  const [drag, setDrag] = useState<ActiveDrag | null>(null)
  const startRef = useRef<DragStart | null>(null)
  const suppressClickRef = useRef(false)

  const reset = () => {
    startRef.current = null
    setDrag(null)
  }

  const pieceProps = (pieceId: string, pieceDisabled = false) => {
    const blocked = disabled || pieceDisabled
    const dragging = drag?.pieceId === pieceId
    const style: CSSProperties | undefined = dragging
      ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(-2deg)`, zIndex: 30 }
      : undefined
    return {
      type: 'button' as const,
      disabled: blocked,
      'aria-pressed': heldId === pieceId,
      'data-piece-id': pieceId,
      'data-dragging': dragging ? 'true' : undefined,
      style,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (blocked || event.button !== 0) return
        startRef.current = {
          pieceId,
          element: event.currentTarget,
          x: event.clientX,
          y: event.clientY,
          moved: false,
        }
        event.currentTarget.setPointerCapture?.(event.pointerId)
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        const start = startRef.current
        if (!start || start.pieceId !== pieceId) return
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        if (!start.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return
        start.moved = true
        setHeldId(null)
        setDrag({ pieceId, dx, dy, zoneId: zoneAtPoint(event.clientX, event.clientY, start.element) })
      },
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        const start = startRef.current
        if (!start || start.pieceId !== pieceId) return
        if (start.moved) {
          suppressClickRef.current = true
          const zoneId = zoneAtPoint(event.clientX, event.clientY, start.element)
          reset()
          if (zoneId) onDrop(pieceId, zoneId)
          return
        }
        startRef.current = null
      },
      onPointerCancel: reset,
      onClick: () => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false
          return
        }
        if (blocked) return
        setHeldId((current) => (current === pieceId ? null : pieceId))
      },
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Escape') setHeldId(null)
      },
    }
  }

  const zoneProps = (zoneId: string, zoneDisabled = false) => ({
    'data-drop-zone': zoneId,
    'data-drop-target': drag?.zoneId === zoneId ? 'true' : undefined,
    onClick: () => {
      if (disabled || zoneDisabled || !heldId) return
      const pieceId = heldId
      setHeldId(null)
      onDrop(pieceId, zoneId)
    },
  })

  return {
    heldId,
    setHeldId,
    draggingId: drag?.pieceId ?? null,
    pieceProps,
    zoneProps,
  }
}
