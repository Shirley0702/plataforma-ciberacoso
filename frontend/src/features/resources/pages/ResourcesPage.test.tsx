import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ResourcesPage } from './ResourcesPage'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))
vi.mock('../../../shared/api/httpClient', () => ({ api: { get }, getErrorMessage: () => 'Error' }))

it('ofrece una sola llamada al 9-1-1 y conserva los demás recursos', async () => {
  const resource = { description: 'Descripción', url: '', emergency: false }
  get.mockResolvedValue({
    data: [
      { ...resource, id: 1, name: 'ECU 911', phone: '9-1-1', emergency: true },
      { ...resource, id: 2, name: 'Fiscalía General del Estado', phone: '1800-DELITO (335486)' },
      { ...resource, id: 3, name: 'Ministerio de Educación', phone: '' },
    ],
  })
  render(<ResourcesPage />)

  expect(await screen.findByRole('heading', { name: 'Fiscalía General del Estado' })).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Ministerio de Educación' })).toBeVisible()
  expect(screen.getAllByRole('link', { name: /9-1-1/ })).toHaveLength(1)
})
