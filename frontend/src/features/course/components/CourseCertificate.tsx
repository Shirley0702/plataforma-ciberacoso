import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { CertificateData } from '../types'
import { PuzzleIcon } from './PuzzleIcon'

interface CourseCertificateProps {
  certificate: CertificateData
  courseTitle: string
  studentName: string
  /** Texto con los aciertos, si se conoce el intento con el que se aprobó. */
  score: string | null
  nextCourseNumber: number | null
  onDownload: () => Promise<void>
  onNextCourse: () => void
}

export function CourseCertificate({
  certificate,
  courseTitle,
  studentName,
  score,
  nextCourseNumber,
  onDownload,
  onNextCourse,
}: CourseCertificateProps) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const firstName = studentName.split(' ')[0]
  const issuedOn = certificate.issued_at
    ? new Date(certificate.issued_at).toLocaleDateString('es-EC', {
      day: '2-digit', month: '2-digit', year: 'numeric',
    })
    : null

  const download = async () => {
    setDownloading(true)
    try {
      await onDownload()
    } finally {
      setDownloading(false)
    }
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(certificate.verification_code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="exam-certificate">
      <div className="exam-certificate-copy">
        {score && <span className="exam-pill"><PuzzleIcon name="check" size={13} /> {score}</span>}
        <h2>¡Terminaste el curso{firstName ? `, ${firstName}` : ''}!</h2>
        <p>Tu certificado ya está listo.</p>
        <div className="exam-actions">
          <button className="btn btn-primary" type="button" disabled={downloading} onClick={() => void download()}>
            <PuzzleIcon name="download" size={16} /> {downloading ? 'Descargando…' : 'Descargar PDF'}
          </button>
          {nextCourseNumber ? (
            <button className="btn btn-outline-primary" type="button" onClick={onNextCourse}>
              Ir al curso {nextCourseNumber} <PuzzleIcon name="chevron-right" size={16} />
            </button>
          ) : (
            <Link className="btn btn-outline-primary" to="/evaluar-plataforma">Evaluar la plataforma</Link>
          )}
        </div>
        <p className="exam-code">
          Código <strong>{certificate.verification_code}</strong>
          <button type="button" aria-label="Copiar código" onClick={() => void copyCode()}>
            <PuzzleIcon name={copied ? 'check' : 'copy'} size={15} />
          </button>
          <span role="status">{copied ? 'Copiado' : ''}</span>
        </p>
      </div>
      <div className="exam-paper" aria-hidden="true">
        <span className="exam-paper-title">CERTIFICADO</span>
        <small>CiberSegura certifica que</small>
        <span className="exam-paper-name">{studentName}</span>
        <small>completó el curso</small>
        <span className="exam-paper-course">{courseTitle}</span>
        <div className="exam-paper-foot">
          <small>{issuedOn}</small>
          <span className="exam-paper-stamp"><PuzzleIcon name="award" size={28} /></span>
        </div>
      </div>
    </div>
  )
}
