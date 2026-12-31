import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectItem,
} from '../../data/portfolio';
import { filterProjects, type ProjectFilterValue } from '../../utils/portfolio';
import { RevealOnScroll } from '../garden/RevealOnScroll';

const PROJECT_FILTER_OPTIONS: readonly ProjectFilterValue[] = ['All', ...PROJECT_CATEGORIES];
type ModalTabId = 'overview' | 'notes' | 'stack';

function ProjectCard({
  project,
  failed,
  onImageError,
  onOpen,
}: {
  project: ProjectItem;
  failed: boolean;
  onImageError: () => void;
  onOpen: () => void;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, active: false });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="glass-card group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89BFF]/38 hover:shadow-[0_20px_48px_rgba(4,2,10,0.58)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(200,155,255,0.14), transparent 65%)`,
        }}
      />

      {/* Rounded Top Widescreen Artwork */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open overview for ${project.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E071B] text-left"
      >
        {!failed ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            onError={onImageError}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Sparkles className="h-8 w-8 text-[#C89BFF]" />
            <p className="font-display text-xl text-[#F6F2FF]">{project.title}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120A22] via-[#120A22]/78 to-transparent"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full border border-[#C89BFF]/32 bg-[#0C0618]/72 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#E8CCFF] uppercase backdrop-blur-md">
          {project.stageLabel}
        </span>
      </button>

      {/* Compact Editorial Body + Circular Arrow Trigger */}
      <div className="relative z-10 flex flex-1 items-end justify-between gap-4 p-5 pt-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[1.35rem] font-semibold leading-snug text-[#F6F2FF]">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#CFC3E6] sm:text-[0.83rem]">
            {project.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={`Inspect ${project.title}`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C89BFF]/28 bg-[#160C2A]/80 text-[#F6F2FF] transition-all duration-200 group-hover:border-[#C89BFF] group-hover:bg-[#C89BFF] group-hover:text-[#090512]"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterValue>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ModalTabId>('overview');
  const [copiedRepo, setCopiedRepo] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    if (!selectedProject) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalTab('overview');
    setCopiedRepo(false);
  };

  const handleCopyRepo = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedRepo(true);
      window.setTimeout(() => setCopiedRepo(false), 2200);
    } catch {
      setCopiedRepo(false);
    }
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0D071D]/45 py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle right ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.05),transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="glass-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1">
                <span className="text-[11px] font-medium tracking-wide text-[#EFE6FF]">
                  My Projects
                </span>
                <Sparkles className="h-3 w-3 text-[#E2C2FF]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-[1.12] text-[#F6F2FF]">
                Featured Projects
              </h2>
              <p className="mt-2 text-sm text-[#CFC3E6] sm:text-[0.95rem]">
                Explore my active portfolio build and curated AI/ML &amp; data study spaces.
              </p>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full border border-[#C89BFF]/28 bg-[#150C28]/75 px-5 py-2 text-xs font-medium tracking-wide text-[#F6F2FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C89BFF]/65 hover:bg-[#231342] sm:self-auto"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D8B8FF]" />
            </a>
          </div>

          {/* Subtle Discipline Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'btn-lavender-glow border-transparent'
                      : 'border-[#C89BFF]/18 bg-[#140B26]/65 text-[#D4C9E8] hover:border-[#C89BFF]/45 hover:text-[#F6F2FF]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* 3-Column Glass Card Showcase */}
        <div
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          data-testid="projects-grid"
        >
          {visibleProjects.map((project, idx) => (
            <RevealOnScroll key={project.id} delayMs={idx * 70}>
              <ProjectCard
                project={project}
                failed={Boolean(failedImages[project.id])}
                onImageError={() =>
                  setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                }
                onOpen={() => openProjectModal(project)}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Accessible Twilight Glass Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020A]/84 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] shadow-[0_32px_90px_rgba(0,0,0,0.72)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C89BFF]/32 bg-[#090512]/80 text-[#F6F2FF] transition-colors hover:border-[#C89BFF] hover:text-[#D8B8FF]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E071B]">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120A24] via-[#120A24]/55 to-transparent"
              />
            </div>

            <div className="relative -mt-6 p-6 pt-2 sm:p-8 sm:pt-2">
              <p className="text-xs text-[#E8C5FF] tabular-nums">
                {selectedProject.number} · {selectedProject.category} ·{' '}
                {selectedProject.stageLabel} · {selectedProject.yearLabel}
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-semibold text-[#F6F2FF] sm:text-[2.15rem]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-1 text-sm text-[#D8B8FF]">{selectedProject.subtitle}</p>

              {/* Modal Section Tabs */}
              <div
                role="tablist"
                aria-label="Project details views"
                className="mt-5 flex items-center gap-2 border-b border-[#C89BFF]/16 pb-3"
              >
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'notes', label: 'Focus Notes' },
                    { id: 'stack', label: 'Tech Stack' },
                  ] as const
                ).map((tab) => {
                  const isActive = modalTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setModalTab(tab.id)}
                      className={`min-h-[36px] rounded-full border px-4 py-1 text-xs font-medium transition-colors ${
                        isActive
                          ? 'btn-lavender-glow border-transparent'
                          : 'border-[#C89BFF]/20 text-[#D4C9E8] hover:border-[#C89BFF]/48 hover:text-[#F6F2FF]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 min-h-[120px]" role="tabpanel">
                {modalTab === 'overview' && (
                  <p className="animate-role-in text-base leading-relaxed text-[#E2D8F5]">
                    {selectedProject.summary}
                  </p>
                )}

                {modalTab === 'notes' && (
                  <div className="animate-role-in space-y-2.5">
                    {selectedProject.details.map((line, index) => (
                      <p key={index} className="text-sm leading-relaxed text-[#D4C9E8]">
                        — {line}
                      </p>
                    ))}
                  </div>
                )}

                {modalTab === 'stack' && (
                  <div className="animate-role-in grid gap-3 sm:grid-cols-2">
                    {selectedProject.technologies.map((tech) => (
                      <div
                        key={tech}
                        className="rounded-xl border border-[#C89BFF]/18 bg-[#0C0618]/75 px-4 py-3 text-sm font-medium text-[#F6F2FF]"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C89BFF]/14 pt-5">
                <p className="text-xs text-[#A697C4]">
                  {selectedProject.technologies.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.repoUrl && (
                    <button
                      type="button"
                      onClick={() => handleCopyRepo(selectedProject.repoUrl!)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C89BFF]/24 px-4 py-2 text-xs font-medium text-[#E2D8F5] transition-colors hover:border-[#C89BFF]/60 hover:text-[#F6F2FF]"
                    >
                      {copiedRepo ? (
                        <Check className="h-3.5 w-3.5 text-[#E8C5FF]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedRepo ? 'Copied Link' : 'Copy Link'}</span>
                    </button>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lavender-glow inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C89BFF]/45 px-5 py-2 text-sm font-medium text-[#F6F2FF] transition-colors hover:bg-[#C89BFF]/18"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
