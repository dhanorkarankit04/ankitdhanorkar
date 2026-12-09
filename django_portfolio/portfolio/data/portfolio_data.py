"""
Centralized Editable Portfolio Data
===================================
Populated with verified details from Ankit Kishor Dhanorkar's 2026 CV.
"""

from __future__ import annotations

from typing import Any

PROFILE: dict[str, Any] = {
    "name": "Ankit Dhanorkar",
    "full_name": "Ankit Kishor Dhanorkar",
    "positioning": (
        "Python Software Developer · Backend & Data Automation · VFX Pipeline Developer"
    ),
    "hero_headline": "Building Intelligent Software & Creative Technology.",
    "professional_headline": (
        "Engineering Intelligent Solutions for Creative and Business Workflows."
    ),
    "animated_roles": [
        "Python Software Developer",
        "Backend & Data Automation Engineer",
        "Desktop Application Developer",
        "VFX Pipeline Developer",
        "AI Agent & n8n Workflow Engineer",
    ],
    "hero_supporting_text": (
        "I design and develop modular Python desktop applications, backend & "
        "data automation systems, n8n & AI agent workflows, and VFX pipeline "
        "tools—bridging enterprise software engineering, multithreaded data "
        "ingestion, and production operations."
    ),
    "about_intro": (
        "Python Software Developer, Backend Developer, and VFX Pipeline TD with "
        "16+ years in studio production, specializing in modular PyQt5 desktop "
        "applications, automated data ingestion, PostgreSQL/MySQL workflows, "
        "Node.js & Django services, n8n & AI agent orchestration, and pipeline "
        "engineering."
    ),
    "about_philosophy": (
        "Developed internal software including Data IO Tool for automated "
        "production media ingestion, ShotSnap, automated shot output validation, "
        "attendance tracking, and vendor/client budget management—alongside "
        "event-driven n8n and AI agent workflows—while bringing hands-on "
        "production leadership as a former Paint Lead, Paint Supervisor, and "
        "Prep Supervisor across major international film and television "
        "productions. Currently serving as Pipeline TD at Bubble Creations "
        "Digital Studios Pvt. Ltd., Pune while pursuing my Bachelor of Computer "
        "Applications (BCA, Semester 5) at Symbiosis International University."
    ),
    "current_organization": "Bubble Creations Digital Studios Pvt. Ltd., Pune",
    "portrait_static_path": "portfolio/images/portrait.png",
    "portrait_alt": (
        "Ankit Kishor Dhanorkar — Python Software Developer and VFX Pipeline TD"
    ),
    "og_image_static_path": "portfolio/images/og-preview.svg",
    "resume_static_path": "portfolio/assets/Ankit_Dhanorkar_Resume.pdf",
    "resume_filename": "Ankit_Dhanorkar_Resume.pdf",
    "career_summary": (
        "Python developer and VFX Pipeline TD with 16+ years in VFX production "
        "(Apr 2010 – Present), experienced in pipeline automation, n8n & AI agent "
        "workflows, Nuke scripting, Maya plugin maintenance, Thinkbox Deadline "
        "workflows, automated shot/output validation, custom internal "
        "applications, and production leadership across major international "
        "studio productions."
    ),
    "email": "dhanorkarankit04@gmail.com",
    "phone": "+91-9987962561",
    "linkedin_url": "https://www.linkedin.com/in/ankit-dhanorkar-5653b939",
    "linkedin_handle": "linkedin.com/in/ankit-dhanorkar-5653b939",
    "github_url": "https://github.com/dhanorkarankit04",
    "github_handle": "github.com/dhanorkarankit04",
    "location": "Pune, India",
    "languages": ["English", "Hindi", "Marathi"],
    "seo_title": (
        "Ankit Kishor Dhanorkar — Python Software Developer & VFX Pipeline Engineer"
    ),
    "seo_description": (
        "Portfolio of Ankit Kishor Dhanorkar — Python Software Developer, "
        "Application Developer, and VFX Pipeline Developer based in Pune, India."
    ),
}

