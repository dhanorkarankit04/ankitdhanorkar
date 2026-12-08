import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-edge/10 bg-canvas py-10">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            © {year} {PROFILE.fullName} · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-ink-muted"
        >
          <a href="#certifications" className="transition-colors hover:text-ink">
            Certifications
          </a>
          <a href="#about" className="transition-colors hover:text-ink">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-ink">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-ink">
            Projects
          </a>
          <a href="#experience" className="transition-colors hover:text-ink">
            Experience
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-cyan"
          >
            LinkedIn
          </a>
          {PROFILE.githubUrl && (
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent-lavender"
            >
              GitHub
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
