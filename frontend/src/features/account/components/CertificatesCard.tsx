import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/context/AuthContext'
import { downloadCertificateFile } from '../../certificates/utils/downloadCertificateFile'
import { PuzzleIcon } from '../../course/components/PuzzleIcon'
import type { CertificateData } from '../../course/types'
import { api, getErrorMessage } from '../../../shared/api/httpClient'

interface EarnedCertificate extends CertificateData {
  course_title: string
  issued_at: string
  poster_url: string
}

interface CertificateList {
  certificates: EarnedCertificate[]
  has_pending_course: boolean
}

function CertificateRow({ certificate, onError }: { certificate: EarnedCertificate; onError: (message: string) => void }) {
  const [downloading, setDownloading] = useState(false)

  const download = async () => {
    setDownloading(true)
    onError('')
    try {
      await downloadCertificateFile(certificate)
    } catch (error) {
      onError(getErrorMessage(error))
    } finally {
      setDownloading(false)
    }
  }

  return (
    <li>
      <span className="account-certificate-cover">
        {certificate.poster_url ? <img src={certificate.poster_url} alt="" /> : <PuzzleIcon name="award" size={24} />}
      </span>
      <span className="account-certificate-copy">
        <strong>{certificate.course_title}</strong>
        <small>{new Date(certificate.issued_at).toLocaleDateString('es-EC', { day: '2-digit', month: '2-digit', year: 'numeric' })}</small>
      </span>
      <button className="btn btn-outline-primary" type="button" disabled={downloading} aria-label={`Descargar certificado: ${certificate.course_title}`} onClick={() => void download()}>
        <PuzzleIcon name="download" size={16} /> {downloading ? 'Descargando…' : 'Descargar'}
      </button>
    </li>
  )
}

/** Todos los certificados obtenidos, incluso los de cursos que ya no están en la ruta. */
export function CertificatesCard() {
  const { user } = useAuth()
  const [list, setList] = useState<CertificateList | null>(null)
  const [loadError, setLoadError] = useState('')
  const [downloadError, setDownloadError] = useState('')

  const load = useCallback(async () => {
    setLoadError('')
    try {
      const { data } = await api.get<CertificateList>('/courses/certificates/')
      setList(data)
    } catch (error) {
      setLoadError(getErrorMessage(error))
    }
  }, [])

  useEffect(() => { void load() }, [load])

  const total = list?.certificates.length ?? 0

  return (
    <section className="account-card account-side" aria-labelledby="account-certificates-title" aria-busy={!list && !loadError}>
      {list && total === 0 ? (
        <div className="account-empty">
          <div className="account-empty-papers" aria-hidden="true">
            <span /><span /><span><PuzzleIcon name="award" size={34} /></span>
          </div>
          <h2 id="account-certificates-title">Aquí estarán tus certificados</h2>
          {user?.has_diagnostic
            ? <Link className="btn btn-primary" to="/curso">Ir al curso</Link>
            : <Link className="btn btn-primary" to="/evaluacion">Ir a la evaluación</Link>}
        </div>
      ) : (
        <>
          <div className="account-card-head">
            <h2 id="account-certificates-title">Tus certificados</h2>
            {total > 0 && <span className="account-count">{total === 1 ? '1 obtenido' : `${total} obtenidos`}</span>}
          </div>
          {loadError && (
            <div className="account-load-error" role="alert">
              <p>{loadError}</p>
              <button className="btn btn-outline-primary" type="button" onClick={() => void load()}>Reintentar</button>
            </div>
          )}
          {downloadError && <div className="alert alert-danger" role="alert">{downloadError}</div>}
          {list && (
            <ul className="account-certificates">
              {list.certificates.map((certificate) => (
                <CertificateRow key={certificate.verification_code} certificate={certificate} onError={setDownloadError} />
              ))}
              {list.has_pending_course && (
                <li className="is-next">
                  <span className="account-certificate-cover"><PuzzleIcon name="award" size={24} /></span>
                  <span className="account-certificate-copy">Tu próximo certificado</span>
                </li>
              )}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
