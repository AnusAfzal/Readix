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
      <main className="page-enter mx-auto w-full max-w-[1360px] flex-1 px-4 py-5 sm:px-6 sm:py-6">
        <div className="mb-4 flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-blue)' }}>0{step}/07</span>
            <span>·</span>
            <span>Final Preview &amp; Export</span>
          </div>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="scroll-mt-20 text-lg font-semibold tracking-tight outline-none sm:text-xl"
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
    <main className="page-enter mx-auto w-full max-w-[1040px] flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col lg:flex-row lg:gap-10">
        <StepProgress currentStep={step} />

        <div className="min-w-0 flex-1">
          <div className="mx-auto max-w-[680px] lg:mx-0">
            <section
              className="rounded-lg border p-5 sm:p-7"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
              }}
            >
              <header
                className="mb-6 border-b pb-4"
                style={{ borderColor: 'var(--border-muted)' }}
              >
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  className="scroll-mt-24 text-lg font-semibold tracking-[-0.02em] outline-none sm:text-xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {title}
                </h1>
                {description && (
                  <p
                    className="mt-1 text-[13px] leading-relaxed sm:text-sm"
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
