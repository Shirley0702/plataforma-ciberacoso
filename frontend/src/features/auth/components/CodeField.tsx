import type { Ref } from 'react'

export const CODE_LENGTH = 6

interface CodeFieldProps {
  id: string
  value: string
  onChange: (value: string) => void
  inputRef?: Ref<HTMLInputElement>
  hasError?: boolean
  errorId?: string
  autoFocus?: boolean
}

/** Un solo campo real: permite pegar y autocompletar el código; las casillas solo lo muestran. */
export function CodeField({
  id, value, onChange, inputRef, hasError = false, errorId, autoFocus = false,
}: CodeFieldProps) {
  return (
    <div className={`code-field${hasError ? ' has-error' : ''}`}>
      <input
        id={id}
        ref={inputRef}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={CODE_LENGTH}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, '').slice(0, CODE_LENGTH))}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        autoFocus={autoFocus}
        required
      />
      <div className="code-cells" aria-hidden="true">
        {Array.from({ length: CODE_LENGTH }, (_, index) => (
          <span
            className={`${value[index] ? 'is-filled' : ''}${index === Math.min(value.length, CODE_LENGTH - 1) ? ' is-next' : ''}`}
            key={index}
          >
            {value[index]}
          </span>
        ))}
      </div>
    </div>
  )
}
