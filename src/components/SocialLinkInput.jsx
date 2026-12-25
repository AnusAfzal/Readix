import { useId } from 'react';
import { AlertCircle } from 'lucide-react';

export default function SocialLinkInput({
  label,
  name,
  type = 'url',
  icon: Icon,
  value,
  onChange,
  onBlur,
  placeholder,
  hint,
  error,
  autoComplete,
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : null;
  const errorId = error ? `${id}-error` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-[13px] font-medium"
        style={{ color: 'var(--text-primary)' }}
      >
        {Icon && (
          <Icon
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: 'var(--text-muted)' }}
            aria-hidden="true"
          />
        )}
        <span>{label}</span>
      </label>

      {hint && (
        <span id={hintId} className="-mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
          {hint}
        </span>
      )}

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        className="readix-input w-full px-3.5 py-2.5 text-base sm:text-[13px]"
      />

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
