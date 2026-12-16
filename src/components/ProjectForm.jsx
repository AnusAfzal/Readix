import { useEffect, useRef, useState } from 'react';
import { FolderPlus, Save, X } from 'lucide-react';
import FormInput from './FormInput';
import { validateProject } from '../utils/validation';

const EMPTY_PROJECT = {
  name: '',
  description: '',
  repoUrl: '',
  liveUrl: '',
};

export default function ProjectForm({ editingProject, onSave, onCancelEdit }) {
  const [formData, setFormData] = useState(EMPTY_PROJECT);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [formKey, setFormKey] = useState(0);

  const nameRef = useRef(null);
  const descRef = useRef(null);
  const repoRef = useRef(null);
  const liveRef = useRef(null);

  useEffect(() => {
    if (editingProject) {
      setFormData({
        name: editingProject.name || '',
        description: editingProject.description || '',
        repoUrl: editingProject.repoUrl || '',
        liveUrl: editingProject.liveUrl || '',
      });
      setErrors({});
      setTouched({});
    } else {
      setFormData(EMPTY_PROJECT);
      setErrors({});
      setTouched({});
    }
  }, [editingProject]);

  const handleChange = (field) => (e) => {
    const nextValue = e.target.value;
    const nextData = { ...formData, [field]: nextValue };
    setFormData(nextData);
    if (errors[field]) {
      const nextErrors = validateProject(nextData);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field) => () => {
    if (!formData[field] && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateProject(formData);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateProject(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({ name: true, description: true, repoUrl: true, liveUrl: true });
      const refMap = {
        name: nameRef,
        description: descRef,
        repoUrl: repoRef,
        liveUrl: liveRef,
      };
      const firstKey = Object.keys(validationErrors)[0];
      refMap[firstKey]?.current?.focus();
      return;
    }

    onSave({
      name: formData.name.trim(),
      description: formData.description.trim(),
      repoUrl: formData.repoUrl.trim(),
      liveUrl: formData.liveUrl.trim(),
    });

    if (!editingProject) {
      setFormData(EMPTY_PROJECT);
      setErrors({});
      setTouched({});
      setFormKey((k) => k + 1);
    }
  };

  return (
    <form
      key={formKey}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border p-4 sm:p-5"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: editingProject ? 'var(--accent-blue)' : 'var(--border-default)',
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          {editingProject ? 'Edit Project' : 'Add a Featured Project'}
        </h2>
        {editingProject && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium"
            style={{
              borderColor: 'var(--border-default)',
              color: 'var(--text-secondary)',
            }}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Cancel edit
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormInput
            label="Project name"
            name="projectName"
            value={formData.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            placeholder="e.g. Readix"
            required
            error={errors.name}
            inputRef={nameRef}
            maxLength={80}
          />
        </div>

        <div className="sm:col-span-2">
          <FormInput
            label="Short description"
            name="projectDescription"
            value={formData.description}
            onChange={handleChange('description')}
            onBlur={handleBlur('description')}
            placeholder="e.g. A no-code GitHub Profile README builder crafted with React and Tailwind CSS."
            multiline
            rows={2}
            required
            error={errors.description}
            inputRef={descRef}
            maxLength={220}
          />
        </div>

        <FormInput
          label="GitHub repository URL"
          name="repoUrl"
          type="url"
          value={formData.repoUrl}
          onChange={handleChange('repoUrl')}
          onBlur={handleBlur('repoUrl')}
          placeholder="https://github.com/username/project"
          hint="Format: https://github.com/user/repo"
          required
          disableCorrection
          error={errors.repoUrl}
          inputRef={repoRef}
        />

        <FormInput
          label="Live demo URL"
          name="liveUrl"
          type="url"
          value={formData.liveUrl}
          onChange={handleChange('liveUrl')}
          onBlur={handleBlur('liveUrl')}
          placeholder="https://your-project.vercel.app"
          hint="Format: https://example.com"
          disableCorrection
          error={errors.liveUrl}
          inputRef={liveRef}
        />
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border px-3.5 text-[13px] font-medium transition-colors hover:opacity-90"
          style={{
            borderColor: 'var(--accent-blue)',
            backgroundColor: 'var(--accent-blue)',
            color: '#FFFFFF',
          }}
        >
          {editingProject ? (
            <>
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save Changes
            </>
          ) : (
            <>
              <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Project
            </>
          )}
        </button>
      </div>
    </form>
  );
}
