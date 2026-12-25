import { api } from '../../../shared/api/httpClient'
import type { CertificateData } from '../../course/types'

/** Descarga el PDF de un certificado propio. */
export async function downloadCertificateFile(certificate: CertificateData) {
  const response = await api.get(certificate.download_url, { responseType: 'blob' })
  const downloadUrl = URL.createObjectURL(response.data)
  const anchor = document.createElement('a')
  anchor.href = downloadUrl
  anchor.download = `certificado-${certificate.verification_code}.pdf`
  anchor.click()
  URL.revokeObjectURL(downloadUrl)
}
