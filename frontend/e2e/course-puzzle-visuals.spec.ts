import { expect, test, type Page } from '@playwright/test'


function courseEntryButton(page: Page) {
  return page.getByRole('button', {
    name: /Continuar curso|Comenzar módulo|Empezar el curso|Continuar el curso|Volver al curso/,
  }).first()
}

function nextActivityButton(page: Page) {
  return page.locator('.course-next-button')
}

async function ensurePersonalizedRoute(page: Page) {
  await page.goto('/curso')
  const evaluationLink = page.getByRole('link', { name: 'Empezar la evaluación' })
  await expect(
    evaluationLink.or(courseEntryButton(page)).or(nextActivityButton(page)).first(),
  ).toBeVisible()

  if (!await evaluationLink.isVisible()) return

  await page.goto('/evaluacion')
  await expect(page.getByText('Escenario 1 de 18')).toBeVisible()
  for (let scenario = 1; scenario <= 18; scenario += 1) {
    await page.getByRole('radio').first().check()
    await page.getByRole('button', {
      name: scenario === 18 ? 'Ver mi resultado' : 'Siguiente',
    }).click()
  }
  await expect(page).toHaveURL(/\/evaluacion\/resultado$/)
  await page.goto('/curso')
  await expect(courseEntryButton(page).or(nextActivityButton(page)).first()).toBeVisible()
}

test('muestra ilustraciones dentro del primer laboratorio visual', async ({ page }) => {
  const demoPassword = process.env.E2E_DEMO_PASSWORD
  test.skip(!demoPassword, 'Se requiere la contraseña demo local.')

  await page.goto('/acceso')
  await page.getByLabel('Correo institucional').fill('demo')
  await page.locator('#password').fill(demoPassword as string)
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page).toHaveURL(/\/inicio$/)
  await ensurePersonalizedRoute(page)

  const nextActivity = nextActivityButton(page)
  const continueButton = courseEntryButton(page)
  if (!await nextActivity.isVisible()) {
    await expect(continueButton).toBeVisible()
    await continueButton.click()
  }

  await expect(nextActivity).toBeVisible()
  // El curso se abre en el paso pendiente: con el video ya visto, va directo al laboratorio.
  const courseVideo = page.locator('.video-frame video')
  const visualLab = page.getByRole('region', { name: 'Laboratorio visual' })
  await expect(courseVideo.or(visualLab).first()).toBeVisible()
  if (await courseVideo.isVisible()) {
    if (await nextActivity.isDisabled()) await courseVideo.dispatchEvent('ended')
    await expect(nextActivity).toBeEnabled()
    await nextActivity.click()
  }

  await expect(page.locator('.learning-activity')).toBeVisible()
  await expect(visualLab).toBeVisible()
  if (await page.getByText('Laboratorio resuelto', { exact: true }).isVisible()) {
    await expect(page.locator('.swipe-summary li')).toHaveCount(3)
  } else {
    // «Desliza la carta»: una situación a la vez, con dos respuestas a los lados.
    await expect(page.locator('.swipe-card')).toHaveCount(1)
    await expect(page.locator('.swipe-side')).toHaveCount(2)
    await expect(page.getByText(/de 3 cartas/)).toBeVisible()
    // La única pista se abre después del primer error.
    await expect(page.getByRole('button', { name: /pista/i })).toHaveCount(0)
  }
  await expect(page.locator('.puzzle-piece-image').first()).toBeVisible()
  await expect(page.locator('.puzzle-piece-image img').first()).toHaveAttribute(
    'src',
    /\/assets\/course-videos\/narrative\/pieces\/.+\/guided-[1-4]\.webp$/,
  )
  const progressPanelLayout = await page.getByRole('complementary', {
    name: 'Panel de progreso del curso',
  }).evaluate((element) => {
    const bounds = element.getBoundingClientRect()
    const visibleLabels = [
      ...element.querySelectorAll(
        '.course-progress-current strong, .module-route-toggle strong, .module-item-copy strong',
      ),
    ].filter((label) => label.getClientRects().length > 0)
    return {
      position: getComputedStyle(element).position,
      right: bounds.right,
      bottom: bounds.bottom,
      width: bounds.width,
      clippedLabels: visibleLabels.filter((label) => (
        label.scrollWidth > label.clientWidth || label.scrollHeight > label.clientHeight
      )).length,
    }
  })
  const viewport = page.viewportSize()
  expect(progressPanelLayout.clippedLabels).toBe(0)
  if (viewport && viewport.width > 1050) {
    expect(progressPanelLayout.position).toBe('fixed')
    expect(progressPanelLayout.width).toBe(288)
    expect(progressPanelLayout.right).toBe(viewport.width)
    expect(progressPanelLayout.bottom).toBe(viewport.height)

    const sidebar = page.locator('#navegacion-principal')
    const progressPanel = page.getByRole('complementary', {
      name: 'Panel de progreso del curso',
    })
    const mainContent = page.locator('.main-content')
    await expect(sidebar).toHaveCSS('width', '78px')
    await sidebar.hover()
    await expect(sidebar).toHaveCSS('width', '268px')
    await expect(progressPanel).toBeHidden()
    await expect.poll(async () => mainContent.evaluate((element) => {
      const bounds = element.getBoundingClientRect()
      return { left: bounds.left, right: bounds.right }
    })).toEqual({ left: 268, right: viewport.width })

    await page.locator('.course-main-column').hover({ position: { x: 20, y: 20 } })
    await expect(sidebar).toHaveCSS('width', '78px')
    await expect(progressPanel).toBeVisible()
    await expect.poll(async () => mainContent.evaluate((element) => {
      const bounds = element.getBoundingClientRect()
      return { left: bounds.left, right: bounds.right }
    })).toEqual({ left: 78, right: viewport.width - 288 })
  } else {
    expect(progressPanelLayout.position).toBe('static')
  }
  const activityWidth = await page.locator('.interactive-activity').evaluate(
    (element) => element.getBoundingClientRect().width,
  )
  const cardWidths = await page.locator('.swipe-card').evaluateAll(
    (elements) => elements.map((element) => element.getBoundingClientRect().width),
  )
  if (activityWidth >= 860) {
    expect(cardWidths.every((width) => width >= 220)).toBe(true)
  }
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)
})
