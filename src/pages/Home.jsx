import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Code2,
  Cpu,
  Download,
  Eye,
  FolderGit2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

const FEATURES = [
  {
    icon: Layers,
    title: 'Structured 7-step flow',
    description:
      'Move cleanly through bio, GitHub stats, social badges, skills, and featured projects with zero Markdown boilerplate.',
  },
  {
    icon: BarChart3,
    title: 'Live GitHub stat widgets',
    description:
      'Toggle stats cards, streak counters, top languages, contribution graphs, and trophies with matching dark or light themes.',
  },
  {
    icon: Cpu,
    title: '45+ icons & custom badges',
    description:
      'Search across languages, frontend, backend, databases, mobile, and DevOps tools, or add custom badges on the fly.',
  },
  {
    icon: FolderGit2,
    title: 'Project showcase',
    description:
      'Highlight repositories with crisp descriptions, source links, and optional live deployment URLs.',
  },
  {
    icon: ShieldCheck,
    title: 'LocalStorage persistence',
    description:
      'Every keystroke saves automatically in your browser. Refresh or jump between steps without losing progress.',
  },
  {
    icon: Download,
    title: 'Split editor & export',
    description:
      'Inspect rendered GitHub Markdown side-by-side with clean source code, copy in one click, or download README.md.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Configure your identity',
    description:
      'Enter your name, GitHub handle, optional avatar, and a concise bio covering what you are building and learning.',
  },
  {
    step: '02',
    title: 'Compose stats, stack & work',
    description:
      'Select GitHub stats widgets, social badges, technologies, and featured repositories using searchable controls.',
  },
  {
    step: '03',
    title: 'Inspect & export README.md',
    description:
      'Review the rendered profile next to the generated Markdown source, copy to clipboard, or download README.md.',
  },
];

const SAMPLE_MARKDOWN = `# Hi there, I'm Maya Lin

Based in **Seattle, WA**

Full-stack engineer building developer tooling, accessible UI systems, and fast CLI utilities.

---

## About Me

- **Currently working on:** Open-source Markdown tooling
- **Currently learning:** Rust & distributed systems

---

## Technologies & Skills

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)`;

