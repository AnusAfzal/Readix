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
      className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: 'var(--border-muted)' }}
    >
      <div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="rd-btn rd-btn-secondary w-full sm:w-auto"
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
            className="rd-btn rd-btn-quiet w-full sm:w-auto"
          >
            {skipLabel}
          </button>
        )}

        <button
          type={isSubmit ? 'submit' : 'button'}
          onClick={isSubmit ? undefined : onContinue}
          className="rd-btn rd-btn-primary w-full sm:w-auto"
        >
          {continueLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
