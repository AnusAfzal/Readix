import { Check, X } from 'lucide-react';
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiGo,
  SiRust,
  SiPhp,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiAngular,
  SiSvelte,
  SiTailwindcss,
  SiVite,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiDjango,
  SiFastapi,
  SiSpringboot,
  SiGraphql,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiFirebase,
  SiRedis,
  SiPrisma,
  SiFlutter,
  SiSwift,
  SiKotlin,
  SiAndroid,
  SiGit,
  SiGithub,
  SiDocker,
  SiVercel,
  SiLinux,
  SiFigma,
  SiKubernetes,
} from 'react-icons/si';
import { FaAws, FaJava, FaCode } from 'react-icons/fa';

const TECH_ICON_MAP = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  java: FaJava,
  cpp: SiCplusplus,
  go: SiGo,
  rust: SiRust,
  php: SiPhp,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  nextjs: SiNextdotjs,
  vue: SiVuedotjs,
  angular: SiAngular,
  svelte: SiSvelte,
  tailwind: SiTailwindcss,
  vite: SiVite,
  redux: SiRedux,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nestjs: SiNestjs,
  django: SiDjango,
  fastapi: SiFastapi,
  springboot: SiSpringboot,
  graphql: SiGraphql,
  mongodb: SiMongodb,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  firebase: SiFirebase,
  redis: SiRedis,
  prisma: SiPrisma,
  reactnative: SiReact,
  flutter: SiFlutter,
  swift: SiSwift,
  kotlin: SiKotlin,
  android: SiAndroid,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  aws: FaAws,
  vercel: SiVercel,
  linux: SiLinux,
  figma: SiFigma,
  kubernetes: SiKubernetes,
};

export default function TechnologyCard({
  tech,
  selected,
  onToggle,
  isCustom = false,
  onRemoveCustom,
}) {
  const Icon = TECH_ICON_MAP[tech.id] || FaCode;

  if (isCustom) {
    return (
      <div
        className="flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-[13px] font-medium"
        style={{
          borderColor: 'var(--accent-blue)',
          backgroundColor: 'var(--accent-blue-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <FaCode
            className="h-4 w-4 shrink-0"
            style={{ color: 'var(--accent-blue)' }}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="truncate">{tech.name}</div>
            <div className="truncate text-[11px] font-normal" style={{ color: 'var(--text-secondary)' }}>
              {tech.category}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onRemoveCustom(tech.id)}
          aria-label={`Remove custom technology ${tech.name}`}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded transition-opacity hover:opacity-75"
          style={{ color: 'var(--text-secondary)' }}
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle(tech.id)}
      className="flex w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-[13px] font-medium transition-colors"
      style={{
        borderColor: selected ? 'var(--accent-blue)' : 'var(--border-default)',
        backgroundColor: selected
          ? 'var(--accent-blue-subtle)'
          : 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <Icon
          className="h-4 w-4 shrink-0"
          style={{
            color: selected ? 'var(--accent-blue)' : 'var(--text-secondary)',
          }}
          aria-hidden="true"
        />
        <span className="truncate">{tech.name}</span>
      </span>

      <span
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors"
        style={{
          borderColor: selected ? 'var(--accent-blue)' : 'var(--border-default)',
          backgroundColor: selected ? 'var(--accent-blue)' : 'transparent',
          color: '#FFFFFF',
        }}
      >
        {selected && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
      </span>
    </button>
  );
}
