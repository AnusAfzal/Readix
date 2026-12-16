import { Link } from 'react-router-dom';
import ReadixLogo from './ReadixLogo';

export default function Footer() {
  return (
    <footer
      className="mt-auto border-t py-6"
      style={{
        borderColor: 'var(--border-default)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2">
          <ReadixLogo size={18} />
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            Readix
          </span>
          <span style={{ color: 'var(--text-muted)' }}>—</span>
          <span style={{ color: 'var(--text-secondary)' }}>
            Your Profile. Your Story. Your README.
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <Link
            to="/"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Overview
          </Link>
          <Link
            to="/personal-info"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Builder
          </Link>
          <Link
            to="/preview"
            className="transition-colors hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            Preview
          </Link>
        </nav>
      </div>
    </footer>
  );
}
