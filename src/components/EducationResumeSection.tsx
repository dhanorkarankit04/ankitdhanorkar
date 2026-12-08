import { BookOpen, Download, Github, GraduationCap, Linkedin } from 'lucide-react';
import {
  BCA_COURSEWORK,
  EDUCATION,
  PROFILE,
} from '../data/portfolioData';

export function EducationResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="education-resume-heading"
      className="relative border-t border-edge/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Education & Relevant BCA Academic Coursework */}
          <div className="scroll-reveal lg:col-span-6">
            <p className="font-mono text-xs tracking-wide text-accent-blue">
              06. Education &amp; Academic Coursework
            </p>
            <h2
              id="education-resume-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink"
            >
              Academic Foundation &amp; Credentials
            </h2>

            <div className="mt-8 space-y-5">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-2xl border border-edge/12 bg-surface/75 light:bg-surface light:shadow-sm p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-edge/15 bg-canvas/70 light:bg-canvas-secondary text-accent-blue">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-accent-cyan">
                        {edu.status}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {edu.institution}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {edu.notes}
                      </p>
                    </div>
                  </div>
                </article>
              ))}

              {/* Relevant BCA Academic Coursework */}
              <div className="rounded-2xl border border-edge/12 bg-surface/50 light:bg-surface light:shadow-sm p-6">
                <div className="flex items-center gap-3">
                  <BookOpen
                    className="h-4 w-4 text-accent-lavender"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-semibold text-ink">
                    Relevant BCA Academic Coursework
                  </h3>
                </div>
                <dl className="mt-4 divide-y divide-edge/10">
                  {BCA_COURSEWORK.map((group) => (
                    <div
                      key={group.category}
                      className="py-3 first:pt-1 last:pb-0"
                    >
                      <dt className="text-xs font-mono text-accent-lavender">
                        {group.category}
                      </dt>
                      <dd className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {group.courses.join(' · ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Right: Resume Download & Career Summary */}
          <div
            className="scroll-reveal lg:col-span-6 flex flex-col"
            style={{ transitionDelay: '100ms' }}
          >
            <p className="font-mono text-xs tracking-wide text-accent-cyan">
              07. Resume
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
              Curriculum Vitae &amp; Profiles
            </h2>

            <article className="mt-8 flex flex-1 flex-col justify-between rounded-2xl border border-edge/16 bg-surface/80 light:bg-surface light:shadow-sm p-8">
              <div>
                <p className="font-mono text-xs text-accent-lavender">
                  Career Summary — {PROFILE.fullName}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink/92">
                  {PROFILE.careerSummary}
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-edge/12 pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-xs text-ink-muted">
                      Target Roles
                    </dt>
                    <dd className="mt-1.5 text-sm text-ink">
                      Python Software Developer, Application Developer, VFX
                      Pipeline Developer, Technical Director, Pipeline Supervisor
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-ink-muted">
                      Location &amp; Languages
                    </dt>
                    <dd className="mt-1.5 text-sm text-ink">
                      {PROFILE.location}
                      <span className="block mt-1 font-mono text-xs text-ink-muted">
                        {PROFILE.languages.join(' · ')}
                      </span>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-xs text-ink-muted">
                      Resume File
                    </dt>
                    <dd className="mt-1.5 font-mono text-xs text-accent-cyan">
                      {PROFILE.resumeFileName} (Verified Resume · PDF)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-9 space-y-4 border-t border-edge/12 pt-6">
                <a
                  href={PROFILE.resumePdfUrl}
                  download={PROFILE.resumeFileName}
                  className="cta-primary-glow inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Full CV (PDF)</span>
                </a>

                <div
                  className={`grid grid-cols-1 gap-3 ${
                    PROFILE.githubUrl ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-edge/20 bg-canvas/65 light:bg-canvas-secondary/75 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent-cyan/45 hover:text-accent-cyan"
                  >
                    <Linkedin
                      className="h-4 w-4 text-accent-blue"
                      aria-hidden="true"
                    />
                    <span>LinkedIn Profile</span>
                  </a>

                  {PROFILE.githubUrl && (
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-edge/20 bg-canvas/65 light:bg-canvas-secondary/75 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent-lavender/45 hover:text-accent-lavender"
                    >
                      <Github
                        className="h-4 w-4 text-accent-lavender"
                        aria-hidden="true"
                      />
                      <span>GitHub Profile</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
