import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  LayoutGrid,
  Lock,
  SlidersHorizontal,
  TrendingUp,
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

  const hasExtendedCaseStudy = Boolean(
    project.hasArchitectureDiagram ||
      project.dataFlowSteps?.length ||
      project.keyFeatures?.length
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
          hasExtendedCaseStudy ? 'max-w-5xl' : 'max-w-4xl'
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-edge/12 bg-canvas/70 light:bg-canvas-secondary/80 px-6 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs text-accent-cyan">
              {project.category}
              {project.version ? ` · v${project.version}` : ''} · /projects/
              {project.slug}/
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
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
              {(project.applicationType || project.version) && (
                <p className="font-mono text-xs text-accent-blue tabular-nums">
                  {[
                    project.applicationType,
                    project.version ? `Version ${project.version}` : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
              <h2
                id="project-modal-title"
                className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {project.title}
              </h2>
              {project.subtitle && (
                <p className="mt-2 font-display text-base font-medium text-accent-cyan sm:text-lg">
                  {project.subtitle}
                </p>
              )}
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {project.shortDescription}
              </p>
              <p className="mt-5 font-mono text-xs leading-relaxed text-accent-lavender">
                {project.technologies.join(' · ')}
              </p>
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
                Abstract architectural illustration representing system workflow
                — internal production UI and studio paths remain confidential.
              </p>
            </div>
          </div>

          {/* Optional Detailed Project Overview */}
          {project.detailedOverview && project.detailedOverview.length > 0 && (
            <section className="mt-8 rounded-2xl border border-edge/12 bg-surface/65 light:bg-canvas-secondary/65 p-6 sm:p-7">
              <div className="flex items-center gap-2">
                <Layers
                  className="h-4 w-4 text-accent-cyan"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs text-accent-cyan">
                  Detailed Project Overview
                </h3>
              </div>
              <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-ink-muted">
                {project.detailedOverview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          )}

          {/* Optional Core Application Workspaces */}
          {project.workspaces && project.workspaces.length > 0 && (
            <section className="mt-8">
              <div className="flex items-center gap-2">
                <LayoutGrid
                  className="h-4 w-4 text-accent-blue"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs text-accent-blue">
                  Core Application Workspaces ({project.workspaces.length})
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.workspaces.map((ws, index) => (
                  <div
                    key={ws.name}
                    className="rounded-xl border border-edge/12 bg-surface/75 light:bg-canvas-secondary/70 p-5"
                  >
                    <p className="font-mono text-[11px] text-accent-cyan tabular-nums">
                      0{index + 1} · {ws.role}
                    </p>
                    <h4 className="mt-1.5 font-display text-base font-semibold text-ink">
                      {ws.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {ws.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Case Study Structured Breakdown */}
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

          {/* Technical Architecture */}
          <section className="mt-8 border-t border-edge/12 pt-8">
            <h3 className="font-mono text-xs text-accent-cyan">
              05. Technical Architecture
            </h3>

            {project.hasArchitectureDiagram && (
              <div className="mt-5">
                <DataIoArchitectureDiagram />
              </div>
            )}

            <ul className="mt-5 space-y-3">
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

          {/* Optional Data Flow */}
          {project.dataFlowSteps && project.dataFlowSteps.length > 0 && (
            <section className="mt-8 border-t border-edge/12 pt-8">
              <div className="flex items-center gap-2">
                <Workflow
                  className="h-4 w-4 text-accent-blue"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs text-accent-blue">
                  06. End-to-End Data Flow
                </h3>
              </div>

              <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.dataFlowSteps.map((step, index) => (
                  <li
                    key={step}
                    className="relative flex flex-col justify-between rounded-xl border border-edge/12 bg-surface/75 light:bg-canvas-secondary/70 p-4"
                  >
                    <span className="font-mono text-xs font-medium text-accent-cyan tabular-nums">
                      STEP 0{index + 1}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-ink/90 sm:text-sm">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Optional Operator Preview & Transfer Controls */}
              {project.operatorControls &&
                project.operatorControls.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-edge/12 bg-surface/65 light:bg-canvas-secondary/65 p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal
                        className="h-4 w-4 text-accent-lavender"
                        aria-hidden="true"
                      />
                      <h4 className="font-mono text-xs text-accent-lavender">
                        Preview &amp; Operator Status Controls
                      </h4>
                    </div>
                    <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {project.operatorControls.map((item) => (
                        <div
                          key={item.control}
                          className="rounded-lg border border-edge/10 bg-canvas/55 light:bg-surface p-3.5"
                        >
                          <dt className="font-mono text-xs font-medium text-ink">
                            {item.control}
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                            {item.purpose}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
            </section>
          )}

          {/* Optional Key Features */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <section className="mt-8 border-t border-edge/12 pt-8">
              <h3 className="font-mono text-xs text-accent-lavender">
                07. Key Features ({project.keyFeatures.length})
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Optional Technical Highlights & Business Benefits */}
          {((project.technicalHighlights &&
            project.technicalHighlights.length > 0) ||
            (project.businessBenefits &&
              project.businessBenefits.length > 0)) && (
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-edge/12 pt-8 md:grid-cols-2">
              {project.technicalHighlights &&
                project.technicalHighlights.length > 0 && (
                  <section className="rounded-2xl border border-edge/12 bg-surface/70 light:bg-canvas-secondary/65 p-6">
                    <div className="flex items-center gap-2">
                      <Cpu
                        className="h-4 w-4 text-accent-cyan"
                        aria-hidden="true"
                      />
                      <h3 className="font-mono text-xs text-accent-cyan">
                        08. Technical Highlights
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

              {project.businessBenefits &&
                project.businessBenefits.length > 0 && (
                  <section className="rounded-2xl border border-edge/12 bg-surface/70 light:bg-canvas-secondary/65 p-6">
                    <div className="flex items-center gap-2">
                      <TrendingUp
                        className="h-4 w-4 text-accent-mint"
                        aria-hidden="true"
                      />
                      <h3 className="font-mono text-xs text-accent-mint">
                        09. Business Benefits
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {project.businessBenefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-mint"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
            </div>
          )}

          {/* Repository Availability */}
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
              <div className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                <Lock
                  className="h-3.5 w-3.5 shrink-0 text-accent-lavender"
                  aria-hidden="true"
                />
                <span>
                  Repository: Private / Internal production software — source
                  code and studio paths are confidential.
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
