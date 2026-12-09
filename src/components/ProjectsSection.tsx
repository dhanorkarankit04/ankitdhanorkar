import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ProjectFilterCategory[] = [
  'All',
  'Data Automation',
  'Desktop Software',
  'VFX Pipeline',
  'AI & Automation',
  'Business Software',
];

function matchesFilter(
  project: ProjectItem,
  filter: ProjectFilterCategory
): boolean {
  if (filter === 'All') return true;
  if (project.filterGroups && project.filterGroups.length > 0) {
    return project.filterGroups.includes(filter);
  }
  return project.filterGroup === filter;
}

function ProjectCardVisual({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  const variantTint =
    project.visualVariant === 'attendance'
      ? 'from-[#0B1020]/85 via-[#C4B5FD]/10 to-transparent light:from-surface/35 light:via-transparent'
      : project.visualVariant === 'budget'
        ? 'from-[#0B1020]/85 via-[#A5C9FF]/12 to-transparent light:from-surface/35 light:via-transparent'
        : project.visualVariant === 'data-io'
          ? 'from-[#0B1020]/75 via-[#A8E6E1]/10 to-transparent light:from-surface/25 light:via-transparent'
          : 'from-[#0B1020]/80 via-[#0B1020]/20 to-transparent light:from-surface/30 light:via-transparent';

  return (
    <div
      className={`relative w-full overflow-hidden bg-canvas-secondary ${
        featured
          ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px]'
          : 'aspect-[16/10]'
      }`}
    >
      {!failed ? (
        <img
          src={project.imageSrc}
          alt={project.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            project.visualVariant === 'budget' ? 'scale-x-[-1]' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface via-canvas-secondary to-canvas p-6 text-center">
          <span className="font-mono text-xs text-accent-cyan">
            {project.category}
          </span>
          <span className="mt-2 font-display text-lg font-semibold text-ink">
            {project.title}
          </span>
        </div>
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t ${variantTint}`}
      />
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>('All');

  const filteredProjects = PROJECTS.filter((project) =>
    matchesFilter(project, activeFilter)
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-edge/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-accent-cyan">
              04. Featured Projects ·{' '}
              <span className="tabular-nums text-ink-muted">
                {filteredProjects.length} of {PROJECTS.length} shown
              </span>
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Selected Software, Data Automation &amp; Pipeline Work
            </h2>
            <p className="mt-4 text-base text-ink-muted">
              Production data ingestion systems, desktop PyQt5 applications,
              n8n &amp; AI agent workflows, VFX pipeline tools, and internal
              business software engineered for reliability and clarity. Select
              any project to inspect its architecture and engineering details.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-edge/14 bg-canvas/75 light:bg-surface p-1.5 light:shadow-xs"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isSelected = activeFilter === filter;
              const count = PROJECTS.filter((project) =>
                matchesFilter(project, filter)
              ).length;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-accent-cyan to-accent-blue text-cta-ink font-semibold shadow-sm'
                      : 'text-ink-muted hover:bg-surface light:hover:bg-canvas-secondary hover:text-ink'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-cta-ink/80' : 'text-ink-muted/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
          {filteredProjects.map((project, index) => {
            const isFeaturedSpotlight =
              activeFilter === 'All' &&
              index === 0 &&
              filteredProjects.length === 7;

            const colSpanClass = isFeaturedSpotlight
              ? 'md:col-span-2 lg:col-span-6'
              : filteredProjects.length >= 3
                ? 'lg:col-span-2'
                : filteredProjects.length === 2
                  ? 'lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-4';

            const accentHover =
              project.accent === 'cyan'
                ? 'hover:border-accent-cyan/40 hover-glow-cyan'
                : project.accent === 'lavender'
                  ? 'hover:border-accent-lavender/40 hover-glow-lavender'
                  : project.accent === 'mint'
                    ? 'hover:border-accent-mint/40 hover-glow-mint'
                    : 'hover:border-accent-blue/40 hover-glow-blue';

            const cornerGlow =
              project.accent === 'cyan'
                ? 'from-accent-cyan/20'
                : project.accent === 'lavender'
                  ? 'from-accent-lavender/20'
                  : project.accent === 'mint'
                    ? 'from-accent-mint/20'
                    : 'from-accent-blue/20';

            return (
              <article
                key={project.slug}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-edge/12 bg-surface/80 light:bg-surface light:shadow-sm transition-all duration-300 hover:-translate-y-1.5 ${accentHover} ${colSpanClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 -top-16 z-10 h-44 w-44 rounded-full bg-gradient-to-br ${cornerGlow} to-transparent blur-2xl opacity-35 transition-opacity duration-300 group-hover:opacity-95`}
                />
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`relative z-10 h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-inset ${
                    isFeaturedSpotlight
                      ? 'grid grid-cols-1 lg:grid-cols-12'
                      : 'flex flex-col'
                  }`}
                >
                  <div className={isFeaturedSpotlight ? 'lg:col-span-5' : ''}>
                    <ProjectCardVisual
                      project={project}
                      featured={isFeaturedSpotlight}
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between ${
                      isFeaturedSpotlight
                        ? 'p-7 sm:p-8 lg:col-span-7 lg:p-10'
                        : 'p-7'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-xs text-accent-blue">
                          {project.category}
                        </p>
                        {(project.applicationType || project.version) && (
                          <p className="font-mono text-xs text-accent-lavender tabular-nums">
                            {[
                              project.applicationType,
                              project.version ? `v${project.version}` : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-4">
                        <div>
                          <h3
                            className={`font-display font-semibold text-ink transition-colors group-hover:text-accent-cyan ${
                              isFeaturedSpotlight
                                ? 'text-2xl sm:text-3xl'
                                : 'text-xl'
                            }`}
                          >
                            {project.title}
                          </h3>
                          {project.subtitle && (
                            <p className="mt-1 text-sm font-medium text-ink/85">
                              {project.subtitle}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan"
                          aria-hidden="true"
                        />
                      </div>

                      <p
                        className={`mt-3 leading-relaxed text-ink-muted ${
                          isFeaturedSpotlight ? 'text-sm sm:text-base' : 'text-sm'
                        }`}
                      >
                        {project.shortDescription}
                      </p>

                      {isFeaturedSpotlight && project.technicalHighlights && (
                        <p className="mt-4 font-mono text-xs text-accent-mint/95">
                          3 Workspaces · Plate / Task / OS Workers · OpenEXR &amp;
                          DPX Metadata · MySQL &amp; PostgreSQL
                        </p>
                      )}
                    </div>

                    {/* Clean unboxed technology stack separated by typographic dots */}
                    <div className="mt-6 border-t border-edge/10 pt-4">
                      <p className="font-mono text-xs text-ink-muted/90">
                        {project.technologies.join(' · ')}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent-cyan">
                        {project.hasArchitectureDiagram
                          ? 'Inspect architecture & case study'
                          : 'Inspect case study'}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