ABOUT_PILLARS: list[dict[str, str]] = [
    {
        "index": "01",
        "domain": "Software Engineering",
        "title": "Python Application Development",
        "description": (
            "Custom Python GUI applications (PyQt/PySide), Django web backends, "
            "and modular internal tools built for everyday reliability."
        ),
    },
    {
        "index": "02",
        "domain": "VFX Pipeline",
        "title": "VFX Pipeline & Nuke Automation",
        "description": (
            "Nuke Python tools and gizmos, legacy Maya plugin compatibility "
            "updates, Thinkbox Deadline integration, and shot validation."
        ),
    },
    {
        "index": "03",
        "domain": "Software Engineering",
        "title": "n8n & AI Agent Workflow Automation",
        "description": (
            "Event-driven n8n orchestration, AI agent pipelines, webhook/API "
            "routing, and automated server transfers eliminating repetitive "
            "operational bottlenecks."
        ),
    },
    {
        "index": "04",
        "domain": "Software Engineering",
        "title": "Internal Business Applications",
        "description": (
            "Dedicated operational applications including attendance tracking "
            "and vendor/client budget management backed by relational databases."
        ),
    },
    {
        "index": "05",
        "domain": "Leadership & Systems",
        "title": "Technical Troubleshooting & QA",
        "description": (
            "Debugging, performance optimization, and automated validation "
            "catching naming, frame range, resolution, and file integrity issues."
        ),
    },
    {
        "index": "06",
        "domain": "Leadership & Systems",
        "title": "Department & Team Leadership",
        "description": (
            "Proven leadership as Paint Lead, Paint Supervisor, and Prep "
            "Supervisor driving artist training, quality benchmarks, and "
            "cross-department delivery."
        ),
    },
]

SKILL_CATEGORIES: list[dict[str, Any]] = [
    {
        "id": "programming",
        "title": "Programming & Scripting",
        "accent": "cyan",
        "icon": "code-2",
        "skills": [
            "Python",
            "JavaScript",
            "PHP",
            "Bash",
            "JSON",
            "Java (academic coursework)",
        ],
    },
    {
        "id": "backend",
        "title": "Web & Backend",
        "accent": "blue",
        "icon": "server",
        "skills": [
            "Django",
            "Node.js",
            "REST APIs & Webhooks",
            "Nginx & Gunicorn",
            "Redis",
            "HTML & CSS",
        ],
    },
    {
        "id": "desktop",
        "title": "Desktop Development",
        "accent": "lavender",
        "icon": "monitor",
        "skills": [
            "PyQt5 / PySide",
            "Qt Widgets",
            "QTreeView & QFileSystemModel",
            "Multithreading & Background Workers",
            "Custom Python GUI tools",
        ],
    },
    {
        "id": "devops",
        "title": "Databases & Infrastructure",
        "accent": "mint",
        "icon": "box",
        "skills": [
            "PostgreSQL",
            "MySQL",
            "SQL",
            "Docker & Celery",
            "Linux & Git",
            "Filesystem Automation & IMAP",
        ],
    },
    {
        "id": "vfx",
        "title": "VFX & Production",
        "accent": "cyan",
        "icon": "film",
        "skills": [
            "Nuke scripting & gizmos",
            "Maya plugin maintenance",
            "Thinkbox Deadline",
            "Production data ingestion",
            "Shot & render validation",
            "OpenEXR / OpenImageIO",
        ],
    },
    {
        "id": "ai-automation",
        "title": "AI Agents & n8n Automation",
        "accent": "lavender",
        "icon": "sparkles",
        "skills": [
            "n8n workflow orchestration",
            "AI agent workflows & tool calling",
            "Automated transfer & verification workflows",
            "Custom Python workflow automation",
            "Debugging & performance optimization",
        ],
    },
]

PROJECT_FILTERS: list[str] = [
    "All",
    "Data Automation",
    "Desktop Software",
    "VFX Pipeline",
    "AI & Automation",
    "Business Software",
]

