import { expect, test, type Page } from '@playwright/test'


function courseEntryButton(page: Page) {
  return page.getByRole('button', {
    name: /Continuar curso|Comenzar módulo|Volver al curso/,
  }).first()
}

function nextActivityButton(page: Page) {
  return page.getByRole('button', { name: /Siguiente actividad/ })
}

async function ensurePersonalizedRoute(page: Page) {
  await page.goto('/curso')
  const evaluationLink = page.getByRole('link', { name: 'Volver a la evaluación' })
  await expect(
    evaluationLink.or(courseEntryButton(page)).or(nextActivityButton(page)).first(),
  ).toBeVisible()

  if (!await evaluationLink.isVisible()) return

  await page.goto('/evaluacion')
  await expect(page.getByText('Escenario 1 de 16')).toBeVisible()
  for (let scenario = 1; scenario <= 16; scenario += 1) {
    await page.getByRole('radio').first().check()
    await page.getByRole('button', {
      name: scenario === 16 ? 'Generar mi curso personalizado' : 'Siguiente escenario',
    }).click()
  }
  await expect(page).toHaveURL(/\/panel$/)
  await page.goto('/curso')
  await expect(courseEntryButton(page).or(nextActivityButton(page)).first()).toBeVisible()
}

test('muestra ilustraciones dentro del primer laboratorio visual', async ({ page }) => {
  const demoPassword = process.env.E2E_DEMO_PASSWORD
  test.skip(!demoPassword, 'Se requiere la contraseña demo local.')

  await page.goto('/acceso')
  await page.getByLabel('Correo institucional').fill('demo')
  await page.locator('#password').fill(demoPassword as string)
  await page.getByRole('button', { name: 'Entrar a mi espacio' }).click()
  await expect(page).toHaveURL(/\/inicio$/)
  await ensurePersonalizedRoute(page)

  const nextActivity = nextActivityButton(page)
  const continueButton = courseEntryButton(page)
  if (!await nextActivity.isVisible()) {
    await expect(continueButton).toBeVisible()
    await continueButton.click()
  }

  await expect(nextActivity).toBeVisible()
  if (await nextActivity.isDisabled()) {
    const courseVideo = page.locator('.video-frame video')
    await expect(courseVideo).toBeVisible()
    await courseVideo.dispatchEvent('ended')
  }
  await expect(nextActivity).toBeEnabled()
  await nextActivity.click()

  await expect(page.locator('.learning-activity')).toBeVisible()
  await expect(page.getByText('Laboratorio visual', { exact: true }).first()).toBeVisible()
  const story = page.getByRole('list', { name: 'Historia' })
  if (await story.isVisible()) {
    await expect(page.locator('.story-panel')).toHaveCount(4)
    for (const index of [0, 1, 2, 3]) {
      await page.locator(`[data-piece-id="vineta-${index}"]`).click()
      await page.getByRole('button', { name: new RegExp(`en el cuadro ${index + 1}$`) }).click()
    }
  }
  await expect(page.locator('.socket-zone')).toHaveCount(3)
  if (await page.getByText('Laboratorio resuelto', { exact: true }).isVisible()) {
    await expect(page.locator('.socket-zone .socket-piece.is-locked')).toHaveCount(3)
  } else {
    await expect(page.locator('.socket-tray .socket-piece')).toHaveCount(6)
    await expect(page.getByRole('button', { name: 'Pedir una pista' })).toBeEnabled()
    await expect(page.getByRole('button', { name: 'Comprobar' })).toBeDisabled()
  }
  await expect(page.locator('.puzzle-piece-image').first()).toBeVisible()
  await expect(page.locator('.puzzle-piece-image img').first()).toHaveAttribute(
    'src',
    /\/assets\/course-videos\/narrative\/atlases\/.+\/act-0[1-4]\.png$/,
  )
  const progressPanelLayout = await page.getByRole('complementary', {
    name: 'Panel de progreso del curso',
  }).evaluate((element) => {
    const bounds = element.getBoundingClientRect()
    const visibleLabels = [
      ...element.querySelectorAll(
        '.unit-tab-copy strong, .module-route-group > header strong, .module-item-copy small',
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
    expect(progressPanelLayout.width).toBe(252)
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
    })).toEqual({ left: 78, right: viewport.width - 252 })
  } else {
    expect(progressPanelLayout.position).toBe('static')
  }
  const activityWidth = await page.locator('.interactive-activity').evaluate(
    (element) => element.getBoundingClientRect().width,
  )
  const cardWidths = await page.locator('.visual-case-card').evaluateAll(
    (elements) => elements.map((element) => element.getBoundingClientRect().width),
  )
  if (activityWidth >= 860) {
    expect(cardWidths.every((width) => width >= 240)).toBe(true)
  }
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)
})
