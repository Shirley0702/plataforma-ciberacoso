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
  it('exige aplicar una decisión correcta en cada caso visual', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulLab() {
      const [answers, setAnswers] = useState<Record<string, string>>({})
      return (
        <VisualCaseLab
          cards={[
            {
              id: 'foto',
              title: 'Foto del grupo',
              prompt: 'La foto cambiará de audiencia.',
              body: 'El permiso depende del uso concreto.',
              options: [
                { id: 'preguntar', label: 'Preguntar antes', feedback: 'Conserva control', recommended: true },
                { id: 'publicar', label: 'Publicar sin consultar', feedback: 'La audiencia cambió' },
              ],
            },
            {
              id: 'alcance',
              title: 'Nueva audiencia',
              prompt: 'El archivo saldrá del chat.',
              body: 'Cada audiencia necesita una decisión.',
              options: [
                { id: 'consultar', label: 'Consultar de nuevo', feedback: 'Comprueba el alcance', recommended: true },
                { id: 'extender', label: 'Extender el permiso', feedback: 'Ese permiso no cubre el nuevo grupo' },
              ],
            },
            {
              id: 'retiro',
              title: 'Cambio de opinión',
              prompt: 'Una persona pide retirar la publicación.',
              body: 'El consentimiento puede retirarse.',
              options: [
                { id: 'retirar', label: 'Detener y retirar', feedback: 'Reduce la difusión', recommended: true },
                { id: 'mantener', label: 'Mantener la copia', feedback: 'La decisión puede cambiar' },
              ],
            },
          ]}
          answers={answers}
          prompt="Decide en cada situación."
          visual={visual}
          completed={false}
          saving={false}
          onChange={setAnswers}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulLab />)

    expectPuzzleImages(3)
    await user.click(screen.getByRole('button', { name: 'Preguntar antes' }))
    await user.click(screen.getByRole('button', { name: 'Extender el permiso' }))
    await user.click(screen.getByRole('button', { name: 'Detener y retirar' }))
    await user.click(screen.getByRole('button', { name: 'Comprobar decisiones' }))

    expect(screen.getByText('Ese permiso no cubre el nuevo grupo')).toBeVisible()
    expect(screen.getByText('El permiso depende del uso concreto.')).toBeVisible()
    expect(onCompletion).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Consultar de nuevo' }))
    await user.click(screen.getByRole('button', { name: 'Comprobar decisiones' }))
    expect(onCompletion).toHaveBeenCalledWith(true, {
      classifications: {
        foto: 'preguntar',
        alcance: 'consultar',
        retiro: 'retirar',
      },
    })
  })

  it('enseña a recuperar control sin exigir una elección final redundante', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulPuzzle() {
      const [exploredOptionIds, setExploredOptionIds] = useState<string[]>([])
      const [chosenOptionId, setChosenOptionId] = useState<string>()
      const [recoveryChoices, setRecoveryChoices] = useState<Record<string, string>>({})
      return (
        <DecisionMapPuzzle
          options={[
            {
              id: 'pausar',
              label: 'Pausar y buscar apoyo',
              feedback: 'Conserva opciones',
              recommended: true,
              follow_up_prompt: '¿Cómo preparas el apoyo?',
              principle: 'El apoyo acompaña una decisión concreta.',
              follow_up_options: [
                { id: 'plan', label: 'Definir objetivo y canal', feedback: 'Conserva control', recommended: true },
                { id: 'improvisar', label: 'Dejar que alguien decida', feedback: 'El apoyo no debe sustituir tu voz' },
              ],
            },
            {
              id: 'responder',
              label: 'Responder de inmediato',
              feedback: 'Puede aumentar el riesgo',
              follow_up_prompt: '¿Cómo detienes la escalada?',
              principle: 'Pausar permite cambiar el contexto.',
              follow_up_options: [
                { id: 'detener', label: 'Pausar y cambiar de canal', feedback: 'Recupera opciones', recommended: true },
                { id: 'insistir', label: 'Seguir discutiendo', feedback: 'Seguir bajo presión reduce tus opciones' },
              ],
            },
            {
              id: 'publicar',
              label: 'Publicar para pedir opiniones',
              feedback: 'Expone información',
              follow_up_prompt: '¿Cómo reduces la exposición?',
              principle: 'La evidencia se conserva en privado.',
              follow_up_options: [
                { id: 'retirar', label: 'Retirar y resguardar', feedback: 'Reduce el daño', recommended: true },
                { id: 'ampliar', label: 'Difundir a más personas', feedback: 'Aumenta la exposición' },
              ],
            },
          ]}
          exploredOptionIds={exploredOptionIds}
          chosenOptionId={chosenOptionId}
          recoveryChoices={recoveryChoices}
          completed={false}
          saving={false}
          prompt="Compara los caminos."
          visual={visual}
          onChange={(nextIds, nextChoice, nextRecoveries) => {
            setExploredOptionIds(nextIds)
            setChosenOptionId(nextChoice)
            setRecoveryChoices(nextRecoveries)
          }}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulPuzzle />)
    expectPuzzleImages(3)
    await user.click(screen.getByRole('button', { name: /Explorar camino 1: Pausar y buscar apoyo/ }))
    await user.click(screen.getByRole('button', { name: /Explorar camino 2: Responder de inmediato/ }))
    await user.click(screen.getByRole('button', { name: /Explorar camino 3: Publicar para pedir opiniones/ }))
    await user.click(screen.getByRole('button', { name: /Definir objetivo y canal/ }))
    await user.click(screen.getByRole('button', { name: /Seguir discutiendo/ }))
    await user.click(screen.getByRole('button', { name: /Retirar y resguardar/ }))
    await user.click(screen.getByRole('button', { name: /Comprobar decisiones/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/reduce tus opciones/i)
    expect(onCompletion).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: /Pausar y cambiar de canal/ }))
    await user.click(screen.getByRole('button', { name: /Comprobar decisiones/ }))
    expect(onCompletion).toHaveBeenCalledWith(true, {
      selected_items: ['pausar', 'responder', 'publicar'],
      classifications: {
        pausar: 'plan',
        responder: 'detener',
        publicar: 'retirar',
      },
      chosen_option: 'pausar',
    })
  })

  it('construye y compara respuestas dentro de un diálogo', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulDialogue() {
      const [explored, setExplored] = useState<string[]>([])
      const [chosen, setChosen] = useState<string>()
      return (
        <DialogueBuilderPuzzle
          options={[
            { id: 'ataque', label: 'Responder con una amenaza', feedback: 'Escala la situación' },
            { id: 'limite', label: 'Marcar un límite claro', feedback: 'Conserva el control', recommended: true },
          ]}
          exploredOptionIds={explored}
          chosenOptionId={chosen}
          completed={false}
          saving={false}
          prompt="Construye una respuesta."
          visual={visual}
          onChange={(nextIds, nextChoice) => {
            setExplored(nextIds)
            setChosen(nextChoice)
          }}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulDialogue />)
    expect(screen.getByRole('region', { name: 'Simulador de conversación' })).toBeVisible()
    expect(screen.getByText(/Conversación simulada · no se envía nada/)).toBeVisible()
    expectPuzzleImages(2)
    await user.click(screen.getByRole('button', { name: /Probar respuesta 1: Responder con una amenaza/ }))
    expect(screen.getByText('Escala la situación')).toBeVisible()
    await user.click(screen.getByRole('button', { name: /Probar respuesta 2: Marcar un límite claro/ }))
    await user.click(screen.getByRole('button', { name: /Elegir respuesta final 2: Marcar un límite claro/ }))
    expect(onCompletion).toHaveBeenCalledWith(true, {
      selected_items: ['ataque', 'limite'],
      chosen_option: 'limite',
    })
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

  it('clasifica tarjetas en grupos sin repetir el puzzle de conexiones', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulClassification() {
      const [classifications, setClassifications] = useState<Record<string, string>>({})
      return (
        <ClassificationPuzzle
          categories={[
            { id: 'informar', label: 'Preguntar', description: 'Aclara reglas' },
            { id: 'decidir', label: 'Decidir', description: 'Conserva la elección' },
          ]}
          items={[
            { id: 'registro', label: 'Qué se registra', detail: 'Pregunta al servicio', category: 'informar' },
            { id: 'apoyo', label: 'Con quién acudir', detail: 'Decisión personal', category: 'decidir' },
          ]}
          classifications={classifications}
          prompt="Clasifica las tarjetas."
          visual={visual}
          completed={false}
          saving={false}
          onChange={setClassifications}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulClassification />)
    expectPuzzleImages(2)
    await user.click(screen.getAllByRole('button', { name: 'Preguntar' })[0])
    await user.click(screen.getAllByRole('button', { name: 'Preguntar' })[1])
    await user.click(screen.getByRole('button', { name: 'Comprobar clasificación' }))
    expect(onCompletion).not.toHaveBeenCalled()
    expect(screen.getAllByRole('button', { name: 'Preguntar' })[0]).toBeDisabled()
    expect(screen.getAllByRole('button', { name: 'Decidir' })[0]).toBeDisabled()
    expect(screen.getByText('Clasificación confirmada')).toBeVisible()
    await user.click(screen.getAllByRole('button', { name: 'Decidir' })[1])
    await user.click(screen.getByRole('button', { name: 'Comprobar clasificación' }))
    expect(onCompletion).toHaveBeenCalledWith(true)
  })

  it('construye un kit seleccionando herramientas y descartando distractores', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulToolkit() {
      const [selected, setSelected] = useState<string[]>([])
      return (
        <ToolkitPuzzle
          items={[
            { id: 'apoyo', label: 'Buscar apoyo', detail: 'Acompañamiento', recommended: true },
            { id: 'registro', label: 'Conservar hechos', detail: 'Contexto privado', recommended: true },
            { id: 'publicar', label: 'Publicar capturas', detail: 'Aumenta la exposición', recommended: false },
          ]}
          selectedItemIds={selected}
          prompt="Construye el kit."
          visual={visual}
          completed={false}
          saving={false}
          onChange={setSelected}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulToolkit />)
    expectPuzzleImages(3)
    await user.click(screen.getByRole('button', { name: /Buscar apoyo/ }))
    await user.click(screen.getByRole('button', { name: /Publicar capturas/ }))
    await user.click(screen.getByRole('button', { name: 'Comprobar herramientas' }))
    expect(onCompletion).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: /Buscar apoyo/ })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: /Publicar capturas/ }))
    await user.click(screen.getByRole('button', { name: /Conservar hechos/ }))
    await user.click(screen.getByRole('button', { name: 'Comprobar herramientas' }))
    expect(onCompletion).toHaveBeenCalledWith(true)
  })

  it('aplica el aprendizaje construyendo una respuesta por partes', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulApplication() {
      const [selected, setSelected] = useState<string[]>([])
      return (
        <ApplicationBuilderPuzzle
          slots={[
            {
              id: 'hecho',
              label: 'Hecho',
              prompt: 'Describe lo ocurrido.',
              options: [
                { id: 'preciso', label: 'Detecté actividad extraña.', feedback: 'Describe el hecho.', recommended: true },
                { id: 'culpa', label: 'Alguien arruinó todo.', feedback: 'Evita culpar sin comprobar.' },
              ],
            },
            {
              id: 'accion',
              label: 'Acción',
              prompt: 'Reduce el riesgo.',
              options: [
                { id: 'canal', label: 'Confirmaré por el canal habitual.', feedback: 'Permite verificar.', recommended: true },
                { id: 'codigo', label: 'Envíame el código.', feedback: 'No compartas códigos.' },
              ],
            },
          ]}
          selectedItemIds={selected}
          prompt="Construye un aviso para un caso nuevo."
          visual={visual}
          completed={false}
          saving={false}
          onChange={setSelected}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulApplication />)
    expectPuzzleImages(4)
    await user.click(screen.getByRole('button', { name: /Detecté actividad extraña/ }))
    await user.click(screen.getByRole('button', { name: /Confirmaré por el canal habitual/ }))
    expect(screen.getByText('Detecté actividad extraña. Confirmaré por el canal habitual.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Comprobar respuesta' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['preciso', 'canal'] })
  })

  it('conserva las partes correctas y permite corregir solo la parte marcada', async () => {
    const user = userEvent.setup()
    const onCompletion = vi.fn().mockResolvedValue(undefined)

    function StatefulApplication() {
      const [selected, setSelected] = useState<string[]>([])
      return (
        <ApplicationBuilderPuzzle
          slots={[
            {
              id: 'hecho',
              label: 'Hecho',
              prompt: 'Describe lo ocurrido.',
              options: [
                { id: 'preciso', label: 'Detecté actividad extraña.', feedback: 'Describe el hecho.', recommended: true },
                { id: 'culpa', label: 'Alguien arruinó todo.', feedback: 'Evita culpar sin comprobar.' },
              ],
            },
            {
              id: 'accion',
              label: 'Acción',
              prompt: 'Reduce el riesgo.',
              options: [
                { id: 'canal', label: 'Confirmaré por el canal habitual.', feedback: 'Permite verificar.', recommended: true },
                { id: 'codigo', label: 'Envíame el código.', feedback: 'No compartas códigos.' },
              ],
            },
          ]}
          selectedItemIds={selected}
          prompt="Construye un aviso para un caso nuevo."
          visual={visual}
          completed={false}
          saving={false}
          onChange={setSelected}
          onCompletion={onCompletion}
        />
      )
    }

    render(<StatefulApplication />)
    const correctFirstPiece = screen.getByRole('button', { name: /Detecté actividad extraña/ })
    await user.click(correctFirstPiece)
    await user.click(screen.getByRole('button', { name: /Envíame el código/ }))
    await user.click(screen.getByRole('button', { name: 'Comprobar respuesta' }))
    expect(correctFirstPiece).toBeDisabled()
    expect(screen.getByText('No compartas códigos.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Confirmaré por el canal habitual/ }))
    await user.click(screen.getByRole('button', { name: 'Comprobar respuesta' }))
    expect(onCompletion).toHaveBeenCalledWith(true, { selected_items: ['preciso', 'canal'] })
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
