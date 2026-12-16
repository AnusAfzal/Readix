import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function StepNavigation({
  onBack,
  onSkip,
  onContinue,
  backLabel = 'Back',
  continueLabel = 'Continue',
  skipLabel = 'Skip',
  isSubmit = false,
  showSkip = false,
}) {
  return (
    <div
      className="mt-7 flex flex-col-reverse gap-2.5 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: 'var(--border-muted)' }}
    >
      <div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            enterKeyHint="previous"
            className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md border px-3.5 text-[13px] font-medium transition-colors hover:opacity-90 sm:w-auto"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-secondary)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {backLabel}
          </button>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
        {showSkip && onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex h-9 items-center justify-center rounded-md px-3.5 text-[13px] font-medium transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            {skipLabel}
          </button>
        )}

        <button
          type={isSubmit ? 'submit' : 'button'}
          onClick={isSubmit ? undefined : onContinue}
          enterKeyHint="next"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-4 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-green)' }}
        >
          {continueLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
