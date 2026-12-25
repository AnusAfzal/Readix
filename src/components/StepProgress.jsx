import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { WIZARD_STEPS } from '../data/wizardSteps';
import { useProfile } from '../context/ProfileContext';
import { validatePersonalInfo } from '../utils/validation';

export default function StepProgress({ currentStep }) {
  const { profile } = useProfile();
  const totalSteps = WIZARD_STEPS.length;
  const percent = Math.round((currentStep / totalSteps) * 100);
  const currentMeta = WIZARD_STEPS[currentStep - 1];
  const personalInfoValid =
    Object.keys(validatePersonalInfo(profile.personalInfo)).length === 0;

  return (
    <>
      {/* Mobile / Tablet Compact Progress Header (< lg) */}
      <div
        className="mb-7 rounded-[14px] border p-4 lg:hidden"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="font-mono font-medium" style={{ color: 'var(--accent-link)' }}>
              {String(currentStep).padStart(2, '0')}/{String(totalSteps).padStart(2, '0')}
            </span>
            <span className="truncate font-medium" style={{ color: 'var(--text-primary)' }}>
              {currentMeta?.label}
            </span>
          </div>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {percent}%
          </span>
        </div>

        <div
          className="h-1 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${percent}%`,
              backgroundColor: 'var(--accent-link)',
            }}
          />
        </div>
        <progress
          value={currentStep}
          max={totalSteps}
          aria-label={`Step ${currentStep} of ${totalSteps}: ${currentMeta?.label}`}
          className="visually-hidden"
        />
      </div>

      {/* Desktop Left Step Rail (lg+) */}
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-24">
          <div
            className="mb-4 flex items-center justify-between px-3 text-[11px] font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>Steps</span>
            <span className="font-mono">{currentStep}/{totalSteps}</span>
          </div>

          <nav aria-label="Builder steps">
            <ol className="space-y-1">
              {WIZARD_STEPS.map((step) => {
                const isCurrent = step.number === currentStep;
                const isDone = step.number < currentStep;
                const canJump =
                  step.number === 1 || personalInfoValid || isCurrent || isDone;

                const inner = (
                  <div className="flex w-full items-center justify-between gap-2.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: isCurrent ? 'var(--accent)' : 'transparent',
                          color: isCurrent
                            ? 'var(--accent-on)'
                            : isDone
                              ? 'var(--accent-link)'
                              : 'var(--text-muted)',
                          border: `1px solid ${
                            isCurrent
                              ? 'var(--accent)'
                              : isDone
                                ? 'var(--accent-border)'
                                : 'var(--border-default)'
                          }`,
                        }}
                      >
                        {isDone ? <Check className="h-3 w-3" aria-hidden="true" /> : step.number}
                      </span>
                      <span className="truncate">{step.label}</span>
                    </div>
                  </div>
                );

                return (
                  <li key={step.path}>
                    {canJump ? (
                      <Link
                        to={step.path}
                        aria-current={isCurrent ? 'step' : undefined}
                        className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-[13px] transition-colors"
                        style={{
                          backgroundColor: isCurrent ? 'var(--bg-surface)' : 'transparent',
                          color: isCurrent ? 'var(--text-primary)' : 'var(--text-secondary)',
                          fontWeight: isCurrent ? 500 : 400,
                          boxShadow: isCurrent
                            ? 'inset 2px 0 0 var(--accent-link)'
                            : 'none',
                        }}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <span
                        className="flex min-h-[42px] cursor-not-allowed items-center rounded-lg px-3 py-2 text-[13px] opacity-45"
                        style={{ color: 'var(--text-muted)' }}
                        title="Complete Personal Information first"
                      >
                        {inner}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </aside>
    </>
  );
}
