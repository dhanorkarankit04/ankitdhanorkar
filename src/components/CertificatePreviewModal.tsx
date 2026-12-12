import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  X,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';

interface CertificatePreviewModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

export function CertificatePreviewModal({
  certificate,
  onClose,
  onSelectCertificate,
}: CertificatePreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!certificate) return;
    closeButtonRef.current?.focus();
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
  }, [certificate, onClose]);

  if (!certificate) return null;

  const currentIdx = CERTIFICATES.findIndex(
    (item) => item.id === certificate.id
  );
  const prevCert =
    CERTIFICATES[(currentIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length];
  const nextCert = CERTIFICATES[(currentIdx + 1) % CERTIFICATES.length];
  const isImage = certificate.fileType === 'image';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]/85 light:bg-slate-950/55 p-4 backdrop-blur-md sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-edge/18 bg-canvas-secondary light:bg-surface shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-edge/12 bg-canvas/70 light:bg-canvas-secondary/80 px-6 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-xs text-accent-cyan truncate">
              {certificate.issuer} · Issued {certificate.issuedDate}
            </p>
            <h2
              id="certificate-modal-title"
              className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl"
            >
              {certificate.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-edge/20 bg-surface text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Embedded Certificate Viewer (Image preview or PDF) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="overflow-hidden rounded-xl border border-edge/15 bg-white">
            {isImage || certificate.previewImageUrl ? (
              <img
                src={certificate.previewImageUrl ?? certificate.fileUrl}
                alt={`${certificate.title} Certificate`}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[64vh] w-full object-contain bg-[#111827]"
              />
            ) : (
              <iframe
                src={`${certificate.fileUrl}#view=FitH`}
                title={`${certificate.title} PDF Certificate`}
                className="h-[58vh] w-full sm:h-[64vh]"
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs text-ink-muted">
              <p>
                {certificate.credentialType}
                {certificate.expiresDate
                  ? ` · Expires ${certificate.expiresDate}`
                  : ''}
              </p>
              {(certificate.credentialId ||
                certificate.certificationNumber) && (
                <p className="mt-0.5 text-[11px] text-accent-cyan">
                  {[
                    certificate.credentialId
                      ? `Credential ID: ${certificate.credentialId}`
                      : null,
                    certificate.certificationNumber
                      ? `Cert #: ${certificate.certificationNumber}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {certificate.verifyUrl && (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-accent-blue/35 bg-accent-blue/10 px-4 py-2 text-xs font-medium text-accent-blue transition-colors hover:border-accent-blue/60 hover:bg-accent-blue/15"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verify Online</span>
                </a>
              )}

              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-edge/20 bg-canvas/70 light:bg-canvas-secondary px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isImage ? 'Open Full Image' : 'Open Full PDF'}</span>
              </a>

              <a
                href={certificate.fileUrl}
                download={certificate.downloadFileName}
                className="cta-primary-glow inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isImage ? 'Download Image' : 'Download PDF'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Certificate Navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-edge/12 bg-canvas/70 light:bg-canvas-secondary/80 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectCertificate(prevCert)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[130px] sm:max-w-[260px]">
              {prevCert.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCertificate(nextCert)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <span className="truncate max-w-[130px] sm:max-w-[260px]">
              {nextCert.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
