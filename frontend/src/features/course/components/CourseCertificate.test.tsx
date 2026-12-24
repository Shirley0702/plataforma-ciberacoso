import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
import { CourseCertificate } from './CourseCertificate'

it('un doble clic descarga el certificado una sola vez', async () => {
  let finish: () => void = () => {}
  const onDownload = vi.fn(() => new Promise<void>((resolve) => { finish = resolve }))
  render(
    <MemoryRouter>
      <CourseCertificate
        certificate={{ verification_code: 'CERT-001', issued_at: '2026-12-24T15:00:00Z', download_url: '/x/' }}
        courseTitle="Bienestar digital"
        studentName="Ana Ruiz"
        score={null}
        nextCourseNumber={null}
        onDownload={onDownload}
        onNextCourse={vi.fn()}
      />
    </MemoryRouter>,
  )

  await userEvent.setup().dblClick(screen.getByRole('button', { name: 'Descargar PDF' }))
  expect(onDownload).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('button', { name: 'Descargando…' })).toBeDisabled()

  await act(async () => finish())
  expect(screen.getByRole('button', { name: 'Descargar PDF' })).toBeEnabled()
})
