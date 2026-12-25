import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Code2, Eye } from 'lucide-react';
import Reveal from '../components/Reveal';
import ReadmePreview from '../components/ReadmePreview';
import MarkdownCode from '../components/MarkdownCode';
import { STATS_THEMES } from '../data/stats';
import { LAYOUT_OPTIONS } from '../utils/storage';
import { buildTechBadgeUrl, generateMarkdown as generateSampleMarkdown } from '../utils/generateMarkdown';
import { TECHNOLOGIES } from '../data/technologies';

const SAMPLE_PROFILE = {
  layout: 'classic',
  personalInfo: {
    fullName: 'Sam Rivera',
    githubUsername: 'samrivera',
    avatarUrl: '',
    location: 'Portland, OR',
  },
  about: {
    intro:
      'Full-stack engineer working on quiet, useful tools for developers. I care about clear interfaces, resilient systems, and documentation that respects your time.',
    workingOn: 'A small open-source CLI for organizing local notes',
    learning: 'Rust and distributed systems',
    interests: 'Design systems, typography, and local-first software',
    futureGoals: 'Ship a widely used open-source tool and write about what I learn',
  },
  githubStats: {
    theme: 'github_dark',
    enabled: {
      statsCard: false,
      streakStats: false,
      topLanguages: false,
      contributionGraph: false,
      trophies: false,
    },
  },
  socialLinks: {
    github: 'https://github.com/samrivera',
    linkedin: 'https://linkedin.com/in/samrivera',
    instagram: '',
    twitter: '',
    website: 'https://example.com',
    email: 'sam@example.com',
    custom: [],
  },
  technologies: {
    selected: ['typescript', 'react', 'nodejs', 'postgresql', 'docker'],
    custom: [],
  },
  projects: [
    {
      id: 'sample-trailnote',
      name: 'Trailnote',
      description:
        'A minimal command-line notebook that keeps plain Markdown files searchable and portable.',
      repoUrl: 'https://github.com/example/trailnote',
      liveUrl: '',
    },
  ],
};

const HOW_IT_WORKS = [
  {
    number: '01',
    title: 'Add your information',
    description:
      'Share who you are, what you are building, your links, your stack, and the work you want to highlight.',
  },
  {
    number: '02',
    title: 'Customize your layout and theme',
    description:
      'Choose a layout, pick a card theme for your GitHub statistics, and decide which widgets belong on your profile.',
  },
  {
    number: '03',
    title: 'Preview and export your README',
    description:
      'Inspect the rendered profile beside its Markdown source, then copy or download a GitHub-ready README.md.',
  },
];

function FeatureBlock({ index, title, description, visual, reverse = false }) {
  return (
    <Reveal>
      <article
        className="grid gap-8 border-t py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12"
        style={{ borderColor: 'var(--border-muted)' }}
      >
        <div className={`min-w-0 ${reverse ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-5'}`}>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {index}
          </span>
          <h3 className="rd-display mt-3 text-3xl sm:text-[2.25rem]">{title}</h3>
          <p
            className="mt-4 max-w-md text-sm leading-relaxed sm:text-[15px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {description}
          </p>
        </div>
        <div className={`min-w-0 ${reverse ? 'lg:order-1 lg:col-span-7' : 'lg:col-span-7'}`}>
          {visual}
        </div>
      </article>
    </Reveal>
  );
}

