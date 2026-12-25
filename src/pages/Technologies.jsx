import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, X, AlertCircle } from 'lucide-react';
import WizardLayout from '../components/WizardLayout';
import TechnologyCard from '../components/TechnologyCard';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';
import { TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from '../data/technologies';

export default function Technologies() {
  const navigate = useNavigate();
  const {
    profile,
    toggleTechnology,
    addCustomTechnology,
    removeCustomTechnology,
  } = useProfile();

  const { selected, custom } = profile.technologies;
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState(TECHNOLOGY_CATEGORIES[0]);
  const [customError, setCustomError] = useState('');

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const filteredTechnologies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TECHNOLOGIES.filter((tech) => {
      const matchesCategory =
        activeCategory === 'All' || tech.category === activeCategory;
      const matchesQuery =
        !q ||
        tech.name.toLowerCase().includes(q) ||
        tech.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const groupedByCategory = useMemo(() => {
    const groups = [];
    for (const category of TECHNOLOGY_CATEGORIES) {
      const items = filteredTechnologies.filter((t) => t.category === category);
      if (items.length > 0) {
        groups.push({ category, items });
      }
    }
    return groups;
  }, [filteredTechnologies]);

  const handleAddCustom = (e) => {
    e.preventDefault();
    const trimmed = customName.trim();
    if (!trimmed) {
      setCustomError('Enter a technology or tool name.');
      return;
    }
    const duplicate =
      TECHNOLOGIES.some((t) => t.name.toLowerCase() === trimmed.toLowerCase()) ||
      custom.some((t) => t.name.toLowerCase() === trimmed.toLowerCase());
    if (duplicate) {
      setCustomError(`"${trimmed}" is already in the list.`);
      return;
    }

    addCustomTechnology({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      category: customCategory,
      badgeColor: '2F81F7',
    });
    setCustomName('');
    setCustomError('');
  };

  const totalSelected = selected.length + custom.length;

  return (
    <WizardLayout
      step={5}
      title="Technologies & Skills"
      description="Choose the languages, frameworks, and tools in your stack."
    >
      {/* Search & Selected Count */}
      <div className="mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <search className="relative flex-1">
          <label htmlFor="tech-search" className="visually-hidden">
            Search technologies
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
            style={{ color: 'var(--text-muted)' }}
            aria-hidden="true"
          />
          <input
            id="tech-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search technologies..."
            className="readix-input w-full py-2 pl-9 pr-9 text-base sm:text-[13px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full"
              style={{ color: 'var(--text-secondary)' }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </search>

        <span
          className="inline-flex shrink-0 items-center self-start rounded-full border px-3 py-1.5 font-mono text-[11px] sm:self-auto"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-canvas)',
            color: 'var(--text-secondary)',
          }}
        >
          {totalSelected} selected
        </span>
      </div>

      {/* Category Filter */}
      <div
        role="group"
        aria-label="Filter technologies by category"
        className="mb-5 flex flex-wrap gap-1.5"
      >
        {['All', ...TECHNOLOGY_CATEGORIES].map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className="rd-chip min-h-[34px] px-3 py-1 text-xs font-medium"
              data-active={isActive ? 'true' : 'false'}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Technology Grid */}
      {groupedByCategory.length > 0 ? (
        <div className="space-y-5">
          {groupedByCategory.map(({ category, items }) => (
            <section key={category}>
              <h2
                className="mb-2.5 text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                {category}
              </h2>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {items.map((tech) => (
                  <TechnologyCard
                    key={tech.id}
                    tech={tech}
                    selected={selectedSet.has(tech.id)}
                    onToggle={toggleTechnology}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div
          className="rounded-[12px] border py-8 text-center"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-canvas)',
          }}
        >
          <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
            No technologies match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Try another keyword or add it below as a custom skill.
          </p>
        </div>
      )}

      {/* Custom Technologies */}
      <div
        className="mt-6 rounded-[12px] border p-4 sm:p-5"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <h2 className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
          Custom Technology
        </h2>
        <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Add any tool or framework not listed above.
        </p>

        <form onSubmit={handleAddCustom} className="mt-3 grid gap-2 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label htmlFor="custom-tech-name" className="visually-hidden">
              Technology name
            </label>
            <input
              id="custom-tech-name"
              type="text"
              value={customName}
              onChange={(e) => {
                setCustomName(e.target.value);
                if (customError) setCustomError('');
              }}
              placeholder="e.g. Astro, Terraform"
              maxLength={40}
              className="readix-input w-full px-3.5 py-2 text-base sm:text-[13px]"
            />
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="custom-tech-category" className="visually-hidden">
              Category
            </label>
            <select
              id="custom-tech-category"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="readix-input w-full px-3 py-2 text-base sm:text-[13px]"
            >
              {TECHNOLOGY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rd-btn rd-btn-secondary rd-btn-sm mt-2 w-full sm:mt-0"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </button>
          </div>
        </form>

        {customError && (
          <p
            className="mt-2 flex items-center gap-1.5 text-xs font-medium"
            style={{ color: 'var(--danger)' }}
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{customError}</span>
          </p>
        )}

        {custom.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {custom.map((item) => (
              <TechnologyCard
                key={item.id}
                tech={item}
                isCustom
                onRemoveCustom={removeCustomTechnology}
              />
            ))}
          </div>
        )}
      </div>

      <StepNavigation
        onBack={() => navigate('/social-links')}
        onSkip={() => navigate('/projects')}
        onContinue={() => navigate('/projects')}
        showSkip
        continueLabel="Continue"
      />
    </WizardLayout>
  );
}
