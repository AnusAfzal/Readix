import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, FolderGit2, Pencil, Trash2 } from 'lucide-react';
import WizardLayout from '../components/WizardLayout';
import ProjectForm from '../components/ProjectForm';
import StepNavigation from '../components/StepNavigation';
import { useProfile } from '../context/ProfileContext';

export default function Projects() {
  const navigate = useNavigate();
  const { profile, addProject, updateProject, removeProject } = useProfile();
  const { projects } = profile;

  const [editingId, setEditingId] = useState(null);
  const editingProject = projects.find((p) => p.id === editingId) || null;

  const handleSaveProject = (projectData) => {
    if (editingId) {
      updateProject(editingId, projectData);
      setEditingId(null);
    } else {
      addProject({
        id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ...projectData,
      });
    }
  };

  return (
    <WizardLayout
      step={6}
      title="Featured Projects"
      description="Spotlight your best repositories and live demos. Add as many projects as you like, or skip straight to your README preview."
    >
      <div className="space-y-6">
        <ProjectForm
          editingProject={editingProject}
          onSave={handleSaveProject}
          onCancelEdit={() => setEditingId(null)}
        />

        {/* Added Projects List */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Added Projects ({projects.length})
            </h2>
          </div>

          {projects.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center rounded-lg border border-dashed px-4 py-10 text-center"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              <FolderGit2
                className="mb-2 h-8 w-8"
                style={{ color: 'var(--text-muted)' }}
                aria-hidden="true"
              />
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                No projects added yet
              </p>
              <p className="mt-1 max-w-sm text-xs" style={{ color: 'var(--text-secondary)' }}>
                Use the form above to feature your top GitHub repositories, or continue directly to the final preview.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="flex flex-col justify-between gap-4 rounded-lg border p-4 sm:flex-row sm:items-start"
                  style={{
                    borderColor:
                      editingId === project.id
                        ? 'var(--accent-blue)'
                        : 'var(--border-default)',
                    backgroundColor: 'var(--bg-canvas)',
                  }}
                >
                  <div className="min-w-0 space-y-1.5">
                    <h3
                      className="text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.name}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium hover:underline"
                        style={{ color: 'var(--accent-blue)' }}
                      >
                        Repository <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium hover:underline"
                          style={{ color: 'var(--accent-green)' }}
                        >
                          Live Demo <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingId(project.id)}
                      aria-label={`Edit ${project.name}`}
                      className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-90"
                      style={{
                        borderColor: 'var(--border-default)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (editingId === project.id) setEditingId(null);
                        removeProject(project.id);
                      }}
                      aria-label={`Remove ${project.name}`}
                      className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-90"
                      style={{
                        borderColor: 'var(--border-default)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--danger)',
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <StepNavigation
        onBack={() => navigate('/technologies')}
        onSkip={() => navigate('/preview')}
        onContinue={() => navigate('/preview')}
        showSkip
        continueLabel="Generate Preview"
      />
    </WizardLayout>
  );
}
