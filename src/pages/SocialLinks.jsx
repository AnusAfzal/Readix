import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Mail, Plus, Trash2, AlertCircle } from 'lucide-react';
import { SiGithub, SiInstagram, SiX } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import WizardLayout from '../components/WizardLayout';
import SocialLinkInput from '../components/SocialLinkInput';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';
import { isValidHttpUrl, validateSocialLinks } from '../utils/validation';

export default function SocialLinks() {
  const navigate = useNavigate();
  const { profile, updateSocialLinks } = useProfile();
  const { socialLinks, personalInfo } = profile;

  const [errors, setErrors] = useState({});
  const [customLabel, setCustomLabel] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [customError, setCustomError] = useState('');

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    const nextLinks = { ...socialLinks, [field]: value };
    updateSocialLinks({ [field]: value });
    if (errors[field]) {
      const nextErrors = validateSocialLinks(nextLinks);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleFieldBlur = (field) => () => {
    if (!socialLinks[field]) return;
    const nextErrors = validateSocialLinks(socialLinks);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleAutofillGithub = () => {
    const uname = (personalInfo.githubUsername || '').trim();
    if (!uname) return;
    updateSocialLinks({ github: `https://github.com/${uname}` });
    setErrors((prev) => ({ ...prev, github: undefined }));
  };

  const handleAddCustomLink = () => {
    const label = customLabel.trim();
    const url = customUrl.trim();

    if (!label) {
      setCustomError('Enter a platform or link label (e.g. YouTube, Dev.to).');
      return;
    }
    if (!isValidHttpUrl(url)) {
      setCustomError('Enter a valid URL starting with https:// or http://.');
      return;
    }

    const nextCustom = [
      ...(socialLinks.custom || []),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        label,
        url,
      },
    ];
    updateSocialLinks({ custom: nextCustom });
    setCustomLabel('');
    setCustomUrl('');
    setCustomError('');
  };

  const handleRemoveCustomLink = (id) => {
    updateSocialLinks({
      custom: (socialLinks.custom || []).filter((item) => item.id !== id),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateSocialLinks(socialLinks);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    navigate('/technologies');
  };

  return (
    <WizardLayout
      step={4}
      title="Social Links"
      description="Add links to your profiles and contact channels. Leave any field blank to omit it."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <SocialLinkInput
              label="GitHub"
              name="github"
              icon={SiGithub}
              value={socialLinks.github}
              onChange={handleFieldChange('github')}
              onBlur={handleFieldBlur('github')}
              placeholder="https://github.com/username"
              error={errors.github}
            />
            {personalInfo.githubUsername.trim() && !socialLinks.github && (
              <button
                type="button"
                onClick={handleAutofillGithub}
                className="mt-1.5 text-xs font-medium hover:underline"
                style={{ color: 'var(--accent-blue)' }}
              >
                Fill https://github.com/{personalInfo.githubUsername.trim()}
              </button>
            )}
          </div>

          <SocialLinkInput
            label="LinkedIn"
            name="linkedin"
            icon={FaLinkedin}
            value={socialLinks.linkedin}
            onChange={handleFieldChange('linkedin')}
            onBlur={handleFieldBlur('linkedin')}
            placeholder="https://linkedin.com/in/username"
            error={errors.linkedin}
          />

          <SocialLinkInput
            label="X (Twitter)"
            name="twitter"
            icon={SiX}
            value={socialLinks.twitter}
            onChange={handleFieldChange('twitter')}
            onBlur={handleFieldBlur('twitter')}
            placeholder="https://x.com/username"
            error={errors.twitter}
          />

          <SocialLinkInput
            label="Instagram"
            name="instagram"
            icon={SiInstagram}
            value={socialLinks.instagram}
            onChange={handleFieldChange('instagram')}
            onBlur={handleFieldBlur('instagram')}
            placeholder="https://instagram.com/username"
            error={errors.instagram}
          />

          <SocialLinkInput
            label="Personal Website"
            name="website"
            icon={Globe}
            value={socialLinks.website}
            onChange={handleFieldChange('website')}
            onBlur={handleFieldBlur('website')}
            placeholder="https://yourportfolio.dev"
            error={errors.website}
          />

          <SocialLinkInput
            label="Email"
            name="email"
            type="email"
            icon={Mail}
            value={socialLinks.email}
            onChange={handleFieldChange('email')}
            onBlur={handleFieldBlur('email')}
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
          />
        </div>

        {/* Custom Social Links */}
        <div
          className="rounded-md border p-4"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-canvas)',
          }}
        >
          <h2 className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            Other Links
          </h2>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Add YouTube, Dev.to, Hashnode, Discord, or any custom link.
          </p>

          <div className="mt-3 grid gap-2 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label htmlFor="custom-social-label" className="visually-hidden">
                Platform name
              </label>
              <input
                id="custom-social-label"
                type="text"
                value={customLabel}
                onChange={(e) => {
                  setCustomLabel(e.target.value);
                  if (customError) setCustomError('');
                }}
                placeholder="Platform (e.g. YouTube)"
                className="readix-input w-full px-3 py-1.5 text-[13px]"
                maxLength={40}
              />
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="custom-social-url" className="visually-hidden">
                Profile URL
              </label>
              <input
                id="custom-social-url"
                type="url"
                value={customUrl}
                onChange={(e) => {
                  setCustomUrl(e.target.value);
                  if (customError) setCustomError('');
                }}
                placeholder="https://youtube.com/@handle"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="readix-input w-full px-3 py-1.5 text-[13px]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="button"
                onClick={handleAddCustomLink}
                className="inline-flex h-[34px] w-full items-center justify-center gap-1 rounded-md border px-3 text-[13px] font-medium transition-colors hover:opacity-90"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
          </div>

          {customError && (
            <p
              className="mt-2 flex items-center gap-1.5 text-xs font-medium"
              style={{ color: 'var(--danger)' }}
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{customError}</span>
            </p>
          )}

          {socialLinks.custom?.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {socialLinks.custom.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-md border px-3 py-1.5 text-xs"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <div className="min-w-0 truncate">
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {item.label}
                    </span>
                    <span className="mx-2" style={{ color: 'var(--text-muted)' }}>
                      ·
                    </span>
                    <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
                      {item.url}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveCustomLink(item.id)}
                    aria-label={`Remove ${item.label}`}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded transition-opacity hover:opacity-80"
                    style={{ color: 'var(--danger)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <StepNavigation
          onBack={() => navigate('/github-stats')}
          onSkip={() => navigate('/technologies')}
          showSkip
          continueLabel="Continue"
          isSubmit
        />
      </form>
    </WizardLayout>
  );
}
