import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import WizardLayout from '../components/WizardLayout';
import FormInput from '../components/FormInput';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';
import { isValidHttpUrl, validatePersonalInfo } from '../utils/validation';

export default function PersonalInfo() {
  const navigate = useNavigate();
  const { profile, updatePersonalInfo } = useProfile();
  const { personalInfo } = profile;

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [avatarLoadError, setAvatarLoadError] = useState(false);

  const fullNameRef = useRef(null);
  const usernameRef = useRef(null);
  const avatarRef = useRef(null);

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    if (field === 'avatarUrl') {
      setAvatarLoadError(false);
    }
    const updated = { ...personalInfo, [field]: value };
    updatePersonalInfo({ [field]: value });

    if (errors[field]) {
      const nextErrors = validatePersonalInfo(updated);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleFieldBlur = (field) => () => {
    if (!personalInfo[field] && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validatePersonalInfo(personalInfo);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleUseGitHubAvatar = () => {
    const uname = personalInfo.githubUsername.trim();
    if (!uname) return;
    setAvatarLoadError(false);
    updatePersonalInfo({ avatarUrl: `https://github.com/${uname}.png` });
    setErrors((prev) => ({ ...prev, avatarUrl: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validatePersonalInfo(personalInfo);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({ fullName: true, githubUsername: true, avatarUrl: true });
      const refMap = {
        fullName: fullNameRef,
        githubUsername: usernameRef,
        avatarUrl: avatarRef,
      };
      const firstErrorField = Object.keys(validationErrors)[0];
      refMap[firstErrorField]?.current?.focus();
      return;
    }

    updatePersonalInfo({
      fullName: personalInfo.fullName.trim(),
      githubUsername: personalInfo.githubUsername.trim(),
      avatarUrl: personalInfo.avatarUrl.trim(),
      location: personalInfo.location.trim(),
    });
    navigate('/about');
  };

  const showAvatarPreview =
    isValidHttpUrl(personalInfo.avatarUrl) && !avatarLoadError;

  return (
    <WizardLayout
      step={1}
      title="Personal Information"
      description="Start with your name and GitHub username. Readix uses your username to link your live GitHub statistics and profile."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            label="Full name"
            name="fullName"
            value={personalInfo.fullName}
            onChange={handleFieldChange('fullName')}
            onBlur={handleFieldBlur('fullName')}
            placeholder="e.g. Alex Rivera"
            hint="Displayed as your main README greeting heading."
            autoComplete="name"
            required
            error={errors.fullName}
            inputRef={fullNameRef}
            maxLength={80}
          />

          <FormInput
            label="GitHub username"
            name="githubUsername"
            value={personalInfo.githubUsername}
            onChange={handleFieldChange('githubUsername')}
            onBlur={handleFieldBlur('githubUsername')}
            placeholder="e.g. alexrivera"
            hint="Used to fetch your GitHub stats cards (no @ needed)."
            autoComplete="username"
            disableCorrection
            required
            error={errors.githubUsername}
            inputRef={usernameRef}
            maxLength={39}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <FormInput
              label="Profile picture URL"
              name="avatarUrl"
              type="url"
              value={personalInfo.avatarUrl}
              onChange={handleFieldChange('avatarUrl')}
              onBlur={handleFieldBlur('avatarUrl')}
              placeholder="https://github.com/username.png"
              hint="Paste a direct image link, or use your GitHub avatar."
              disableCorrection
              error={errors.avatarUrl}
              inputRef={avatarRef}
            />
            {personalInfo.githubUsername.trim() && (
              <button
                type="button"
                onClick={handleUseGitHubAvatar}
                className="mt-2.5 inline-flex min-h-[34px] items-center text-xs font-medium hover:underline"
                style={{ color: 'var(--accent-link)' }}
              >
                Use my GitHub avatar ({personalInfo.githubUsername.trim()}.png)
              </button>
            )}
          </div>

          <FormInput
            label="Location"
            name="location"
            value={personalInfo.location}
            onChange={handleFieldChange('location')}
            placeholder="e.g. San Francisco, CA"
            hint="Displayed below your profile greeting."
            maxLength={80}
          />
        </div>

        {/* Live avatar preview */}
        {personalInfo.avatarUrl.trim() && (
          <div
            className="flex items-center gap-3 rounded-[10px] border p-3.5"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            {showAvatarPreview ? (
              <img
                src={personalInfo.avatarUrl.trim()}
                alt="Profile avatar preview"
                onError={() => setAvatarLoadError(true)}
                className="h-12 w-12 rounded-full border object-cover"
                style={{ borderColor: 'var(--border-default)' }}
              />
            ) : (
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                Avatar Preview
              </p>
              <p className="truncate text-xs" style={{ color: 'var(--text-secondary)' }}>
                {showAvatarPreview
                  ? 'Image loaded successfully and ready for your README.'
                  : 'Enter a valid direct image URL to preview.'}
              </p>
            </div>
          </div>
        )}

        <StepNavigation
          onBack={() => navigate('/')}
          backLabel="Overview"
          continueLabel="Continue"
          isSubmit
        />
      </form>
    </WizardLayout>
  );
}
