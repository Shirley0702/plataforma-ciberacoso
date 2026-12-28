import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'


const demoPassword = process.env.E2E_DEMO_PASSWORD

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .exclude('.video-frame iframe, .video-frame video')
    .analyze()
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
}

async function followMainNavigation(page: Page, linkName: string) {
  const menuButton = page.locator('button[aria-controls="navegacion-principal"]')
  if (await menuButton.isVisible()) {
    await menuButton.press('Enter')
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  } else {
    const sidebar = page.locator('#navegacion-principal')
    if (await sidebar.evaluate((element) => element.classList.contains('sidebar-collapsed'))) {
      await sidebar.hover()
      await expect(sidebar).not.toHaveClass(/sidebar-collapsed/)
      await expect(sidebar).toHaveCSS('width', '268px')
    }
  }
  await page.getByRole('link', { name: linkName, exact: true }).click()
}

test('protege el sistema y completa el recorrido diagnóstico personalizado', async ({ page }) => {
  test.skip(!demoPassword, 'Define E2E_DEMO_PASSWORD para ejecutar el recorrido real.')

  const entryResponse = await page.goto('/')
  const contentSecurityPolicy = entryResponse?.headers()['content-security-policy'] ?? ''
  expect(contentSecurityPolicy).toContain("script-src 'self'")
  expect(contentSecurityPolicy).not.toContain('youtube')
  await expect(page).toHaveURL(/\/acceso$/)
  await expect(page.getByRole('heading', { name: 'Inicia sesión' })).toBeVisible()
  await expectAccessible(page)

  await page.getByRole('link', { name: 'Crear una cuenta' }).click()
  await expect(page).toHaveURL(/\/registro$/)
  await expect(page.getByRole('heading', { name: 'Crea tu cuenta' })).toBeVisible()
  await expectAccessible(page)

  await page.evaluate(() => sessionStorage.setItem('cibersegura_pending_email', 'prueba@universidad.edu'))
  await page.goto('/verificar-correo')
  await expect(page.getByRole('heading', { name: 'Revisa tu correo' })).toBeVisible()
  await expectAccessible(page)
  await page.getByRole('link', { name: 'Cambiar correo' }).click()
  await page.getByRole('link', { name: 'Iniciar sesión' }).click()
  await expect(page).toHaveURL(/\/acceso$/)
  // React Router cambia la URL antes de reemplazar la pantalla de registro; se espera al
  // formulario de acceso para no escribir en el de registro, que también tiene «Correo institucional».
  await expect(page.getByRole('heading', { name: 'Inicia sesión' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Crea tu cuenta' })).toHaveCount(0)

  await page.getByLabel('Correo institucional').fill('demo')
  await page.locator('#password').fill(demoPassword as string)
  await expect(page.getByLabel('Correo institucional')).toHaveValue('demo')
  const [authenticationResponse] = await Promise.all([
    page.waitForResponse((response) => (
      response.url().endsWith('/api/auth/token/')
        && response.request().method() === 'POST'
    )),
    page.locator('form').evaluate((form: HTMLFormElement) => form.requestSubmit()),
  ])
  expect(authenticationResponse.status()).toBe(200)
  await expect(page).toHaveURL(/\/inicio$/, { timeout: 15_000 })
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hola')
  await expectAccessible(page)

  await followMainNavigation(page, 'Evaluación')
  await expect(page).toHaveURL(/\/evaluacion$/)
  // El usuario demo se comparte entre navegadores: desde la segunda vuelta ya tiene ruta y se
  // le avisa antes de repetir.
  const firstScenario = page.getByText('Escenario 1 de 18')
  const repeatButton = page.getByRole('button', { name: 'Repetir evaluación' })
  await expect(firstScenario.or(repeatButton)).toBeVisible()
  if (await repeatButton.isVisible()) {
    await expectAccessible(page)
    await repeatButton.click()
  }
  await expect(firstScenario).toBeVisible()
  // Las entradas deslizadas no deben ensanchar la página en el celular.
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()?.width ?? 0,
  )
  await expectAccessible(page)

  for (let scenario = 1; scenario <= 18; scenario += 1) {
    await page.getByRole('radio').first().check()
    const buttonName = scenario === 18
      ? 'Ver mi resultado'
      : 'Siguiente'
    await page.getByRole('button', { name: buttonName }).click()
  }

  await expect(page).toHaveURL(/\/evaluacion\/resultado$/)
  await expect(page.getByRole('heading', { name: /^Nivel (alto|medio|inicial)$/ })).toBeVisible()
  await expect(page.getByRole('list', { name: 'Nivel en cada tema' }).getByRole('listitem')).toHaveCount(6)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()?.width ?? 0,
  )
  await expectAccessible(page)
  await page.getByRole('link', { name: 'Ver mi ruta' }).click()
  await expect(page).toHaveURL(/\/inicio$/)
  await expect(page.getByRole('list', { name: 'Tus cursos' })).toBeVisible()
  await expectAccessible(page)

  await page.locator('.home-scene-copy').getByRole('link', { name: /^(Empezar|Continuar)$/ }).click()
  await expect(page).toHaveURL(/\/curso$/)
  await expect(page.locator('.sidebar')).toHaveClass(/sidebar-collapsed/)
  await expect(page.getByRole('complementary', { name: 'Panel de progreso del curso' })).toBeVisible()
  await expect(page.getByRole('progressbar', { name: 'Tu progreso' })).toBeAttached()
  // «Salir rápido» vuelve al Inicio sin cerrar la sesión.
  await page.getByRole('button', { name: 'Salir rápido' }).click()
  await expect(page).toHaveURL(/\/inicio$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hola')
  await page.goBack()
  await expect(page).toHaveURL(/\/curso$/)
  await expect(page.getByRole('complementary', { name: 'Panel de progreso del curso' })).toBeVisible()
  const progressDetailButton = page.getByRole('button', { name: 'Ver módulos' })
  if (await progressDetailButton.isVisible()) await progressDetailButton.click()
  await expect(page.getByRole('navigation', { name: 'Cursos de la ruta personalizada' })).toBeVisible()
  await page.getByRole('button', { name: /Bienvenida al curso/ }).click()
  await expect(page.getByRole('heading', { name: 'Tu recorrido' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Lo que lograrás' })).toBeVisible()
  await expect(page.locator('.learning-activity')).toHaveCount(0)
  // En el celular la lista se cierra al elegir: se abre otra vez para revisar los cursos.
  if (await progressDetailButton.isVisible()) await progressDetailButton.click()
  await expect(page.getByRole('button', { name: /Curso \d+.*Disponible/ })).toBeVisible()
  const blockedCourse = page.getByRole('button', { name: /Curso \d+.*Bloqueada/ }).first()
  if (await blockedCourse.isVisible()) await expect(blockedCourse).toBeDisabled()
  await expect(page.getByText(/Tu avance se guarda solo · Sin datos personales/)).toBeVisible()
  // Otra prueba puede haber dejado avance con el mismo usuario demo: entonces continúa en lo pendiente.
  await page.getByRole('button', { name: /^(Empezar|Continuar) el curso$/ }).click()
  await expect(page.locator('.learning-activity')).toHaveCount(1)
  if (await page.locator('.video-frame').count() === 0) {
    await page.getByRole('button', { name: 'Anterior' }).click()
  }
  await expect(page.getByRole('region', { name: 'Video de aprendizaje' })).toBeVisible()
  await expect(page.locator('.course-page')).toHaveClass(/course-theme-/)
  const courseVideo = page.locator('.video-frame video')
  await expect(courseVideo).toHaveCount(1)
  await expect(courseVideo).toHaveAttribute('src', /\/assets\/course-videos\/narrative\/videos\/.+\.mp4$/)
  await expect(courseVideo).toHaveAttribute('poster', /\/assets\/course-videos\/narrative\/posters\/.+\.jpg$/)
  await expect(courseVideo.locator('track')).toHaveAttribute('src', /\/assets\/course-videos\/narrative\/captions\/.+\.vtt$/)
  await expect(page.getByText('Producción original CiberSegura · Ecuador.', { exact: false })).toBeVisible()
  await expect(page.getByRole('checkbox')).toHaveCount(0)
  await expect(page.getByRole('status').filter({ hasText: /Mira hasta el final para seguir|Visto · ya puedes seguir/ })).toBeVisible()
  await expect(page.locator('.course-next-button')).toBeVisible()
  await expect(page.getByText(/resumen accesible/i)).toHaveCount(0)
  if (await progressDetailButton.isVisible()) await progressDetailButton.click()
  await expect(page.getByRole('navigation', { name: 'Módulos y actividades del curso' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Evaluar la plataforma' })).toHaveCount(0)
  await expectAccessible(page)

  await followMainNavigation(page, 'Recursos')
  await expect(page).toHaveURL(/\/recursos$/)
  await expect(page.getByRole('heading', { name: 'Ayuda oficial en Ecuador' })).toBeVisible()
  await expect(page.locator('.sidebar')).not.toHaveClass(/sidebar-collapsed/)
  await expect.poll(
    () => page.locator('.sidebar').evaluate((element) => getComputedStyle(element).width),
  ).toBe('268px')
  await expectAccessible(page)

})
