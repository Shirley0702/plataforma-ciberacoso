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
  pieces: [1, 2, 3, 4, 5].map((piece) => `/pieza-${piece}.webp`),
  closing: '/cierre.webp',
}


describe('actividades interactivas del curso', () => {
  it('desliza cada carta hacia la mejor respuesta; un error cuesta una vida', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <VisualCaseLab
        cards={[
          { id: 'a', title: 'Situación A', prompt: 'Caso A', body: 'Busca la que conserva opciones.', options: [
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
    expect(screen.getByRole('group', { name: /Situación 1 de 2: Situación A/ })).toBeVisible()
    expect(screen.queryByRole('button', { name: /pista/i })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Exponer A' }))
    expect(screen.getByText('Aumenta la exposición.')).toBeVisible()
    expect(screen.getByText('2 de 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Exponer A' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Pedir una pista' }))
    expect(screen.getByText('Pista: Busca la que conserva opciones.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Proteger A' }))
    expect(await screen.findByRole('group', { name: /Situación 2 de 2/ })).toBeVisible()
    screen.getByRole('group', { name: /Situación 2 de 2/ }).focus()
    const right = screen.getAllByRole('button').find((button) => button.classList.contains('is-right'))
    await user.keyboard(right?.textContent === 'Proteger B' ? '{ArrowRight}' : '{ArrowLeft}')
    await waitFor(() => expect(onCompletion).toHaveBeenCalledWith(true, { classifications: { a: 'a-ok', b: 'b-ok' } }))
    expect(screen.getByRole('img', { name: '1 de 3 estrellas' })).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('muestra una idea a la vez y luego deja elegir la mejor para empezar', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <DecisionMapPuzzle
        options={[
          { id: 'ceder', label: 'Ceder', feedback: 'La presión sigue.', follow_up_prompt: '¿Cómo sales?', follow_up_options: [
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
        prompt="El grupo amenaza con excluir a alguien. ¿Qué camino protege mejor?"
        visual={visual}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    // Al empezar solo se cuenta el caso: la pregunta final aún no se puede contestar.
    expect(screen.getByText('El grupo amenaza con excluir a alguien.')).toBeVisible()
    expect(screen.queryByText(/Qué camino protege mejor/)).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Idea 1 de 2' })).toBeVisible()
    expect(screen.getByText('La presión sigue.')).toBeVisible()
    expect(screen.queryByText('Planear con apoyo')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Ver la idea 2' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Aguantar' }))
    expect(screen.getByText('El impacto crece.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pedir apoyo' }))
    await user.click(screen.getByRole('button', { name: 'Ver la idea 2' }))
    expect(screen.getByRole('region', { name: 'Idea 2 de 2' })).toHaveFocus()
    await user.click(screen.getByRole('button', { name: 'Definir un plan' }))
    await user.click(screen.getByRole('button', { name: 'Elegir la mejor' }))
    expect(screen.getByRole('listitem', { current: 'step' })).toHaveTextContent('Elige la mejor')
    expect((await axe(container)).violations).toEqual([])
    await user.click(screen.getByRole('button', { name: 'Ceder' }))
    expect(screen.getByText('La presión sigue.')).toBeVisible()
    expect(screen.getByText('1 de 3')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Planear con apoyo' }))
    expect(onCompletion).toHaveBeenCalledWith(true, {
      selected_items: ['ceder', 'planear'],
      chosen_option: 'planear',
      classifications: { ceder: 'pedir-apoyo', planear: 'plan' },
    })
    // Solo la mejor queda señalada: las otras no parecen también correctas.
    expect(screen.getAllByText(/Empieza por aquí/)).toHaveLength(1)
    expect(screen.getAllByText('Se puede arreglar, pero cuesta más')).toHaveLength(1)
    expect((await axe(container)).violations).toEqual([])
  })

  it('en el chat, una respuesta que no protege complica la conversación y se agotan las vidas', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <DialogueBuilderPuzzle
        options={[
          { id: 'ataque', label: 'Amenazar al grupo', feedback: 'El ataque aumenta la exposición.' },
          { id: 'ceder', label: 'Callarme', feedback: 'La presión sigue.' },
          { id: 'otro', label: 'Insultar', feedback: 'Escala el conflicto.' },
          { id: 'limite', label: 'No autorizo que lo compartan', feedback: 'Pone un límite claro.', recommended: true },
        ]}
        exploredOptionIds={[]}
        completed={false}
        saving={false}
        prompt="Alguien comparte tu foto sin permiso."
        visual={visual}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    expect(screen.getByText('Alguien comparte tu foto sin permiso.')).toBeVisible()
    for (const reply of ['Amenazar al grupo', 'Callarme', 'Insultar']) {
      await user.click(screen.getByRole('button', { name: reply }))
      await waitFor(() => expect(screen.queryByRole('button', { name: reply })).not.toBeInTheDocument())
    }
    expect(screen.getByText('El ataque aumenta la exposición.')).toBeVisible()
    expect(screen.getByText(/Se acabaron las vidas/)).toBeVisible()
    expect(screen.getByRole('button', { name: 'No autorizo que lo compartan' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Empezar de nuevo' }))
    await user.click(screen.getByRole('button', { name: 'No autorizo que lo compartan' }))
    await waitFor(() => expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['ataque', 'ceder', 'otro', 'limite'], chosen_option: 'limite' }))
    expect(screen.getByText('Pone un límite claro.')).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('la cinta trae una tarjeta a la vez y cuenta la racha', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const items = [
      { id: 'escuchar', label: 'Escuchar', detail: 'La persona decide.', category: 'devuelve' },
      { id: 'reenviar', label: 'Reenviar', detail: 'Amplía la exposición.', category: 'quita' },
      { id: 'preguntar', label: 'Preguntar qué necesita', detail: 'Devuelve la decisión.', category: 'devuelve' },
    ]
    const { container } = render(
      <ClassificationPuzzle
        categories={[
          { id: 'devuelve', label: 'Devuelve control', description: 'Respeta decisiones.' },
          { id: 'quita', label: 'Quita control', description: 'Decide por otra persona.' },
        ]}
        items={items}
        classifications={{}}
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    for (let round = 0; round < items.length; round += 1) {
      const card = await screen.findByLabelText(new RegExp(`^Tarjeta ${round + 1} de 3`))
      const item = items.find((candidate) => card.getAttribute('aria-label')?.includes(`: ${candidate.label}.`))
      if (!item) throw new Error('Tarjeta desconocida')
      // La imagen es la de su tarjeta aunque la cinta las traiga mezcladas.
      expect(card.querySelector('img')).toHaveAttribute('src', visual.pieces[items.indexOf(item)])
      if (round === 0) {
        const wrong = item.category === 'quita' ? 'Devuelve control' : 'Quita control'
        await user.click(screen.getByRole('button', { name: new RegExp(`^Mandar a ${wrong}`) }))
        expect(screen.getByText(item.detail)).toBeVisible()
      }
      await user.click(screen.getByRole('button', { name: new RegExp(`^Mandar a ${item.category === 'quita' ? 'Quita control' : 'Devuelve control'}`) }))
    }
    await waitFor(() => expect(onCompletion).toHaveBeenCalledWith(true, {
      classifications: { escuchar: 'devuelve', reenviar: 'quita', preguntar: 'devuelve' },
    }))
    expect(screen.getByRole('img', { name: '2 de 3 estrellas' })).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('la mochila tiene cupo justo y lo que no sirve rebota al cerrarla', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
      <ToolkitPuzzle
        items={[
          { id: 'detener', label: 'Detener el reenvío', detail: 'Evita copias.', recommended: true },
          { id: 'investigar', label: 'Pedir todos los detalles', detail: 'Convierte el apoyo en investigación.', recommended: false },
          { id: 'preguntar', label: 'Preguntar qué apoyo desea', detail: 'Permite elegir.', recommended: true },
        ]}
        selectedItemIds={[]}
        visual={visual}
        completed={false}
        saving={false}
        onChange={vi.fn()}
        onCompletion={onCompletion}
      />,
    )
    const close = screen.getByRole('button', { name: 'Cerrar la mochila' })
    expect(close).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Pedir todos los detalles' }))
    await user.click(screen.getByRole('button', { name: 'Detener el reenvío' }))
    await user.click(screen.getByRole('button', { name: 'Preguntar qué apoyo desea' }))
    expect(screen.getByText(/La mochila está llena/)).toBeVisible()
    await user.click(close)
    expect(screen.getByText('Convierte el apoyo en investigación.')).toBeVisible()
    expect(screen.getByText('1 de 2 herramientas confirmadas')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Pedir una pista' }))
    expect(screen.getByText(/no sirve aquí/)).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Pedir todos los detalles' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Preguntar qué apoyo desea' }))
    await user.click(screen.getByRole('button', { name: 'Cerrar la mochila' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['detener', 'preguntar'] })
    expect(screen.getByRole('img', { name: '1 de 3 estrellas' })).toBeVisible()
    expect((await axe(container)).violations).toEqual([])
  })

  it('al volver a una mochila resuelta, solo marca como correcto lo que sirve', () => {
    render(
      <ToolkitPuzzle
        items={[
          { id: 'detener', label: 'Detener el reenvío', detail: 'Evita copias.', recommended: true },
          { id: 'investigar', label: 'Pedir todos los detalles', detail: 'Convierte el apoyo en investigación.', recommended: false },
        ]}
        selectedItemIds={['detener']}
        visual={visual}
        completed
        saving={false}
        onChange={vi.fn()}
        onCompletion={vi.fn()}
      />,
    )
    expect(screen.getByRole('button', { name: 'Detener el reenvío' })).toHaveClass('is-kept')
    const trap = screen.getByRole('button', { name: 'Pedir todos los detalles' })
    expect(trap).not.toHaveClass('is-kept')
    expect(trap).toBeDisabled()
  })

  it('completa el mensaje eligiendo frases del banco común', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const { container } = render(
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
    await user.click(screen.getByRole('button', { name: /^Espacio 1, Observación: vacío/ }))
    await user.click(screen.getByRole('button', { name: 'Puedo acompañarte' }))
    await user.click(screen.getByRole('button', { name: 'Sé lo que pasó' }))
    await user.click(screen.getByRole('button', { name: 'Enviar' }))
    expect(screen.getByText('«Puedo acompañarte» va en otra parte del mensaje.')).toBeVisible()
    // Una frase que no sirve en ningún espacio explica su motivo, no manda a buscarle otro.
    expect(screen.getByText('No puedes conocerlo sin escuchar.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: /^Espacio 1, Observación: vacío/ }))
    await user.click(screen.getByRole('button', { name: 'Noté algo' }))
    await user.click(screen.getByRole('button', { name: 'Puedo acompañarte' }))
    await user.click(screen.getByRole('button', { name: 'Enviar' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['note', 'acompanar'] })
    expect((await axe(container)).violations).toEqual([])
  })

  it('el memorama empareja cada señal con su significado', async () => {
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
          visual={visual}
          completed={false}
          saving={false}
          onChange={setMatches}
          onCompletion={onCompletion}
        />
      )
    }

    const { container } = render(<StatefulMatchingPuzzle />)
    const grid = screen.getByRole('region', { name: 'Cartas del memorama' })
    const cards = () => within(grid).getAllByRole('button')
    expect(cards()).toHaveLength(4)
    expect(cards().every((card) => /boca abajo/.test(card.getAttribute('aria-label') ?? ''))).toBe(true)
    // Voltea dos cartas que no forman pareja: se cuenta el intento.
    await user.click(cards()[0])
    const firstText = cards()[0].getAttribute('aria-label') ?? ''
    const isPairOf = (label: string, other: string) => {
      const pairs = [['Hecho observable', 'Puede describirse'], ['Red de apoyo', 'Puede acompañar']]
      return pairs.some((pair) => pair.some((word) => label.includes(word)) && pair.some((word) => other.includes(word)))
    }
    // Busca por fuerza bruta: voltea cada otra carta hasta encontrar la pareja.
    let found = false
    for (let index = 1; index < 4 && !found; index += 1) {
      if (index > 1) await user.click(cards()[0])
      await user.click(cards()[index])
      const second = cards()[index].getAttribute('aria-label') ?? ''
      found = isPairOf(firstText, second) && !second.includes('boca abajo')
      if (!found) await waitFor(() => expect(cards()[0].getAttribute('aria-label')).toMatch(/boca abajo/))
    }
    expect(screen.getByText('1 de 2 parejas')).toBeVisible()
    const remaining = cards().filter((card) => !card.hasAttribute('disabled'))
    await user.click(remaining[0])
    await user.click(remaining[1])
    await waitFor(() => expect(onCompletion).toHaveBeenCalledWith(true, { hecho: 'hecho', apoyo: 'apoyo' }))
    expect((await axe(container)).violations).toEqual([])
  })

  it('descifra el orden: verde en su lugar, ámbar fuera de lugar', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)
    const items = [
      { id: 'pausa', label: 'Hacer una pausa', detail: 'Recuperar calma', visual: 'pause' },
      { id: 'apoyo', label: 'Buscar apoyo', detail: 'No quedarse a solas', visual: 'support' },
      { id: 'registro', label: 'Guardar registro', detail: 'Conservar hechos', visual: 'document' },
    ]
    const { container } = render(
      <OrderingPuzzle
        items={items}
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
    const list = screen.getByRole('list', { name: 'Pasos de la ruta' })
    const currentOrder = () => within(list).getAllByRole('listitem').map((row) => row.querySelector('strong')?.textContent)
    expect(currentOrder()).not.toEqual(items.map((item) => item.label))
    await user.click(screen.getByRole('button', { name: 'Comprobar' }))
    expect(screen.getByText(/fuera de lugar\./)).toBeVisible()
    // Ordena moviendo hacia arriba cada paso hasta su posición.
    for (const [target, item] of items.entries()) {
      while (currentOrder().indexOf(item.label) > target) {
        await user.click(screen.getByRole('button', { name: `Subir «${item.label}»` }))
      }
    }
    expect(currentOrder()).toEqual(items.map((item) => item.label))
    await user.click(screen.getByRole('button', { name: 'Comprobar' }))
    expect(onCompletion).toHaveBeenCalledWith(true, ['pausa', 'apoyo', 'registro'])
    expect((await axe(container)).violations).toEqual([])
  })

  it('muestra la ruta completa sin controles cuando la actividad ya fue superada', () => {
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
    expect(screen.queryByRole('button', { name: /Subir/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Comprobar' })).not.toBeInTheDocument()
    expect(screen.getByText('Ruta completa')).toBeVisible()
  })

  it('carga un video narrativo local con portada y lo marca al finalizar', async () => {
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    const { container } = render(
      <VideoExperience
        config={{
          video_url: '/assets/course-videos/narrative/videos/autoridad-limites-narrativo.mp4',
          poster_url: '/assets/course-videos/narrative/posters/autoridad-limites-narrativo.jpg',
          captions_url: '/assets/course-videos/narrative/captions/autoridad-limites-narrativo.vtt',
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
    const captions = container.querySelector('track')
    expect(captions).toHaveAttribute('kind', 'captions')
    expect(captions).toHaveAttribute('src', '/assets/course-videos/narrative/captions/autoridad-limites-narrativo.vtt')
    expect(captions).not.toHaveAttribute('default')
    expect(screen.getByText(/Producción original CiberSegura · Ecuador/)).toBeInTheDocument()
    fireEvent.ended(video)
    await waitFor(() => expect(onCompletion).toHaveBeenCalledWith(true, { watched: true }))
  })
})
