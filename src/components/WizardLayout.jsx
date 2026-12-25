import { useEffect, useRef } from 'react';
import StepProgress from './StepProgress';

export default function WizardLayout({
  step,
  title,
  description,
  children,
  workspace = false,
}) {
  const headingRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (headingRef.current) {
      headingRef.current.focus({ preventScroll: true });
    }
  }, [step]);

  if (workspace) {
    return (
      <main className="page-enter mx-auto w-full max-w-[1320px] flex-1 px-5 py-7 sm:px-8 sm:py-10">
        <div className="mb-6 flex flex-col gap-1">
          <p className="rd-eyebrow">
            Step {String(step).padStart(2, '0')} / 07 · Final Preview &amp; Export
          </p>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="rd-display scroll-mt-24 text-[2rem] outline-none sm:text-[2.5rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h1>
        </div>
        {children}
      </main>
    );
  }

  return (
    <main className="page-enter mx-auto w-full max-w-[1120px] flex-1 px-5 py-7 sm:px-8 sm:py-10">
      <div className="flex flex-col lg:flex-row lg:gap-12">
        <StepProgress currentStep={step} />

        <div className="min-w-0 flex-1">
          <div className="mx-auto max-w-[700px] lg:mx-0">
            <section
              className="rounded-[16px] border p-5 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
              }}
            >
              <header
                className="mb-7 border-b pb-5"
                style={{ borderColor: 'var(--border-muted)' }}
              >
                <p className="rd-eyebrow">Step {String(step).padStart(2, '0')} of 07</p>
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  className="rd-display mt-2 scroll-mt-24 text-[1.9rem] outline-none sm:text-[2.25rem]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {title}
                </h1>
                {description && (
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {description}
                  </p>
                )}
              </header>

              {children}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
