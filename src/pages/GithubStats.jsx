import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import WizardLayout from '../components/WizardLayout';
import StatsCard from '../components/StatsCard';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';
import { STATS_COMPONENTS, STATS_THEMES } from '../data/stats';
import { LAYOUT_OPTIONS } from '../utils/storage';

export default function GithubStats() {
  const navigate = useNavigate();
  const { profile, toggleStat, setStatsTheme, setProfileLayout } = useProfile();
  const { githubStats, personalInfo } = profile;
  const username = personalInfo.githubUsername;

  const activeCount = Object.values(githubStats.enabled || {}).filter(Boolean).length;

  return (
    <WizardLayout
      step={3}
      title="Layout & GitHub Stats"
      description="Set how your README is composed, choose a card theme, and select the live GitHub statistics to include."
    >
      {/* Layout preferences */}
      <section className="mb-7" aria-labelledby="layout-heading">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2
            id="layout-heading"
            className="rd-eyebrow"
          >
            Layout preference
          </h2>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {LAYOUT_OPTIONS.find((option) => option.id === profile.layout)?.name || 'Classic'}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="README layout"
          className="grid gap-2.5 sm:grid-cols-3"
        >
          {LAYOUT_OPTIONS.map((option) => {
            const isSelected = (profile.layout || 'classic') === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setProfileLayout(option.id)}
                className="flex min-h-[96px] flex-col items-start rounded-[10px] border p-3.5 text-left transition-colors"
                style={{
                  borderColor: isSelected ? 'var(--accent-border)' : 'var(--border-default)',
                  backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-[13px] font-medium">{option.name}</span>
                  <span
                    className="rd-checkbox"
                    data-selected={isSelected ? 'true' : 'false'}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
                  </span>
                </div>
                <p
                  className="mt-2 text-[11px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Card theme selector */}
      <section className="mb-8" aria-labelledby="theme-heading">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="theme-heading" className="rd-eyebrow">
            README card theme
          </h2>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            {activeCount} of {STATS_COMPONENTS.length} selected
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="GitHub Stats theme"
          className="flex flex-wrap gap-2"
        >
          {STATS_THEMES.map((themeOption) => {
            const isSelected = githubStats.theme === themeOption.id;
            return (
              <button
                key={themeOption.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setStatsTheme(themeOption.id)}
                className="rd-chip min-h-[36px] px-3 py-1.5"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border"
                  style={{
                    backgroundColor: themeOption.previewBg,
                    borderColor: themeOption.previewAccent,
                  }}
                  aria-hidden="true"
                />
                {themeOption.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selectable stats widgets */}
      <section aria-labelledby="widgets-heading">
        <h2 id="widgets-heading" className="rd-eyebrow mb-3">
          Statistic widgets
        </h2>
        <div className="space-y-3">
          {STATS_COMPONENTS.map((component) => (
            <StatsCard
              key={component.id}
              component={component}
              enabled={Boolean(githubStats.enabled[component.id])}
              username={username}
              themeId={githubStats.theme}
              onToggle={toggleStat}
            />
          ))}
        </div>
      </section>

      <StepNavigation
        onBack={() => navigate('/about')}
        onSkip={() => navigate('/social-links')}
        onContinue={() => navigate('/social-links')}
        showSkip
        continueLabel="Continue"
      />
    </WizardLayout>
  );
}
