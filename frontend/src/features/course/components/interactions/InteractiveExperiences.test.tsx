import { useState } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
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

const expectPuzzleImages = (count: number) => {
  expect(screen.getAllByRole('img')).toHaveLength(count)
}

describe('actividades interactivas del curso', () => {
  it('encaja en cada situación solo su decisión protectora', async () => {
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
    await user.click(screen.getByRole('button', { name: 'Pieza: Exponer A' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Exponer A» en «Situación A»' }))
    expect(screen.getByText('Aumenta la exposición.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Proteger B' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Proteger B» en «Situación A»' }))
    expect(screen.getByText('Esa decisión pertenece a otra situación.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Proteger A' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Proteger A» en «Situación A»' }))
    await user.click(screen.getByRole('button', { name: 'Pieza: Proteger B' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Proteger B» en «Situación B»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { classifications: { a: 'a-ok', b: 'b-ok' } })
    expect((await axe(container)).violations).toEqual([])
  })

  it('repara cada camino y coloca la ficha del primer paso más seguro', async () => {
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
    await user.click(screen.getByRole('button', { name: 'Pieza: Ficha: camino 1' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Ficha: camino 1» en «Primer paso más seguro»' }))
    expect(screen.getByText(/no conserva tantas opciones/)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Pedir apoyo' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Pedir apoyo» en «Camino 1: Ceder»' }))
    await user.click(screen.getByRole('button', { name: 'Pieza: Definir un plan' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Definir un plan» en «Camino 2: Planear con apoyo»' }))
    await user.click(screen.getByRole('button', { name: 'Pieza: Ficha: camino 2' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Ficha: camino 2» en «Primer paso más seguro»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, {
      selected_items: ['ceder', 'planear'],
      chosen_option: 'planear',
      classifications: { ceder: 'pedir-apoyo', planear: 'plan' },
    })
  })

  it('coloca en el chat solo el mensaje que marca un límite', async () => {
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
    await user.click(screen.getByRole('button', { name: 'Pieza: Amenazar al grupo' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Amenazar al grupo» en «Tu mensaje en el chat»' }))
    expect(screen.getByText('El ataque aumenta la exposición.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: No autorizo que lo compartan' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «No autorizo que lo compartan» en «Tu mensaje en el chat»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['ataque', 'limite'], chosen_option: 'limite' })
  })

  it('lleva cada tarjeta a su grupo', async () => {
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
    await user.click(screen.getByRole('button', { name: 'Pieza: Reenviar' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Reenviar» en «Devuelve control»' }))
    expect(screen.getByText('Amplía la exposición.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Reenviar' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Reenviar» en «Quita control»' }))
    await user.click(screen.getByRole('button', { name: 'Pieza: Escuchar' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Escuchar» en «Devuelve control»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { classifications: { reenviar: 'quita', escuchar: 'devuelve' } })
    expect((await axe(container)).violations).toEqual([])
  })

  it('llena la mochila solo con las herramientas útiles', async () => {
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
    await user.click(screen.getByRole('button', { name: 'Pieza: Pedir todos los detalles' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Pedir todos los detalles» en «Mochila»' }))
    expect(screen.getByText('Convierte el apoyo en investigación.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Preguntar qué apoyo desea' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Preguntar qué apoyo desea» en «Mochila»' }))
    await user.click(screen.getByRole('button', { name: 'Pieza: Detener el reenvío' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Detener el reenvío» en «Mochila»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['detener', 'preguntar'] })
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
    await user.click(screen.getByRole('button', { name: 'Pieza: Sé lo que pasó' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Sé lo que pasó» en «1. Observación»' }))
    expect(screen.getByText('No puedes conocerlo sin escuchar.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Puedo acompañarte' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Puedo acompañarte» en «2. Apoyo»' }))
    await user.click(screen.getByRole('button', { name: 'Pieza: Noté algo' }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Noté algo» en «1. Observación»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['note', 'acompanar'] })
  })

  it('encaja cada explicación en el hueco de su señal y rechaza las piezas incorrectas', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulMatchingPuzzle() {
      const [matches, setMatches] = useState<Record<string, string>>({})
      return (
        <MatchingPuzzle
          items={[
            { id: 'hecho', label: 'Hecho observable', detail: 'Puede describirse sin adivinar intenciones', visual: 'observe' },
            { id: 'apoyo', label: 'Red de apoyo', detail: 'Puede acompañar', visual: 'support' },
            { id: 'canal', label: 'Canal de ayuda', detail: 'Ofrece orientación oficial', visual: 'shield' },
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
    expectPuzzleImages(3)
    expect(screen.getByRole('button', { name: 'Hueco vacío de «Hecho observable»' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Pieza: Puede acompañar' }))
    await user.click(screen.getByRole('button', { name: 'Colocar la pieza seleccionada junto a «Canal de ayuda»' }))
    expect(screen.getByText(/no encaja con «Canal de ayuda»/)).toBeVisible()
    expect(screen.getByRole('button', { name: 'Pieza: Puede acompañar' })).toBeVisible()
    expect(screen.getByText('0 de 3 piezas encajadas')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Pieza: Puede acompañar' }))
    await user.click(screen.getByRole('button', { name: 'Colocar la pieza seleccionada junto a «Red de apoyo»' }))
    expect(screen.queryByRole('button', { name: 'Pieza: Puede acompañar' })).not.toBeInTheDocument()
    expect(screen.getByLabelText('Hueco de «Red de apoyo», completo')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Pedir una pista' }))
    expect(screen.getByText(/^Pista:/)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pieza: Puede describirse sin adivinar intenciones' }))
    await user.click(screen.getByRole('button', { name: 'Colocar la pieza seleccionada junto a «Hecho observable»' }))
    expect(onCompletion).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Pieza: Ofrece orientación oficial' }))
    await user.click(screen.getByRole('button', { name: 'Colocar la pieza seleccionada junto a «Canal de ayuda»' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { apoyo: 'apoyo', hecho: 'hecho', canal: 'canal' })
    const accessibility = await axe(container)
    expect(accessibility.violations).toEqual([])
  })

  it('permite arrastrar una pieza con el puntero hasta su hueco', async () => {
    const onChange = vi.fn()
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
        onChange={onChange}
        onCompletion={vi.fn().mockResolvedValue(undefined)}
      />,
    )
    const piece = screen.getByRole('button', { name: 'Pieza: Puede acompañar' })
    const socket = screen.getByRole('button', { name: 'Hueco vacío de «Red de apoyo»' })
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
    expect(onChange).toHaveBeenCalledWith({ apoyo: 'apoyo' })
  })

  it('arma la ruta colocando cada acción solo en su paso correcto', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulOrderingPuzzle() {
      const [order, setOrder] = useState<string[]>([])
      return (
        <OrderingPuzzle
          items={[
            { id: 'pausa', label: 'Hacer una pausa', detail: 'Recuperar calma', visual: 'pause' },
            { id: 'apoyo', label: 'Buscar apoyo', detail: 'No quedarse a solas', visual: 'support' },
            { id: 'registro', label: 'Guardar registro', detail: 'Conservar hechos', visual: 'document' },
          ]}
          orderedItemIds={order}
          prompt="Ordena la ruta."
          visual={visual}
          completed={false}
          saving={false}
          privacyNote="No escribas nombres ni teléfonos."
          onChange={setOrder}
          onCompletion={onCompletion}
        />
      )
    }

    const { container } = render(<StatefulOrderingPuzzle />)
    expectPuzzleImages(3)
    await user.click(screen.getByRole('button', { name: /^Acción: Buscar apoyo/ }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Buscar apoyo» en el paso 1' }))
    expect(screen.getByText(/no va en el paso 1/)).toBeVisible()
    expect(onCompletion).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: /^Acción: Hacer una pausa/ }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Hacer una pausa» en el paso 1' }))
    expect(screen.getByLabelText('Paso 1: Hacer una pausa')).toBeVisible()
    expect(screen.getByText('1 de 3 piezas encajadas')).toBeVisible()

    await user.click(screen.getByRole('button', { name: /^Acción: Guardar registro/ }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Guardar registro» en el paso 3' }))
    await user.click(screen.getByRole('button', { name: /^Acción: Buscar apoyo/ }))
    await user.click(screen.getByRole('button', { name: 'Colocar «Buscar apoyo» en el paso 2' }))
    expect(onCompletion).toHaveBeenCalledWith(true, ['pausa', 'apoyo', 'registro'])
    const accessibility = await axe(container)
    expect(accessibility.violations).toEqual([])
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
    expect(screen.getByLabelText('Paso 2: Segunda acción')).toBeVisible()
    expect(screen.queryByRole('region', { name: 'Acciones por ubicar' })).not.toBeInTheDocument()
    expect(screen.getByText('Ruta construida correctamente')).toBeVisible()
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