export default function Home() {
  const { profile } = useProfile();
  const [showcaseMode, setShowcaseMode] = useState('preview');

  const hasSavedDraft = Boolean(
    profile.personalInfo.fullName.trim() ||
      profile.personalInfo.githubUsername.trim()
  );

  return (
    <main className="page-enter flex-1">
      {/* Hero */}
      <section className="mx-auto max-w-[1120px] px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px]"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-green)' }}
              aria-hidden="true"
            />
            <span>Your Profile. Your Story. Your README.</span>
          </div>

          <h1
            className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl sm:leading-[1.1]"
            style={{ color: 'var(--text-primary)' }}
          >
            Build Your GitHub Profile Without Writing Code.
          </h1>

          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            A minimal, step-by-step workspace for crafting clean GitHub profile READMEs—complete with live statistics, stack badges, and split-pane Markdown export.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/personal-info"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:w-auto"
              style={{ backgroundColor: 'var(--accent-green)' }}
            >
              {hasSavedDraft ? 'Continue Your Profile' : 'Create Your Profile'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#features"
              className="inline-flex h-10 w-full items-center justify-center rounded-md border px-5 text-sm font-medium transition-colors hover:opacity-90 sm:w-auto"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Interactive Workspace Showcase */}
        <div
          className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-lg border"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {/* Showcase Window Bar */}
          <div
            className="flex items-center justify-between border-b px-4 py-2.5 text-xs"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div className="flex items-center gap-2 font-mono">
              <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
              <span style={{ color: 'var(--text-secondary)' }}>mayalin /</span>
              <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                README.md
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Example README view"
              className="inline-flex rounded-md border p-0.5"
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
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor:
                    showcaseMode === 'preview' ? 'var(--bg-elevated)' : 'transparent',
                  color:
                    showcaseMode === 'preview'
                      ? 'var(--text-primary)'
                      : 'var(--text-secondary)',
                }}
              >
                <Eye className="h-3 w-3" aria-hidden="true" />
                Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseMode === 'code'}
                onClick={() => setShowcaseMode('code')}
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor:
                    showcaseMode === 'code' ? 'var(--bg-elevated)' : 'transparent',
                  color:
                    showcaseMode === 'code'
                      ? 'var(--text-primary)'
                      : 'var(--text-secondary)',
                }}
              >
                <Code2 className="h-3 w-3" aria-hidden="true" />
                Markdown
              </button>
            </div>
          </div>

          {/* Showcase Content */}
          <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
            {showcaseMode === 'preview' ? (
              <div className="grid gap-6 p-6 sm:grid-cols-12 sm:p-8">
                <div className="space-y-4 sm:col-span-7">
                  <div>
                    <h2
                      className="border-b pb-2 text-lg font-semibold tracking-tight"
                      style={{
                        borderColor: 'var(--border-muted)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Hi there, I&apos;m Maya Lin
                    </h2>
                    <p className="mt-2.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                      Based in <span style={{ color: 'var(--text-primary)' }}>Seattle, WA</span>
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      Full-stack engineer building developer tooling, accessible UI systems, and fast CLI utilities.
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <li>
                      <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        Currently working on:
                      </span>{' '}
                      Open-source Markdown tooling
                    </li>
                    <li>
                      <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        Currently learning:
                      </span>{' '}
                      Rust &amp; distributed systems
                    </li>
                  </ul>

                  <div>
                    <p
                      className="mb-2 text-[11px] font-medium uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Technologies &amp; Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded border px-2 py-0.5 font-mono text-[11px]"
                            style={{
                              borderColor: 'var(--border-default)',
                              backgroundColor: 'var(--bg-surface)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-5">
                  <div
                    className="rounded-md border p-3.5"
                    style={{
                      borderColor: 'var(--border-default)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        GitHub Stats
                      </span>
                      <span className="font-mono text-[11px]" style={{ color: 'var(--accent-blue)' }}>
                        Grade A+
                      </span>
                    </div>
                    <div className="mt-3 space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <div className="flex justify-between">
                        <span>Total Stars</span>
                        <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                          1,284
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Commits (2026)</span>
                        <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                          642
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pull Requests</span>
                        <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                          118
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="rounded-md border p-3.5"
                    style={{
                      borderColor: 'var(--border-default)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <div className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                      Top Languages
                    </div>
                    <div className="mt-2.5 flex h-1.5 overflow-hidden rounded-full">
                      <span className="w-[48%]" style={{ backgroundColor: 'var(--accent-blue)' }} />
                      <span className="w-[32%]" style={{ backgroundColor: 'var(--accent-green)' }} />
                      <span className="w-[20%]" style={{ backgroundColor: 'var(--text-muted)' }} />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      <span>TS 48%</span>
                      <span>JS 32%</span>
                      <span>Rust 20%</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto p-6">
                <pre
                  className="m-0 font-mono text-xs leading-6"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <code>{SAMPLE_MARKDOWN}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features: Hairline Grid */}
      <section
        id="features"
        className="border-t py-16"
        style={{ borderColor: 'var(--border-default)' }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="mb-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent-blue)' }}>
              Capabilities
            </p>
            <h2
              className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Built like a developer tool
            </h2>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              No clutter, no sign-ups, and no broken templates—just clean inputs mapped directly to valid GitHub Markdown.
            </p>
          </div>

          <div
            className="grid gap-px overflow-hidden rounded-lg border sm:grid-cols-2 lg:grid-cols-3"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--border-default)',
            }}
          >
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="p-6"
                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-blue)' }}
                    aria-hidden="true"
                  />
                  <h3
                    className="mt-3 text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="mt-1.5 text-[13px] leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        className="border-t py-16"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="mb-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent-green)' }}>
              Workflow
            </p>
            <h2
              className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Three steps to a ship-ready README
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border p-5"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                <span
                  className="font-mono text-xs font-semibold"
                  style={{ color: 'var(--accent-blue)' }}
                >
                  {item.step}
                </span>
                <h3
                  className="mt-2 text-sm font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-1.5 text-[13px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border px-6 py-5 sm:flex-row sm:items-center"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            <div>
              <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                Ready to craft your GitHub profile?
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Your work stays private in your browser until you copy or download.
              </p>
            </div>
            <Link
              to="/personal-info"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md px-4 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-green)' }}
            >
              Create Your Profile
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
