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
import { getStatsTheme } from '../data/stats';
import { LAYOUT_OPTIONS } from '../utils/storage';

export default function Preview() {
  const navigate = useNavigate();
  const { profile, resetProfile } = useProfile();

  // Desktop supports 'split' | 'preview' | 'code'; mobile uses 'preview' | 'code'
  const [desktopMode, setDesktopMode] = useState('split');
  const [mobileTab, setMobileTab] = useState('preview');
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const markdown = useMemo(() => generateMarkdown(profile), [profile]);
  const layoutName =
    LAYOUT_OPTIONS.find((option) => option.id === profile.layout)?.name || 'Classic';
  const statsThemeName = getStatsTheme(profile.githubStats?.theme).name;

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
      label: 'Layout & Stats',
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
    <WizardLayout step={7} title="Final Preview & Export" workspace>
      {/* Workspace Action Bar */}
      <div
        className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border px-4 py-3"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          {/* Mobile Tabs (< lg) */}
          <div
            role="tablist"
            aria-label="Output view"
            className="inline-flex rounded-full border p-0.5 lg:hidden"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'preview'}
              aria-controls="readme-output-panel"
              onClick={() => setMobileTab('preview')}
              className="rd-btn rd-btn-sm min-h-[34px] rounded-full px-3"
              style={{
                backgroundColor: mobileTab === 'preview' ? 'var(--accent)' : 'transparent',
                color: mobileTab === 'preview' ? 'var(--accent-on)' : 'var(--text-secondary)',
              }}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'code'}
              aria-controls="readme-output-panel"
              onClick={() => setMobileTab('code')}
              className="rd-btn rd-btn-sm min-h-[34px] rounded-full px-3"
              style={{
                backgroundColor: mobileTab === 'code' ? 'var(--accent)' : 'transparent',
                color: mobileTab === 'code' ? 'var(--accent-on)' : 'var(--text-secondary)',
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
            className="hidden rounded-full border p-0.5 lg:inline-flex"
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
                  aria-controls="readme-output-panel"
                  onClick={() => setDesktopMode(mode.id)}
                  className="rd-btn rd-btn-sm min-h-[34px] rounded-full px-3"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-on)' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {mode.label}
                </button>
              );
            })}
          </div>

          <span
            className="hidden h-4 w-px sm:inline-block"
            style={{ backgroundColor: 'var(--border-default)' }}
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="rd-chip">Layout: {layoutName}</span>
            <span className="rd-chip">Theme: {statsThemeName}</span>
          </div>
        </div>

        {/* Export Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/personal-info')}
            className="rd-btn rd-btn-secondary rd-btn-sm"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit information</span>
          </button>

          <button type="button" onClick={handleCopy} className="rd-btn rd-btn-secondary rd-btn-sm">
            {copied ? (
              <Check className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
          </button>

          <button type="button" onClick={handleDownload} className="rd-btn rd-btn-primary rd-btn-sm">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download README.md</span>
          </button>
        </div>
      </div>

      {/* Mobile View (< lg) */}
      <div id="readme-output-panel" className="lg:hidden">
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
            className="grid grid-cols-2 divide-x overflow-hidden rounded-[14px] border"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
              height: 'min(680px, calc(100vh - 290px))',
              minHeight: '460px',
            }}
          >
            <div className="min-w-0 overflow-hidden">
              <ReadmePreview
                markdown={markdown}
                username={profile.personalInfo.githubUsername}
                embedded
              />
            </div>
            <div className="min-w-0 overflow-hidden">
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
        className="mt-5 rounded-[14px] border p-4 sm:p-5"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="rd-btn rd-btn-quiet rd-btn-sm -ml-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Projects
            </button>
            <span style={{ color: 'var(--border-default)' }}>|</span>
            <h2 className="rd-eyebrow">Edit Sections</h2>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rd-btn rd-btn-secondary rd-btn-sm"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset All
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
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
                className="rd-btn rd-btn-primary rd-btn-sm"
                style={{ backgroundColor: 'var(--danger)', color: 'var(--bg-surface)' }}
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rd-btn rd-btn-secondary rd-btn-sm"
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
              className="flex min-h-[54px] items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors hover:border-[var(--border-strong)]"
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
