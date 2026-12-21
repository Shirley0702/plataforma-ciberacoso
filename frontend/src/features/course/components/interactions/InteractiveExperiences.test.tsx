import { useState } from 'react'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import type { CoursePuzzleVisual } from '../../config/coursePuzzleVisuals'
import { ClassificationPuzzle } from './ClassificationPuzzle'
import { ApplicationBuilderPuzzle } from './ApplicationBuilderPuzzle'
import { DecisionMapPuzzle } from './DecisionMapPuzzle'
import { DialogueBuilderPuzzle } from './DialogueBuilderPuzzle'
import { VisualCaseLab } from './VisualCaseLab'
import { MatchingPuzzle } from './MatchingPuzzle'
import { OrderingPuzzle } from './OrderingPuzzle'
import { ToolkitPuzzle } from './ToolkitPuzzle'
import { VideoExperience } from './VideoExperience'

const visual: CoursePuzzleVisual = {
  src: '/assets/course-videos/narrative/atlases/autoridad-limites-narrativo/act-01.png',
  videoCue: 'Usa la idea central del video como pista.',
}

type User = ReturnType<typeof userEvent.setup>

async function place(user: User, piece: string, zone: string) {
  await user.click(screen.getByRole('button', { name: `Pieza: ${piece}` }))
  await user.click(screen.getByRole('button', { name: `Pulsa para colocar aquí «${piece}» en «${zone}»` }))
}

const check = (user: User) => user.click(screen.getByRole('button', { name: 'Comprobar' }))

const expectPuzzleImages = (count: number) => {
  expect(screen.getAllByRole('img')).toHaveLength(count)
}

