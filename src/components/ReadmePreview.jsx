import Markdown from 'react-markdown';
import { BookOpen } from 'lucide-react';

export default function ReadmePreview({ markdown, username, embedded = false }) {
  const displayHandle = (username || '').trim() || 'username';
  const trimmed = (markdown || '').trim();
  const isCentered =
    trimmed.startsWith('<div align="center">') && trimmed.endsWith('</div>');
  const previewMarkdown = isCentered
    ? trimmed.slice('<div align="center">'.length, -'</div>'.length).trim()
    : markdown;

  return (
    <div
      role="tabpanel"
      aria-label="Rendered README preview"
      className={`flex flex-col ${embedded ? 'h-full' : 'overflow-hidden rounded-[14px] border'}`}
      style={{
        borderColor: embedded ? undefined : 'var(--border-default)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div
        className="flex items-center justify-between gap-3 border-b px-4 py-2.5 text-xs"
        style={{
          borderColor: 'var(--border-muted)',
          backgroundColor: 'var(--bg-elevated)',
          color: 'var(--text-secondary)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2 font-mono">
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {displayHandle}
            </span>
            <span style={{ color: 'var(--text-muted)' }}> / </span>
            <span>README.md</span>
          </span>
        </div>
        <span className="shrink-0 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
          Preview
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-5 sm:p-7">
        {previewMarkdown && previewMarkdown.trim() ? (
          <div className={`markdown-body ${isCentered ? 'text-center [&_ul]:inline-block [&_ul]:text-left' : ''}`}>
            <Markdown
              components={{
                a: ({ node, ...props }) => (
                  <a {...props} target="_blank" rel="noopener noreferrer" />
                ),
                img: ({ node, alt, ...props }) => (
                  <img {...props} alt={alt || ''} loading="lazy" />
                ),
              }}
            >
              {previewMarkdown}
            </Markdown>
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              Your README preview is empty
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Fill out any section in the builder to see your rendered GitHub profile here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
