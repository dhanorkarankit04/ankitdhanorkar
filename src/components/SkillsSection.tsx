import {
  Code2,
  Server,
  Monitor,
  Box,
  Film,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const ICON_MAP = {
  code: Code2,
  server: Server,
  monitor: Monitor,
  container: Box,
  film: Film,
  sparkles: Sparkles,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { iconText: string; hoverBorder: string; hoverGlow: string; rule: string }
> = {
  cyan: {
    iconText: 'text-accent-cyan',
    hoverBorder: 'hover:border-accent-cyan/40',
    hoverGlow: 'hover-glow-cyan',
    rule: 'bg-accent-cyan/55',
  },
  lavender: {
    iconText: 'text-accent-lavender',
    hoverBorder: 'hover:border-accent-lavender/40',
    hoverGlow: 'hover-glow-lavender',
    rule: 'bg-accent-lavender/55',
  },
  blue: {
    iconText: 'text-accent-blue',
    hoverBorder: 'hover:border-accent-blue/40',
    hoverGlow: 'hover-glow-blue',
    rule: 'bg-accent-blue/55',
  },
  mint: {
    iconText: 'text-accent-mint',
    hoverBorder: 'hover:border-accent-mint/40',
    hoverGlow: 'hover-glow-mint',
    rule: 'bg-accent-mint/55',
  },
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-edge/10 bg-canvas-secondary/45 light:bg-canvas-secondary/70 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-accent-lavender">
              03. Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Software Engineering &amp; Pipeline Stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Technologies applied across backend services, desktop Qt tooling,
            n8n &amp; AI agent workflows, containerized infrastructure, and
            automated VFX production pipelines.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            const accent = ACCENT_STYLES[category.accent];

            return (
              <article
                key={category.id}
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                className={`scroll-reveal group flex flex-col justify-between rounded-2xl border border-edge/12 bg-surface/75 light:bg-surface light:shadow-sm p-7 transition-all duration-300 hover:-translate-y-1.5 ${accent.hoverBorder} ${accent.hoverGlow}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-canvas/70 light:bg-canvas-secondary border border-edge/10 ${accent.iconText}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-[2px] w-8 rounded-full opacity-60 transition-all duration-200 group-hover:w-12 group-hover:opacity-100 ${accent.rule}`}
                    />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                    {category.title}
                  </h3>

                  {/* Clean unboxed typographic list — zero fabricated ratings or pill clutter */}
                  <ul className="mt-5 space-y-2.5 border-t border-edge/10 pt-5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between text-sm text-ink-muted transition-colors duration-150 group-hover:text-ink/90"
                      >
                        <span>{skill}</span>
                        <span
                          aria-hidden="true"
                          className="h-px w-4 bg-edge/20 transition-colors group-hover:bg-accent-cyan/45"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
