import { Moon, Sun } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useProfile();
  const nextLabel = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextLabel} theme`}
      title={`Switch to ${nextLabel} theme`}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:bg-[var(--bg-hover)] ${className}`}
      style={{
        borderColor: 'var(--border-default)',
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-primary)',
      }}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
