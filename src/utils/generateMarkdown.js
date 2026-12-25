import { STATS_COMPONENTS, buildStatsUrl } from '../data/stats.js';
import { TECHNOLOGY_CATEGORIES, TECHNOLOGIES } from '../data/technologies.js';
import { isValidEmail, isValidHttpUrl } from './validation.js';

/**
 * Escapes markdown special characters in user-supplied inline text
 * so headings, links, and bullets are never accidentally broken.
 */
export function escapeMarkdownText(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/\r?\n+/g, ' ')
    .trim()
    .replace(/([\\`*_[\]<>|])/g, '\\$1');
}

/**
 * Encodes a label for shields.io badge URLs (handles hyphens, underscores, spaces).
 */
function encodeBadgePart(label) {
  return encodeURIComponent(
    String(label || '')
      .trim()
      .replace(/-/g, '--')
      .replace(/_/g, '__')
      .replace(/\s+/g, '_')
  );
}

export function buildTechBadgeUrl(tech) {
  const encodedName = encodeBadgePart(tech.name);
  const color = tech.badgeColor || '2F81F7';
  if (tech.logoSlug) {
    const logoColor = tech.logoColor || 'white';
    return `https://img.shields.io/badge/${encodedName}-${color}?style=for-the-badge&logo=${encodeURIComponent(tech.logoSlug)}&logoColor=${encodeURIComponent(logoColor)}`;
  }
  return `https://img.shields.io/badge/${encodedName}-${color}?style=for-the-badge`;
}

function buildSocialBadge({ label, url, color, logo, logoColor = 'white' }) {
  const safeLabel = escapeMarkdownText(label);
  const encodedLabel = encodeBadgePart(label);
  const logoPart = logo
    ? `&logo=${encodeURIComponent(logo)}&logoColor=${encodeURIComponent(logoColor)}`
    : '';
  const badgeUrl = `https://img.shields.io/badge/${encodedLabel}-${color}?style=for-the-badge${logoPart}`;
  return `[![${safeLabel}](${badgeUrl})](${url})`;
}

/**
 * Generates clean, GitHub-compatible README Markdown from collected profile state.
 * Pure function separated from React components.
 */
export function generateMarkdown(profile) {
  if (!profile || typeof profile !== 'object') return '';

  const sections = [];
  const personal = profile.personalInfo || {};
  const about = profile.about || {};
  const githubStats = profile.githubStats || {};
  const social = profile.socialLinks || {};
  const techState = profile.technologies || {};
  const projects = Array.isArray(profile.projects) ? profile.projects : [];
  const layout = profile.layout || 'classic';

  const fullName = (personal.fullName || '').trim();
  const username = (personal.githubUsername || '').trim();
  const avatarUrl = (personal.avatarUrl || '').trim();
  const location = (personal.location || '').trim();
  const intro = (about.intro || '').trim();

  // 1. Hero / Header
  const headerLines = [];
  if (avatarUrl && isValidHttpUrl(avatarUrl)) {
    const alt = escapeMarkdownText(fullName || username || 'Profile Avatar');
    headerLines.push(`![${alt}](${avatarUrl})`);
    headerLines.push('');
  }

  if (fullName) {
    headerLines.push(`# Hi there, I'm ${escapeMarkdownText(fullName)}`);
  } else if (username) {
    headerLines.push(`# Hi there, I'm ${escapeMarkdownText(username)}`);
  }

  if (location) {
    headerLines.push('');
    headerLines.push(`Based in **${escapeMarkdownText(location)}**`);
  }

  if (intro) {
    headerLines.push('');
    headerLines.push(escapeMarkdownText(intro));
  }

  if (headerLines.length > 0) {
    sections.push(headerLines.join('\n'));
  }

  // 2. About Me
  const aboutBullets = [];
  if ((about.workingOn || '').trim()) {
    aboutBullets.push(`- **Currently working on:** ${escapeMarkdownText(about.workingOn)}`);
  }
  if ((about.learning || '').trim()) {
    aboutBullets.push(`- **Currently learning:** ${escapeMarkdownText(about.learning)}`);
  }
  if ((about.interests || '').trim()) {
    aboutBullets.push(`- **Interests:** ${escapeMarkdownText(about.interests)}`);
  }
  if ((about.futureGoals || '').trim()) {
    aboutBullets.push(`- **Future goals:** ${escapeMarkdownText(about.futureGoals)}`);
  }

  if (aboutBullets.length > 0) {
    sections.push(`## About Me\n\n${aboutBullets.join('\n')}`);
  }

  // 3. Social Links
  const socialBadges = [];
  if (isValidHttpUrl(social.github)) {
    socialBadges.push(
      buildSocialBadge({
        label: 'GitHub',
        url: social.github.trim(),
        color: '181717',
        logo: 'github',
      })
    );
  }
  if (isValidHttpUrl(social.linkedin)) {
    socialBadges.push(
      buildSocialBadge({
        label: 'LinkedIn',
        url: social.linkedin.trim(),
        color: '0A66C2',
        logo: 'linkedin',
      })
    );
  }
  if (isValidHttpUrl(social.twitter)) {
    socialBadges.push(
      buildSocialBadge({
        label: 'X',
        url: social.twitter.trim(),
        color: '000000',
        logo: 'x',
      })
    );
  }
  if (isValidHttpUrl(social.instagram)) {
    socialBadges.push(
      buildSocialBadge({
        label: 'Instagram',
        url: social.instagram.trim(),
        color: 'E4405F',
        logo: 'instagram',
      })
    );
  }
  if (isValidHttpUrl(social.website)) {
    socialBadges.push(
      buildSocialBadge({
        label: 'Website',
        url: social.website.trim(),
        color: '2F81F7',
        logo: 'googlechrome',
      })
    );
  }
  if (isValidEmail(social.email)) {
    socialBadges.push(
      buildSocialBadge({
        label: 'Email',
        url: `mailto:${social.email.trim()}`,
        color: 'EA4335',
        logo: 'gmail',
      })
    );
  }

  if (Array.isArray(social.custom)) {
    for (const item of social.custom) {
      const label = (item?.label || '').trim();
      const url = (item?.url || '').trim();
      if (label && isValidHttpUrl(url)) {
        socialBadges.push(
          buildSocialBadge({
            label,
            url,
            color: '30363D',
          })
        );
      }
    }
  }

  if (socialBadges.length > 0) {
    sections.push(`## Connect with Me\n\n${socialBadges.join(' ')}`);
  }

  // 4. Technologies & Skills
  const selectedIds = new Set(Array.isArray(techState.selected) ? techState.selected : []);
  const selectedBuiltIn = TECHNOLOGIES.filter((tech) => selectedIds.has(tech.id));
  const customTechs = Array.isArray(techState.custom)
    ? techState.custom.filter((item) => (item?.name || '').trim())
    : [];

  if (selectedBuiltIn.length > 0 || customTechs.length > 0) {
    const techLines = ['## Technologies & Skills'];
    const allTechs = [...selectedBuiltIn, ...customTechs];

    for (const category of TECHNOLOGY_CATEGORIES) {
      const items = allTechs.filter((t) => t.category === category);
      if (items.length === 0) continue;
      const badges = items.map(
        (tech) => `![${escapeMarkdownText(tech.name)}](${buildTechBadgeUrl(tech)})`
      );
      techLines.push('');
      techLines.push(`**${category}**`);
      techLines.push('');
      techLines.push(badges.join(' '));
    }

    const uncategorized = allTechs.filter(
      (t) => !TECHNOLOGY_CATEGORIES.includes(t.category)
    );
    if (uncategorized.length > 0) {
      const badges = uncategorized.map(
        (tech) => `![${escapeMarkdownText(tech.name)}](${buildTechBadgeUrl(tech)})`
      );
      techLines.push('');
      techLines.push('**Other**');
      techLines.push('');
      techLines.push(badges.join(' '));
    }

    sections.push(techLines.join('\n'));
  }

  // 5. GitHub Stats
  if (username) {
    const enabledMap = githubStats.enabled || {};
    const themeId = githubStats.theme || 'github_dark';
    const statImages = [];

    for (const comp of STATS_COMPONENTS) {
      if (!enabledMap[comp.id]) continue;
      const url = buildStatsUrl(comp.id, username, themeId);
      if (url) {
        statImages.push(`![${escapeMarkdownText(comp.altText(username))}](${url})`);
      }
    }

    if (statImages.length > 0) {
      sections.push(`## GitHub Stats\n\n${statImages.join('\n\n')}`);
    }
  }

  // 6. Featured Projects
  const validProjects = projects.filter(
    (p) => (p?.name || '').trim() && (p?.description || '').trim() && isValidHttpUrl(p?.repoUrl)
  );

  if (validProjects.length > 0) {
    const projectBlocks = ['## Featured Projects'];
    for (const project of validProjects) {
      const name = escapeMarkdownText(project.name);
      const desc = escapeMarkdownText(project.description);
      const repoUrl = project.repoUrl.trim();
      const liveUrl = (project.liveUrl || '').trim();

      const links = [`[Repository](${repoUrl})`];
      if (liveUrl && isValidHttpUrl(liveUrl)) {
        links.push(`[Live Demo](${liveUrl})`);
      }

      projectBlocks.push('');
      projectBlocks.push(`### ${name}`);
      projectBlocks.push('');
      projectBlocks.push(desc);
      projectBlocks.push('');
      projectBlocks.push(links.join(' · '));
    }
    sections.push(projectBlocks.join('\n'));
  }

  if (sections.length === 0) {
    return '';
  }

  // GitHub renders plain HTML wrappers in profile READMEs; classic output is
  // preserved byte-for-byte for existing profiles and the default layout.
  if (layout === 'compact') {
    return `${sections.join('\n\n')}\n`;
  }

  if (layout === 'centered') {
    return `<div align="center">\n\n${sections.join('\n\n---\n\n')}\n\n</div>\n`;
  }

  return `${sections.join('\n\n---\n\n')}\n`;
}
