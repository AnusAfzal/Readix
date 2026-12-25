import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ReadixLogo from './ReadixLogo';
import ThemeToggle from './ThemeToggle';
import { getStepByPath } from '../data/wizardSteps';

const NAV_LINKS = [
  { label: 'Features', hash: 'features' },
  { label: 'How it works', hash: 'how-it-works' },
  { label: 'About', hash: 'about' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);

  const isHome = location.pathname === '/';
  const currentStep = getStepByPath(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const goToSection = (hash) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solid = scrolled || !isHome || mobileMenuOpen;

  return (
    <header
      className="sticky top-0 z-40 transition-colors duration-300"
      style={{
        backgroundColor: solid ? 'var(--bg-canvas)' : 'transparent',
        borderBottom: `1px solid ${solid ? 'var(--border-muted)' : 'transparent'}`,
        backdropFilter: solid ? 'blur(14px)' : 'none',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-full py-1 no-underline transition-opacity hover:opacity-80"
            style={{ color: 'var(--text-primary)' }}
          >
            <ReadixLogo size={28} />
            <span className="rd-display text-[22px] leading-none">Readix</span>
          </Link>

          {currentStep && (
            <span
              className="hidden items-center gap-2 font-mono text-[11px] lg:inline-flex"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>/</span>
              <span>{currentStep.label}</span>
            </span>
          )}
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.hash}
              type="button"
              onClick={() => goToSection(link.hash)}
              className="rd-btn rd-btn-quiet"
              style={{ fontWeight: 450 }}
            >
              {link.label}
            </button>
          ))}

          <span
            className="mx-2 h-4 w-px"
            style={{ backgroundColor: 'var(--border-default)' }}
            aria-hidden="true"
          />

          <ThemeToggle />

          <Link
            to="/personal-info"
            className="rd-btn rd-btn-primary rd-btn-sm ml-2"
          >
            Create your README
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="h-9 w-9" />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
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
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t px-5 pb-5 pt-3 md:hidden"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-muted)',
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.hash}
                type="button"
                onClick={() => goToSection(link.hash)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-left text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/personal-info"
              onClick={() => setMobileMenuOpen(false)}
              className="rd-btn rd-btn-primary mt-3 w-full"
            >
              Create your README
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
