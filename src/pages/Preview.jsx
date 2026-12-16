import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Check,
  Code2,
  Columns2,
  Copy,
  Download,
  Eye,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import WizardLayout from '../components/WizardLayout';
import ReadmePreview from '../components/ReadmePreview';
import MarkdownCode from '../components/MarkdownCode';
import { useProfile } from '../context/ProfileContext';
import { generateMarkdown } from '../utils/generateMarkdown';

export default function Preview() {
  const navigate = useNavigate();
  const { profile, resetProfile } = useProfile();

  // Desktop supports 'split' | 'preview' | 'code'; mobile uses 'preview' | 'code'
  const [desktopMode, setDesktopMode] = useState('split');
  const [mobileTab, setMobileTab] = useState('preview');
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const markdown = useMemo(() => generateMarkdown(profile), [profile]);

  const handleCopy = async () => {
    if (!markdown.trim()) {
      toast.error('Nothing to copy yet. Add your profile details first.');
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(markdown);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = markdown;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      toast.success('Markdown copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy automatically. Switch to Code view to copy manually.');
    }
  };

  const handleDownload = () => {
    if (!markdown.trim()) {
      toast.error('Nothing to download yet. Add your profile details first.');
      return;
    }

    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('README.md downloaded!');
  };

  const enabledStatsCount = Object.values(profile.githubStats.enabled || {}).filter(
    Boolean
  ).length;
  const selectedTechCount =
    (profile.technologies.selected?.length || 0) +
    (profile.technologies.custom?.length || 0);
  const socialCount =
    ['github', 'linkedin', 'instagram', 'twitter', 'website', 'email'].filter(
      (k) => (profile.socialLinks[k] || '').trim()
    ).length + (profile.socialLinks.custom?.length || 0);

  const sectionLinks = [
    {
      path: '/personal-info',
      label: 'Personal Info',
      summary: profile.personalInfo.fullName.trim() || 'Not set',
    },
    {
      path: '/about',
      label: 'About Me',
      summary: profile.about.intro.trim() ? 'Added' : 'Optional',
    },
    {
      path: '/github-stats',
      label: 'GitHub Stats',
      summary: `${enabledStatsCount} active`,
    },
    {
      path: '/social-links',
      label: 'Social Links',
      summary: `${socialCount} added`,
    },
    {
      path: '/technologies',
      label: 'Technologies',
      summary: `${selectedTechCount} selected`,
    },
    {
      path: '/projects',
      label: 'Projects',
      summary: `${profile.projects.length} added`,
    },
  ];

  return (
    <WizardLayout
      step={7}
      title="Final Preview & Export"
      workspace
    >
      {/* Workspace Action Bar */}
      <div
        className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="flex items-center gap-2">
          {/* Mobile Tabs (< lg) */}
          <div
            role="tablist"
            aria-label="Output view"
            className="inline-flex rounded-md border p-0.5 lg:hidden"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'preview'}
              onClick={() => setMobileTab('preview')}
              className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors"
              style={{
                backgroundColor:
                  mobileTab === 'preview' ? 'var(--bg-elevated)' : 'transparent',
                color:
                  mobileTab === 'preview'
                    ? 'var(--text-primary)'
                    : 'var(--text-secondary)',
              }}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'code'}
              onClick={() => setMobileTab('code')}
              className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors"
              style={{
                backgroundColor:
                  mobileTab === 'code' ? 'var(--bg-elevated)' : 'transparent',
                color:
                  mobileTab === 'code'
                    ? 'var(--text-primary)'
                    : 'var(--text-secondary)',
              }}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Code
            </button>
          </div>

          {/* Desktop View Mode Switcher (lg+) */}
          <div
            role="tablist"
            aria-label="Workspace layout"
            className="hidden rounded-md border p-0.5 lg:inline-flex"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            {[
              { id: 'split', label: 'Split', icon: Columns2 },
              { id: 'preview', label: 'Preview', icon: Eye },
              { id: 'code', label: 'Code', icon: Code2 },
            ].map((mode) => {
              const Icon = mode.icon;
              const active = desktopMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDesktopMode(mode.id)}
                  className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Export Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors hover:opacity-90"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
            }}
          >
            {copied ? (
              <Check
                className="h-3.5 w-3.5"
                style={{ color: 'var(--accent-green)' }}
                aria-hidden="true"
              />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex h-8 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-green)' }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download README.md</span>
          </button>
        </div>
      </div>

      {/* Mobile View (< lg) */}
      <div className="lg:hidden">
        {mobileTab === 'preview' ? (
          <ReadmePreview
            markdown={markdown}
            username={profile.personalInfo.githubUsername}
          />
        ) : (
          <MarkdownCode markdown={markdown} />
        )}
      </div>

      {/* Desktop Split / Single View (lg+) */}
      <div className="hidden lg:block">
        {desktopMode === 'split' ? (
          <div
            className="grid grid-cols-2 divide-x overflow-hidden rounded-lg border"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
              height: 'min(680px, calc(100vh - 260px))',
              minHeight: '460px',
            }}
          >
            <div className="min-w-0 overflow-hidden" style={{ borderColor: 'var(--border-default)' }}>
              <ReadmePreview
                markdown={markdown}
                username={profile.personalInfo.githubUsername}
                embedded
              />
            </div>
            <div className="min-w-0 overflow-hidden" style={{ borderColor: 'var(--border-default)' }}>
              <MarkdownCode markdown={markdown} embedded />
            </div>
          </div>
        ) : desktopMode === 'preview' ? (
          <ReadmePreview
            markdown={markdown}
            username={profile.personalInfo.githubUsername}
          />
        ) : (
          <MarkdownCode markdown={markdown} />
        )}
      </div>

      {/* Compact Section Jump Bar + Reset */}
      <div
        className="mt-5 rounded-lg border p-4"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Projects
            </button>
            <span style={{ color: 'var(--border-default)' }}>|</span>
            <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Edit Sections
            </h2>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors hover:opacity-90"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--text-secondary)',
              }}
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset All
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--danger)' }}>
                Clear all saved fields?
              </span>
              <button
                type="button"
                onClick={() => {
                  resetProfile();
                  setConfirmReset(false);
                  toast.success('Profile reset.');
                  navigate('/personal-info');
                }}
                className="rounded px-2.5 py-1 text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--danger)' }}
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded border px-2.5 py-1 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-default)',
                  color: 'var(--text-secondary)',
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {sectionLinks.map((section) => (
            <Link
              key={section.path}
              to={section.path}
              className="flex items-center justify-between gap-2 rounded-md border px-3 py-2 transition-colors hover:opacity-90"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              <div className="min-w-0">
                <div
                  className="truncate text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {section.label}
                </div>
                <div
                  className="truncate font-mono text-[11px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {section.summary}
                </div>
              </div>
              <Pencil
                className="h-3 w-3 shrink-0"
                style={{ color: 'var(--text-muted)' }}
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </WizardLayout>
  );
}
