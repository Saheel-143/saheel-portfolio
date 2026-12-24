import { useState, useMemo, useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  FileText,
  Github,
  Info,
  Lightbulb,
  X,
} from 'lucide-react';
import { projects, ProjectCategory, ProjectItem, ProjectStatus } from '../data/resumeData';

type FilterTab = 'all' | ProjectCategory;

const statusStyles: Record<ProjectStatus, string> = {
  implemented:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300',
  'academic-prototype':
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/60 dark:text-sky-300',
  'resume-project':
    'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/60 dark:text-blue-300',
  'prototype-concept':
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/60 dark:text-amber-300',
  concept:
    'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

function StatusIcon({ status }: { status: ProjectStatus }) {
  if (status === 'implemented') return <CheckCircle2 className="h-3.5 w-3.5" />;
  if (status === 'academic-prototype' || status === 'prototype-concept') {
    return <FlaskConical className="h-3.5 w-3.5" />;
  }
  if (status === 'resume-project') return <FileText className="h-3.5 w-3.5" />;
  return <Lightbulb className="h-3.5 w-3.5" />;
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('implemented');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const counts = useMemo(
    () => ({
      all: projects.length,
      implemented: projects.filter((p) => p.category === 'implemented').length,
      additional: projects.filter((p) => p.category === 'additional').length,
      concepts: projects.filter((p) => p.category === 'concepts').length,
    }),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeTab === 'all') return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'implemented', label: 'Implemented · GitHub', count: counts.implemented },
    { id: 'additional', label: 'Additional Resume Projects', count: counts.additional },
    { id: 'concepts', label: 'Prototypes & Concepts', count: counts.concepts },
    { id: 'all', label: 'All Projects', count: counts.all },
  ];

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-slate-200/70 bg-slate-50 py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Projects &amp; Verification
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Cross-referenced with public GitHub repositories.
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Completed repositories, resume-listed applications, and early concepts are labeled
              distinctly — with no fabricated repository links or deployment URLs.
            </p>
          </div>
        </div>

        {/* Resume vs. GitHub Accuracy Banner */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-200/80 bg-blue-50/70 p-4 text-xs leading-relaxed text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
          <p>
            <strong>Status Accuracy Note:</strong> Projects earlier listed as proposed or ideas in
            the uploaded resume (<span className="font-medium">AI Dataset Insight Platform</span>,{' '}
            <span className="font-medium">Predictive Maintenance System</span>, and{' '}
            <span className="font-medium">DisasterShield AI</span>) are now published on{' '}
            <a
              href="https://github.com/Saheel-143"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              github.com/Saheel-143
            </a>{' '}
            and linked below (DisasterShield AI is accurately tagged as an academic prototype).
            Additional resume projects (<span className="font-medium">Penny</span> and{' '}
            <span className="font-medium">Employee Data Analytics Dashboard</span>) and concepts are
            shown without invented links.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    statusStyles[project.status]
                  }`}
                >
                  <StatusIcon status={project.status} />
                  {project.statusLabel}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                {project.subtitle}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {project.description}
              </p>

              {/* Verified metrics (only shown when directly backed by README documentation) */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 5 && (
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    +{project.techStack.length - 5}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  View details
                </button>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-slate-800 dark:hover:bg-blue-600"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 opacity-80" />
                  </a>
                ) : (
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    No public repo linked
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated sm:p-8 dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    statusStyles[selectedProject.status]
                  }`}
                >
                  <StatusIcon status={selectedProject.status} />
                  {selectedProject.statusLabel}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedProject.description}
            </p>

            {selectedProject.metrics && selectedProject.metrics.length > 0 && (
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                {selectedProject.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {m.value}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{m.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Details
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technologies
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200">Verification:</strong>{' '}
              {selectedProject.verificationNote}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Github className="h-4 w-4" />
                  <span>Open Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
