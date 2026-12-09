import { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FolderTree,
  Layers,
  LayoutGrid,
  Lock,
  Mail,
  SlidersHorizontal,
  Workflow,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { DataIoArchitectureDiagram } from './DataIoArchitectureDiagram';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    closeButtonRef.current?.focus();
    scrollContainerRef.current?.scrollTo({ top: 0 });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const isDetailedIoTool = Boolean(
    project.hasArchitectureDiagram ||
      project.applicationModules?.length ||
      project.ingestWorkflowSteps?.length
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]/85 light:bg-slate-950/55 p-4 backdrop-blur-md sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-edge/18 bg-canvas-secondary light:bg-surface shadow-2xl ${
          isDetailedIoTool ? 'max-w-5xl' : 'max-w-4xl'
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-edge/12 bg-canvas/70 light:bg-canvas-secondary/80 px-6 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs text-accent-cyan">
              {project.detailedCategory ?? project.category} · /projects/
              {project.slug}/
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-edge/20 bg-surface text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          ref={scrollContainerRef}
          className="overflow-y-auto px-6 py-8 sm:px-8"
        >
          {/* Project Hero */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {(project.organization || project.applicationType) && (
                <p className="font-mono text-xs text-accent-blue">
                  {[project.organization, project.applicationType]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
              <h2
                id="project-modal-title"
                className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {project.fullTitle ?? project.title}
              </h2>
              {project.subtitle && !project.fullTitle && (
                <p className="mt-2 font-display text-base font-medium text-accent-cyan sm:text-lg">
                  {project.subtitle}
                </p>
              )}
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {project.shortDescription}
              </p>
              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted/80">
                  Technology Stack
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-accent-lavender">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-edge/15 bg-canvas">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`aspect-[16/10] w-full object-cover ${
                    project.visualVariant === 'budget' ? 'scale-x-[-1]' : ''
                  }`}
                />
              </div>
              <p className="mt-2 font-mono text-[11px] text-ink-muted/85">
                Illustrative workflow visual — internal application screens,
                studio paths, and client media remain confidential.
              </p>
            </div>
          </div>

          {isDetailedIoTool ? (
            <>
              {/* A. Project Overview */}
              {project.detailedOverview &&
                project.detailedOverview.length > 0 && (
                  <section className="mt-8 rounded-2xl border border-edge/12 bg-surface/65 light:bg-canvas-secondary/65 p-6 sm:p-7">
                    <div className="flex items-center gap-2">
                      <Layers
                        className="h-4 w-4 text-accent-cyan"
                        aria-hidden="true"
                      />
                      <h3 className="font-mono text-xs text-accent-cyan">
                        A. Project Overview
                      </h3>
                    </div>
                    <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-ink-muted">
                      {project.detailedOverview.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                )}

              {/* B. Application Modules */}
              {project.applicationModules &&
                project.applicationModules.length > 0 && (
                  <section className="mt-10 border-t border-edge/12 pt-8">
                    <div className="flex items-center gap-2">
                      <LayoutGrid
                        className="h-4 w-4 text-accent-blue"
                        aria-hidden="true"
                      />
                      <h3 className="font-mono text-xs text-accent-blue">
                        B. Application Modules (3 Primary Areas)
                      </h3>
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
                      {project.applicationModules.map((mod, idx) => (
                        <div
                          key={mod.name}
                          className="flex flex-col rounded-2xl border border-edge/12 bg-surface/75 light:bg-canvas-secondary/70 p-5"
                        >
                          <p className="font-mono text-[11px] text-accent-cyan tabular-nums">
                            0{idx + 1} · {mod.subtitle}
                          </p>
                          <h4 className="mt-1.5 font-display text-base font-semibold text-ink">
                            {mod.name}
                          </h4>
                          <ul className="mt-3.5 space-y-2">
                            {mod.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted sm:text-sm"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-cyan"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* C. Visual Ingest Workflow */}
              {project.ingestWorkflowSteps &&
                project.ingestWorkflowSteps.length > 0 && (
                  <section className="mt-10 border-t border-edge/12 pt-8">
                    <div className="flex items-center gap-2">
                      <Workflow
                        className="h-4 w-4 text-accent-cyan"
                        aria-hidden="true"
                      />
                      <h3 className="font-mono text-xs text-accent-cyan">
                        C. Visual Ingest Workflow (12 Stages)
                      </h3>
                    </div>
                    <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {project.ingestWorkflowSteps.map((step, index) => (
                        <li
                          key={step}
                          className="relative flex flex-col justify-between rounded-xl border border-edge/12 bg-surface/75 light:bg-canvas-secondary/70 p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-medium text-accent-blue tabular-nums">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            {index <
                              project.ingestWorkflowSteps!.length - 1 && (
                              <ArrowRight
                                className="h-3.5 w-3.5 text-accent-cyan/70"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p className="mt-2 font-display text-xs font-medium leading-snug text-ink sm:text-sm">
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

              {/* D. Transfer Processing & E. Media Classification */}
              {(project.transferProcessing?.length ||
                project.mediaClassification?.length) && (
                <div className="mt-10 grid grid-cols-1 gap-6 border-t border-edge/12 pt-8 md:grid-cols-2">
                  {project.transferProcessing &&
                    project.transferProcessing.length > 0 && (
                      <section className="rounded-2xl border border-edge/12 bg-surface/70 light:bg-canvas-secondary/65 p-6">
                        <div className="flex items-center gap-2">
                          <SlidersHorizontal
                            className="h-4 w-4 text-accent-cyan"
                            aria-hidden="true"
                          />
                          <h3 className="font-mono text-xs text-accent-cyan">
                            D. Transfer Processing
                          </h3>
                        </div>
                        <ul className="mt-4 space-y-2.5">
                          {project.transferProcessing.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}

                  {project.mediaClassification &&
                    project.mediaClassification.length > 0 && (
                      <section className="rounded-2xl border border-edge/12 bg-surface/70 light:bg-canvas-secondary/65 p-6">
                        <div className="flex items-center gap-2">
                          <FolderTree
                            className="h-4 w-4 text-accent-blue"
                            aria-hidden="true"
                          />
                          <h3 className="font-mono text-xs text-accent-blue">
                            E. Media Classification &amp; Destination Mapping
                          </h3>
                        </div>
                        <ul className="mt-4 space-y-2.5">
                          {project.mediaClassification.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                </div>
              )}

              {/* F. Shot Metadata & Databases */}
              {project.metadataDatabases &&
                project.metadataDatabases.length > 0 && (
                  <section className="mt-10 border-t border-edge/12 pt-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Database
                          className="h-4 w-4 text-accent-mint"
                          aria-hidden="true"
                        />
                        <h3 className="font-mono text-xs text-accent-mint">
                          F. Shot Metadata &amp; Databases
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted">
                        Database integrations are optional — core copy workflows
                        run independently
                      </span>
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {project.metadataDatabases.map((entry) => (
                        <div
                          key={entry.name}
                          className="rounded-xl border border-edge/12 bg-surface/75 light:bg-canvas-secondary/70 p-5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-base font-semibold text-ink">
                              {entry.name}
                            </h4>
                            <span className="font-mono text-[11px] text-accent-cyan">
                              {entry.role}
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                            {entry.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* G. Optional Email Ingestion */}
              {project.optionalEmailIngestion && (
                <section className="mt-8 rounded-2xl border border-dashed border-edge/20 bg-surface/55 light:bg-canvas-secondary/60 p-6">
                  <div className="flex items-center gap-2">
                    <Mail
                      className="h-4 w-4 text-accent-lavender"
                      aria-hidden="true"
                    />
                    <h3 className="font-mono text-xs text-accent-lavender">
                      G. Optional Email Ingestion (Configurable Capability)
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                    {project.optionalEmailIngestion.note}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.optionalEmailIngestion.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-lavender"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* H. Application Architecture */}
              <section className="mt-10 border-t border-edge/12 pt-8">
                <h3 className="font-mono text-xs text-accent-cyan">
                  H. Application Architecture
                </h3>
                {project.hasArchitectureDiagram && (
                  <div className="mt-5">
                    <DataIoArchitectureDiagram />
                  </div>
                )}
              </section>

              {/* I. Technical Highlights & Engineering Challenges */}
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-edge/12 pt-8 md:grid-cols-2">
                {project.technicalHighlights &&
                  project.technicalHighlights.length > 0 && (
                    <section className="rounded-2xl border border-edge/12 bg-surface/70 light:bg-canvas-secondary/65 p-6">
                      <div className="flex items-center gap-2">
                        <Cpu
                          className="h-4 w-4 text-accent-cyan"
                          aria-hidden="true"
                        />
                        <h3 className="font-mono text-xs text-accent-cyan">
                          Technical Highlights
                        </h3>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {project.technicalHighlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                {project.engineeringChallenges &&
                  project.engineeringChallenges.length > 0 && (
                    <section className="rounded-2xl border border-edge/12 bg-surface/70 light:bg-canvas-secondary/65 p-6">
                      <div className="flex items-center gap-2">
                        <AlertTriangle
                          className="h-4 w-4 text-accent-lavender"
                          aria-hidden="true"
                        />
                        <h3 className="font-mono text-xs text-accent-lavender">
                          I. Engineering Challenges
                        </h3>
                      </div>
                      <ol className="mt-4 space-y-2.5">
                        {project.engineeringChallenges.map(
                          (challenge, index) => (
                            <li
                              key={challenge}
                              className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                            >
                              <span className="mt-0.5 font-mono text-xs text-accent-lavender tabular-nums">
                                0{index + 1}
                              </span>
                              <span>{challenge}</span>
                            </li>
                          )
                        )}
                      </ol>
                    </section>
                  )}
              </div>
            </>
          ) : (
            <>
              {/* Standard Case Study Structured Breakdown for Other Projects */}
              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-edge/12 pt-8 md:grid-cols-2">
                <section>
                  <h3 className="font-mono text-xs text-accent-cyan">
                    01. Problem Statement
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.problemStatement}
                  </p>
                </section>

                <section>
                  <h3 className="font-mono text-xs text-accent-blue">
                    02. Solution Overview
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.solutionOverview}
                  </p>
                </section>

                <section>
                  <h3 className="font-mono text-xs text-accent-lavender">
                    03. My Contribution
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.myContribution}
                  </p>
                </section>

                <section>
                  <h3 className="font-mono text-xs text-accent-mint">
                    04. Operational Status
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.resultsStatus}
                  </p>
                </section>
              </div>

              {/* Architecture Details */}
              <section className="mt-8 border-t border-edge/12 pt-8">
                <h3 className="font-mono text-xs text-accent-cyan">
                  05. Architecture Details
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.architectureDetails.map((detail, index) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                    >
                      <span className="mt-0.5 font-mono text-xs text-accent-blue tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}

          {/* Repository Availability & Confidentiality */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-edge/12 pt-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2 text-xs font-semibold text-cta-ink transition-colors hover:bg-accent-mint light:hover:bg-accent-blue"
              >
                <span>View GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="inline-flex items-start gap-2 font-mono text-xs text-ink-muted">
                <Lock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-lavender"
                  aria-hidden="true"
                />
                <span>
                  Internal production application — private repository, network
                  addresses, credentials, studio-specific paths, and client
                  media are confidential.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Project Navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-edge/12 bg-canvas/70 light:bg-canvas-secondary/80 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="max-w-[140px] truncate sm:max-w-none">
              {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <span className="max-w-[140px] truncate sm:max-w-none">
              {nextProject.title}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
