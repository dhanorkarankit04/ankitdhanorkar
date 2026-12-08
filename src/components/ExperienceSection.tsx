import { EXPERIENCE } from '../data/portfolioData';

const NODE_ACCENTS = [
  { dot: 'bg-accent-cyan', ring: 'border-accent-cyan/60', text: 'text-accent-cyan' },
  { dot: 'bg-accent-lavender', ring: 'border-accent-lavender/60', text: 'text-accent-lavender' },
  { dot: 'bg-accent-blue', ring: 'border-accent-blue/60', text: 'text-accent-blue' },
  { dot: 'bg-accent-mint', ring: 'border-accent-mint/60', text: 'text-accent-mint' },
  { dot: 'bg-accent-cyan', ring: 'border-accent-cyan/60', text: 'text-accent-cyan' },
  { dot: 'bg-accent-lavender', ring: 'border-accent-lavender/60', text: 'text-accent-lavender' },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-edge/10 bg-canvas-secondary/45 light:bg-canvas-secondary/70 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-accent-mint">
            05. Professional Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Engineering &amp; Production Leadership
          </h2>
          <p className="mt-4 text-base text-ink-muted">
            16+ years of career progression across Python pipeline engineering,
            technical supervision, and VFX production leadership at Bubble
            Creations Digital Studios, Gener8 Digital Media Corp, and Prime
            Focus (Apr 2010 – Present).
          </p>
        </div>

        {/* Alternating Editorial Vertical Timeline (Centered Spine on lg+) */}
        <ol className="relative mt-16 space-y-10 lg:space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-accent-cyan/60 before:via-accent-lavender/40 before:to-transparent lg:before:left-1/2 lg:before:-translate-x-1/2">
          {EXPERIENCE.map((item, idx) => {
            const accent = NODE_ACCENTS[idx % NODE_ACCENTS.length];
            const isRight = idx % 2 === 1;

            return (
              <li
                key={item.id}
                className="scroll-reveal relative pl-10 sm:pl-14 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-12"
              >
                {/* Precision Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${accent.ring} bg-canvas lg:left-1/2 lg:-translate-x-1/2`}
                >
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                </span>

                <article
                  className={`rounded-2xl border border-edge/12 bg-surface/75 light:bg-surface light:shadow-sm p-7 transition-all duration-200 hover:border-edge/30 ${
                    isRight ? 'lg:col-start-2' : 'lg:col-start-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted tabular-nums">
                    <span className={accent.text}>{item.period}</span>
                    <span>0{idx + 1}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-cyan">
                    {item.organization}
                  </p>
                  <p className="mt-2 font-mono text-xs text-accent-lavender">
                    {item.domainFocus}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-edge/10 pt-4">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/88"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot} opacity-80`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.credits && item.credits.length > 0 && (
                    <div className="mt-5 border-t border-edge/10 pt-4">
                      <p className="font-mono text-xs text-ink-muted">
                        <span className="text-accent-mint">
                          Selected Productions:{' '}
                        </span>
                        {item.credits.join(' · ')}
                      </p>
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
