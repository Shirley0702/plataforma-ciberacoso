import { BrandMark } from './BrandMark'

export function LoadingScreen({ label = 'Cargando tu espacio seguro…' }: { label?: string }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <BrandMark />
      <div className="spinner-border text-primary" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}
