const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidGitHubUsername(value) {
  if (!value || typeof value !== 'string') return false;
  return GITHUB_USERNAME_REGEX.test(value.trim());
}

export function isValidHttpUrl(value) {
  if (!value || typeof value !== 'string') return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidEmail(value) {
  if (!value || typeof value !== 'string') return false;
  return EMAIL_REGEX.test(value.trim());
}

/**
 * Validates personal information fields. Returns field errors map.
 */
export function validatePersonalInfo(info) {
  const errors = {};
  const fullName = (info.fullName || '').trim();
  const githubUsername = (info.githubUsername || '').trim();
  const avatarUrl = (info.avatarUrl || '').trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length > 80) {
    errors.fullName = 'Full name must be 80 characters or fewer.';
  }

  if (!githubUsername) {
    errors.githubUsername = 'Please enter your GitHub username.';
  } else if (!isValidGitHubUsername(githubUsername)) {
    errors.githubUsername =
      'Enter a valid GitHub username (1–39 alphanumeric characters or single hyphens).';
  }

  if (avatarUrl && !isValidHttpUrl(avatarUrl)) {
    errors.avatarUrl = 'Enter a valid image URL starting with https:// or http://.';
  }

  return errors;
}

/**
 * Validates social links (only non-empty entries are validated).
 */
export function validateSocialLinks(links) {
  const errors = {};
  const urlFields = [
    ['github', 'GitHub'],
    ['linkedin', 'LinkedIn'],
    ['instagram', 'Instagram'],
    ['twitter', 'X (Twitter)'],
    ['website', 'Personal Website'],
  ];

  for (const [key, label] of urlFields) {
    const val = (links[key] || '').trim();
    if (val && !isValidHttpUrl(val)) {
      errors[key] = `Enter a valid ${label} URL starting with https:// or http://.`;
    }
  }

  const email = (links.email || '').trim();
  if (email && !isValidEmail(email)) {
    errors.email = 'Enter a valid email address (for example, name@example.com).';
  }

  return errors;
}

/**
 * Validates a single project entry.
 */
export function validateProject(project) {
  const errors = {};
  const name = (project.name || '').trim();
  const description = (project.description || '').trim();
  const repoUrl = (project.repoUrl || '').trim();
  const liveUrl = (project.liveUrl || '').trim();

  if (!name) {
    errors.name = 'Please enter a project name.';
  }
  if (!description) {
    errors.description = 'Please enter a short project description.';
  }
  if (!repoUrl) {
    errors.repoUrl = 'Please enter the GitHub repository URL.';
  } else if (!isValidHttpUrl(repoUrl)) {
    errors.repoUrl = 'Enter a valid repository URL starting with https:// or http://.';
  }
  if (liveUrl && !isValidHttpUrl(liveUrl)) {
    errors.liveUrl = 'Enter a valid live demo URL starting with https:// or http://.';
  }

  return errors;
}
