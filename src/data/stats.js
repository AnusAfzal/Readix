export const STATS_THEMES = [
  {
    id: 'github_dark',
    name: 'GitHub Dark',
    description: 'Matches GitHub dark mode seamlessly',
    previewBg: '#0d1117',
    previewBorder: '#30363d',
    previewAccent: '#58a6ff',
    activityTheme: 'github-compact',
    trophyTheme: 'gitdimmed',
  },
  {
    id: 'tokyonight',
    name: 'Tokyo Night',
    description: 'Deep indigo with neon cyan & violet',
    previewBg: '#1a1b27',
    previewBorder: '#38bdae',
    previewAccent: '#70a5fd',
    activityTheme: 'tokyo-night',
    trophyTheme: 'tokyonight',
  },
  {
    id: 'radical',
    name: 'Radical',
    description: 'Vibrant magenta & teal contrast',
    previewBg: '#141321',
    previewBorder: '#fe428e',
    previewAccent: '#a9fef7',
    activityTheme: 'react-dark',
    trophyTheme: 'radical',
  },
  {
    id: 'dracula',
    name: 'Dracula',
    description: 'Classic dark purple & pink palette',
    previewBg: '#282a36',
    previewBorder: '#ff79c6',
    previewAccent: '#bd93f9',
    activityTheme: 'dracula',
    trophyTheme: 'dracula',
  },
  {
    id: 'onedark',
    name: 'One Dark',
    description: 'Balanced Atom-inspired dark theme',
    previewBg: '#282c34',
    previewBorder: '#e4bf7a',
    previewAccent: '#61afef',
    activityTheme: 'merko',
    trophyTheme: 'onedark',
  },
  {
    id: 'nord',
    name: 'Nord',
    description: 'Arctic cool blues and muted slate',
    previewBg: '#2e3440',
    previewBorder: '#88c0d0',
    previewAccent: '#81a1c1',
    activityTheme: 'nord',
    trophyTheme: 'nord',
  },
  {
    id: 'default',
    name: 'GitHub Light',
    description: 'Clean high-contrast light cards',
    previewBg: '#fffefe',
    previewBorder: '#e4e2e2',
    previewAccent: '#2f80ed',
    activityTheme: 'github-light',
    trophyTheme: 'flat',
  },
];

export const STATS_COMPONENTS = [
  {
    id: 'statsCard',
    title: 'GitHub Stats Card',
    description:
      'Displays total stars, commits, pull requests, issues, and overall GitHub rank.',
    altText: (username) => `${username}'s GitHub Stats`,
  },
  {
    id: 'streakStats',
    title: 'GitHub Streak Stats',
    description:
      'Showcases total contributions, current daily streak, and longest contribution streak.',
    altText: (username) => `${username}'s GitHub Streak`,
  },
  {
    id: 'topLanguages',
    title: 'Top Languages',
    description:
      'Compact breakdown of your most used programming languages across repositories.',
    altText: (username) => `${username}'s Top Languages`,
  },
  {
    id: 'contributionGraph',
    title: 'Contribution Graph',
    description:
      'Line graph visualizing your recent daily GitHub commit activity.',
    altText: (username) => `${username}'s Contribution Graph`,
  },
  {
    id: 'trophies',
    title: 'GitHub Trophies',
    description:
      'Achievement badges earned for commits, repositories, followers, and stars.',
    altText: (username) => `${username}'s GitHub Trophies`,
  },
];

export function getStatsTheme(themeId) {
  return STATS_THEMES.find((t) => t.id === themeId) || STATS_THEMES[0];
}

/**
 * Builds a valid external image URL for the requested GitHub stat widget.
 */
export function buildStatsUrl(statId, username, themeId = 'github_dark') {
  const cleanUser = encodeURIComponent((username || '').trim());
  if (!cleanUser) return '';

  const themeObj = getStatsTheme(themeId);

  switch (statId) {
    case 'statsCard':
      return `https://github-readme-stats.vercel.app/api?username=${cleanUser}&show_icons=true&theme=${themeObj.id}&hide_border=true`;
    case 'streakStats':
      return `https://streak-stats.demolab.com/?user=${cleanUser}&theme=${themeObj.id}&hide_border=true`;
    case 'topLanguages':
      return `https://github-readme-stats.vercel.app/api/top-langs/?username=${cleanUser}&layout=compact&theme=${themeObj.id}&hide_border=true`;
    case 'contributionGraph':
      return `https://github-readme-activity-graph.vercel.app/graph?username=${cleanUser}&theme=${themeObj.activityTheme}&hide_border=true`;
    case 'trophies':
      return `https://github-profile-trophy.vercel.app/?username=${cleanUser}&theme=${themeObj.trophyTheme}&no-frame=true&row=1&column=6`;
    default:
      return '';
  }
}