describe('actividades interactivas del curso', () => {
  it('solo revela qué piezas son correctas al comprobar y devuelve las demás con su motivo', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <VisualCaseLab
        cards={[
          { id: 'a', title: 'Situación A', prompt: 'Caso A', body: '', options: [
            { id: 'a-ok', label: 'Proteger A', feedback: 'Bien', recommended: true },
            { id: 'a-no', label: 'Exponer A', feedback: 'Aumenta la exposición.' },
          ] },
          { id: 'b', title: 'Situación B', prompt: 'Caso B', body: '', options: [
            { id: 'b-ok', label: 'Proteger B', feedback: 'Bien', recommended: true },
            { id: 'b-no', label: 'Ignorar B', feedback: 'Deja sola a la persona.' },
          ] },
        ]}
        answers={{}}
        prompt="Resuelve las situaciones."
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    expectPuzzleImages(2)
    expect(screen.getByRole('button', { name: 'Comprobar' })).toBeDisabled()
    await place(user, 'Exponer A', 'Situación A')
    expect(screen.queryByText('Aumenta la exposición.')).not.toBeInTheDocument()
    await place(user, 'Proteger B', 'Situación B')
    await check(user)
    expect(screen.getByText('Aumenta la exposición.')).toBeVisible()
    expect(screen.getByText('1 pieza no encajaba y volvió a la bandeja.')).toBeVisible()
    expect(screen.getByText('2 de 3')).toBeInTheDocument()
    expect(screen.getByText('1 de 2 piezas correctas')).toBeVisible()
    expect(onCompletion).not.toHaveBeenCalled()

    await place(user, 'Proteger A', 'Situación A')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, { classifications: { a: 'a-ok', b: 'b-ok' } })
    expect(screen.getByRole('img', { name: '2 de 3 estrellas' })).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('repara cada camino en el paso 1 y elige por dónde empezar en el paso 2', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    render(
      <DecisionMapPuzzle
        options={[
          { id: 'ceder', label: 'Ceder', feedback: 'La presión sigue.', follow_up_options: [
            { id: 'pedir-apoyo', label: 'Pedir apoyo', feedback: 'Bien', recommended: true },
            { id: 'aguantar', label: 'Aguantar', feedback: 'El impacto crece.' },
          ] },
          { id: 'planear', label: 'Planear con apoyo', feedback: 'Conserva opciones.', recommended: true, follow_up_options: [
            { id: 'plan', label: 'Definir un plan', feedback: 'Bien', recommended: true },
            { id: 'delegar', label: 'Delegar todo', feedback: 'Pierde control.' },
          ] },
        ]}
        exploredOptionIds={[]}
        recoveryChoices={{}}
        completed={false}
        saving={false}
        prompt="¿Qué camino protege mejor?"
        visual={visual}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    expect(screen.queryByText('La presión sigue.')).not.toBeInTheDocument()
    // Paso 1: solo se ven las salidas; el hueco del primer paso aún no aparece.
    expect(screen.queryByText('Primer paso más seguro')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Pieza: Camino 1' })).not.toBeInTheDocument()
    expect(screen.getByText('Faltan 2 piezas')).toBeVisible()
    await place(user, 'Pedir apoyo', 'Camino 1: Ceder')
    await place(user, 'Definir un plan', 'Camino 2: Planear con apoyo')
    await check(user)
    expect(onCompletion).not.toHaveBeenCalled()
    expect(screen.getByRole('listitem', { current: 'step' })).toHaveTextContent('Elige el camino para empezar')
    await place(user, 'Camino 1', 'Primer paso más seguro')
    await check(user)
    expect(screen.getByText('La presión sigue.')).toBeVisible()
    await place(user, 'Camino 2', 'Primer paso más seguro')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, {
      selected_items: ['ceder', 'planear'],
      chosen_option: 'planear',
      classifications: { ceder: 'pedir-apoyo', planear: 'plan' },
    })
  })

  it('pide empezar de nuevo cuando se agotan las 3 comprobaciones', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    render(
      <DialogueBuilderPuzzle
        options={[
          { id: 'ataque', label: 'Amenazar al grupo', feedback: 'El ataque aumenta la exposición.' },
          { id: 'limite', label: 'No autorizo que lo compartan', feedback: 'Bien', recommended: true },
        ]}
        exploredOptionIds={[]}
        completed={false}
        saving={false}
        prompt="¿Qué mensaje establece un límite?"
        visual={visual}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    for (let attempt = 0; attempt < 3; attempt += 1) {
      await place(user, 'Amenazar al grupo', 'Tu mensaje en el chat')
      await check(user)
    }
    expect(screen.getByText(/Se acabaron las comprobaciones/)).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Comprobar' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Empezar de nuevo' }))
    expect(screen.getByText('3 de 3')).toBeInTheDocument()
    await place(user, 'No autorizo que lo compartan', 'Tu mensaje en el chat')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['ataque', 'limite'], chosen_option: 'limite' })
    expect(screen.getByRole('img', { name: '1 de 3 estrellas' })).toBeVisible()
  })

  it('da una sola pista, solo tras fallar una comprobación y sin colocar la respuesta', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <ClassificationPuzzle
        categories={[
          { id: 'devuelve', label: 'Devuelve control', description: 'Respeta decisiones.' },
          { id: 'quita', label: 'Quita control', description: 'Decide por otra persona.' },
        ]}
        items={[
          { id: 'escuchar', label: 'Escuchar', detail: 'La persona decide.', category: 'devuelve' },
          { id: 'reenviar', label: 'Reenviar', detail: 'Amplía la exposición.', category: 'quita' },
        ]}
        classifications={{}}
        prompt="Clasifica:"
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    // Antes de intentarlo, la pista está cerrada.
    expect(screen.getByRole('button', { name: 'Pista tras comprobar' })).toBeDisabled()
    await place(user, 'Escuchar', 'Quita control')
    await place(user, 'Reenviar', 'Devuelve control')
    await check(user)
    await user.click(screen.getByRole('button', { name: 'Pedir una pista' }))
    expect(screen.getByText(/^Pista:/)).toBeVisible()
    // La pista orienta, pero no coloca ni fija ninguna pieza.
    expect(screen.getByText('0 de 2 piezas correctas')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Pieza: Escuchar' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Pista usada' })).toBeDisabled()
    await place(user, 'Escuchar', 'Devuelve control')
    await place(user, 'Reenviar', 'Quita control')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, { classifications: { escuchar: 'devuelve', reenviar: 'quita' } })
    expect(screen.getByRole('img', { name: '1 de 3 estrellas' })).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('la pista descarta una pieza trampa en vez de dar la respuesta', async () => {
    const user = userEvent.setup()
    render(
      <ToolkitPuzzle
        items={[
          { id: 'detener', label: 'Detener el reenvío', detail: 'Evita copias.', recommended: true },
          { id: 'investigar', label: 'Pedir todos los detalles', detail: 'Convierte el apoyo en investigación.', recommended: false },
          { id: 'exponer', label: 'Publicar capturas', detail: 'Expone más.', recommended: false },
        ]}
        selectedItemIds={[]}
        prompt="Arma el kit:"
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={vi.fn().mockResolvedValue(undefined)}
      />,
    )
    await place(user, 'Pedir todos los detalles', 'Mochila')
    await check(user)
    await user.click(screen.getByRole('button', { name: 'Pedir una pista' }))
    expect(screen.getByText(/no sirve aquí/)).toBeVisible()
    expect(screen.getAllByRole('button', { name: /^Pieza:/ })).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Pieza: Detener el reenvío' })).toBeVisible()
    expect(screen.getByText('0 de 1 piezas correctas')).toBeVisible()
  })

  it('permite devolver a la bandeja una pieza colocada antes de comprobar', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    render(
      <ToolkitPuzzle
        items={[
          { id: 'detener', label: 'Detener el reenvío', detail: 'Evita copias.', recommended: true },
          { id: 'investigar', label: 'Pedir todos los detalles', detail: 'Convierte el apoyo en investigación.', recommended: false },
          { id: 'preguntar', label: 'Preguntar qué apoyo desea', detail: 'Permite elegir.', recommended: true },
        ]}
        selectedItemIds={[]}
        prompt="Arma el kit:"
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    expect(screen.getByText('Tiene 2 espacios: no cabe todo.')).toBeVisible()
    await place(user, 'Pedir todos los detalles', 'Mochila')
    const tray = screen.getByRole('region', { name: 'Herramientas' })
    expect(within(tray).queryByRole('button', { name: 'Pieza: Pedir todos los detalles' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Pieza: Pedir todos los detalles' }))
    await user.click(screen.getByRole('button', { name: 'Devolver a la bandeja' }))
    expect(within(tray).getByRole('button', { name: 'Pieza: Pedir todos los detalles' })).toBeVisible()
    await place(user, 'Preguntar qué apoyo desea', 'Mochila')
    await place(user, 'Detener el reenvío', 'Mochila')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['detener', 'preguntar'] })
    expect(screen.getByRole('img', { name: '3 de 3 estrellas' })).toBeVisible()
  })

  it('arma una respuesta colocando cada frase en su parte', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    render(
      <ApplicationBuilderPuzzle
        slots={[
          { id: 'observacion', label: 'Observación', prompt: 'Menciona lo que viste.', options: [
            { id: 'note', label: 'Noté algo', feedback: 'Bien', recommended: true },
            { id: 'se-todo', label: 'Sé lo que pasó', feedback: 'No puedes conocerlo sin escuchar.' },
          ] },
          { id: 'apoyo', label: 'Apoyo', prompt: 'Ofrece sin imponer.', options: [
            { id: 'acompanar', label: 'Puedo acompañarte', feedback: 'Bien', recommended: true },
            { id: 'reportar', label: 'Ya lo reporté', feedback: 'Quita control.' },
          ] },
        ]}
        selectedItemIds={[]}
        prompt="Prepara un acercamiento."
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    await place(user, 'Sé lo que pasó', '1. Observación')
    await place(user, 'Puedo acompañarte', '2. Apoyo')
    await check(user)
    expect(screen.getByText('No puedes conocerlo sin escuchar.')).toBeVisible()
    await place(user, 'Noté algo', '1. Observación')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['note', 'acompanar'] })
  })

  it('encaja cada explicación junto a su señal', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulMatchingPuzzle() {
      const [matches, setMatches] = useState<Record<string, string>>({})
      return (
        <MatchingPuzzle
          items={[
            { id: 'hecho', label: 'Hecho observable', detail: 'Puede describirse sin adivinar intenciones', visual: 'observe' },
            { id: 'apoyo', label: 'Red de apoyo', detail: 'Puede acompañar', visual: 'support' },
          ]}
          matches={matches}
          prompt="Conecta las señales."
          visual={visual}
          completed={false}
          saving={false}
          onChange={setMatches}
          onCompletion={onCompletion}
        />
      )
    }

    const { container } = render(<StatefulMatchingPuzzle />)
    expectPuzzleImages(2)
    await place(user, 'Puede acompañar', 'Hecho observable')
    await place(user, 'Puede describirse sin adivinar intenciones', 'Red de apoyo')
    await check(user)
    expect(screen.getByText('2 piezas no encajaban y volvieron a la bandeja.')).toBeVisible()
    await place(user, 'Puede acompañar', 'Red de apoyo')
    await place(user, 'Puede describirse sin adivinar intenciones', 'Hecho observable')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, { apoyo: 'apoyo', hecho: 'hecho' })
    expect((await axe(container)).violations).toEqual([])
  })

  it('permite arrastrar una pieza con el puntero hasta su hueco', async () => {
    render(
      <MatchingPuzzle
        items={[
          { id: 'hecho', label: 'Hecho observable', detail: 'Puede describirse' },
          { id: 'apoyo', label: 'Red de apoyo', detail: 'Puede acompañar' },
        ]}
        matches={{}}
        prompt="Conecta las señales."
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={vi.fn().mockResolvedValue(undefined)}
      />,
    )
    const piece = screen.getByRole('button', { name: 'Pieza: Puede acompañar' })
    const socket = screen.getByRole('button', { name: 'Suelta una explicación en «Red de apoyo»' })
    const original = document.elementsFromPoint
    document.elementsFromPoint = vi.fn(() => [piece, socket])
    if (!('PointerEvent' in window)) {
      // jsdom no implementa PointerEvent; MouseEvent conserva las coordenadas del puntero.
      vi.stubGlobal('PointerEvent', class extends MouseEvent {})
    }
    try {
      fireEvent.pointerDown(piece, { button: 0, clientX: 10, clientY: 10, pointerId: 1 })
      fireEvent.pointerMove(piece, { clientX: 80, clientY: 60, pointerId: 1 })
      expect(piece).toHaveAttribute('data-dragging', 'true')
      fireEvent.pointerUp(piece, { clientX: 80, clientY: 60, pointerId: 1 })
    } finally {
      document.elementsFromPoint = original
      vi.unstubAllGlobals()
    }
    const tray = screen.getByRole('region', { name: 'Explicaciones' })
    expect(within(tray).queryByRole('button', { name: 'Pieza: Puede acompañar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Suelta aquí una pieza en «Red de apoyo»' })).not.toBeInTheDocument()
  })

  it('arma la ruta y explica si una acción va antes o después', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <OrderingPuzzle
        items={[
          { id: 'pausa', label: 'Hacer una pausa', detail: 'Recuperar calma', visual: 'pause' },
          { id: 'apoyo', label: 'Buscar apoyo', detail: 'No quedarse a solas', visual: 'support' },
          { id: 'registro', label: 'Guardar registro', detail: 'Conservar hechos', visual: 'document' },
        ]}
        orderedItemIds={[]}
        prompt="Ordena la ruta."
        visual={visual}
        completed={false}
        saving={false}
        privacyNote="No escribas nombres ni teléfonos."
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    expectPuzzleImages(3)
    await place(user, 'Buscar apoyo', 'Paso 1')
    await place(user, 'Hacer una pausa', 'Paso 2')
    await place(user, 'Guardar registro', 'Paso 3')
    await check(user)
    expect(screen.getByText('«Buscar apoyo» va después en la ruta.')).toBeVisible()
    expect(screen.getByText('«Hacer una pausa» va antes en la ruta.')).toBeVisible()
    await place(user, 'Hacer una pausa', 'Paso 1')
    await place(user, 'Buscar apoyo', 'Paso 2')
    await check(user)
    expect(onCompletion).toHaveBeenCalledWith(true, ['pausa', 'apoyo', 'registro'])
    expect((await axe(container)).violations).toEqual([])
  })

  it('muestra la ruta completa sin piezas sueltas cuando la actividad ya fue superada', () => {
    render(
      <OrderingPuzzle
        items={[
          { id: 'uno', label: 'Primera acción', detail: 'Inicio' },
          { id: 'dos', label: 'Segunda acción', detail: 'Cierre' },
        ]}
        orderedItemIds={[]}
        prompt="Ordena."
        visual={visual}
        completed
        saving={false}
        onChange={vi.fn()}
        onCompletion={vi.fn().mockResolvedValue(undefined)}
      />,
    )
    expect(screen.getByText('Segunda acción')).toBeVisible()
    expect(screen.queryByRole('region', { name: 'Acciones' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Comprobar' })).not.toBeInTheDocument()
    expect(screen.getByText('Ruta completa')).toBeVisible()
  })

  it('carga un video narrativo local con portada y lo marca al finalizar', async () => {
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    const { container } = render(
      <VideoExperience
        viewingPrompt="Mira el video completo antes de continuar."
        config={{
          video_url: '/assets/course-videos/narrative/videos/autoridad-limites-narrativo.mp4',
          poster_url: '/assets/course-videos/narrative/posters/autoridad-limites-narrativo.jpg',
          video_title: 'Cuando una corrección deja de enseñar',
          source_label: 'Producción original CiberSegura',
          source_country: 'Ecuador',
        }}
        completed={false}
        saving={false}
        onCompletion={onCompletion}
      />,
    )

    const video = screen.getByTitle('Cuando una corrección deja de enseñar')
    expect(video.tagName).toBe('VIDEO')
    expect(video).toHaveAttribute('poster', '/assets/course-videos/narrative/posters/autoridad-limites-narrativo.jpg')
    expect(container.querySelector('track')).not.toBeInTheDocument()
    expect(screen.getByText(/Producción original CiberSegura · Ecuador/)).toBeInTheDocument()
    fireEvent.ended(video)
    await waitFor(() => expect(onCompletion).toHaveBeenCalledWith(true, { watched: true }))
  })
})
