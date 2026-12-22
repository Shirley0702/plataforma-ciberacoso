import { getPasswordRules } from '../../account/utils/accountSummary'

/** Requisitos de la contraseña, marcados a medida que se cumplen. */
export function PasswordRules({ id, password, hasError }: { id: string; password: string; hasError: boolean }) {
  return (
    <ul className={`register-rules${hasError ? ' has-error' : ''}`} id={id}>
      {getPasswordRules(password).rules.map((rule) => (
        <li className={rule.ok ? 'is-ok' : ''} key={rule.label}>
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
            <path d={rule.ok ? 'm5 12.5 4.5 4.5L19 7.5' : 'M12 11.9v.2'} />
          </svg>
          {rule.label}
          <span className="visually-hidden">{rule.ok ? ': cumplido' : ': pendiente'}</span>
        </li>
      ))}
    </ul>
  )
}
