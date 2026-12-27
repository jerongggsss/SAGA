# SAGA

**Structured Academic Guidance & Assignments** · Open Source · All Faculties · Multi-Platform · AI-Powered

*The ultimate time-saving AI workflow for university students.*\
*Your academic work. Your AI. One structured workflow.*

SAGA is an open-source, faculty-aware academic AI framework built to help **university students across all faculties** save hours on coursework by turning assignments into structured AI skills, academic references, automated workflows, and optional external tool integrations.

## Contents

- [Project Background](#project-background)
- [Vision and Mission](#vision-and-mission)
- [Current Repository Index](#current-repository-index)
- [Planned Student Workflow](#planned-student-workflow)
- [Planned Core Architecture](#planned-core-architecture)
- [Proposed Faculty-Aware Support](#proposed-faculty-aware-support)
- [Individual and Group Assignments](#individual-and-group-assignments)
- [Planned External Tools and Integrations](#planned-external-tools-and-integrations)
- [Target AI Environments](#target-ai-environments)
- [Planned Student Workspace Layout](#planned-student-workspace-layout)
- [Research and Data Collection](#research-and-data-collection)
- [Development Roadmap](#development-roadmap)
- [Academic Integrity and Responsible AI](#academic-integrity-and-responsible-ai)
- [Expected Outcomes and Core Philosophy](#expected-outcomes-and-core-philosophy)
- [Contributing and License](#contributing-and-license)

---

## Project Background

General-purpose AI assistants such as ChatGPT, Claude, and Gemini are widely accessible to university students, yet access alone does not guarantee effective academic use.

In day-to-day coursework, students frequently run into avoidable bottlenecks:

- Relying on short, unstructured prompts that produce surface-level responses.
- Dumping unrelated documents into a single chat without clear context or task boundaries.
- Receiving generic outputs that miss lecturer instructions, marking rubrics, faculty conventions, or technical specifications.

These challenges multiply when coursework involves real-world deliverables such as software development, engineering designs, multi-member group collaboration, technical documentation, presentations, and video production.

SAGA bridges this gap with a ready-to-use, open-source framework that cuts out repetitive busywork—helping AI assistants analyse assignment requirements, coordinate the right academic references, reusable skills, structured workflows, and optional external tools so students can focus on understanding and delivering high-quality work in a fraction of the time.

---

## Vision and Mission

### Vision

To make fast, effective AI-assisted academic work accessible to every university student, regardless of faculty, technical background, or prior AI experience.

### Mission

- Dramatically reduce the time students spend on repetitive assignment setup, formatting, and coordination.
- Simplify how students interact with AI for academic work.
- Provide structured academic knowledge and reusable AI skills across all disciplines.
- Support different faculties and their distinct academic deliverables.
- Automate repetitive academic workflows without removing student responsibility.
- Integrate AI with external tools for practical academic production.
- Encourage responsible, transparent, and effective AI usage.

---

## Current Repository Index

> **Project Update:** Phase 01 (the Google Forms survey) is **skipped for now**. SAGA's initial **`P0` + `P1` skill pack**, shared standards, templates, and chat/app-first routers are now drafted from anonymized coursework workflow analysis (`P2` discipline-specific packs remain deferred).

| Path | Purpose |
| --- | --- |
| [SAGA.md](SAGA.md) | Master platform-neutral router for chat/app-first sessions (Claude app, Codex, Google Antigravity) |
| [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) | Thin platform adapters delegating to `SAGA.md` |
| [skills/](skills/) | Modular `P0` + `P1` academic skills (`onboarding`, `analyzer`, `report-builder`, `preflight-qa`, `canva-deck-builder`, `deliverable-sync`, `video-demo-planner`, `research-synthesizer`) |
| [references/](references/) | Shared UMS/FKI standards (configurable style defaults + auto-generated front page), anti-trap rubric checks, citation rules, and app-first handoff guide |
| [templates/](templates/) | Reusable monochrome auto cover page, [IEEE 2-column override](templates/ieee-paper-override.md), student profile, [presentation preferences](templates/canva-preferences.template.yaml) (Google Slides default; Canva optional), chained project state, 10-point sync manifest, group-slot, and opt-in AI-declaration + Q&A templates |
| [.gitignore](.gitignore) | Privacy guardrails keeping private coursework, local profiles, `images/`, `workspace/`, and `outputs/` out of Git |

---

## Planned Student Workflow

The 7-step flow below illustrates the end-to-end student journey (with the initial `P0` + `P1` chat/app workflow now drafted in [SAGA.md](SAGA.md) and [skills/](skills/)):

1. **Load SAGA in your AI app** — Open **Claude app**, **Codex**, or **Google Antigravity** with SAGA loaded (`https://github.com/jerongggsss/SAGA`).
2. **Upload assignment materials** — Upload assignment briefs, rubrics, lecture notes, or prior drafts directly in chat (or place them in a local `workspace/`).
3. **One-time preferences & gated analysis** — SAGA pauses at the **Pause-and-Ask Gate** on zero-prompt uploads, runs skip-safe profile/presentation preference intake with **targeted lazy & chunked reading**, then analyzes deliverables, exact brief/rubric section outlines (including single-PDF briefs with embedded rubrics), formatting overrides (auto-generated standard front page, configurable A4 defaults), rubric hard gates, conflicting brief rules, and chained project memory.
4. **Select relevant skills** — AI loads the matching skills from `skills/`, shared `references/`, and `templates/` only for confirmed deliverables (strict opt-in; no unsolicited side files).
5. **Connect external tools only with consent** — Defaults to local-first, low-token handoffs (**Google Docs**, **Google Slides** default, optional **Canva**, **CapCut / OBS / open-source video editors**), asking explicit student permission before invoking optional MCP integrations.
6. **Execute & keep deliverables synced** — Generates confirmed files under `outputs/` (supporting Individual, Single-Member Group Slot with `[TBD - waiting for <Member/Part> to complete]`, and Leader Integration modes), preserving real signed rosters/figures and maintaining opt-in `project-state.yaml`/SSOT sync across Report ↔ Slides ↔ Code ↔ Video.
7. **Run pre-flight QA before submission** — Audits deliverables against the rubric, anti-bloat/section-fidelity rules, style defaults, conflict/packaging checks, live-doc/automation cleanup, visual/access checks, and common submission traps before local export.

---

## Planned Core Architecture

The table below outlines the **planned** architectural components of SAGA. These modules are conceptual at Phase 01 and have not been built yet.

| Planned Component | Planned Responsibility |
| --- | --- |
| Academic references | Will provide structured academic knowledge and relevant guidelines |
| AI skills | Will define specialised, reusable capabilities for academic tasks |
| Assignment analyser | Will interpret assignment instructions, rubrics, and requirements |
| Workflow engine | Will coordinate the steps needed to complete academic deliverables |
| Faculty modules | Will supply discipline-specific capabilities across faculties |
| MCP integrations | Will connect optional external applications and tools when approved |
| Student workspace | Will store local assignment materials and generated deliverables |
| Platform adapters | Will keep the framework compatible across supported AI environments |

---

## Proposed Faculty-Aware Support

The capability areas below are **proposed** starting directions rather than completed modules. Actual faculty-specific workflows will be designed and validated progressively using Phase 01 survey findings, verified course requirements, and student contributions.

- **Engineering & Technical Disciplines** — CAD and technical drawings, engineering calculations, simulations and technical analysis, technical reports, and technical presentations.
- **Computing & Information Technology** — Programming and debugging, software development, database and system design, software testing and documentation, and technical presentations.
- **Business & Economics** — Business plans, market research, financial analysis, business reports, and presentations.
- **Creative & Other Disciplines** — Design and visual communication, prototypes and portfolios, creative documentation, and multimedia presentations.

---

## Individual and Group Assignments

SAGA is planned to support both solo coursework and collaborative team projects through dedicated workflow tracks:

### Individual Assignments

Planned support covers requirement analysis, research and information gathering, report development, technical implementation, presentation preparation, and rubric-aligned quality evaluation.

### Group Assignments

Planned support covers group assignment analysis, task allocation and workload planning, individual member instructions, research and section development, integration of member contributions, consistency and quality checks, and combined report and presentation production.

In both tracks, AI is intended to act strictly as a workflow assistant and group coordinator—students remain fully responsible for their own contributions, verification, and final submissions.

---

## Planned External Tools and Integrations

External integrations are **planned** as optional extensions selected according to assignment needs, AI platform compatibility, and explicit user permission:

- **Google Docs (A4 PDF export)** — Default local-first report editing with configurable monochrome defaults (A4, `1 in` margins, Times New Roman `12 pt` black everywhere incl. headings, `1.5` justified, all-white tables, Harvard default citation, native auto-updating TOC, blank header, bottom-center page number with `Different first page`), auto cover page (local `images/` header), and clean final export with pre-export A4 verification.
- **Google Slides (default) / Canva (optional)** — Google Slides-ready outline/blueprint handoff by default; optional consent-based Canva connector or Canva blueprint when the team already uses Canva.
- **CapCut / OBS / Open-Source Video Editors (Shotcut, Kdenlive, DaVinci Resolve)** — Primary local-first workflow for assembling student self-recorded videos at the brief's exact duration/format using opt-in SAGA scripts, shot lists, and `.srt` captions.
- **PowerPoint (`.pptx`)** — Slide outline fallback where the brief or lecturer template requires PowerPoint.
- **GitHub** — Source code management, project collaboration, and version control.
- **Remotion / HyperFrames** — Optional for programmatic explainer videos where appropriate.
- **AutoCAD & other technical tools** — Technical drawing and engineering workflows where supported.

---

## Target AI Environments

SAGA's underlying academic knowledge, skill specifications, and workflow definitions are intended to remain platform-independent wherever possible, with platform-specific setup guides planned for major AI environments:

- **Claude (Claude app)** — `CLAUDE.md` → `SAGA.md`, portable skills, and optional Model Context Protocol (MCP).
- **Codex** — `AGENTS.md` → `SAGA.md` and direct `outputs/` auto-creation.
- **Google Antigravity** — `SAGA.md`, agent skills, and chat/app-first workflows.
- **ChatGPT & Gemini** — Compatible instructions and uploaded project files.

---

## Planned Student Workspace Layout

Students can work inside a structured local `workspace/` directory—or directly in chat/app sessions (Claude app, Codex, Google Antigravity) where SAGA creates only the needed `outputs/` subfolders on demand at the session root (see [references/platform-app-guide.md](references/platform-app-guide.md)):

```text
workspace/                    # (Optional local input root; chat/app sessions write to outputs/ directly)
├── assignments/
├── rubrics/
├── lecture-materials/
├── references/
├── individual-projects/
├── group-projects/
├── source-code/
├── technical-files/
└── outputs/
    ├── state/
    ├── research/
    ├── reports/
    ├── presentations/
    ├── diagrams/
    ├── code/
    ├── videos/
    ├── templates/
    └── submissions/
```

**Privacy by design:** Students always choose which materials to place locally. Root [.gitignore](.gitignore) excludes private coursework directories, local analysis folders, `images/`, `workspace/`, `outputs/`, and local profiles so personal student data stays out of Git by default.

---

## Research and Data Collection

> **Status Update:** Phase 01 (the Google Forms survey) is **skipped for now**. Rather than waiting on survey collection, SAGA's initial `P0` + `P1` skill pack in [skills/](skills/) was designed from an anonymized empirical analysis of real university coursework workflows. The multi-faculty survey below remains available for a later expansion phase.

### Survey Focus Areas

- Student academic backgrounds across faculties and programmes.
- Common individual and group assignment formats.
- Marking rubric availability and how rubrics are used.
- Typical required deliverables (reports, code, designs, slides, videos, and more).
- Current AI usage habits and recurring pain points.
- Commonly used academic software and applications.
- Desired AI capabilities and workflow support.
- Voluntary interest in contributing anonymised assignment examples.

### Six-Step Data Collection Plan

1. Conduct the Student Academic Workflow Survey across all faculties.
2. Analyse responses by faculty and academic programme.
3. Identify recurring academic workflows and shared deliverables.
4. Collect voluntary, anonymised assignment examples separately (excluding student names, matric numbers, and any live examination materials).
5. Develop and validate the initial set of reusable AI skills.
6. Expand faculty-specific modules and support progressively.

---

## Development Roadmap

The phased roadmap below outlines SAGA's planned progression from initial research to public release:

| Phase | Milestone | Stage |
| --- | --- | --- |
| `01` | Research and Google Forms survey | Skipped for now (replaced by anonymized workflow analysis) |
| `02` | Universal academic knowledge base & shared templates | Initial pack drafted (`references/`, `templates/`) |
| `03` | Assignment analysis, onboarding, reporting & pre-flight QA (`P0`) | Initial pack drafted (`skills/`) |
| `04` | Individual, group slot, sync, presentation, video & research workflows (`P1`) | Initial pack drafted (`skills/`) |
| `05` | Core discipline and technical skills (`P2` packs) | Next / Deferred |
| `06` | Report and presentation production | Planned |
| `07` | MCP and external integrations | Planned |
| `08` | Multi-platform compatibility | Planned |
| `09` | Faculty expansion and community contributions | Planned |
| `10` | Testing, documentation, and public release | Planned |

---

## Academic Integrity and Responsible AI

SAGA is being designed around responsible academic assistance rather than shortcuts. Every planned workflow and skill is guided by the following core principles:

- **Prioritise lecturer instructions** — Lecturer-provided briefs, rubrics, and constraints always take precedence over generic defaults.
- **No fabricated content** — Never invent citations, research findings, data, or experimental results.
- **Clear separation of facts and suggestions** — Distinguish verified assignment requirements from AI recommendations.
- **End-to-end traceability** — Maintain clear traceability between technical implementation and written documentation.
- **Student ownership and review** — Encourage students to understand, critique, and verify all generated work.
- **Respect for group contributions** — Honour each group member's individual work and fair workload division.
- **Compliance with university policy** — Follow applicable institutional AI-use and academic integrity policies.
- **Explicit user consent** — Require student approval before taking consequential external actions or connecting external tools.

---

## Expected Outcomes and Core Philosophy

### Expected Outcomes

As SAGA matures through its planned phases, the project aims to deliver:

1. A reusable, open-source academic AI framework tailored to university coursework.
2. Structured academic references and specialised, reusable AI skills.
3. Practical workflows supporting both individual and group assignments.
4. Faculty-aware assistance grounded in verified discipline needs.
5. Optional MCP and external tool integrations for real academic deliverables.
6. An approachable experience accessible to non-technical and technical students alike.
7. A community-contributed ecosystem shaped collaboratively across faculties.

### Core Philosophy

> *Students should not need to become AI engineers to benefit from AI. They should be able to provide their assignment, explain what they need, and let an appropriately configured AI assistant guide and assist the work.*

---

## Contributing and License

### Contributing

SAGA has drafted its initial **`P0` + `P1` core skill pack** in [skills/](skills/) alongside shared [references/](references/), [templates/](templates/), and chat/app-first routers ([SAGA.md](SAGA.md)). Formal contribution guidelines and `P2` discipline packs will follow after testing the core workflow.

### License

License: To be selected before public release.
