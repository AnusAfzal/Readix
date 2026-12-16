export const WIZARD_STEPS = [
  {
    number: 1,
    path: '/personal-info',
    label: 'Personal Info',
    shortLabel: 'Info',
    optional: false,
  },
  {
    number: 2,
    path: '/about',
    label: 'About Me',
    shortLabel: 'About',
    optional: true,
  },
  {
    number: 3,
    path: '/github-stats',
    label: 'GitHub Stats',
    shortLabel: 'Stats',
    optional: true,
  },
  {
    number: 4,
    path: '/social-links',
    label: 'Social Links',
    shortLabel: 'Socials',
    optional: true,
  },
  {
    number: 5,
    path: '/technologies',
    label: 'Technologies',
    shortLabel: 'Tech',
    optional: true,
  },
  {
    number: 6,
    path: '/projects',
    label: 'Projects',
    shortLabel: 'Projects',
    optional: true,
  },
  {
    number: 7,
    path: '/preview',
    label: 'Final Preview',
    shortLabel: 'Preview',
    optional: false,
  },
];

export function getStepByPath(pathname) {
  return WIZARD_STEPS.find((step) => step.path === pathname) || null;
}
