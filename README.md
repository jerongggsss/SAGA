# SAGA

**Structured Academic Guidance & Assignments** · Open Source · UMS-Focused · Multi-Platform · AI-Powered

*Making AI work smarter for UMS students.*\
*Your academic work. Your AI. One structured workflow.*

SAGA is an open-source, faculty-aware academic AI framework designed to help **Universiti Malaysia Sabah (UMS)** students complete academic work through structured AI skills, academic references, automated workflows, and optional external tool integrations.

> **Status:** Early Concept · Phase 01 (Research & Survey Planning — framework not yet released)
>
> **Notice:** Independent, student-led open-source initiative for Universiti Malaysia Sabah (UMS) students. SAGA is not officially affiliated with or endorsed by UMS unless formally approved later.

## Contents

- [Project Background](#project-background)
- [Vision and Mission](#vision-and-mission)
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

SAGA is being designed to bridge this gap with a ready-to-use, open-source framework that will help AI assistants analyse assignment requirements and coordinate the right academic references, reusable skills, structured workflows, and optional external tools.

---

## Vision and Mission

### Vision

To make effective AI-assisted academic work accessible to every Universiti Malaysia Sabah (UMS) student, regardless of faculty, technical background, or prior AI experience.

### Mission

- Simplify how students interact with AI for academic work.
- Provide structured academic knowledge and reusable AI skills.
- Support different faculties and their distinct academic deliverables.
- Automate repetitive academic workflows without removing student responsibility.
- Integrate AI with external tools for practical academic production.
- Encourage responsible, transparent, and effective AI usage.

---

## Planned Student Workflow

The 7-step flow below illustrates the **planned** end-to-end student journey once SAGA is built and released (not yet implemented during Phase 01):

1. **Install the repository** — Open a preferred AI environment and instruct it to set up SAGA using the official GitHub repository link (`https://github.com/jerongggsss/SAGA`).
2. **Upload assignment materials** — Place assignment briefs, rubrics, lecture notes, references, and supporting files into the local workspace.
3. **Automatic assignment analysis** — AI identifies the assignment type, faculty context, deliverables, assessment requirements, and technical dependencies.
4. **Select relevant capabilities** — AI loads the appropriate skills, references, and workflows.
5. **Connect external tools when needed** — AI identifies relevant MCP integrations and applications, then asks for the student's permission before connecting.
6. **Execute the assignment workflow** — AI assists with research, writing, programming, technical development, documentation, presentations, and other required work.
7. **Evaluate and prepare deliverables** — AI checks the work against the assignment instructions and rubric, then prepares outputs for student review.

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

- **Canva** — Presentation design, infographics, and visual materials.
- **PowerPoint / Slides** — Presentation creation and slide production.
- **GitHub** — Source code management, project collaboration, and version control.
- **Remotion** — Programmatic educational and presentation videos.
- **HyperFrames** — Automated video presentation workflows.
- **AutoCAD & other technical tools** — Technical drawing and engineering workflows where supported.

---

## Target AI Environments

SAGA's underlying academic knowledge, skill specifications, and workflow definitions are intended to remain platform-independent wherever possible, with platform-specific setup guides planned for major AI environments:

- **Claude** — Claude Skills and Model Context Protocol (MCP).
- **Google Antigravity** — Agent skills and development workflows.
- **ChatGPT** — Supported project instructions, uploaded files, and connected applications.
- **Gemini** — Compatible instructions and supported tool integrations.

---

## Planned Student Workspace Layout

Once SAGA is implemented, each student is expected to work inside a structured local workspace directory (this folder structure is **proposed** and is not yet present in this repository):

```text
workspace/
├── assignments/
├── rubrics/
├── lecture-materials/
├── references/
├── individual-projects/
├── group-projects/
├── source-code/
├── technical-files/
└── outputs/
    ├── reports/
    ├── presentations/
    ├── diagrams/
    ├── code/
    └── videos/
```

**Privacy by design:** Students always choose which materials to place in their local workspace. The planned workspace is designed to stay private by default, excluded from Git repository commits, and never automatically shared with other students.

---

## Research and Data Collection

Before locking in the repository structure or building skills, **Phase 01** focuses on gathering real-world student insights through the planned **UMS Student Academic Workflow Survey** (Google Forms) across UMS faculties.

> The Google Forms survey is currently in preparation. The official survey link will be published directly in this README once it goes live.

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

1. Conduct the UMS Student Academic Workflow Survey across faculties.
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
| `01` | Research and Google Forms survey | Current / Next Step |
| `02` | Universal academic knowledge base | Planned |
| `03` | Assignment analysis and rubric evaluation | Planned |
| `04` | Individual and group workflows | Planned |
| `05` | Software Engineering and technical skills *(initial technical pilot track)* | Planned |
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
- **Compliance with university policy** — Follow applicable Universiti Malaysia Sabah (UMS) AI-use and academic integrity policies.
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
7. A community-contributed ecosystem shaped collaboratively by UMS students across faculties.

### Core Philosophy

> *Students should not need to become AI engineers to benefit from AI. They should be able to provide their assignment, explain what they need, and let an appropriately configured AI assistant guide and assist the work.*

---

## Contributing and License

### Contributing

SAGA is currently in **Phase 01 (Research & Survey Planning)**. Formal contribution guidelines and repository templates will be published once Phase 01 survey findings establish the initial project structure and priority faculty tracks.

### License

License: To be selected before public release.
