import { useEffect, useState } from 'react';
import { Check, AlertTriangle, ExternalLink } from 'lucide-react';
import { buildStatsUrl } from '../data/stats';

export default function StatsCard({
  component,
  enabled,
  username,
  themeId,
  onToggle,
}) {
  const previewUsername = (username || '').trim() || 'octocat';
  const isFallbackPreview = !(username || '').trim();
  const imageUrl = buildStatsUrl(component.id, previewUsername, themeId);

  const [imgState, setImgState] = useState('loading');

  useEffect(() => {
    setImgState('loading');
  }, [imageUrl]);

  return (
    <div
      className="rounded-md border transition-colors"
      style={{
        backgroundColor: enabled ? 'var(--accent-blue-subtle)' : 'var(--bg-canvas)',
        borderColor: enabled ? 'var(--accent-blue)' : 'var(--border-default)',
      }}
    >
      {/* Compact Header Toggle Row */}
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onToggle(component.id)}
        className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2
              className="text-[13px] font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {component.title}
            </h2>
            {enabled && (
              <span
                className="rounded px-1.5 py-0.5 font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-blue)',
                  border: '1px solid var(--border-default)',
                }}
              >
                Selected
              </span>
            )}
          </div>
          <p
            className="mt-0.5 text-xs leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {component.description}
          </p>
        </div>

        <span
          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors"
          style={{
            borderColor: enabled ? 'var(--accent-blue)' : 'var(--border-default)',
            backgroundColor: enabled ? 'var(--accent-blue)' : 'var(--bg-surface)',
            color: '#FFFFFF',
          }}
        >
          {enabled && <Check className="h-3 w-3" aria-hidden="true" />}
        </span>
      </button>

      {/* Live Preview Window */}
      <div
        className="border-t px-3 py-2.5"
        style={{
          borderColor: enabled ? 'rgba(47, 129, 247, 0.25)' : 'var(--border-muted)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div
          className="relative flex min-h-[120px] items-center justify-center overflow-hidden rounded border p-2.5"
          style={{
            borderColor: 'var(--border-muted)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {imgState === 'loading' && (
            <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
              Loading preview...
            </span>
          )}

          {imgState === 'error' ? (
            <div className="flex flex-col items-center gap-1 px-3 py-2 text-center">
              <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                <AlertTriangle className="h-3.5 w-3.5" style={{ color: 'var(--warning)' }} aria-hidden="true" />
                <span>External preview unavailable</span>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                The stats image service returned an error; the Markdown link remains valid.
              </p>
              <a
                href={imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-flex items-center gap-1 text-[11px] hover:underline"
                style={{ color: 'var(--accent-blue)' }}
              >
                Open URL <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <img
              src={imageUrl}
              alt={component.altText(previewUsername)}
              loading="lazy"
              onLoad={() => setImgState('loaded')}
              onError={() => setImgState('error')}
              className={`max-h-[165px] w-auto max-w-full rounded object-contain transition-opacity duration-150 ${
                imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {isFallbackPreview && (
          <p className="mt-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Sample preview for <code className="font-mono">octocat</code>. Set your GitHub username in Step 1 for live stats.
          </p>
        )}
      </div>
    </div>
  );
}
