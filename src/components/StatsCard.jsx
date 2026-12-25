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
      className="rounded-[12px] border transition-colors"
      style={{
        backgroundColor: enabled ? 'var(--accent-soft)' : 'var(--bg-canvas)',
        borderColor: enabled ? 'var(--accent-border)' : 'var(--border-default)',
      }}
    >
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onToggle(component.id)}
        className="flex min-h-[60px] w-full items-start justify-between gap-3 px-4 py-3.5 text-left"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className="text-[13px] font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {component.title}
            </h3>
            {enabled && (
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-link)',
                  border: '1px solid var(--border-default)',
                }}
              >
                Selected
              </span>
            )}
          </div>
          <p
            className="mt-1 text-xs leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {component.description}
          </p>
        </div>

        <span className="rd-checkbox mt-0.5" data-selected={enabled ? 'true' : 'false'}>
          {enabled && <Check className="h-3 w-3" aria-hidden="true" />}
        </span>
      </button>

      <div
        className="border-t px-3 py-3"
        style={{
          borderColor: 'var(--border-muted)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div
          className="relative flex min-h-[120px] items-center justify-center overflow-hidden rounded-lg border p-2.5"
          style={{
            borderColor: 'var(--border-muted)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {imgState === 'loading' && (
            <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Loading preview…
            </span>
          )}

          {imgState === 'error' ? (
            <div className="flex flex-col items-center gap-1 px-3 py-2 text-center">
              <div
                className="flex items-center gap-1.5 text-xs font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                <AlertTriangle
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--warning)' }}
                  aria-hidden="true"
                />
                <span>External preview unavailable</span>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                The stats image service returned an error; the Markdown link remains valid.
              </p>
              <a
                href={imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[11px] hover:underline"
                style={{ color: 'var(--accent-link)' }}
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
          <p className="mt-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Sample preview for <code className="font-mono">octocat</code>. Set your GitHub username
            in Step 1 for live stats.
          </p>
        )}
      </div>
    </div>
  );
}
