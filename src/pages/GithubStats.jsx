import { useNavigate } from 'react-router-dom';
import WizardLayout from '../components/WizardLayout';
import StatsCard from '../components/StatsCard';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';
import { STATS_COMPONENTS, STATS_THEMES } from '../data/stats';

export default function GithubStats() {
  const navigate = useNavigate();
  const { profile, toggleStat, setStatsTheme } = useProfile();
  const { githubStats, personalInfo } = profile;
  const username = personalInfo.githubUsername;

  const activeCount = Object.values(githubStats.enabled || {}).filter(Boolean).length;

  return (
    <WizardLayout
      step={3}
      title="GitHub Stats"
      description="Select the live GitHub statistic widgets to include and choose a card theme."
    >
      {/* Compact Theme Selector */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <span
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            Card Theme
          </span>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            {activeCount} of {STATS_COMPONENTS.length} selected
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="GitHub Stats theme"
          className="flex flex-wrap gap-1.5"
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
                className="inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderColor: isSelected
                    ? 'var(--accent-blue)'
                    : 'var(--border-default)',
                  backgroundColor: isSelected
                    ? 'var(--accent-blue-subtle)'
                    : 'var(--bg-canvas)',
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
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
      </div>

      {/* Compact Selectable Stack */}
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
