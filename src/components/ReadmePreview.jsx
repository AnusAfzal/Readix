import Markdown from 'react-markdown';
import { BookOpen } from 'lucide-react';

export default function ReadmePreview({ markdown, username, embedded = false }) {
  const displayHandle = (username || '').trim() || 'username';

  return (
    <div
      className={`flex flex-col ${embedded ? 'h-full' : 'overflow-hidden rounded-lg border'}`}
      style={{
        borderColor: embedded ? undefined : 'var(--border-default)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div
        className="flex items-center justify-between border-b px-4 py-2 text-xs"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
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

      <div className="flex-1 overflow-y-auto p-5 sm:p-6">
        {markdown && markdown.trim() ? (
          <div className="markdown-body">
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
              {markdown}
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
