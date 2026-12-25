import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ReadixLogo from './ReadixLogo';

const PORTFOLIO_URL =
  'https://anus-portfolio-ixptt8c91-anasafzal189-7715s-projects.vercel.app/';
const REPOSITORY_URL = 'https://github.com/AnusAfzal/readix';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (hash) => {
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkStyle = {
    color: 'var(--text-secondary)',
  };

  return (
    <footer
      className="mt-auto border-t"
      style={{
        borderColor: 'var(--border-muted)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="flex items-center gap-2.5 no-underline"
              style={{ color: 'var(--text-primary)' }}
            >
              <ReadixLogo size={26} />
              <span className="rd-display text-[22px] leading-none">Readix</span>
            </Link>
            <p
              className="mt-4 max-w-xs text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Your Profile. Your Story. Your README.
            </p>
            <p className="mt-5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Created by{' '}
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:opacity-80"
                style={{ color: 'var(--text-primary)' }}
              >
                Anus
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="rd-eyebrow mb-4">Product</p>
              <nav aria-label="Footer product" className="flex flex-col gap-2.5 text-sm">
                <Link to="/" className="transition-colors hover:underline" style={linkStyle}>
                  Overview
                </Link>
                <Link
                  to="/personal-info"
                  className="transition-colors hover:underline"
                  style={linkStyle}
                >
                  Builder
                </Link>
                <Link to="/preview" className="transition-colors hover:underline" style={linkStyle}>
                  Preview
                </Link>
              </nav>
            </div>

            <div>
              <p className="rd-eyebrow mb-4">Explore</p>
              <nav aria-label="Footer explore" className="flex flex-col gap-2.5 text-sm">
                <button
                  type="button"
                  onClick={() => goToSection('features')}
                  className="text-left transition-colors hover:underline"
                  style={linkStyle}
                >
                  Features
                </button>
                <button
                  type="button"
                  onClick={() => goToSection('how-it-works')}
                  className="text-left transition-colors hover:underline"
                  style={linkStyle}
                >
                  How it works
                </button>
                <button
                  type="button"
                  onClick={() => goToSection('about')}
                  className="text-left transition-colors hover:underline"
                  style={linkStyle}
                >
                  About
                </button>
              </nav>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="rd-eyebrow mb-4">Source</p>
              <a
                href={REPOSITORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm transition-colors hover:underline"
                style={linkStyle}
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border-muted)', color: 'var(--text-muted)' }}
        >
          <span>© 2026 Readix. All rights reserved.</span>
          <span>Built for developers who want their profile to read like themselves.</span>
        </div>
      </div>
    </footer>
  );
}