PROJECTS: list[dict[str, Any]] = [
    {
        "slug": "data-io-tool",
        "title": "Data IO Tool",
        "subtitle": "Automated Production Data Ingestion & Management System",
        "application_type": "Desktop Application",
        "version": "3.2.0",
        "category": "Software Development · Data Automation · Pipeline Engineering",
        "filter_group": "Data Automation",
        "short_description": (
            "A modular Python desktop application that automates production "
            "media ingestion, image sequence scanning, structured file "
            "transfers, data verification and database-driven operational tracking."
        ),
        "detailed_overview": [
            "Data IO Tool is a production data management application designed to streamline incoming media ingestion and structured file transfers.",
            "The application supports image sequences, movies, documents, LUTs, task-related files and 3D assets through configurable classification rules, destination path generation and background processing.",
            "It integrates MySQL for existing production metadata and PostgreSQL for application-specific ingestion records, providing centralized operational tracking and error reporting.",
        ],
        "technologies": [
            "Python",
            "PyQt5",
            "PostgreSQL",
            "MySQL",
            "SQL",
            "Multithreading",
            "JSON",
            "IMAP",
            "Linux",
            "Filesystem Automation",
        ],
        "image_static_path": "portfolio/images/project-data-io-tool.jpg",
        "image_alt": (
            "Abstract architectural illustration representing Data IO Tool "
            "automated production data ingestion and management"
        ),
        "problem_statement": (
            "Manual ingestion of incoming production packages—spanning image "
            "sequences, movies, LUTs, documents, task files, and 3D assets—"
            "introduces repetitive file handling, inconsistent directory "
            "structures, limited transfer visibility, and difficult error recovery."
        ),
        "solution_overview": (
            "Engineered a modular PyQt5 desktop application powered by "
            "JSON-driven classification rules, multithreaded background workers, "
            "automated image corruption checks, configurable Linux permission "
            "handling, and dual-database integration across MySQL and PostgreSQL."
        ),
        "my_contribution": (
            "End-to-end software architecture, PyQt5 interface design, "
            "multithreaded transfer and recovery engine, MySQL/PostgreSQL "
            "integration, IMAP and protocol download workflows, and production "
            "rollout through v3.2.0."
        ),
        "architecture_details": [
            "Modular separation across Input Sources, PyQt5 Desktop Interface, Core Processing Engine, Background Workers, and Filesystem Storage.",
            "Dual-database architecture retrieving production metadata from MySQL while persisting structured ingestion records and operational history in PostgreSQL.",
            "Configuration-driven JSON classification and directory rule layer paired with Linux permission management, optional IMAP email triggers, and centralized logging.",
        ],
        "key_features": [
            "Automated media scanning and classification",
            "Image sequence identification",
            "Structured destination path generation",
            "Source and destination preview",
            "Background file processing",
            "Transfer progress and status monitoring",
            "Image corruption verification",
            "Failed and cancelled transfer recovery",
            "Configurable filesystem permissions",
            "MySQL production metadata integration",
            "PostgreSQL ingestion records and history",
            "Optional email-triggered ingestion",
            "Configurable HTTP, HTTPS, FTP and SFTP download workflows",
            "Centralized logging and error reporting",
            "Production data entry",
        ],
        "data_flow_steps": [
            "Select server, project and incoming package.",
            "Scan and classify incoming files.",
            "Generate structured destination paths.",
            "Preview and approve transfer items.",
            "Execute background file operations.",
            "Perform supported verification and permission handling.",
            "Record ingestion information and operational logs.",
        ],
        "technical_highlights": [
            "Modular application architecture",
            "Separation of concerns",
            "Background worker processing",
            "Multi-database integration",
            "Configuration-driven automation",
            "Filesystem management",
            "Exception handling and recovery",
            "Operational tracking",
            "Email-based workflow automation",
        ],
        "business_benefits": [
            "Reduces repetitive manual file management.",
            "Helps maintain consistent production directory structures.",
            "Improves transfer visibility and traceability.",
            "Minimizes the risk of incorrect transfers.",
            "Simplifies error recovery and troubleshooting.",
            "Supports reliable production data management.",
        ],
        "results_status": (
            "Deployed internally for studio production data ingestion and "
            "management workflows (v3.2.0); internal infrastructure paths and "
            "operational metrics remain confidential."
        ),
        "github_url": None,
    },
    {
        "slug": "shotsnap",
        "title": "ShotSnap",
        "category": "VFX Pipeline / Python Automation",
        "filter_group": "VFX Pipeline",
        "short_description": (
            "Internal production workflow utility developed to support efficient "
            "shot-related operations across daily VFX production tasks."
        ),
        "technologies": ["Python", "Pipeline Integration", "VFX Workflow Automation"],
        "image_static_path": "portfolio/images/project-shotsnap.jpg",
        "image_alt": "Architectural visualization representing ShotSnap VFX pipeline utility",
        "problem_statement": (
            "Repetitive shot-level operations across studio environments introduce "
            "manual friction and inconsistencies when performed by hand."
        ),
        "solution_overview": (
            "Designed and developed ShotSnap as an internal Python tool integrated "
            "into studio conventions to streamline recurring shot workflows."
        ),
        "my_contribution": (
            "End-to-end Python utility architecture, studio workflow integration, "
            "artist feedback iteration, and production deployment."
        ),
        "architecture_details": [
            "Modular Python architecture separating shot path resolution from actions.",
            "Configurable adapters matching studio directory structures and naming.",
            "Lightweight execution integrated cleanly into daily VFX workflows.",
        ],
        "results_status": (
            "Deployed internally to support daily studio shot workflows."
        ),
        "github_url": None,
    },
    {
        "slug": "custom-file-explorer",
        "title": "Custom File Explorer",
        "category": "Desktop Software",
        "filter_group": "Desktop Software",
        "short_description": (
            "Python-based desktop application built with PyQt/PySide for "
            "structured file and folder navigation and management."
        ),
        "technologies": [
            "Python",
            "PyQt / PySide",
            "Qt Widgets",
            "QTreeView",
            "QFileSystemModel",
        ],
        "image_static_path": "portfolio/images/project-file-explorer.jpg",
        "image_alt": "Architectural visualization representing Custom File Explorer built with Qt",
        "problem_statement": (
            "Standard OS file browsers lack workflow-specific navigation controls "
            "for deeply nested studio and project directory trees."
        ),
        "solution_overview": (
            "Engineered a responsive desktop file explorer in Python using Qt "
            "Model/View architecture pairing QTreeView and QFileSystemModel."
        ),
        "my_contribution": (
            "Desktop UI architecture, Qt Model/View implementation, filesystem "
            "interaction handlers, and usability refinements."
        ),
        "architecture_details": [
            "Qt Model/View pattern pairing QFileSystemModel with customized QTreeView.",
            "Clean Python controller layer isolating UI components from filesystem I/O.",
            "Extensible component layout ready for custom studio metadata hooks.",
        ],
        "results_status": (
            "Built for structured project directory navigation and internal file management."
        ),
        "github_url": None,
    },
    {
        "slug": "shot-output-validation-tool",
        "title": "Shot Output Validation Tool",
        "category": "Pipeline Automation",
        "filter_group": "VFX Pipeline",
        "short_description": (
            "Automated validation tool checking output structure, file naming, "
            "frame ranges, resolution, zero-byte files, empty folders, temporary "
            "files, and file integrity."
        ),
        "technologies": ["Python", "Output Validation", "Pipeline Scripting", "QA Automation"],
        "image_static_path": "portfolio/images/project-shot-validation.jpg",
        "image_alt": "Architectural visualization representing Shot Output Validation Tool",
        "problem_statement": (
            "Manual pre-delivery checks across VFX deliverables are slow and risk "
            "missing naming mismatches, broken frame ranges, zero-byte frames, "
            "empty folders, or stray temporary files."
        ),
        "solution_overview": (
            "Built an automated Python output validation suite inspecting delivery "
            "directory structures, naming conventions, frame sequence continuity, "
            "resolutions, zero-byte files, empty folders, and temporary artifacts."
        ),
        "my_contribution": (
            "Validation rule engineering, automated filesystem and sequence "
            "inspection logic, diagnostic reporting, and production team support."
        ),
        "architecture_details": [
            "Dedicated check modules covering output structure, naming, frame ranges, and resolution.",
            "Automated file integrity sweep catching zero-byte files, empty folders, and temp artifacts.",
            "Integrated with automated server transfers preserving folder trees and permissions.",
        ],
        "results_status": (
            "Actively used in studio production pipelines to verify delivery integrity before handoff."
        ),
        "github_url": None,
    },
    {
        "slug": "attendance-management-application",
        "title": "Attendance Management Application",
        "category": "Business Software",
        "filter_group": "Business Software",
        "short_description": (
            "Internal business application developed to organize employee "
            "attendance records and streamline daily operational tracking."
        ),
        "technologies": ["Python", "SQL", "Relational Database", "Application Development"],
        "image_static_path": "portfolio/images/project-business-suite.jpg",
        "image_alt": "Architectural visualization representing Attendance Management Application",
        "problem_statement": (
            "Tracking daily team attendance across disconnected spreadsheets adds "
            "administrative overhead and complicates consistent operational reporting."
        ),
        "solution_overview": (
            "Developed an internal attendance management application providing "
            "structured record capture, organized relational storage, and clear workflows."
        ),
        "my_contribution": (
            "Relational database schema design, application logic implementation, "
            "input validation, and internal workflow tailoring."
        ),
        "architecture_details": [
            "Normalized relational schema capturing daily attendance entries.",
            "Clean separation between business validation, persistence, and views.",
            "Structured for predictable reporting and long-term maintenance.",
        ],
        "results_status": (
            "Developed as an internal operational application for organizing attendance records."
        ),
        "github_url": None,
    },
    {
        "slug": "vendor-client-budget-management",
        "title": "Vendor & Client Budget Management",
        "category": "Business Application",
        "filter_group": "Business Software",
        "short_description": (
            "Business application for managing vendor and client information "
            "alongside structured project budget records."
        ),
        "technologies": ["Python", "SQL / RDBMS", "Business Workflow Architecture"],
        "image_static_path": "portfolio/images/project-business-suite.jpg",
        "image_alt": "Architectural visualization representing Vendor & Client Budget Management",
        "problem_statement": (
            "Managing vendor details, client records, and budget allocations across "
            "fragmented files limits visibility and increases tracking errors."
        ),
        "solution_overview": (
            "Engineered a dedicated business application centralizing vendor/client "
            "profiles and budget records into auditable management workflows."
        ),
        "my_contribution": (
            "Data modeling, core Python application development, budget record "
            "validation, and summary reporting views."
        ),
        "architecture_details": [
            "Relational schema linking vendor profiles, client accounts, and budget lines.",
            "Validation controls enforcing consistent financial record categorization.",
            "Modular codebase engineered to evolve alongside operational growth.",
        ],
        "results_status": (
            "Built to centralize internal vendor/client records and budget tracking."
        ),
        "github_url": None,
    },
    {
        "slug": "n8n-ai-agent-workflows",
        "title": "n8n & AI Agent Workflow Automation",
        "category": "AI Agents / n8n Automation",
        "filter_group": "AI & Automation",
        "short_description": (
            "Event-driven n8n automation pipelines combining AI agents, webhooks, "
            "and Python services to orchestrate multi-step creative and business operations."
        ),
        "technologies": [
            "n8n",
            "AI Agents",
            "Python",
            "Webhooks & REST APIs",
            "Workflow Orchestration",
        ],
        "image_static_path": "portfolio/images/project-ai-agent-workflow.jpg",
        "image_alt": (
            "Architectural visualization representing n8n node orchestration "
            "and AI agent workflow automation"
        ),
        "problem_statement": (
            "Routine operational and technical workflows frequently span "
            "disconnected apps, notifications, spreadsheets, and backend scripts—"
            "requiring repetitive manual triage and handoffs."
        ),
        "solution_overview": (
            "Designed modular n8n workflows paired with AI agent reasoning nodes, "
            "webhook triggers, structured prompts, and custom Python HTTP endpoints "
            "to automate multi-step decisioning, data routing, and notifications."
        ),
        "my_contribution": (
            "End-to-end n8n workflow architecture, AI agent prompt & tool-calling "
            "orchestration, webhook/API integration, Python service glue, and "
            "error-handling flows."
        ),
        "architecture_details": [
            "Visual node-based n8n orchestration combining webhook triggers, conditional routing, and scheduled jobs.",
            "AI agent nodes equipped with structured tool calls, memory context, and deterministic JSON output validation.",
            "Custom Python/REST endpoints bridging external APIs, databases, and internal tools with retry-safe error paths.",
        ],
        "results_status": (
            "Built to streamline recurring multi-tool automation and intelligent "
            "task routing for creative production and business workflows."
        ),
        "github_url": None,
    },
]

