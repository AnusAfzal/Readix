import { Code2 } from 'lucide-react';

export default function MarkdownCode({ markdown, embedded = false }) {
  const lines = markdown ? markdown.split('\n') : [''];

  return (
    <div
      role="tabpanel"
      aria-label="Markdown source"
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
        <div className="flex items-center gap-2 font-mono">
          <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            README.md
          </span>
        </div>
        <span className="shrink-0 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {lines.length}L · {markdown.length}C
        </span>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-5">
        {markdown && markdown.trim() ? (
          <pre className="m-0 font-mono text-xs leading-6" style={{ color: 'var(--text-primary)' }}>
            <code>
              {lines.map((line, index) => (
                <div key={index} className="flex gap-3">
                  <span
                    className="w-7 shrink-0 select-none text-right font-mono text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              ))}
            </code>
          </pre>
        ) : (
          <p className="py-12 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
            No Markdown generated yet. Complete at least one step to inspect the source.
          </p>
        )}
      </div>
    </div>
  );
}
