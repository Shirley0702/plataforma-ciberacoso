const STEPS = ['Tus datos', 'Contraseña', 'Código']

export function RegistrationSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="register-steps" aria-label="Pasos para crear tu cuenta">
      {STEPS.map((label, index) => {
        const step = index + 1
        const done = step < current
        return (
          <li className={done ? 'is-done' : step === current ? 'is-current' : ''} aria-current={step === current ? 'step' : undefined} key={label}>
            <span aria-hidden="true">
              {done ? <svg viewBox="0 0 24 24" width="14" height="14"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg> : step}
            </span>
            {label}
            {done && <span className="visually-hidden">: completado</span>}
          </li>
        )
      })}
    </ol>
  )
}