function MiniPanel({ children, label }) {
  return (
    <div className="rd-panel overflow-hidden" style={{ boxShadow: 'var(--shadow-soft)' }}>
      <div
        className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-[11px]"
        style={{
          borderColor: 'var(--border-muted)',
          color: 'var(--text-muted)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <span>{label}</span>
        <span>Readix</span>
      </div>
      <div className="min-w-0 p-5 sm:p-6">{children}</div>
    </div>
  );
}

export default function Home() {
  const [showcaseMode, setShowcaseMode] = useState('preview');
  const sampleMarkdown = useMemo(() => generateSampleMarkdown(SAMPLE_PROFILE), []);

  const sampleTechBadges = useMemo(
    () =>
      ['typescript', 'react', 'nodejs', 'postgresql', 'docker'].map((id) =>
        TECHNOLOGIES.find((tech) => tech.id === id)
      ).filter(Boolean),
    []
  );

  const firstLines = sampleMarkdown.split('\n').slice(0, 9).join('\n');

  return (
    <main className="page-enter flex-1">
      {/* Hero */}
      <section className="mx-auto max-w-[1320px] px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pt-24">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span
              className="rd-pill border px-3.5 py-1.5 font-mono text-[11px]"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--eyebrow-bg)',
                color: 'var(--text-secondary)',
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-link)' }}
                aria-hidden="true"
              />
              GitHub Profile README Builder
            </span>

            <h1 className="rd-display mt-7 text-[clamp(2.75rem,7vw,5.5rem)]">
              Your Profile. Your Story. Your README.
            </h1>

            <p
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              Build a GitHub profile that reflects who you are. Create, customize and export your
              README in minutes.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/personal-info" className="rd-btn rd-btn-primary w-full sm:w-auto">
                Create your README
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="rd-btn rd-btn-secondary w-full sm:w-auto"
              >
                Explore features
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Hero composition — real generated sample README, no fabricated metrics */}
        <Reveal delay={120}>
          <div className="mx-auto mt-14 max-w-[1040px] sm:mt-20">
            <div
              className="overflow-hidden rounded-[18px] border"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
                style={{
                  borderColor: 'var(--border-muted)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>samrivera /</span>
                  <span className="truncate font-medium" style={{ color: 'var(--text-primary)' }}>
                    README.md
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Example README view"
                  className="inline-flex rounded-full border p-0.5"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'var(--bg-canvas)',
                  }}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={showcaseMode === 'preview'}
                    onClick={() => setShowcaseMode('preview')}
                    className="rd-btn rd-btn-sm min-h-[32px] rounded-full px-3"
                    style={{
                      backgroundColor:
                        showcaseMode === 'preview' ? 'var(--accent)' : 'transparent',
                      color: showcaseMode === 'preview' ? 'var(--accent-on)' : 'var(--text-secondary)',
                    }}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={showcaseMode === 'code'}
                    onClick={() => setShowcaseMode('code')}
                    className="rd-btn rd-btn-sm min-h-[32px] rounded-full px-3"
                    style={{
                      backgroundColor: showcaseMode === 'code' ? 'var(--accent)' : 'transparent',
                      color: showcaseMode === 'code' ? 'var(--accent-on)' : 'var(--text-secondary)',
                    }}
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Markdown
                  </button>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
                {showcaseMode === 'preview' ? (
                  <div className="max-h-[560px] overflow-y-auto p-5 sm:p-8">
                    <ReadmePreview markdown={sampleMarkdown} username="samrivera" embedded />
                  </div>
                ) : (
                  <div className="max-h-[560px] overflow-auto p-5 sm:p-8">
                    <MarkdownCode markdown={sampleMarkdown} embedded />
                  </div>
                )}
              </div>
            </div>
            <p
              className="mt-4 text-center font-mono text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              An example profile generated with Readix · Editable in 7 guided steps
            </p>
          </div>
        </Reveal>
      </section>

      {/* Product introduction */}
      <section
        id="about"
        className="border-y py-16 sm:py-24"
        style={{
          borderColor: 'var(--border-muted)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="rd-eyebrow">About Readix</p>
            <h2 className="rd-display mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)]">
              Your GitHub identity, made yours.
            </h2>
            <p
              className="mt-6 max-w-xl text-[15px] leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              A great profile README should read like a person, not a template. Readix turns a few
              structured forms into clean, GitHub-compatible Markdown — without asking you to
              memorize syntax, align badges, or debug broken links.
            </p>
            <p
              className="mt-4 max-w-xl text-[15px] leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              Everything stays in your browser. Your details are saved locally as you type, and you
              stay in control of what gets exported.
            </p>
            <Link
              to="/personal-info"
              className="rd-btn rd-btn-secondary mt-8"
            >
              Open the builder
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div
              className="rounded-[16px] border p-6 sm:p-8"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              {[
                { step: '01', label: 'Your details', text: 'Name, handle, location, bio and links.' },
                { step: '02', label: 'Your composition', text: 'Layout, stats, stack and projects.' },
                { step: '03', label: 'Your README.md', text: 'Rendered preview and clean Markdown.' },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  className="flex gap-4 py-4"
                  style={{
                    borderTop: idx === 0 ? 'none' : '1px solid var(--border-muted)',
                  }}
                >
                  <span className="font-mono text-xs" style={{ color: 'var(--accent-link)' }}>
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mb-6 max-w-2xl">
            <p className="rd-eyebrow">Capabilities</p>
            <h2 className="rd-display mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)]">
              Every piece of your profile, considered.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Eight focused building blocks, composed together into one clean README.
            </p>
          </div>
        </Reveal>

        <div>
          {/* 1. Personal profile customization */}
          <FeatureBlock
            index="01 / IDENTITY"
            title="Personal profile customization"
            description="Start with your name, GitHub username, location, optional avatar, and a short introduction. Readix turns them into a clear heading and bio that feel like you."
            visual={
              <MiniPanel label="personal-info">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: 'Full name', value: 'Sam Rivera' },
                    { label: 'GitHub username', value: 'samrivera' },
                    { label: 'Location', value: 'Portland, OR' },
                    { label: 'Profile picture URL', value: 'Optional' },
                  ].map((field) => (
                    <div key={field.label} className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {field.label}
                      </span>
                      <div
                        className="rounded-lg border px-3 py-2 text-[13px]"
                        style={{
                          borderColor: 'var(--border-default)',
                          backgroundColor: 'var(--bg-canvas)',
                          color: field.value === 'Optional' ? 'var(--text-muted)' : 'var(--text-primary)',
                        }}
                      >
                        {field.value}
                      </div>
                    </div>
                  ))}
                </div>
              </MiniPanel>
            }
          />

          {/* 2. GitHub statistics */}
          <FeatureBlock
            index="02 / ACTIVITY"
            title="GitHub statistics"
            description="Choose the widgets you want — stats card, streaks, top languages, contribution graph, and trophies — and connect them to your username. No numbers are ever invented."
            reverse
            visual={
              <MiniPanel label="github-stats">
                <div className="flex flex-wrap gap-2">
                  {['Stats card', 'Streak stats', 'Top languages', 'Contribution graph', 'Trophies'].map(
                    (widget, idx) => (
                      <span
                        key={widget}
                        className="rd-chip"
                        data-active={idx < 3 ? 'true' : 'false'}
                      >
                        {idx < 3 && (
                          <Check className="h-3 w-3" style={{ color: 'var(--accent-link)' }} aria-hidden="true" />
                        )}
                        {widget}
                      </span>
                    )
                  )}
                </div>
                <p className="mt-5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Live images are served from your GitHub username using the theme you select below.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {STATS_THEMES.slice(0, 5).map((themeOption) => (
                    <span
                      key={themeOption.id}
                      className="inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[11px]"
                      style={{ borderColor: 'var(--border-default)', color: 'var(--text-secondary)' }}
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
                    </span>
                  ))}
                </div>
              </MiniPanel>
            }
          />

          {/* 3. Social links and technologies */}
          <FeatureBlock
            index="03 / CONNECTIONS"
            title="Social links and technologies"
            description="Add your profiles, website, email, and custom links. Pick from 45 technologies or add your own, and Readix renders clean shields.io badges grouped by category."
            visual={
              <MiniPanel label="connect-with-me">
                <div className="flex flex-wrap gap-2">
                  {sampleTechBadges.map((tech) => (
                    <img
                      key={tech.id}
                      src={buildTechBadgeUrl(tech)}
                      alt={tech.name}
                      loading="lazy"
                      className="h-[26px] w-auto max-w-full rounded-sm"
                    />
                  ))}
                </div>
                <div
                  className="mt-5 border-t pt-4 font-mono text-[11px]"
                  style={{ borderColor: 'var(--border-muted)', color: 'var(--text-muted)' }}
                >
                  45 built-in technologies + custom badges · HTTP/HTTPS and email validation
                </div>
              </MiniPanel>
            }
          />

          {/* 4. Featured projects */}
          <FeatureBlock
            index="04 / WORK"
            title="Featured projects"
            description="Give your best repositories room to breathe with a short description, a source link, and an optional live demo. Add, edit, or remove projects at any point."
            reverse
            visual={
              <MiniPanel label="featured-projects">
                <h4 className="text-base font-semibold">Trailnote</h4>
                <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  A minimal command-line notebook that keeps plain Markdown files searchable and
                  portable.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs">
                  <span style={{ color: 'var(--accent-link)' }}>[Repository]</span>
                  <span style={{ color: 'var(--text-muted)' }}>[Live Demo] optional</span>
                </div>
              </MiniPanel>
            }
          />

          {/* 5. Layout preferences */}
          <FeatureBlock
            index="05 / COMPOSITION"
            title="Layout preferences"
            description="Pick how your sections are composed. Classic balances sections with hairline rules, Compact removes the dividers, and Centered frames your content in a GitHub-supported HTML wrapper."
            visual={
              <MiniPanel label="layout">
                <div className="grid gap-3 sm:grid-cols-3">
                  {LAYOUT_OPTIONS.map((option, idx) => (
                    <div
                      key={option.id}
                      className="rounded-lg border p-3.5"
                      style={{
                        borderColor: idx === 0 ? 'var(--accent-border)' : 'var(--border-default)',
                        backgroundColor: idx === 0 ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                      }}
                    >
                      <p className="text-[13px] font-medium">{option.name}</p>
                      <p className="mt-1.5 text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {option.description}
                      </p>
                    </div>
                  ))}
                </div>
              </MiniPanel>
            }
          />

          {/* 6. README themes */}
          <FeatureBlock
            index="06 / PALETTE"
            title="README themes"
            description="Seven curated themes for your GitHub statistic cards, from GitHub Dark and Tokyo Night to Nord and GitHub Light. Switch at any time without rewriting your content."
            reverse
            visual={
              <MiniPanel label="card themes">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {STATS_THEMES.map((themeOption) => (
                    <div
                      key={themeOption.id}
                      className="flex items-center gap-2.5 rounded-lg border px-3 py-2.5"
                      style={{ borderColor: 'var(--border-default)', backgroundColor: 'var(--bg-canvas)' }}
                    >
                      <span
                        className="h-6 w-6 shrink-0 rounded-md border"
                        style={{
                          backgroundColor: themeOption.previewBg,
                          borderColor: themeOption.previewAccent,
                        }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-[12px] font-medium">{themeOption.name}</span>
                    </div>
                  ))}
                </div>
              </MiniPanel>
            }
          />

          {/* 7. Live Markdown preview */}
          <FeatureBlock
            index="07 / PREVIEW"
            title="Live Markdown preview"
            description="See your rendered README beside the exact Markdown it produces. What you preview is what gets copied or downloaded — no hidden transformations."
            visual={
              <MiniPanel label="split view">
                <div
                  className="grid overflow-hidden rounded-lg border sm:grid-cols-2"
                  style={{ borderColor: 'var(--border-default)' }}
                >
                  <div className="min-w-0 border-b p-4 sm:border-b-0 sm:border-r" style={{ borderColor: 'var(--border-muted)' }}>
                    <p className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      RENDERED
                    </p>
                    <p className="markdown-body mt-3 text-sm font-semibold">Hi there, I&apos;m Sam Rivera</p>
                    <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Based in <strong style={{ color: 'var(--text-primary)' }}>Portland, OR</strong>
                    </p>
                  </div>
                  <div className="min-w-0 p-4" style={{ backgroundColor: 'var(--bg-canvas)' }}>
                    <p className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      MARKDOWN SOURCE
                    </p>
                    <pre
                      className="mt-3 max-w-full overflow-x-auto font-mono text-[11px] leading-5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <code>{firstLines}</code>
                    </pre>
                  </div>
                </div>
              </MiniPanel>
            }
          />

          {/* 8. Copy and download */}
          <FeatureBlock
            index="08 / EXPORT"
            title="Copy and download"
            description="Copy the generated Markdown to your clipboard with one click, or download a ready-to-upload README.md file for your GitHub profile repository."
            reverse
            visual={
              <MiniPanel label="export">
                <div className="flex flex-wrap items-center gap-3">
                  <Link to="/preview" className="rd-btn rd-btn-secondary rd-btn-sm">
                    Copy Markdown
                  </Link>
                  <Link to="/preview" className="rd-btn rd-btn-primary rd-btn-sm">
                    Download README.md
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <p className="mt-5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Compatible with GitHub profile README rendering · No account required
                </p>
              </MiniPanel>
            }
          />
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y py-16 sm:py-24"
        style={{
          borderColor: 'var(--border-muted)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <p className="rd-eyebrow">How it works</p>
            <h2 className="rd-display mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)]">
              Three steps to a profile that feels like you.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {HOW_IT_WORKS.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 80}>
                <div
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--border-default)' }}
                >
                  <span className="font-mono text-xs" style={{ color: 'var(--accent-link)' }}>
                    {item.number}
                  </span>
                  <h3 className="rd-display mt-3 text-2xl sm:text-[1.75rem]">{item.title}</h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div
            className="rounded-[20px] border px-6 py-14 text-center sm:px-12 sm:py-20"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <p className="rd-eyebrow">Begin</p>
            <h2 className="rd-display mx-auto mt-5 max-w-2xl text-[clamp(2.25rem,5vw,4rem)]">
              Your GitHub profile deserves a better introduction.
            </h2>
            <p
              className="mx-auto mt-5 max-w-md text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              Start with your name and build from there. Your progress is saved locally as you go.
            </p>
            <Link to="/personal-info" className="rd-btn rd-btn-primary mt-8">
              Start creating
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
