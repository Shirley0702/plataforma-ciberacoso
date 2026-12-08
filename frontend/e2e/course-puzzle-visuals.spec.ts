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
  await expect(page.locator('.visual-case-card')).toHaveCount(3)
  await expect(page.locator('.visual-case-options button')).toHaveCount(6)
  await expect(page.getByRole('button', { name: 'Comprobar decisiones' })).toBeDisabled()
  await expect(page.locator('.puzzle-piece-image').first()).toBeVisible()
  await expect(page.locator('.puzzle-piece-image img').first()).toHaveAttribute(
    'src',
    /\/assets\/course-videos\/narrative\/atlases\/.+\/act-0[1-4]\.png$/,
  )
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
