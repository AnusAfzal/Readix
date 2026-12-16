import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PROFILE,
  clearProfileStorage,
  loadProfileFromStorage,
  loadThemeFromStorage,
  saveProfileToStorage,
  saveThemeToStorage,
} from '../utils/storage';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => loadProfileFromStorage());
  const [theme, setTheme] = useState(() => loadThemeFromStorage());

  useEffect(() => {
    saveProfileToStorage(profile);
  }, [profile]);

  useEffect(() => {
    saveThemeToStorage(theme);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme);
    }
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === 'readix-theme') {
        const nextTheme = event.newValue === 'light' ? 'light' : 'dark';
        setTheme(nextTheme);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updatePersonalInfo = useCallback((updates) => {
    setProfile((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        ...updates,
      },
    }));
  }, []);

  const updateAbout = useCallback((updates) => {
    setProfile((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        ...updates,
      },
    }));
  }, []);

  const toggleStat = useCallback((statId) => {
    setProfile((prev) => ({
      ...prev,
      githubStats: {
        ...prev.githubStats,
        enabled: {
          ...prev.githubStats.enabled,
          [statId]: !prev.githubStats.enabled[statId],
        },
      },
    }));
  }, []);

  const setStatsTheme = useCallback((themeId) => {
    setProfile((prev) => ({
      ...prev,
      githubStats: {
        ...prev.githubStats,
        theme: themeId,
      },
    }));
  }, []);

  const updateSocialLinks = useCallback((updates) => {
    setProfile((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        ...updates,
      },
    }));
  }, []);

  const toggleTechnology = useCallback((techId) => {
    setProfile((prev) => {
      const exists = prev.technologies.selected.includes(techId);
      const selected = exists
        ? prev.technologies.selected.filter((id) => id !== techId)
        : [...prev.technologies.selected, techId];
      return {
        ...prev,
        technologies: {
          ...prev.technologies,
          selected,
        },
      };
    });
  }, []);

  const addCustomTechnology = useCallback((tech) => {
    setProfile((prev) => ({
      ...prev,
      technologies: {
        ...prev.technologies,
        custom: [...prev.technologies.custom, tech],
      },
    }));
  }, []);

  const removeCustomTechnology = useCallback((customId) => {
    setProfile((prev) => ({
      ...prev,
      technologies: {
        ...prev.technologies,
        custom: prev.technologies.custom.filter((item) => item.id !== customId),
      },
    }));
  }, []);

  const addProject = useCallback((project) => {
    setProfile((prev) => ({
      ...prev,
      projects: [...prev.projects, project],
    }));
  }, []);

  const updateProject = useCallback((projectId, updates) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === projectId ? { ...project, ...updates } : project
      ),
    }));
  }, []);

  const removeProject = useCallback((projectId) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== projectId),
    }));
  }, []);

  const resetProfile = useCallback(() => {
    clearProfileStorage();
    setProfile(DEFAULT_PROFILE);
  }, []);

  const value = {
    profile,
    theme,
    toggleTheme,
    updatePersonalInfo,
    updateAbout,
    toggleStat,
    setStatsTheme,
    updateSocialLinks,
    toggleTechnology,
    addCustomTechnology,
    removeCustomTechnology,
    addProject,
    updateProject,
    removeProject,
    resetProfile,
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return ctx;
}
