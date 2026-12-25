export const PROFILE_STORAGE_KEY = 'readix_profile_v1';
export const THEME_STORAGE_KEY = 'readix-theme';

export const LAYOUT_OPTIONS = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Balanced sections separated by hairline rules, the standard GitHub README layout.',
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'Tighter vertical rhythm without dividers, for a crisp single-column profile.',
  },
  {
    id: 'centered',
    name: 'Centered',
    description: 'Centered headings and badges inside a GitHub-supported HTML wrapper.',
  },
];

export function prefersLightSystem() {
  try {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
  } catch {
    return false;
  }
}

export const DEFAULT_PROFILE = {
  layout: 'classic',
  personalInfo: {
    fullName: '',
    githubUsername: '',
    avatarUrl: '',
    location: '',
  },
  about: {
    intro: '',
    workingOn: '',
    learning: '',
    interests: '',
    futureGoals: '',
  },
  githubStats: {
    theme: 'github_dark',
    enabled: {
      statsCard: true,
      streakStats: true,
      topLanguages: true,
      contributionGraph: false,
      trophies: false,
    },
  },
  socialLinks: {
    github: '',
    linkedin: '',
    instagram: '',
    twitter: '',
    website: '',
    email: '',
    custom: [],
  },
  technologies: {
    selected: [],
    custom: [],
  },
  projects: [],
};

/**
 * Safely reads and merges stored profile state with defaults.
 */
export function loadProfileFromStorage() {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROFILE;

    return {
      layout: LAYOUT_OPTIONS.some((option) => option.id === parsed.layout)
        ? parsed.layout
        : DEFAULT_PROFILE.layout,
      personalInfo: {
        ...DEFAULT_PROFILE.personalInfo,
        ...(parsed.personalInfo || {}),
      },
      about: {
        ...DEFAULT_PROFILE.about,
        ...(parsed.about || {}),
      },
      githubStats: {
        theme: parsed.githubStats?.theme || DEFAULT_PROFILE.githubStats.theme,
        enabled: {
          ...DEFAULT_PROFILE.githubStats.enabled,
          ...(parsed.githubStats?.enabled || {}),
        },
      },
      socialLinks: {
        ...DEFAULT_PROFILE.socialLinks,
        ...(parsed.socialLinks || {}),
        custom: Array.isArray(parsed.socialLinks?.custom)
          ? parsed.socialLinks.custom
          : [],
      },
      technologies: {
        selected: Array.isArray(parsed.technologies?.selected)
          ? parsed.technologies.selected
          : [],
        custom: Array.isArray(parsed.technologies?.custom)
          ? parsed.technologies.custom
          : [],
      },
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

/**
 * Safely persists profile state to localStorage.
 */
export function saveProfileToStorage(profile) {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Clears saved profile state from localStorage.
 */
export function clearProfileStorage() {
  try {
    window.localStorage.removeItem(PROFILE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Returns the explicit saved preference, or null when the user has not chosen one.
 */
export function loadThemePreference() {
  try {
    const theme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return theme === 'light' || theme === 'dark' ? theme : null;
  } catch {
    return null;
  }
}

export function loadThemeFromStorage() {
  return loadThemePreference() || (prefersLightSystem() ? 'light' : 'dark');
}

export function saveThemeToStorage(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

export function clearThemePreference() {
  try {
    window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
