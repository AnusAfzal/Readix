import { useNavigate } from 'react-router-dom';
import WizardLayout from '../components/WizardLayout';
import FormInput from '../components/FormInput';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';

export default function About() {
  const navigate = useNavigate();
  const { profile, updateAbout } = useProfile();
  const { about } = profile;

  const handleChange = (field) => (e) => {
    updateAbout({ [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/github-stats');
  };

  return (
    <WizardLayout
      step={2}
      title="About Me"
      description="Introduce yourself to profile visitors. All fields on this page are optional—leave anything blank to omit it from your README."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormInput
          label="Short introduction"
          name="intro"
          value={about.intro}
          onChange={handleChange('intro')}
          multiline
          rows={3}
          placeholder="e.g. Full-stack engineer passionate about open-source developer tools, clean APIs, and accessible web interfaces."
          hint="Appears right beneath your greeting heading."
          maxLength={320}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            label="Currently working on"
            name="workingOn"
            value={about.workingOn}
            onChange={handleChange('workingOn')}
            placeholder="e.g. An open-source Markdown documentation CLI"
            maxLength={160}
          />

          <FormInput
            label="Currently learning"
            name="learning"
            value={about.learning}
            onChange={handleChange('learning')}
            placeholder="e.g. Rust, WebAssembly, and distributed databases"
            maxLength={160}
          />

          <FormInput
            label="Interests"
            name="interests"
            value={about.interests}
            onChange={handleChange('interests')}
            placeholder="e.g. Developer UX, design systems, and automation"
            maxLength={160}
          />

          <FormInput
            label="Future goals"
            name="futureGoals"
            value={about.futureGoals}
            onChange={handleChange('futureGoals')}
            placeholder="e.g. Ship a widely adopted OSS package & speak at a tech conf"
            maxLength={160}
          />
        </div>

        <StepNavigation
          onBack={() => navigate('/personal-info')}
          onSkip={() => navigate('/github-stats')}
          showSkip
          continueLabel="Continue"
          isSubmit
        />
      </form>
    </WizardLayout>
  );
}
