import { useId } from 'react';
import { AlertCircle } from 'lucide-react';

export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  hint,
  error,
  required = false,
  multiline = false,
  rows = 3,
  autoComplete,
  disableCorrection = false,
  enterKeyHint,
  inputRef,
  maxLength,
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : null;
  const errorId = error ? `${id}-error` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const correctionProps = disableCorrection
    ? {
        autoCorrect: 'off',
        autoCapitalize: 'none',
        spellCheck: false,
      }
    : {};

  const sharedProps = {
    id,
    name,
    ref: inputRef,
    value,
    onChange,
    onBlur,
    placeholder,
    required,
    autoComplete,
    enterKeyHint,
    maxLength,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': describedBy,
    className: 'readix-input w-full px-3.5 py-2.5 text-base sm:text-[13px] leading-snug',
    ...correctionProps,
  };

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[13px] font-medium"
        style={{ color: 'var(--text-primary)' }}
      >
        {label}
        {required ? (
          <span className="ml-1" style={{ color: 'var(--danger)' }} aria-hidden="true">
            *
          </span>
        ) : (
          <span
            className="ml-2 text-[11px] font-normal"
            style={{ color: 'var(--text-muted)' }}
          >
            optional
          </span>
        )}
      </label>

      {hint && (
        <span
          id={hintId}
          className="-mt-1 text-xs leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {hint}
        </span>
      )}

      {multiline ? (
        <textarea
          {...sharedProps}
          type={undefined}
          rows={rows}
          className={`${sharedProps.className} min-h-[88px] resize-y`}
        />
      ) : (
        <input {...sharedProps} type={type} />
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium"
          style={{ color: 'var(--danger)' }}
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
