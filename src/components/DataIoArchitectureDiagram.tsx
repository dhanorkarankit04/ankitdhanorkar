import {
  ArrowDown,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  HardDrive,
  Layers,
  Mail,
  Monitor,
  ScrollText,
} from 'lucide-react';

interface ArchitectureLayer {
  id: string;
  step: string;
  title: string;
  accent: 'cyan' | 'blue' | 'lavender' | 'mint';
  icon: typeof Monitor;
  submodules?: string[];
  description?: string;
}

const LOGICAL_LAYERS: ArchitectureLayer[] = [
  {
    id: 'pyqt5-ui',
    step: '01',
    title: 'PyQt5 Application UI',
    accent: 'cyan',
    icon: Monitor,
    submodules: ['DATA IO To SERVER', 'OS Transfer', 'Candid Entry'],
  },
  {
    id: 'core-planning',
    step: '02',
    title: 'Core Scanning and Path Planning',
    accent: 'blue',
    icon: Cpu,
    submodules: [
      'scan_info',
      'unified_path_builder',
      'plate_preview_builder',
    ],
  },
  {
    id: 'transfer-workers',
    step: '03',
    title: 'Transfer Workers',
    accent: 'lavender',
    icon: Layers,
    submodules: [
      'plate_copy_worker',
      'task_copy_worker',
      'structured_copy_worker',
      'direct_copy_worker',
    ],
  },
  {
    id: 'filesystem-ops',
    step: '04',
    title:
      'Filesystem Operations, Progress Reporting, Permissions and Supported Media Validation',
    accent: 'mint',
    icon: HardDrive,
    description:
      'Copies selected files into structured storage, reports progress/speed/ETA, checks supported image formats for corruption, and applies applicable plate/task permissions.',
  },
];

const SUPPORTING_INTEGRATIONS = [
  {
    title: 'EXR metadata parsing',
    role: 'Reads supported OpenEXR/Imath header fields (resolution, pixel aspect ratio, compression) and supports YAML/CSV output.',
    icon: FileSpreadsheet,
    accent: 'cyan' as const,
  },
  {
    title: 'Optional MySQL repository',
    role: 'Optional read access for existing production shot and task information.',
    icon: Database,
    accent: 'blue' as const,
  },
  {
    title: 'Optional PostgreSQL repository',
    role: 'Optional storage for ingestion records, shot information, and operational history.',
    icon: Database,
    accent: 'mint' as const,
  },
  {
    title: 'Optional IMAP watcher and download worker',
    role: 'Configurable mailbox polling and HTTP, FTP, SFTP, or command-based package retrieval.',
    icon: Mail,
    accent: 'lavender' as const,
  },
  {
    title: 'Configuration and application logs',
    role: 'Configurable file-type lists, naming patterns, environment-backed settings, and operational logs.',
    icon: ScrollText,
    accent: 'cyan' as const,
  },
];

const ACCENT_MAP = {
  cyan: {
    border: 'border-accent-cyan/30',
    iconBg: 'bg-accent-cyan/12 text-accent-cyan',
    step: 'text-accent-cyan',
    branch: 'border-accent-cyan/25 text-ink/90',
  },
  blue: {
    border: 'border-accent-blue/30',
    iconBg: 'bg-accent-blue/12 text-accent-blue',
    step: 'text-accent-blue',
    branch: 'border-accent-blue/25 text-ink/90',
  },
  lavender: {
    border: 'border-accent-lavender/30',
    iconBg: 'bg-accent-lavender/12 text-accent-lavender',
    step: 'text-accent-lavender',
    branch: 'border-accent-lavender/25 text-ink/90',
  },
  mint: {
    border: 'border-accent-mint/30',
    iconBg: 'bg-accent-mint/12 text-accent-mint',
    step: 'text-accent-mint',
    branch: 'border-accent-mint/25 text-ink/90',
  },
};

export function DataIoArchitectureDiagram() {
  return (
    <div
      aria-label="IO TOOL logical application architecture diagram"
      className="rounded-2xl border border-edge/14 bg-canvas/70 light:bg-canvas-secondary/65 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge/10 pb-4">
        <div>
          <p className="font-mono text-[11px] tracking-wide text-accent-cyan">
            IO TOOL — Logical Application Architecture
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Logical separation of UI modules, scanning and path planning,
            background transfer workers, filesystem handling, and optional
            supporting integrations.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
          <FileCode2 className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
          <span>4 Core Layers · 5 Supporting Integrations</span>
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Core Logical Layers Spine */}
        <div className="lg:col-span-7">
          <p className="mb-3 font-mono text-[11px] text-ink-muted">
            Core Application Layers
          </p>
          <ol className="space-y-2">
            {LOGICAL_LAYERS.map((layer, idx) => {
              const Icon = layer.icon;
              const style = ACCENT_MAP[layer.accent];
              const isLast = idx === LOGICAL_LAYERS.length - 1;

              return (
                <li key={layer.id} className="flex flex-col items-center">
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
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-sm font-semibold text-ink">
                            {layer.title}
                          </h4>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${style.step}`}
                          >
                            {layer.step}
                          </span>
                        </div>

                        {layer.submodules && (
                          <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                            {layer.submodules.map((sub, subIdx) => {
                              const branchGlyph =
                                subIdx === layer.submodules!.length - 1
                                  ? '└─'
                                  : '├─';
                              return (
                                <li
                                  key={sub}
                                  className={`flex items-center gap-2 rounded-md border ${style.branch} bg-canvas/50 light:bg-canvas-secondary/65 px-2.5 py-1.5 font-mono text-[11px]`}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="text-ink-muted/70"
                                  >
                                    {branchGlyph}
                                  </span>
                                  <span className="truncate">{sub}</span>
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        {layer.description && (
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            {layer.description}
                          </p>
                        )}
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

        {/* Supporting Integrations Column */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-[11px] text-ink-muted">
              Supporting Integrations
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
              {SUPPORTING_INTEGRATIONS.map((comp) => {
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

      <p className="mt-4 border-t border-edge/10 pt-3 font-mono text-[11px] text-ink-muted/85">
        Note: Logical component structure — modules operate according to the
        active workflow and local configuration rather than strictly executing
        in sequence on every operation.
      </p>
    </div>
  );
}
