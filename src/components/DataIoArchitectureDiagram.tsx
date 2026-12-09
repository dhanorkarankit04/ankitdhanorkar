import {
  ArrowDown,
  Cpu,
  Database,
  FileCode2,
  FolderInput,
  HardDrive,
  Layers,
  Mail,
  Monitor,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';

const CORE_PIPELINE_STAGES = [
  {
    id: 'input-sources',
    step: '01',
    title: 'Input Sources',
    detail:
      'Mounted server project packages, custom transfer paths, and optional HTTP/HTTPS/FTP/SFTP (Paramiko) downloads triggered via IMAP.',
    icon: FolderInput,
    accent: 'cyan' as const,
  },
  {
    id: 'pyqt5-ui',
    step: '02',
    title: 'PyQt5 Desktop Interface (3 Workspaces)',
    detail:
      'Server Ingest (Plate & Task Copy), OS Server-to-Server Transfers, and Shot Metadata Entry with grouped preview, status filters, pause/resume, and speed/ETA.',
    icon: Monitor,
    accent: 'blue' as const,
  },
  {
    id: 'core-engine',
    step: '03',
    title: 'Core Discovery, Planning & Metadata Engine',
    detail:
      'Sequence detection (pyseq), unified path builder, plate preview builder, and OpenEXR/Imath & DPX header metadata parsing.',
    icon: Cpu,
    accent: 'lavender' as const,
  },
  {
    id: 'background-workers',
    step: '04',
    title: 'Dedicated Multithreaded Workers',
    detail:
      'Isolated Plate Copy, Task Copy, Structured Copy, Direct Copy, and Download workers with image corruption checks and cancelled-row retry.',
    icon: Layers,
    accent: 'mint' as const,
  },
  {
    id: 'filesystem-storage',
    step: '05',
    title: 'Filesystem Storage & Exports',
    detail:
      'Project shot, task, and asset storage with role-specific post-copy permissions plus YAML metadata files and CSV table exports.',
    icon: HardDrive,
    accent: 'cyan' as const,
  },
];

const SUPPORTING_COMPONENTS = [
  {
    title: 'MySQL Repository',
    role: 'Reads existing production shot & task metadata for EXR merge',
    icon: Database,
    accent: 'blue' as const,
  },
  {
    title: 'PostgreSQL Repository',
    role: 'Persists shot records, ingest activity & operational history',
    icon: Database,
    accent: 'cyan' as const,
  },
  {
    title: 'IMAP Watcher & Protocol Downloader',
    role: 'Optional mailbox polling + HTTP/FTP/SFTP (Paramiko) retrieval',
    icon: Mail,
    accent: 'lavender' as const,
  },
  {
    title: 'Configuration & Secrets Layer',
    role: 'JSON/rule file-type lists, naming patterns & env-var secrets',
    icon: FileCode2,
    accent: 'mint' as const,
  },
  {
    title: 'Permission Governance',
    role: 'Separate post-copy plate, task & asset access permissions',
    icon: ShieldCheck,
    accent: 'cyan' as const,
  },
  {
    title: 'Centralized Logging & Conflict Control',
    role: 'Operational logs, overwrite conflict prompts & error diagnostics',
    icon: ScrollText,
    accent: 'lavender' as const,
  },
];

const ACCENT_MAP = {
  cyan: {
    border: 'border-accent-cyan/30',
    iconBg: 'bg-accent-cyan/12 text-accent-cyan',
    step: 'text-accent-cyan',
  },
  blue: {
    border: 'border-accent-blue/30',
    iconBg: 'bg-accent-blue/12 text-accent-blue',
    step: 'text-accent-blue',
  },
  lavender: {
    border: 'border-accent-lavender/30',
    iconBg: 'bg-accent-lavender/12 text-accent-lavender',
    step: 'text-accent-lavender',
  },
  mint: {
    border: 'border-accent-mint/30',
    iconBg: 'bg-accent-mint/12 text-accent-mint',
    step: 'text-accent-mint',
  },
};

export function DataIoArchitectureDiagram() {
  return (
    <div
      aria-label="Data IO Tool logical system architecture diagram"
      className="rounded-2xl border border-edge/14 bg-canvas/70 light:bg-canvas-secondary/65 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge/10 pb-4">
        <div>
          <p className="font-mono text-[11px] tracking-wide text-accent-cyan">
            Logical System Architecture · v3.2.0
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Three-workspace PyQt5 desktop pipeline connecting sequence discovery,
            dedicated copy workers, OpenEXR/DPX metadata parsing, and dual
            relational databases.
          </p>
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          5 Pipeline Layers · 6 Supporting Services
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left/Primary Vertical Processing Spine */}
        <div className="lg:col-span-7">
          <p className="mb-3 font-mono text-[11px] text-ink-muted">
            Primary Execution Flow
          </p>
          <ol className="space-y-2">
            {CORE_PIPELINE_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const style = ACCENT_MAP[stage.accent];
              const isLast = idx === CORE_PIPELINE_STAGES.length - 1;

              return (
                <li key={stage.id} className="flex flex-col items-center">
                  <div
                    className={`w-full rounded-xl border ${style.border} bg-surface/85 light:bg-surface p-4 transition-colors duration-200 hover:border-edge/35 light:shadow-xs`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.iconBg}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display text-sm font-semibold text-ink">
                            {stage.title}
                          </h4>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${style.step}`}
                          >
                            {stage.step}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="flex flex-col items-center py-1 text-accent-cyan/70"
                    >
                      <svg
                        width="16"
                        height="18"
                        viewBox="0 0 16 18"
                        fill="none"
                        className="overflow-visible"
                      >
                        <line
                          x1="8"
                          y1="0"
                          x2="8"
                          y2="13"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeDasharray="2.5 2.5"
                        />
                        <path
                          d="M4.5 10.5L8 14.5L11.5 10.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* Connector & Supporting Services Column */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-[11px] text-ink-muted">
              Supporting Infrastructure &amp; Services
            </p>
            <ArrowDown
              className="h-3.5 w-3.5 text-ink-muted lg:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative rounded-xl border border-dashed border-edge/20 bg-surface/45 light:bg-surface/80 p-4">
            {/* Subtle horizontal bus indicator on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-6 top-1/2 hidden w-6 -translate-y-1/2 items-center lg:flex"
            >
              <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
                <line
                  x1="0"
                  y1="6"
                  x2="24"
                  y2="6"
                  stroke="currentColor"
                  className="text-accent-blue/60"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <circle
                  cx="3"
                  cy="6"
                  r="2.5"
                  className="fill-accent-cyan"
                />
                <circle
                  cx="21"
                  cy="6"
                  r="2.5"
                  className="fill-accent-lavender"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {SUPPORTING_COMPONENTS.map((comp) => {
                const Icon = comp.icon;
                const style = ACCENT_MAP[comp.accent];
                return (
                  <div
                    key={comp.title}
                    className={`flex items-start gap-3 rounded-lg border ${style.border} bg-surface/90 light:bg-surface p-3.5 light:shadow-xs`}
                  >
                    <div
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.iconBg}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h5 className="font-display text-xs font-semibold text-ink">
                        {comp.title}
                      </h5>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                        {comp.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
