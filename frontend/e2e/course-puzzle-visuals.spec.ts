import { expect, test } from '@playwright/test'

test('muestra ilustraciones dentro del puzzle sin modificar el progreso', async ({ page }) => {
  const demoPassword = process.env.E2E_DEMO_PASSWORD
  test.skip(!demoPassword, 'Se requiere la contraseña demo local.')

  await page.goto('/acceso')
  await page.getByLabel('Correo institucional').fill('demo')
  await page.locator('#password').fill(demoPassword as string)
  await page.getByRole('button', { name: 'Entrar a mi espacio' }).click()
  await expect(page).toHaveURL(/\/inicio$/)
  await page.goto('/curso')

  const continueButton = page.getByRole('button', {
    name: /Continuar curso|Comenzar módulo|Volver al curso/,
  }).first()
  if (await continueButton.isVisible()) await continueButton.click()

  const nextActivity = page.getByRole('button', { name: /Siguiente actividad/ })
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