EXPERIENCE: list[dict[str, Any]] = [
    {
        "role": "Pipeline TD",
        "organization": "Bubble Creations Digital Studios Pvt. Ltd., Pune",
        "period": "Dec 2021 – Present",
        "domain_focus": "Python Software Engineering, Data Automation & VFX Pipeline",
        "summary": (
            "Architecting modular Python desktop applications—including Data IO "
            "Tool for automated media ingestion—alongside Nuke automation tools, "
            "gizmos, Maya plugin compatibility updates, output validation "
            "systems, and custom internal software supporting VFX production."
        ),
        "highlights": [
            "Architected and maintain Data IO Tool (v3.2.0), a modular PyQt5 desktop application automating production media ingestion, image sequence scanning, multithreaded transfers, corruption verification, and MySQL/PostgreSQL operational tracking.",
            "Build Python-based Nuke automation tools, gizmos, and custom applications supporting VFX production.",
            "Maintain Maya plugin compatibility across newer studio software versions.",
            "Automate server transfers while preserving folder structures and configurable Linux file permissions.",
            "Validate output structure, frame ranges, file naming, resolution, empty or temporary files, and output integrity.",
            "Develop custom internal tools and support production teams with technical troubleshooting.",
        ],
        "credits": [],
    },
    {
        "role": "Prep Supervisor",
        "organization": "Bubble Creations Digital Studios Pvt. Ltd., Pune",
        "period": "Jan 2018 – Dec 2021",
        "domain_focus": "Department Leadership & Production Tooling",
        "summary": (
            "Led team operations and artist training, supported production "
            "troubleshooting, and built Nuke automation tools to eliminate "
            "repetitive tasks across major international film and television productions."
        ),
        "highlights": [
            "Led team operations, artist training, and department quality standards.",
            "Supported production troubleshooting and built Nuke tools to reduce repetitive manual tasks.",
            "Coordinated cross-department handoffs and production delivery schedules.",
        ],
        "credits": [
            "Mission: Impossible",
            "The Flash",
            "Arrow",
            "Shazam!",
            "Creed II",
            "Ad Astra",
        ],
    },
    {
        "role": "Paint Supervisor",
        "organization": "Gener8 Digital Media Corp, Pune",
        "period": "Jul 2015 – Dec 2017",
        "domain_focus": "Stereoscopic Supervision & Quality Management",
        "summary": (
            "Supervised stereoscopic paint execution and quality consistency "
            "across major theatrical studio releases."
        ),
        "highlights": [
            "Supervised stereoscopic paint workflows and final quality control on global tentpole features.",
            "Guided artists through complex stereo depth and clean-plate technical challenges.",
        ],
        "credits": ["Batman v Superman", "The Jungle Book", "Wonder Woman"],
    },
    {
        "role": "Paint Lead",
        "organization": "Bubble Creations Digital Studios Pvt. Ltd.",
        "period": "Mar 2014 – Jul 2015",
        "domain_focus": "Paint Workflow Coordination & Deliverables",
        "summary": (
            "Coordinated paint workflows, artist teams, and production deliverables "
            "to meet studio quality and schedule milestones."
        ),
        "highlights": [
            "Coordinated paint workflows, artists, and daily production deliverables.",
            "Maintained consistent shot quality reviews and cross-department handoffs.",
        ],
        "credits": [],
    },
    {
        "role": "Roto Co-Lead",
        "organization": "Bubble Creations Digital Studios Pvt. Ltd., Pune",
        "period": "Mar 2013 – Mar 2014",
        "domain_focus": "Rotoscope Production & Team Coordination",
        "summary": (
            "Supported VFX shot production through precision rotoscope work "
            "while co-leading daily team coordination."
        ),
        "highlights": [
            "Performed rotoscope tasks supporting VFX shot production schedules.",
            "Assisted team coordination and shot review consistency across departments.",
        ],
        "credits": [],
    },
    {
        "role": "Roto & Paint Artist",
        "organization": "Prime Focus, Mumbai",
        "period": "Apr 2010 – Mar 2013",
        "domain_focus": "Stereoscopic & VFX Production",
        "summary": (
            "Executed stereoscopic and VFX roto and paint shots for major "
            "international theatrical productions."
        ),
        "highlights": [
            "Worked on stereoscopic and VFX shot production for global studio releases.",
            "Delivered high-precision roto and paint shots under theatrical delivery schedules.",
        ],
        "credits": [
            "Thor: The Dark World",
            "Captain America: The Winter Soldier",
        ],
    },
]

