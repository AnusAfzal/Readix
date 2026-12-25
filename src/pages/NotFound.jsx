import { Link } from 'react-router-dom';
import { ArrowLeft, FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="page-enter mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-20 text-center">
      <div
        className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-secondary)',
        }}
      >
        <FileQuestion className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="rd-display text-4xl">Page not found</h1>
      <p
        className="mt-3 max-w-md text-sm leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        The route you requested does not exist. Head back to the Readix home page or continue
        building your GitHub README.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="rd-btn rd-btn-secondary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link to="/personal-info" className="rd-btn rd-btn-primary">
          Open Builder
        </Link>
      </div>
    </main>
  );
}
