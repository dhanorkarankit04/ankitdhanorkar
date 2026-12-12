import { Award, Download, ExternalLink, Eye } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';

interface CertificationsSectionProps {
  onPreviewCertificate: (certificate: CertificateItem) => void;
}

const ACCENT_STYLES: Record<
  CertificateItem['accent'],
  {
    iconText: string;
    dateText: string;
    dot: string;
    hoverBorder: string;
    hoverGlow: string;
    cornerGlow: string;
  }
> = {
  cyan: {
    iconText: 'text-accent-cyan',
    dateText: 'text-accent-cyan',
    dot: 'bg-accent-cyan',
    hoverBorder: 'hover:border-accent-cyan/40',
    hoverGlow: 'hover-glow-cyan',
    cornerGlow: 'from-accent-cyan/18',
  },
  lavender: {
    iconText: 'text-accent-lavender',
    dateText: 'text-accent-lavender',
    dot: 'bg-accent-lavender',
    hoverBorder: 'hover:border-accent-lavender/40',
    hoverGlow: 'hover-glow-lavender',
    cornerGlow: 'from-accent-lavender/18',
  },
  blue: {
    iconText: 'text-accent-blue',
    dateText: 'text-accent-blue',
    dot: 'bg-accent-blue',
    hoverBorder: 'hover:border-accent-blue/40',
    hoverGlow: 'hover-glow-blue',
    cornerGlow: 'from-accent-blue/18',
  },
  mint: {
    iconText: 'text-accent-mint',
    dateText: 'text-accent-mint',
    dot: 'bg-accent-mint',
    hoverBorder: 'hover:border-accent-mint/40',
    hoverGlow: 'hover-glow-mint',
    cornerGlow: 'from-accent-mint/18',
  },
};

export function CertificationsSection({
  onPreviewCertificate,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative border-t border-edge/10 bg-canvas-secondary/45 light:bg-canvas-secondary/70 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-accent-lavender">
              01. Licenses &amp; Certifications
            </p>
            <h2
              id="certifications-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Verified Data Analytics, AI &amp; Technology Credentials
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Completed certifications spanning Microsoft Fabric analytics
            engineering, Generative AI architectures, data-driven decision-making,
            prompt engineering, and voice AI—each available for direct inspection.
          </p>
        </div>

        {/* Balanced architectural grid on large screens */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
          {CERTIFICATES.map((cert, idx) => {
            const accent = ACCENT_STYLES[cert.accent];
            const colSpanClass =
              CERTIFICATES.length === 6
                ? 'lg:col-span-2'
                : CERTIFICATES.length === 5
                  ? idx < 2
                    ? 'lg:col-span-3'
                    : 'lg:col-span-2'
                  : 'lg:col-span-3';

            return (
              <article
                key={cert.id}
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                className={`scroll-reveal group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-edge/12 bg-surface/75 light:bg-surface light:shadow-sm p-7 transition-all duration-300 hover:-translate-y-1.5 ${accent.hoverBorder} ${accent.hoverGlow} ${colSpanClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${accent.cornerGlow} to-transparent blur-2xl opacity-35 transition-opacity duration-300 group-hover:opacity-95`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-edge/12 bg-canvas/70 light:bg-canvas-secondary ${accent.iconText}`}
                    >
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono text-xs tabular-nums">
                      <p className={accent.dateText}>Issued {cert.issuedDate}</p>
                      {cert.expiresDate && (
                        <p className="mt-0.5 text-[11px] text-ink-muted">
                          Expires {cert.expiresDate}
                        </p>
                      )}
                      {cert.duration && (
                        <p className="mt-0.5 text-[11px] text-ink-muted">
                          {cert.duration}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-5 font-mono text-xs text-ink-muted">
                    {cert.credentialType}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-accent-blue">
                    {cert.issuer}
                  </p>

                  {(cert.credentialId || cert.certificationNumber) && (
                    <p className="mt-2 font-mono text-[11px] text-ink-muted break-all">
                      {[
                        cert.credentialId
                          ? `Credential ID: ${cert.credentialId}`
                          : null,
                        cert.certificationNumber
                          ? `Cert #: ${cert.certificationNumber}`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2 border-t border-edge/10 pt-4">
                    {cert.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot} opacity-80`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-6 flex flex-wrap items-center gap-2.5 border-t border-edge/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onPreviewCertificate(cert)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-edge/20 bg-canvas/70 light:bg-canvas-secondary px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.fileUrl}
                    download={cert.downloadFileName}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-edge/15 bg-transparent px-3.5 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-edge/35 hover:text-ink"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {cert.fileType === 'image'
                        ? 'Download Image'
                        : 'Download PDF'}
                    </span>
                  </a>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-accent-blue/30 bg-accent-blue/10 px-3.5 py-2 text-xs font-medium text-accent-blue transition-colors hover:border-accent-blue/60 hover:bg-accent-blue/15"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