EDUCATION: list[dict[str, str]] = [
    {
        "degree": "Bachelor of Computer Applications (BCA) — Pursuing, Semester 5",
        "institution": (
            "Symbiosis International (Deemed University), Symbiosis School for "
            "Online and Digital Learning (SSODL), Pune"
        ),
        "status": "In Progress · Online Programme",
        "notes": (
            "Coursework spanning Python software development, OOP, data "
            "structures & algorithms, RDBMS/SQL, software testing, web "
            "technologies, Linux shell scripting, networking, and cloud computing."
        ),
    },
    {
        "degree": "Advanced Diploma in 3D Animation & Visual Effects",
        "institution": "MAAC, Pune",
        "status": "Completed · 3-Year Programme",
        "notes": (
            "3-year production programme covering visual effects pipelines, "
            "compositing, 3D fundamentals, and studio workflows."
        ),
    },
    {
        "degree": "H.S.C. (2007) & S.S.C. (2005)",
        "institution": "P.N. College, Pusad · Shivaji High School, Pusad",
        "status": "Completed",
        "notes": "Higher Secondary and Secondary School credentials.",
    },
]

BCA_COURSEWORK: list[dict[str, Any]] = [
    {
        "category": "Programming & Software Engineering",
        "courses": [
            "Introduction to Python",
            "Advanced Programming in Python",
            "Object Oriented Programming",
            "Data Structures & Advanced Algorithms",
            "Software Engineering Practices",
            "Software Testing",
            "Computational Thinking",
        ],
    },
    {
        "category": "Web & Enterprise Development",
        "courses": [
            "Web Technologies",
            "Web Development using Python",
            "PHP",
            "Introduction to Java Enterprise Framework",
        ],
    },
    {
        "category": "Database & Analytics",
        "courses": [
            "Relational Database Management System",
            "SQL Programming",
            "Data Analytics using MS-Excel",
            "Foundations of Data Warehousing & Data Mining",
            "Big Data Analytics",
        ],
    },
    {
        "category": "Systems, Cloud & Security",
        "courses": [
            "Introduction to Operating System",
            "Linux Shell Scripting",
            "Network Essentials",
            "Network Security Essentials",
            "Introduction to Cloud Computing",
        ],
    },
]

