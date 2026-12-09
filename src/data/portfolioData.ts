/**
 * Centralized Portfolio Data Configuration
 * ----------------------------------------
 * Populated with verified details from Ankit Kishor Dhanorkar's 2026 CV.
 */

const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
const assetUrl = (relativePath: string): string =>
  `${BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export interface ProfileData {
  name: string;
  fullName: string;
  positioning: string;
  heroHeadline: string;
  professionalHeadline: string;
  animatedRoles: string[];
  heroSupportingText: string;
  aboutIntro: string;
  aboutPhilosophy: string;
  currentOrganization: string;
  portraitSrc: string;
  portraitAlt: string;
  portraitCaption: string;
  resumePdfUrl: string;
  resumeFileName: string;
  careerSummary: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string | null;
  githubHandle?: string;
  location: string;
  languages: string[];
}

export interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  domain: 'Software Engineering' | 'VFX Pipeline' | 'Leadership & Systems';
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: 'cyan' | 'lavender' | 'blue' | 'mint';
  iconName: 'code' | 'server' | 'monitor' | 'container' | 'film' | 'sparkles';
  skills: string[];
}

export type ProjectFilterCategory =
  | 'All'
  | 'Data Automation'
  | 'Desktop Software'
  | 'VFX Pipeline'
  | 'AI & Automation'
  | 'Business Software';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle?: string;
  applicationType?: string;
  version?: string;
  category: string;
  filterGroup: Exclude<ProjectFilterCategory, 'All'>;
  filterGroups?: Array<Exclude<ProjectFilterCategory, 'All'>>;
  shortDescription: string;
  detailedOverview?: string[];
  technologies: string[];
  imageSrc: string;
  imageAlt: string;
  visualVariant:
    | 'vfx'
    | 'desktop'
    | 'validation'
    | 'attendance'
    | 'budget'
    | 'ai-workflow'
    | 'data-io';
  accent: 'cyan' | 'blue' | 'mint' | 'lavender';
  problemStatement: string;
  solutionOverview: string;
  myContribution: string;
  architectureDetails: string[];
  hasArchitectureDiagram?: boolean;
  workspaces?: Array<{
    name: string;
    role: string;
    summary: string;
  }>;
  operatorControls?: Array<{
    control: string;
    purpose: string;
  }>;
  keyFeatures?: string[];
  dataFlowSteps?: string[];
  technicalHighlights?: string[];
  businessBenefits?: string[];
  resultsStatus: string;
  githubUrl: string | null;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  domainFocus: string;
  summary: string;
  highlights: string[];
  credits?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
  notes: string;
}

export interface CourseworkGroup {
  category: string;
  courses: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  credentialType: string;
  issuer: string;
  issuedDate: string;
  duration?: string;
  credentialId?: string;
  accent: 'cyan' | 'lavender' | 'blue' | 'mint';
  highlights: string[];
  fileUrl: string;
  fileType: 'pdf' | 'image';
  downloadFileName: string;
}

export const PROFILE: ProfileData = {
  name: 'Ankit Dhanorkar',
  fullName: 'Ankit Kishor Dhanorkar',
  positioning:
    'Python Software Developer · Backend & Data Automation · VFX Pipeline Developer',
  heroHeadline: 'Building Intelligent Software & Creative Technology.',
  professionalHeadline:
    'Engineering Intelligent Solutions for Creative and Business Workflows.',
  animatedRoles: [
    'Python Software Developer',
    'Backend & Data Automation Engineer',
    'Desktop Application Developer',
    'VFX Pipeline Developer',
    'AI Agent & n8n Workflow Engineer',
  ],
  heroSupportingText:
    'I design and develop modular Python desktop applications, backend & data automation systems, n8n & AI agent workflows, and VFX pipeline tools—bridging enterprise software engineering, multithreaded data ingestion, and production operations.',
  aboutIntro:
    'Python Software Developer, Backend Developer, and VFX Pipeline TD with 16+ years in studio production, specializing in modular PyQt5 desktop applications, automated data ingestion, PostgreSQL/MySQL workflows, Node.js & Django services, n8n & AI agent orchestration, and pipeline engineering.',
  aboutPhilosophy:
    'Developed internal software including Data IO Tool for automated production media ingestion, ShotSnap, automated shot output validation, attendance tracking, and vendor/client budget management—alongside event-driven n8n and AI agent workflows—while bringing hands-on production leadership as a former Paint Lead, Paint Supervisor, and Prep Supervisor across major international film and television productions. Currently serving as Pipeline TD at Bubble Creations Digital Studios Pvt. Ltd., Pune while pursuing my Bachelor of Computer Applications (BCA, Semester 5) at Symbiosis International University.',
  currentOrganization: 'Bubble Creations Digital Studios Pvt. Ltd., Pune',
  portraitSrc: assetUrl('assets/aistudio/Confident_tech_presenter_in_office_a6ac70be.png'),
  portraitAlt:
    'Ankit Kishor Dhanorkar — Python Software Developer and VFX Pipeline TD',
  portraitCaption:
    'Ankit Kishor Dhanorkar · Pune, India',
  resumePdfUrl: assetUrl('assets/aistudio/Ankit_Dhanorkar_Resume_49121bb1.pdf'),
  resumeFileName: 'Ankit_Dhanorkar_Resume.pdf',
  careerSummary:
    'Python developer and VFX Pipeline TD with 16+ years in VFX production (Apr 2010 – Present), experienced in pipeline automation, n8n & AI agent workflows, Nuke scripting, Maya plugin maintenance, Thinkbox Deadline workflows, automated shot/output validation, custom internal applications, and production leadership across major international studio productions.',
  email: 'dhanorkarankit04@gmail.com',
  phone: '+91-9987962561',
  linkedinUrl: 'https://www.linkedin.com/in/ankit-dhanorkar-5653b939',
  linkedinHandle: 'linkedin.com/in/ankit-dhanorkar-5653b939',
  githubUrl: 'https://github.com/dhanorkarankit04',
  githubHandle: 'github.com/dhanorkarankit04',
  location: 'Pune, India',
  languages: ['English', 'Hindi', 'Marathi'],
};

export const ABOUT_PILLARS: CapabilityPillar[] = [
  {
    id: 'python-apps',
    index: '01',
    title: 'Python Application Development',
    domain: 'Software Engineering',
    description:
      'Custom Python GUI applications (PyQt/PySide), Django web backends, and modular internal tools built for everyday reliability.',
  },
  {
    id: 'vfx-pipeline',
    index: '02',
    title: 'VFX Pipeline & Nuke Automation',
    domain: 'VFX Pipeline',
    description:
      'Nuke Python tools and gizmos, legacy Maya plugin compatibility updates, Thinkbox Deadline integration, and automated shot validation.',
  },
  {
    id: 'workflow-optimization',
    index: '03',
    title: 'n8n & AI Agent Workflow Automation',
    domain: 'Software Engineering',
    description:
      'Event-driven n8n orchestration, AI agent pipelines, webhook/API routing, and automated server transfers eliminating repetitive operational bottlenecks.',
  },
  {
    id: 'business-software',
    index: '04',
    title: 'Internal Business Applications',
    domain: 'Software Engineering',
    description:
      'Dedicated operational applications including attendance tracking and vendor/client budget management backed by relational databases.',
  },
  {
    id: 'problem-solving',
    index: '05',
    title: 'Technical Troubleshooting & QA',
    domain: 'Leadership & Systems',
    description:
      'Debugging, performance optimization, and automated validation catching naming, frame range, resolution, and file integrity issues.',
  },
  {
    id: 'team-leadership',
    index: '06',
    title: 'Department & Team Leadership',
    domain: 'Leadership & Systems',
    description:
      'Proven leadership as Paint Lead, Paint Supervisor, and Prep Supervisor driving artist training, quality benchmarks, and cross-department delivery.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Scripting',
    accent: 'cyan',
    iconName: 'code',
    skills: [
      'Python',
      'JavaScript',
      'PHP',
      'Bash',
      'JSON & YAML',
      'Java (academic coursework)',
    ],
  },
  {
    id: 'backend',
    title: 'Web & Backend',
    accent: 'blue',
    iconName: 'server',
    skills: [
      'Django',
      'Node.js',
      'REST APIs & Webhooks',
      'Nginx & Gunicorn',
      'Redis',
      'HTML & CSS',
    ],
  },
  {
    id: 'desktop',
    title: 'Desktop Development',
    accent: 'lavender',
    iconName: 'monitor',
    skills: [
      'PyQt5 / PySide',
      'Qt Widgets',
      'QTreeView & QFileSystemModel',
      'Multithreading & Background Workers',
      'Custom Python GUI tools',
    ],
  },
  {
    id: 'devops',
    title: 'Databases & Infrastructure',
    accent: 'mint',
    iconName: 'container',
    skills: [
      'PostgreSQL',
      'MySQL',
      'SQL',
      'Docker & Celery',
      'Linux & Git',
      'Filesystem Automation, SFTP & IMAP',
    ],
  },
  {
    id: 'vfx',
    title: 'VFX & Production',
    accent: 'cyan',
    iconName: 'film',
    skills: [
      'Nuke scripting & gizmos',
      'Maya plugin maintenance',
      'Thinkbox Deadline',
      'Production data ingestion',
      'Shot & render validation',
      'OpenEXR / Imath, pyseq & DPX metadata',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI Agents & n8n Automation',
    accent: 'lavender',
    iconName: 'sparkles',
    skills: [
      'n8n workflow orchestration',
      'AI agent workflows & tool calling',
      'Automated transfer & verification workflows',
      'Custom Python workflow automation',
      'Debugging & performance optimization',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'data-io-tool',
    title: 'Data IO Tool',
    subtitle: 'Project Ingest, Media Transfer & Shot Metadata System',
    applicationType: 'Desktop Application',
    version: '3.2.0',
    category: 'Software Development · Data Automation · Pipeline Engineering',
    filterGroup: 'Data Automation',
    filterGroups: ['Data Automation', 'Desktop Software', 'VFX Pipeline'],
    shortDescription:
      'A modular PyQt5 desktop application for production media ingest, structured and direct server-to-server transfers, OpenEXR/DPX shot metadata extraction, image corruption verification, and MySQL/PostgreSQL operational tracking.',
    detailedOverview: [
      'Data IO Tool is a production PyQt5 desktop application engineered to move incoming project media into structured studio storage and record shot metadata across three dedicated operator workspaces: Server Ingest (Plate & Task Copy), Server-to-Server Transfers (OS Mode), and Shot Metadata Entry.',
      'It discovers mounted server projects and incoming download packages, detects and groups image sequences with pyseq, maps plate, task, and asset files through a unified path builder, previews planned source-to-destination transfers, and executes multithreaded copy operations with live progress, speed, ETA, pause/resume, retry recovery, overwrite conflict prompts, image corruption checks, and role-specific filesystem permissions.',
      'For shot metadata management, the application extracts OpenEXR header attributes (resolution, pixel aspect ratio, compression) and DPX metadata, merges existing shot and task records from MySQL, exports metadata YAML and tabular CSV files, and persists shot records and ingest activity to PostgreSQL—with optional IMAP email-triggered package downloads over HTTP, FTP, and SFTP.',
    ],
    technologies: [
      'Python',
      'PyQt5',
      'PostgreSQL',
      'MySQL',
      'SQL',
      'Multithreading',
      'OpenEXR / Imath',
      'pyseq',
      'Pillow',
      'pydpx_meta',
      'Paramiko',
      'YAML / JSON / CSV',
      'IMAP',
      'Linux',
      'Filesystem Automation',
    ],
    imageSrc: assetUrl('src/assets/images/visual_data_io_tool_1796791159580.jpg'),
    imageAlt:
      'Abstract architectural illustration representing Data IO Tool automated production media ingestion, multithreaded copy workers, OpenEXR metadata extraction, and dual-database orchestration',
    visualVariant: 'data-io',
    accent: 'cyan',
    problemStatement:
      'Moving incoming production packages—spanning plate image sequences, task files, 3D assets, LUTs, and shot metadata—across studio servers manually introduces inconsistent folder layouts, missed file corruption, permission mismatches, limited transfer visibility, and disconnected metadata spreadsheets.',
    solutionOverview:
      'Engineered a modular PyQt5 desktop application combining three operator workspaces, pyseq sequence grouping, a unified destination path builder, four dedicated multithreaded copy workers, OpenEXR/DPX metadata parsing, YAML/CSV export pipelines, optional IMAP/Paramiko remote package downloads, and MySQL/PostgreSQL integration.',
    myContribution:
      'End-to-end software architecture, PyQt5 three-workspace UI, sequence discovery and unified path builder, multithreaded plate/task/structured/direct copy workers, OpenEXR/DPX metadata parsing, MySQL & PostgreSQL persistence layers, IMAP/SFTP automation, and production maintenance through v3.2.0.',
    architectureDetails: [
      'Clean separation of concerns across the three-workspace PyQt5 UI (Server Ingest, OS Transfers, Shot Metadata Entry), path discovery & unified path planning, dedicated background workers, metadata parsers, and dual-database repositories.',
      'Dedicated multithreaded workers isolating Plate Copy, Task Copy, Structured Project Copy, Direct Copy, and optional remote Download jobs—keeping the UI responsive with pause/resume, status filtering, speed/ETA telemetry, and cancelled-row retry.',
      'Dual relational database integration reading existing shot and task records from MySQL while persisting shot metadata and ingest activity in PostgreSQL, backed by external JSON/rule configurations and environment-variable secret handling.',
    ],
    hasArchitectureDiagram: true,
    workspaces: [
      {
        name: 'Server Ingest (Plate & Task Copy)',
        role: 'Primary Media Ingestion',
        summary:
          'Discovers mounted server projects and incoming packages, groups plate image sequences, maps task and asset structures via the unified path builder, previews source/destination pairs, checks supported images for corruption, and applies separate plate, task, and asset permissions.',
      },
      {
        name: 'Server-to-Server Transfers (OS Mode)',
        role: 'Structured & Direct Copy',
        summary:
          'Supports both structured project transfers (mapping files into recognized project layouts under a destination root) and direct paired source-to-destination copies with live progress, conflict prompts, and error reporting.',
      },
      {
        name: 'Shot Metadata & Candid Entry',
        role: 'EXR/DPX Parsing & Exports',
        summary:
          'Collects shot details from plate folders, reads OpenEXR headers (resolution, pixel aspect ratio, compression) and DPX metadata, merges existing MySQL shot/task info, writes PostgreSQL ingest history, and exports metadata YAML and CSV reports.',
      },
    ],
    operatorControls: [
      {
        control: 'Preview Data',
        purpose:
          'Scans plate, task, and asset candidates and builds a grouped source/destination transfer plan before copying.',
      },
      {
        control: 'Select All / Deselect All',
        purpose:
          'Controls row-level transfer approval across eligible pending preview items while keeping group headers non-transferable.',
      },
      {
        control: 'Status Filter',
        purpose:
          'Filters preview rows by All, Pending, Copying, Copied, Failed, Skipped, or Cancelled.',
      },
      {
        control: 'Pause / Resume & Retry Cancelled',
        purpose:
          'Pauses or resumes active copy workers and selectively retries cancelled transfer rows where supported.',
      },
      {
        control: 'Progress, Speed & ETA',
        purpose:
          'Reports overall and per-item transfer progress, throughput speed, and estimated time remaining.',
      },
      {
        control: 'Conflict Prompts & Metadata Export',
        purpose:
          'Resolves existing-file overwrites explicitly and exports verified shot metadata to YAML and CSV.',
      },
    ],
    keyFeatures: [
      'Three operator workspaces: Server Ingest, OS Transfers, and Shot Metadata Entry',
      'Mounted server, project, and incoming package discovery',
      'Image sequence detection and preview grouping via pyseq',
      'Unified path builder classifying plates, tasks, LUTs, documents, and 3D assets',
      'Grouped source-to-destination preview table with Select All / Deselect All',
      'Live status filtering (All, Pending, Copying, Copied, Failed, Skipped, Cancelled)',
      'Dedicated multithreaded Plate Copy, Task Copy, Structured Copy, and Direct Copy workers',
      'Overall & per-item progress, transfer speed, and ETA monitoring',
      'Pause / Resume controls and Retry Cancelled transfer recovery',
      'Supported image corruption verification during plate ingestion',
      'Explicit existing-file overwrite prompts and separate plate, task, and asset permissions',
      'OpenEXR header metadata extraction (resolution, pixel aspect ratio, compression) & DPX metadata',
      'MySQL shot/task metadata merge with YAML metadata and CSV table exports',
      'PostgreSQL shot records, ingestion activity, and operational history',
      'Optional IMAP email-triggered ingest with HTTP, HTTPS, FTP, and SFTP (Paramiko) download worker',
    ],
    dataFlowSteps: [
      'Select mounted source server, project, and incoming package (or choose OS Transfer mode).',
      'Scan plate sequences, task files, and assets using pyseq and configurable classification rules.',
      'Build unified destination paths and populate the grouped source/destination preview table.',
      'Review paths, filter/select pending rows, and resolve any existing-file conflict prompts.',
      'Execute multithreaded Plate Copy, Task Copy, Structured Copy, or Direct Copy with speed, ETA, and pause/resume.',
      'Run supported image corruption checks, retry cancelled rows if needed, and apply role-specific permissions.',
      'Parse OpenEXR/DPX shot metadata, merge MySQL production records, export YAML/CSV, and write history to PostgreSQL.',
    ],
    technicalHighlights: [
      'Modular PyQt5 desktop architecture with clean separation of UI, planning, workers, metadata, and persistence',
      'Multi-worker background concurrency (Plate, Task, Structured, Direct, and Download workers)',
      'Dual-database repository design (MySQL metadata reads + PostgreSQL ingest writes)',
      'Media header inspection using OpenEXR/Imath, pyseq, Pillow, and pydpx_meta',
      'Configuration-driven file-type lists, naming rules, and environment-variable secret loading',
      'Post-transfer Linux filesystem permission governance separated by plate, task, and asset scope',
      'Resilient transfer lifecycle with pause/resume, conflict resolution, and cancelled-row recovery',
      'Structured YAML metadata generation and CSV operational exports',
      'Optional IMAP mailbox polling paired with Paramiko SFTP/FTP/HTTP download automation',
    ],
    businessBenefits: [
      'Eliminates repetitive manual media sorting and project folder creation.',
      'Enforces consistent studio directory structures and role-specific access permissions.',
      'Gives operators clear pre-copy visibility, status filtering, speed/ETA metrics, and conflict control.',
      'Catches corrupted image frames early and simplifies recovery from paused or cancelled transfers.',
      'Unifies EXR/DPX technical metadata with MySQL production records and PostgreSQL audit history.',
      'Supports optional hands-free email-triggered package retrieval and structured ingestion.',
    ],
    resultsStatus:
      'Deployed internally for studio production media ingest, server-to-server transfers, and shot metadata tracking (v3.2.0); internal studio mount names, paths, and proprietary source code remain confidential.',
    githubUrl: null,
  },
  {
    slug: 'shotsnap',
    title: 'ShotSnap',
    category: 'VFX Pipeline / Python Automation',
    filterGroup: 'VFX Pipeline',
    shortDescription:
      'Internal production workflow utility developed to support efficient shot-related operations across daily VFX production tasks.',
    technologies: ['Python', 'Pipeline Integration', 'VFX Workflow Automation'],
    imageSrc: assetUrl('src/assets/images/visual_vfx_pipeline_1795407157048.jpg'),
    imageAlt: 'Architectural visualization representing ShotSnap VFX pipeline utility',
    visualVariant: 'vfx',
    accent: 'cyan',
    problemStatement:
      'Repetitive shot-level operations across studio environments introduce manual friction and inconsistencies when routine setup and inspection steps are performed manually.',
    solutionOverview:
      'Designed and developed ShotSnap as an internal Python tool integrated directly into studio conventions to standardize and streamline recurring shot-related production workflows.',
    myContribution:
      'End-to-end Python utility architecture, studio workflow integration, artist feedback iteration, and production deployment.',
    architectureDetails: [
      'Modular Python architecture separating shot path resolution from user-facing actions.',
      'Configurable adapters matching studio directory structures and naming standards.',
      'Lightweight execution designed to integrate seamlessly into daily VFX artist workflows.',
    ],
    resultsStatus:
      'Deployed internally to support daily studio shot workflows; quantitative benchmarks remain confidential to studio operations.',
    githubUrl: null,
  },
  {
    slug: 'custom-file-explorer',
    title: 'Custom File Explorer',
    category: 'Desktop Software',
    filterGroup: 'Desktop Software',
    shortDescription:
      'Python-based desktop application built with PyQt/PySide for structured file and folder navigation and management.',
    technologies: ['Python', 'PyQt / PySide', 'Qt Widgets', 'QTreeView', 'QFileSystemModel'],
    imageSrc: assetUrl('src/assets/images/visual_desktop_qt_1795407156567.jpg'),
    imageAlt: 'Architectural visualization representing Custom File Explorer built with Python and Qt',
    visualVariant: 'desktop',
    accent: 'blue',
    problemStatement:
      'Standard operating system file browsers lack production-focused navigation controls when working repeatedly inside deeply nested studio and project directory trees.',
    solutionOverview:
      'Engineered a native desktop file explorer in Python using Qt Model/View architecture, combining QTreeView and QFileSystemModel with streamlined file and folder management workflows.',
    myContribution:
      'Desktop UI architecture, Qt Model/View implementation, filesystem interaction handlers, and usability refinements.',
    architectureDetails: [
      'Qt Model/View pattern pairing QFileSystemModel with customized QTreeView browsing.',
      'Clean Python controller layer isolating UI components from filesystem operations.',
      'Extensible component layout ready for custom studio metadata and preview hooks.',
    ],
    resultsStatus:
      'Built for structured project directory navigation and internal file management workflows.',
    githubUrl: null,
  },
  {
    slug: 'shot-output-validation-tool',
    title: 'Shot Output Validation Tool',
    category: 'Pipeline Automation',
    filterGroup: 'VFX Pipeline',
    filterGroups: ['VFX Pipeline', 'Data Automation'],
    shortDescription:
      'Automated validation tool checking output structure, file naming, frame ranges, resolution, zero-byte files, empty folders, temporary files, and file integrity.',
    technologies: ['Python', 'Output Validation', 'Pipeline Scripting', 'QA Automation'],
    imageSrc: assetUrl('src/assets/images/visual_validation_engine_1795407157675.jpg'),
    imageAlt: 'Architectural visualization representing Shot Output Validation Tool',
    visualVariant: 'validation',
    accent: 'mint',
    problemStatement:
      'Manual pre-delivery checks across complex VFX deliverables are time-intensive and risk missing subtle naming mismatches, broken frame ranges, zero-byte frames, stray temporary files, or resolution errors.',
    solutionOverview:
      'Built an automated Python output validation suite that inspects delivery directory structures, naming conventions, frame sequence continuity, image resolutions, zero-byte files, empty folders, and temporary artifacts prior to client/server handoff.',
    myContribution:
      'Validation rule engineering, automated filesystem and sequence inspection logic, clear diagnostic reporting, and production team support.',
    architectureDetails: [
      'Dedicated check modules covering output folder structure, naming syntax, frame ranges, and resolution specs.',
      'Automated file integrity sweep detecting zero-byte frames, leftover temporary files, and empty directories.',
      'Integrated with automated server transfer pipelines preserving folder hierarchy and file permissions.',
    ],
    resultsStatus:
      'Actively used in studio production pipelines to verify delivery integrity before server transfer and client delivery.',
    githubUrl: null,
  },
  {
    slug: 'attendance-management-application',
    title: 'Attendance Management Application',
    category: 'Business Software',
    filterGroup: 'Business Software',
    shortDescription:
      'Internal business application developed to organize employee attendance records and streamline daily operational tracking.',
    technologies: ['Python', 'SQL', 'Relational Database', 'Application Development'],
    imageSrc: assetUrl('src/assets/images/visual_business_workflow_1795407158387.jpg'),
    imageAlt: 'Architectural visualization representing Attendance Management Application',
    visualVariant: 'attendance',
    accent: 'lavender',
    problemStatement:
      'Organizing daily team attendance records across manual spreadsheets creates administrative overhead and complicates consistent operational tracking.',
    solutionOverview:
      'Developed an internal attendance management application providing structured record capture, organized relational storage, and repeatable administrative workflows.',
    myContribution:
      'Relational database schema design, application logic implementation, input validation, and internal workflow tailoring.',
    architectureDetails: [
      'Normalized relational data model capturing structured daily attendance logs.',
      'Clear separation of business rules, database persistence, and user interface views.',
      'Designed for reliable operational lookup and long-term maintainability.',
    ],
    resultsStatus:
      'Developed as an internal operational application for organizing studio attendance records.',
    githubUrl: null,
  },
  {
    slug: 'vendor-client-budget-management',
    title: 'Vendor & Client Budget Management',
    category: 'Business Application',
    filterGroup: 'Business Software',
    shortDescription:
      'Business application for managing vendor and client information alongside structured project budget records.',
    technologies: ['Python', 'SQL / RDBMS', 'Business Workflow Architecture'],
    imageSrc: assetUrl('src/assets/images/visual_business_workflow_1795407158387.jpg'),
    imageAlt: 'Architectural visualization representing Vendor and Client Budget Management application',
    visualVariant: 'budget',
    accent: 'blue',
    problemStatement:
      'Managing vendor details, client records, and project budget allocations across fragmented files limits visibility and increases tracking errors.',
    solutionOverview:
      'Engineered a dedicated business application centralizing vendor/client profiles and budget records into clean, auditable management workflows.',
    myContribution:
      'Data modeling, core Python application development, budget record validation, and operational summary views.',
    architectureDetails: [
      'Relational schema connecting vendor profiles, client accounts, and structured budget entries.',
      'Validation logic enforcing consistent financial record entry and categorization.',
      'Modular codebase engineered to scale cleanly as operational requirements grow.',
    ],
    resultsStatus:
      'Built to centralize internal vendor/client records and structured budget tracking.',
    githubUrl: null,
  },
  {
    slug: 'n8n-ai-agent-workflows',
    title: 'n8n & AI Agent Workflow Automation',
    category: 'AI Agents / n8n Automation',
    filterGroup: 'AI & Automation',
    shortDescription:
      'Event-driven n8n automation pipelines combining AI agents, webhooks, and Python services to orchestrate multi-step creative and business operations.',
    technologies: [
      'n8n',
      'AI Agents',
      'Python',
      'Webhooks & REST APIs',
      'Workflow Orchestration',
    ],
    imageSrc: assetUrl(
      'src/assets/images/visual_ai_agent_workflow_1796105316678.jpg'
    ),
    imageAlt:
      'Architectural visualization representing n8n node orchestration and AI agent workflow automation',
    visualVariant: 'ai-workflow',
    accent: 'lavender',
    problemStatement:
      'Routine operational and technical workflows frequently span disconnected apps, notifications, spreadsheets, and backend scripts—requiring repetitive manual triage and handoffs.',
    solutionOverview:
      'Designed modular n8n workflows paired with AI agent reasoning nodes, webhook triggers, structured prompts, and custom Python HTTP endpoints to automate multi-step decisioning, data routing, and operational notifications.',
    myContribution:
      'End-to-end n8n workflow architecture, AI agent prompt & tool-calling orchestration, webhook/API integration, Python service glue, and error-handling flows.',
    architectureDetails: [
      'Visual node-based n8n orchestration combining webhook triggers, conditional routing, and scheduled jobs.',
      'AI agent nodes equipped with structured tool calls, memory context, and deterministic JSON output validation.',
      'Custom Python/REST endpoints bridging external APIs, databases, and internal studio or business tools with retry-safe error paths.',
    ],
    resultsStatus:
      'Built to streamline recurring multi-tool automation and intelligent task routing; customizable for both creative production and business workflows.',
    githubUrl: null,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'pipeline-td-bubble',
    role: 'Pipeline TD',
    organization: 'Bubble Creations Digital Studios Pvt. Ltd., Pune',
    period: 'Dec 2021 – Present',
    domainFocus: 'Python Software Engineering, Data Automation & VFX Pipeline',
    summary:
      'Architecting modular Python desktop applications, automated media ingest & shot metadata systems (Data IO Tool v3.2.0), Nuke automation tools, Maya plugin updates, and output validation pipelines supporting studio-wide operations.',
    highlights: [
      'Architected and maintain Data IO Tool v3.2.0 (PyQt5, MySQL, PostgreSQL, OpenEXR/Imath, pyseq, Paramiko, multithreading) across Server Ingest, OS Transfers, and Shot Metadata Entry—automating plate/task/server copies, corruption verification, role-based permissions, EXR/DPX metadata parsing, and YAML/CSV exports.',
      'Build Python-based Nuke automation tools, gizmos, and custom applications supporting VFX production.',
      'Maintain Maya plugin compatibility across newer studio software versions.',
      'Automate server transfers while preserving folder structures and file permissions.',
      'Validate output structure, frame ranges, file naming, resolution, empty or temporary files, and output integrity.',
      'Develop custom internal tools and support production teams with technical troubleshooting.',
    ],
  },
  {
    id: 'prep-supervisor-bubble',
    role: 'Prep Supervisor',
    organization: 'Bubble Creations Digital Studios Pvt. Ltd., Pune',
    period: 'Jan 2018 – Dec 2021',
    domainFocus: 'Department Leadership & Production Tooling',
    summary:
      'Led team operations and artist training, supported production troubleshooting, and built Nuke automation tools to eliminate repetitive tasks across major international film and television productions.',
    highlights: [
      'Led team operations, artist training, and department quality standards.',
      'Supported production troubleshooting and built Nuke tools to reduce repetitive manual tasks.',
      'Coordinated cross-department handoffs and production delivery schedules.',
    ],
    credits: [
      'Mission: Impossible',
      'The Flash',
      'Arrow',
      'Shazam!',
      'Creed II',
      'Ad Astra',
    ],
  },
  {
    id: 'paint-supervisor-gener8',
    role: 'Paint Supervisor',
    organization: 'Gener8 Digital Media Corp, Pune',
    period: 'Jul 2015 – Dec 2017',
    domainFocus: 'Stereoscopic Supervision & Quality Management',
    summary:
      'Supervised stereoscopic paint execution and quality consistency across major theatrical studio releases.',
    highlights: [
      'Supervised stereoscopic paint workflows and final quality control on global tentpole features.',
      'Guided artists through complex stereo depth and clean-plate technical challenges.',
    ],
    credits: ['Batman v Superman', 'The Jungle Book', 'Wonder Woman'],
  },
  {
    id: 'paint-lead-bubble',
    role: 'Paint Lead',
    organization: 'Bubble Creations Digital Studios Pvt. Ltd.',
    period: 'Mar 2014 – Jul 2015',
    domainFocus: 'Paint Workflow Coordination & Deliverables',
    summary:
      'Coordinated paint workflows, artist teams, and production deliverables to meet studio quality and schedule milestones.',
    highlights: [
      'Coordinated paint workflows, artists, and daily production deliverables.',
      'Maintained consistent shot quality reviews and cross-department handoffs.',
    ],
  },
  {
    id: 'roto-co-lead-bubble',
    role: 'Roto Co-Lead',
    organization: 'Bubble Creations Digital Studios Pvt. Ltd., Pune',
    period: 'Mar 2013 – Mar 2014',
    domainFocus: 'Rotoscope Production & Team Coordination',
    summary:
      'Supported VFX shot production through precision rotoscope work while co-leading daily team coordination.',
    highlights: [
      'Performed rotoscope tasks supporting VFX shot production schedules.',
      'Assisted team coordination and shot review consistency across departments.',
    ],
  },
  {
    id: 'roto-paint-artist-prime-focus',
    role: 'Roto & Paint Artist',
    organization: 'Prime Focus, Mumbai',
    period: 'Apr 2010 – Mar 2013',
    domainFocus: 'Stereoscopic & VFX Production',
    summary:
      'Executed stereoscopic and VFX roto and paint shots for major international theatrical productions.',
    highlights: [
      'Worked on stereoscopic and VFX shot production for global studio releases.',
      'Delivered high-precision roto and paint shots under theatrical delivery schedules.',
    ],
    credits: [
      'Thor: The Dark World',
      'Captain America: The Winter Soldier',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA) — Pursuing, Semester 5',
    institution:
      'Symbiosis International (Deemed University), Symbiosis School for Online and Digital Learning (SSODL), Pune',
    status: 'In Progress · Online Programme',
    notes:
      'Comprehensive computer science curriculum spanning Python software development, OOP, data structures & algorithms, relational databases, software testing, web technologies, Linux shell scripting, networking, and cloud computing.',
  },
  {
    degree: 'Advanced Diploma in 3D Animation & Visual Effects',
    institution: 'MAAC, Pune',
    status: 'Completed · 3-Year Programme',
    notes:
      'Intensive 3-year production training covering visual effects pipelines, compositing, 3D fundamentals, and studio workflows.',
  },
  {
    degree: 'H.S.C. (2007) & S.S.C. (2005)',
    institution: 'P.N. College, Pusad · Shivaji High School, Pusad',
    status: 'Completed',
    notes: 'Higher Secondary and Secondary School academic credentials.',
  },
];

export const BCA_COURSEWORK: CourseworkGroup[] = [
  {
    category: 'Programming & Software Engineering',
    courses: [
      'Introduction to Python',
      'Advanced Programming in Python',
      'Object Oriented Programming',
      'Data Structures & Advanced Algorithms',
      'Software Engineering Practices',
      'Software Testing',
      'Computational Thinking',
    ],
  },
  {
    category: 'Web & Enterprise Development',
    courses: [
      'Web Technologies',
      'Web Development using Python',
      'PHP',
      'Introduction to Java Enterprise Framework',
    ],
  },
  {
    category: 'Database & Analytics',
    courses: [
      'Relational Database Management System',
      'SQL Programming',
      'Data Analytics using MS-Excel',
      'Foundations of Data Warehousing & Data Mining',
      'Big Data Analytics',
    ],
  },
  {
    category: 'Systems, Cloud & Security',
    courses: [
      'Introduction to Operating System',
      'Linux Shell Scripting',
      'Network Essentials',
      'Network Security Essentials',
      'Introduction to Cloud Computing',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'symbiosis-generative-ai-architectures',
    title:
      'Generative AI Architectures and Prompt Engineering for Business Strategy & Decision-Making',
    credentialType: 'Advanced Certification Course · Certificate of Completion',
    issuer:
      'Symbiosis School for Online and Digital Learning (SSODL), Symbiosis International (Deemed University)',
    issuedDate: 'June 20, 2026',
    duration: 'Online · Apr 24 – May 29, 2026',
    accent: 'cyan',
    highlights: [
      'Generative AI system architectures and practical enterprise adoption patterns.',
      'Structured prompt engineering techniques for analytical and strategic decision-making.',
      'University-organized advanced certification accredited by Symbiosis International (Deemed University).',
    ],
    fileUrl: assetUrl('assets/aistudio/Ankit_Kishor_Dhanorkar__946b519f.pdf'),
    fileType: 'pdf',
    downloadFileName:
      'Ankit_Dhanorkar_Symbiosis_Generative_AI_Certificate.pdf',
  },
  {
    id: 'oneroadmap-symbiosis-ai-in-action',
    title: 'AI in Action: From Data to Intelligent Decisions',
    credentialType: 'Certificate of Achievement · Live Webinar',
    issuer:
      'One Roadmap · Symbiosis School for Online and Digital Learning (SSODL)',
    issuedDate: 'October 31, 2026',
    credentialId: '6559-6ae5bd7791312fe0f998c097',
    accent: 'blue',
    highlights: [
      'Completed live webinar organised by One Roadmap in collaboration with Symbiosis School for Online and Digital Learning.',
      'Focused on transforming structured operational data into AI-assisted intelligent decisions.',
      'Verified certificate of achievement with credential ID 6559-6ae5bd7791312fe0f998c097.',
    ],
    fileUrl: assetUrl('assets/aistudio/1793454910702_36d53b65.jpg'),
    fileType: 'image',
    downloadFileName:
      'Ankit_Dhanorkar_OneRoadmap_Symbiosis_AI_In_Action_Certificate.jpg',
  },
  {
    id: 'be10x-ai-product-content-specialist',
    title: 'Certified AI Product & Content Creation Specialist',
    credentialType: 'Certificate of Mastery · AI Career Accelerator Program',
    issuer: 'be10X',
    issuedDate: 'December 1, 2026',
    accent: 'lavender',
    highlights: [
      'AI-Powered Website & Product Development workflows.',
      'AI Content Creation and AI-Powered Visual Content Production.',
      'Automated faceless YouTube & Instagram channel creation systems.',
    ],
    fileUrl: assetUrl('assets/aistudio/Certificate__1__021df50e.pdf'),
    fileType: 'pdf',
    downloadFileName:
      'Ankit_Dhanorkar_Certified_AI_Product_Content_Specialist.pdf',
  },
  {
    id: 'be10x-voice-ai-ads-specialist',
    title: 'Certified Voice AI & Ads Specialist',
    credentialType:
      'Certificate of Mastery · Build Side Income Using AI Accelerator Program',
    issuer: 'be10X',
    issuedDate: 'December 1, 2026',
    accent: 'cyan',
    highlights: [
      'Develop smart, real-time AI voice agents for business communication and automation.',
      'Create AI-powered marketing ads for business promotion and audience engagement.',
      'Apply voice AI and generative AI technologies to enhance customer interactions and marketing workflows.',
    ],
    fileUrl: assetUrl('assets/aistudio/Certificate__2__0e12b374.pdf'),
    fileType: 'pdf',
    downloadFileName:
      'Ankit_Dhanorkar_Certified_Voice_AI_Ads_Specialist.pdf',
  },
  {
    id: 'be10x-ai-tools-claude-workshop',
    title: 'AI Tools & Claude Workshop',
    credentialType: 'Certificate of Completion · AI Tools Workshop',
    issuer: 'be10X',
    issuedDate: 'October 25, 2026',
    accent: 'mint',
    highlights: [
      'AI-assisted coding and debugging acceleration workflows.',
      'Rapid data analysis and structured insight extraction using AI tools.',
      'Fast presentation generation and productivity automation with Claude and AI tools.',
    ],
    fileUrl: assetUrl('assets/aistudio/Certificate__3__6c3abdd9.pdf'),
    fileType: 'pdf',
    downloadFileName:
      'Ankit_Dhanorkar_AI_Tools_Claude_Workshop_Certificate.pdf',
  },
];
