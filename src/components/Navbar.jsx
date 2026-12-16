import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import ReadixLogo from './ReadixLogo';
import { useProfile } from '../context/ProfileContext';
import { getStepByPath } from '../data/wizardSteps';

export default function Navbar() {
  const { theme, toggleTheme, profile } = useProfile();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isPreview = location.pathname === '/preview';
  const currentStep = getStepByPath(location.pathname);
  const hasStarted = Boolean(
    profile.personalInfo.fullName.trim() ||
      profile.personalInfo.githubUsername.trim()
  );

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-default)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5 rounded-md py-1 no-underline transition-opacity hover:opacity-85"
            style={{ color: 'var(--text-primary)' }}
          >
            <ReadixLogo size={24} />
            <span className="text-[15px] font-semibold tracking-tight">Readix</span>
          </Link>

          {currentStep && (
            <div className="hidden items-center gap-2 text-xs sm:flex" style={{ color: 'var(--text-muted)' }}>
              <span>/</span>
              <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
                {currentStep.label}
              </span>
            </div>
          )}
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
          <Link
            to="/"
            className="rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
            style={{
              color: isHome ? 'var(--text-primary)' : 'var(--text-secondary)',
              backgroundColor: isHome ? 'var(--bg-hover)' : 'transparent',
            }}
          >
            Overview
          </Link>

          <Link
            to="/personal-info"
            className="rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
            style={{
              color: !isHome && !isPreview ? 'var(--text-primary)' : 'var(--text-secondary)',
              backgroundColor: !isHome && !isPreview ? 'var(--bg-hover)' : 'transparent',
            }}
          >
            Builder
          </Link>

          <Link
            to="/preview"
            className="rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
            style={{
              color: isPreview ? 'var(--text-primary)' : 'var(--text-secondary)',
              backgroundColor: isPreview ? 'var(--bg-hover)' : 'transparent',
            }}
          >
            Preview
          </Link>

          <div
            className="mx-2 h-4 w-px"
            style={{ backgroundColor: 'var(--border-default)' }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {isHome && (
            <Link
              to="/personal-info"
              className="ml-2 inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-green)' }}
            >
              {hasStarted ? 'Continue' : 'Create Profile'}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-4 py-2.5 sm:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
          }}
        >
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={closeMenu}
              className="rounded-md px-2.5 py-2 text-sm font-medium"
              style={{
                color: isHome ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isHome ? 'var(--bg-hover)' : 'transparent',
              }}
            >
              Overview
            </Link>
            <Link
              to="/personal-info"
              onClick={closeMenu}
              className="rounded-md px-2.5 py-2 text-sm font-medium"
              style={{
                color: !isHome && !isPreview ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: !isHome && !isPreview ? 'var(--bg-hover)' : 'transparent',
              }}
            >
              Builder
            </Link>
            <Link
              to="/preview"
              onClick={closeMenu}
              className="rounded-md px-2.5 py-2 text-sm font-medium"
              style={{
                color: isPreview ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isPreview ? 'var(--bg-hover)' : 'transparent',
              }}
            >
              Preview &amp; Export
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