CERTIFICATES: list[dict[str, Any]] = [
    {
        "id": "symbiosis-generative-ai-architectures",
        "title": (
            "Generative AI Architectures and Prompt Engineering for "
            "Business Strategy & Decision-Making"
        ),
        "credential_type": "Advanced Certification Course · Certificate of Completion",
        "issuer": (
            "Symbiosis School for Online and Digital Learning (SSODL), "
            "Symbiosis International (Deemed University)"
        ),
        "issued_date": "June 20, 2026",
        "duration": "Online · Apr 24 – May 29, 2026",
        "highlights": [
            "Generative AI system architectures and practical enterprise adoption patterns.",
            "Structured prompt engineering techniques for analytical and strategic decision-making.",
            "University-organized advanced certification accredited by Symbiosis International (Deemed University).",
        ],
        "pdf_static_path": "portfolio/assets/Ankit_Dhanorkar_Symbiosis_Generative_AI_Certificate.pdf",
        "download_filename": "Ankit_Dhanorkar_Symbiosis_Generative_AI_Certificate.pdf",
    },
    {
        "id": "oneroadmap-symbiosis-ai-in-action",
        "title": "AI in Action: From Data to Intelligent Decisions",
        "credential_type": "Certificate of Achievement · Live Webinar",
        "issuer": (
            "One Roadmap · Symbiosis School for Online and Digital Learning (SSODL)"
        ),
        "issued_date": "October 31, 2026",
        "duration": "Credential ID: 6559-6ae5bd7791312fe0f998c097",
        "highlights": [
            "Completed live webinar organised by One Roadmap in collaboration with Symbiosis School for Online and Digital Learning.",
            "Focused on transforming structured operational data into AI-assisted intelligent decisions.",
            "Verified certificate of achievement with credential ID 6559-6ae5bd7791312fe0f998c097.",
        ],
        "pdf_static_path": "portfolio/assets/Ankit_Dhanorkar_OneRoadmap_Symbiosis_AI_In_Action_Certificate.jpg",
        "download_filename": "Ankit_Dhanorkar_OneRoadmap_Symbiosis_AI_In_Action_Certificate.jpg",
    },
    {
        "id": "be10x-ai-product-content-specialist",
        "title": "Certified AI Product & Content Creation Specialist",
        "credential_type": "Certificate of Mastery · AI Career Accelerator Program",
        "issuer": "be10X",
        "issued_date": "December 1, 2026",
        "duration": "",
        "highlights": [
            "AI-Powered Website & Product Development workflows.",
            "AI Content Creation and AI-Powered Visual Content Production.",
            "Automated faceless YouTube & Instagram channel creation systems.",
        ],
        "pdf_static_path": "portfolio/assets/Ankit_Dhanorkar_Certified_AI_Product_Content_Specialist.pdf",
        "download_filename": "Ankit_Dhanorkar_Certified_AI_Product_Content_Specialist.pdf",
    },
    {
        "id": "be10x-voice-ai-ads-specialist",
        "title": "Certified Voice AI & Ads Specialist",
        "credential_type": (
            "Certificate of Mastery · Build Side Income Using AI Accelerator Program"
        ),
        "issuer": "be10X",
        "issued_date": "December 1, 2026",
        "duration": "",
        "highlights": [
            "Develop smart, real-time AI voice agents for business communication and automation.",
            "Create AI-powered marketing ads for business promotion and audience engagement.",
            "Apply voice AI and generative AI technologies to enhance customer interactions and marketing workflows.",
        ],
        "pdf_static_path": "portfolio/assets/Ankit_Dhanorkar_Certified_Voice_AI_Ads_Specialist.pdf",
        "download_filename": "Ankit_Dhanorkar_Certified_Voice_AI_Ads_Specialist.pdf",
    },
    {
        "id": "be10x-ai-tools-claude-workshop",
        "title": "AI Tools & Claude Workshop",
        "credential_type": "Certificate of Completion · AI Tools Workshop",
        "issuer": "be10X",
        "issued_date": "October 25, 2026",
        "duration": "",
        "highlights": [
            "AI-assisted coding and debugging acceleration workflows.",
            "Rapid data analysis and structured insight extraction using AI tools.",
            "Fast presentation generation and productivity automation with Claude and AI tools.",
        ],
        "pdf_static_path": "portfolio/assets/Ankit_Dhanorkar_AI_Tools_Claude_Workshop_Certificate.pdf",
        "download_filename": "Ankit_Dhanorkar_AI_Tools_Claude_Workshop_Certificate.pdf",
    },
]


def get_project_by_slug(slug: str) -> dict[str, Any] | None:
    """Return a single project dictionary matching the given URL slug."""
    for project in PROJECTS:
        if project["slug"] == slug:
            return project
    return None
