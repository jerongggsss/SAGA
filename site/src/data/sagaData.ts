export interface PlatformGuide {
  id: 'claude' | 'codex' | 'antigravity'
  name: string
  tagline: string
  entrypoint: string
  adapterChain: string
  outputBehavior: string
  steps: {
    title: string
    detail: string
    snippet?: string
  }[]
  starterPrompt: string
}

export interface GateScenario {
  id: 'individual' | 'group-member' | 'group-leader' | 'audit-draft'
  label: string
  tag: string
  attachedFiles: string[]
  studentDrop: string
  sagaDetects: string[]
  gateMessage: string[]
  sampleReply: string
  routedSkill: string
  createdOutputs: string[]
  skippedSideFiles: string[]
}

export interface TutorialStep {
  num: string
  phase: string
  title: string
  summary: string
  action: string
  artifact: string
  note: string
  svgKind: 'load' | 'upload' | 'gate' | 'route' | 'handoff' | 'sync' | 'qa'
}

export interface SagaSkill {
  id: string
  priority: 'P0' | 'P1'
  title: string
  path: string
  trigger: string
  summary: string
  outputs: string[]
  reads: string[]
  guardrail: string
  iconKind:
    | 'profile'
    | 'analyzer'
    | 'report'
    | 'qa'
    | 'slides'
    | 'sync'
    | 'video'
    | 'research'
}

export interface OutputFolder {
  name: string
  createdWhen: string
  contains: string
  exampleFile: string
}

export interface QaCheckItem {
  code: string
  category: string
  title: string
  catches: string
  severity: 'BLOCKER' | 'POLISH'
}

export interface HandoffRow {
  deliverable: string
  primaryTool: string
  alternatives: string
  handoffOutput: string
  consentNote: string
  iconKind: 'doc' | 'slides' | 'video' | 'code'
}

export const REPO_URL = 'https://github.com/jerongggsss/SAGA'
export const CLONE_CMD = 'git clone https://github.com/jerongggsss/SAGA.git'

export const CORE_PILLARS = [
  {
    id: 'gate',
    code: '§0.1',
    title: 'Zero-Prompt Pause-and-Ask Gate',
    subtitle: 'Drop files first. Zero runaway generation.',
    description:
      'Upload a brief, rubric, or draft with zero instructions and SAGA pauses after a light read. It detects Solo vs. Group, draft state, deliverables, and brief conflicts—then asks one compact question before writing a single file.',
    proof: 'Protects real signed rosters & prevents wrong-deliverable bloat',
  },
  {
    id: 'optin',
    code: '§0.2',
    title: 'Strict Opt-In Discipline',
    subtitle: 'Only what you asked for—nothing extra.',
    description:
      'No unsolicited state manifests, video scripts, .srt captions, slide blueprints, footnotes, or AI declarations. Every side file is created strictly when confirmed by you or mandated by the lecturer brief.',
    proof: 'Clean outputs/ folder with zero noise artifacts',
  },
  {
    id: 'lazy',
    code: '§0.3',
    title: 'Targeted Lazy & Chunked Reading',
    subtitle: 'Never crashes your AI context window.',
    description:
      'Instead of dumping 10 PDFs and 8 skill files at once, SAGA reads only SAGA.md, optional defaults, the exact brief/rubric pages first, target draft chunks next, and the single matching skill.',
    proof: 'Low-token sessions across Claude, Codex & Antigravity',
  },
] as const

export const PLATFORMS: PlatformGuide[] = [
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    tagline: 'Native workspace + skill routing in chat',
    entrypoint: 'SAGA.md + skills/',
    adapterChain: 'AGENTS.md -> SAGA.md -> skills/<task>/SKILL.md',
    outputBehavior: 'Writes confirmed deliverables directly to outputs/ (or workspace/outputs/).',
    steps: [
      {
        title: 'Clone or open the SAGA folder as your workspace',
        detail: 'Antigravity automatically discovers AGENTS.md and routes academic tasks through SAGA.md.',
        snippet: 'git clone https://github.com/jerongggsss/SAGA.git',
      },
      {
        title: 'Attach your brief, rubric, or draft in chat',
        detail: 'Use @file mentions or drop PDFs/DOCX files directly—no custom slash commands required.',
        snippet: '@Assignment_Brief.pdf @Marking_Rubric.pdf',
      },
      {
        title: 'Answer the 2-line Pause-and-Ask Gate',
        detail: 'Confirm draft vs. final, report only vs. slides/video, and your role in group work.',
        snippet: 'Individual, working draft first, report only -> Google Docs markdown.',
      },
    ],
    starterPrompt:
      'Attach @Brief.pdf and @Rubric.pdf with no extra prompt—SAGA triggers the Section 0 Pause-and-Ask Gate automatically.',
  },
  {
    id: 'claude',
    name: 'Claude App',
    tagline: 'Chat/Project-first with zero terminal setup',
    entrypoint: 'CLAUDE.md -> SAGA.md',
    adapterChain: 'CLAUDE.md -> SAGA.md -> skills/<task>/SKILL.md',
    outputBehavior:
      'Outputs downloadable artifacts or clearly labeled outputs/... blocks if filesystem writes are unavailable.',
    steps: [
      {
        title: 'Create a Claude Project or open the repo in Claude Code',
        detail: 'Add SAGA.md, CLAUDE.md, and the relevant skills/ folder into Project Knowledge—or open the cloned repo.',
        snippet: 'Project Knowledge: CLAUDE.md, SAGA.md, references/, templates/',
      },
      {
        title: 'Upload your assignment PDF or draft in chat',
        detail: 'Drop the brief and rubric straight into the prompt box. Claude reads only the key pages first.',
        snippet: '[Uploaded: Coursework_Brief.pdf, Group_Draft_v1.docx]',
      },
      {
        title: 'Confirm scope & consent for optional connectors',
        detail: 'Reply to the gate. SAGA defaults to Google Docs/Slides and asks explicit approval before any Canva MCP call.',
        snippet: 'Group member — Section 3 Methodology only. Leave teammates untouched.',
      },
    ],
    starterPrompt:
      'Follow CLAUDE.md and SAGA.md. I uploaded our brief and rubric—run the Pause-and-Ask Gate before generating anything.',
  },
  {
    id: 'codex',
    name: 'OpenAI Codex',
    tagline: 'Direct adapter routing + gitignored outputs/',
    entrypoint: 'AGENTS.md -> SAGA.md',
    adapterChain: 'AGENTS.md -> SAGA.md -> skills/<task>/SKILL.md',
    outputBehavior: 'Auto-creates only the required outputs/ subfolders at root while .gitignore shields student files.',
    steps: [
      {
        title: 'Open the SAGA repository in Codex',
        detail: 'Codex reads AGENTS.md at session startup and enforces the Pause-and-Ask Gate and privacy rules.',
        snippet: 'git clone https://github.com/jerongggsss/SAGA.git && cd SAGA',
      },
      {
        title: 'Drop coursework into workspace/ or attach in chat',
        detail: 'Both workspace/ and outputs/ are gitignored by default so private coursework never leaks to Git.',
        snippet: 'workspace/assignments/lab02-brief.pdf',
      },
      {
        title: 'Confirm deliverables & run Pre-Flight QA',
        detail: 'After drafting your confirmed deliverable, request a rubric pre-flight check before exporting A4 PDF.',
        snippet: 'Run pre-flight QA against the brief and rubric before I export to PDF.',
      },
    ],
    starterPrompt:
      'Using AGENTS.md and SAGA.md, inspect workspace/assignments/brief.pdf and pause with the Section 0 Gate questions.',
  },
]

export const GATE_SCENARIOS: GateScenario[] = [
  {
    id: 'individual',
    label: 'Solo Fresh Brief',
    tag: 'Individual · New',
    attachedFiles: ['CS204_Assignment1_Brief.pdf', 'Rubric_A1.pdf'],
    studentDrop: '(Uploads 2 files with no message)',
    sagaDetects: [
      'Mode: Individual assignment (fresh start)',
      'Deliverables listed in brief: Written Report + optional 5-min pitch deck',
      'Override check: Standard A4 report (auto cover page ready)',
    ],
    gateMessage: [
      '1. Draft / working outline (to review & edit) or finalize ready-for-submission?',
      '2. Report only, or slides/presentation too?',
      '3. Target output: edit Google Doc in place, .docx, or clean .md / copy-paste text?',
    ],
    sampleReply: 'Working draft first, report only, clean .md ready for Google Docs.',
    routedSkill: 'skills/saga-report-builder/SKILL.md',
    createdOutputs: ['outputs/reports/CS204_A1_draft.md'],
    skippedSideFiles: [
      'outputs/presentations/* (not requested)',
      'outputs/state/tally-manifest.json (single deliverable)',
      'AI Use Declaration (not brief-mandated)',
    ],
  },
  {
    id: 'group-member',
    label: 'Group Member Slot',
    tag: 'Group · Single Slot',
    attachedFiles: ['SE301_Group_Project.pdf', 'Team_Draft_Shared.docx'],
    studentDrop: '"do my part pls"',
    sagaDetects: [
      'Mode: Group project with existing shared draft attached',
      'Preservation alert: Real teammate roster & Section 1-2 already written',
      'Needs role + exact assigned section before touching any text',
    ],
    gateMessage: [
      '1. Report first? (Brief also mentions a 3-min demo video—confirm what to build now.)',
      '2. Your role: Group Leader (TOC split or merge) or Group Member only?',
      '3. If Group Member: Which section is yours? Teammates’ sections stay locked and unfinished parts get [TBD - waiting for <Member/Part> to complete].',
    ],
    sampleReply: 'Group member only — Section 4 System Architecture & ERD only. Report only for now.',
    routedSkill: 'skills/saga-report-builder/SKILL.md (Single-Member Slot Mode)',
    createdOutputs: ['outputs/reports/SE301_slot-sec4_draft.md'],
    skippedSideFiles: [
      'Teammates’ Sections 1-3 & signed roster (locked untouched)',
      'outputs/videos/* (deferred until confirmed)',
      'outputs/submissions/*_sync-diff.md (opt-in only)',
    ],
  },
  {
    id: 'group-leader',
    label: 'Group Leader Merge',
    tag: 'Group · Integration',
    attachedFiles: ['HCI_Brief.pdf', 'MemberA.docx', 'MemberB.docx', 'MemberC_missing.txt'],
    studentDrop: '"merge everyone’s drafts and check consistency"',
    sagaDetects: [
      'Mode: Group Leader Integration across 3 uploaded files (Member C incomplete)',
      'Drift detected: 2 different system names & mixed APA/IEEE citations',
      'Rule check: Never fabricate Member C’s missing usability results',
    ],
    gateMessage: [
      '1. Confirm Leader Integration: harmonize fonts, headings, terminology, and single APA 7th style while keeping [TBD - waiting for Member C to complete] on missing usability tests?',
      '2. Also run opt-in Pre-Flight QA + Cross-Deliverable Sync check after merging?',
    ],
    sampleReply: 'Yes, merge and harmonize, keep the TBD tag for Member C, and run Pre-Flight QA.',
    routedSkill: 'skills/saga-report-builder/SKILL.md -> skills/saga-rubric-preflight-qa/SKILL.md',
    createdOutputs: [
      'outputs/reports/HCI_Final_merged.md',
      'outputs/submissions/HCI_Final_preflight-qa.md',
    ],
    skippedSideFiles: [
      'Fabricated usability test numbers (strictly blocked)',
      'outputs/presentations/* (not requested)',
    ],
  },
  {
    id: 'audit-draft',
    label: 'Audit Existing Draft',
    tag: 'Pre-Submission QA',
    attachedFiles: ['Final_Report_v3.docx', 'Assignment_Rubric.pdf'],
    studentDrop: '(Uploads draft + rubric before submission)',
    sagaDetects: [
      'Existing draft attached alongside formal marking rubric',
      'Default safe action: Audit first without overwriting signed rosters or figures',
      'Scans QA-01..QA-18 traps (cover code mismatch, A4 setup, [TBD] leaks, PDF cap)',
    ],
    gateMessage: [
      '1. Audit & check first (default — preserves your real rosters, signatures, and figures) or finalize directly after reviewing findings?',
      '2. Flag any conflicting brief rules or missing evidence as BLOCKER items before PDF export?',
    ],
    sampleReply: 'Audit first against the rubric and give me a blocker checklist.',
    routedSkill: 'skills/saga-rubric-preflight-qa/SKILL.md',
    createdOutputs: ['outputs/submissions/FINAL_preflight-qa.md'],
    skippedSideFiles: [
      'Overwriting Final_Report_v3.docx (preserved untouched)',
      'Invented grades or rubric weights (strictly blocked)',
    ],
  },
]

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    num: '01',
    phase: 'Setup',
    title: 'Load SAGA in your AI app',
    summary:
      'Open Claude app, Codex, or Google Antigravity with the SAGA repository. Thin adapters (CLAUDE.md and AGENTS.md) automatically point your AI to SAGA.md.',
    action: 'Clone github.com/jerongggsss/SAGA or load SAGA.md + skills/ into your project.',
    artifact: 'SAGA.md + AGENTS.md / CLAUDE.md',
    note: 'No IDE terminal required—built chat/app-first for every faculty.',
    svgKind: 'load',
  },
  {
    num: '02',
    phase: 'Input',
    title: 'Upload brief, rubric, or draft',
    summary:
      'Drop your lecturer brief, marking rubric, template, or work-in-progress draft directly into chat (or place them inside local workspace/).',
    action: 'Attach files with @file or upload—no custom slash commands to memorize.',
    artifact: 'Brief.pdf · Rubric.pdf · Draft.docx',
    note: 'Targeted lazy reading inspects only key brief/rubric pages first.',
    svgKind: 'upload',
  },
  {
    num: '03',
    phase: 'Gate',
    title: 'Confirm scope at the Pause-and-Ask Gate',
    summary:
      'SAGA stops before writing anything. It flags Solo vs. Group, brief conflicts (dual codes or mismatched deadlines), and missing rubrics ([UNVERIFIED]), then asks one short message.',
    action: 'Answer draft vs. final, which deliverables now, and your group role.',
    artifact: '1 compact reply unlocks confirmed execution',
    note: 'Never auto-creates unwanted scripts, manifests, or footnotes.',
    svgKind: 'gate',
  },
  {
    num: '04',
    phase: 'Route',
    title: 'Single-skill execution & smart defaults',
    summary:
      'SAGA loads only the matching skill from skills/, pulls shared references/ and templates/ on demand, and auto-builds a clean monochrome cover page unless a lecturer template overrides it.',
    action: 'Generate your confirmed report, group slot, research ledger, or slide outline.',
    artifact: 'outputs/reports/<COURSE>_<TASK>_draft.md',
    note: 'Lecturer brief & official forms (e.g. IEEE 2-column) always override defaults.',
    svgKind: 'route',
  },
  {
    num: '05',
    phase: 'Handoff',
    title: 'Polish locally with low-token handoffs',
    summary:
      'Export clean structures straight into Google Docs (A4 21.0 x 29.7 cm), Google Slides by default (Canva only with explicit consent), or CapCut/OBS for self-recorded demos.',
    action: 'Check File -> Page setup -> A4 in Google Docs before exporting your final PDF.',
    artifact: 'Google Docs · Google Slides · CapCut / OBS',
    note: 'Keeps AI token cost low and student ownership 100% intact.',
    svgKind: 'handoff',
  },
  {
    num: '06',
    phase: 'Sync',
    title: 'Keep multi-deliverables aligned (Opt-in)',
    summary:
      'When your project spans Report, Slides, Code, and Video, opt into Cross-Deliverable Sync so titles, FR-IDs, metrics, roster names, and URLs stay locked to one Single Source of Truth.',
    action: 'Ask SAGA to check tally consistency across your finished artifacts.',
    artifact: 'outputs/state/tally-manifest.json + _sync-diff.md',
    note: 'Teammate [TBD] markers stay flagged as pending—never silently faked.',
    svgKind: 'sync',
  },
  {
    num: '07',
    phase: 'Verify',
    title: 'Run Pre-Flight QA before submission',
    summary:
      'Run the 2-pass rubric and QA-01..QA-18 anti-trap audit to catch wrong-course covers, placeholder leaks, mixed citation styles, PDF size caps, and broken demo links before uploading.',
    action: 'Fix every BLOCKER until verdict reads READY_FOR_EXPORT.',
    artifact: 'outputs/submissions/<COURSE>_<TASK>_preflight-qa.md',
    note: 'Zero fabricated citations, survey counts, or guaranteed grades.',
    svgKind: 'qa',
  },
]

export const SAGA_SKILLS: SagaSkill[] = [
  {
    id: 'saga-onboarding-profile',
    priority: 'P0',
    title: 'Onboarding & Preferences',
    path: 'skills/saga-onboarding-profile/SKILL.md',
    trigger: 'First-time setup, preference update, or first confirmed slide request',
    summary:
      'Skip-safe 3-tier preference intake for identity placeholders, institution/faculty, A4 document defaults, and slide preferences. Say "default" or "skip" anytime.',
    outputs: ['outputs/state/student-profile.yaml', 'outputs/state/canva-preferences.yaml'],
    reads: ['templates/student-profile.template.yaml', 'templates/canva-preferences.template.yaml'],
    guardrail: 'Never stores passwords, API keys, phone numbers, or handwritten signatures.',
    iconKind: 'profile',
  },
  {
    id: 'saga-assignment-analyzer',
    priority: 'P0',
    title: 'Assignment Analyzer',
    path: 'skills/saga-assignment-analyzer/SKILL.md',
    trigger: 'After Gate confirmation on a new brief, rubric, template, or chained continuation',
    summary:
      'Reads briefs and rubrics in targeted chunks to separate Verified Requirements from AI Recommendations, detect hard gates, flag brief conflicts, and map group slots.',
    outputs: [
      'outputs/state/project-state.yaml (opt-in)',
      'outputs/submissions/[TASK]_brief-breakdown.md',
    ],
    reads: ['references/ums-fki-standards.md', 'references/rubric-anti-traps.md'],
    guardrail: 'Missing rubric? Tags weights [UNVERIFIED]—zero invented marking weights.',
    iconKind: 'analyzer',
  },
  {
    id: 'saga-report-builder',
    priority: 'P0',
    title: 'Report & Slot Builder',
    path: 'skills/saga-report-builder/SKILL.md',
    trigger: 'Drafting, structuring, formatting, or merging individual reports or group sections',
    summary:
      'Builds Google Docs-ready A4 drafts with auto monochrome cover pages, strict Single-Member Slot protection, and Group Leader harmonization across merged drafts.',
    outputs: [
      'outputs/reports/[COURSE]_[TASK]_draft.md',
      'outputs/templates/[COURSE]_cover-and-slots.md',
    ],
    reads: ['templates/ums-fki-cover-page.md', 'templates/ieee-paper-override.md'],
    guardrail:
      'Marks unfinished teammate parts [TBD - waiting for <Member/Part> to complete]—never fabricates them.',
    iconKind: 'report',
  },
  {
    id: 'saga-rubric-preflight-qa',
    priority: 'P0',
    title: 'Rubric & Pre-Flight QA',
    path: 'skills/saga-rubric-preflight-qa/SKILL.md',
    trigger: 'Before final PDF/ZIP submission or after merging group member sections',
    summary:
      'Two-pass audit combining rubric evidence sufficiency (RB-01..11) with an 18-point empirical anti-trap scan (QA-01..18) and final export checklist.',
    outputs: ['outputs/submissions/[COURSE]_[TASK]_preflight-qa.md'],
    reads: ['references/rubric-anti-traps.md', 'references/citation-styles.md'],
    guardrail: 'Flags missing evidence as BLOCKER instead of silently inventing data.',
    iconKind: 'qa',
  },
  {
    id: 'saga-canva-deck-builder',
    priority: 'P1',
    title: 'Presentation Deck Builder',
    path: 'skills/saga-canva-deck-builder/SKILL.md',
    trigger: 'Explicitly confirmed slide deck, pitch deck, or speaker notes request',
    summary:
      'Builds visual-first slide outlines synced to report facts, auto-even group presenter splits, backup demo screenshot slots, and timed Q&A speaker notes.',
    outputs: [
      'outputs/presentations/[COURSE]_[TASK]_canva-blueprint.md',
      'outputs/presentations/[COURSE]_[TASK]_speaker-notes.md',
    ],
    reads: ['outputs/state/canva-preferences.yaml', 'outputs/reports/*_draft.md'],
    guardrail: 'Google Slides default; Canva MCP connects only with explicit student approval.',
    iconKind: 'slides',
  },
  {
    id: 'saga-deliverable-sync',
    priority: 'P1',
    title: 'Cross-Deliverable Sync',
    path: 'skills/saga-deliverable-sync/SKILL.md',
    trigger: 'Strictly opt-in reconciliation across Report, Slides, Code, and Video',
    summary:
      'Audits 10 canonical Single-Source-of-Truth data points (names, FR-IDs, metrics, architecture, pricing, roster, URLs) and emits exact section/slide patch diffs.',
    outputs: ['outputs/state/tally-manifest.json', 'outputs/submissions/[TASK]_sync-diff.md'],
    reads: ['templates/tally-manifest.template.json', 'outputs/state/project-state.yaml'],
    guardrail: 'Never arbitrarily picks between conflicting metrics—asks the student to confirm.',
    iconKind: 'sync',
  },
  {
    id: 'saga-video-demo-planner',
    priority: 'P1',
    title: 'Video Demo Planner',
    path: 'skills/saga-video-demo-planner/SKILL.md',
    trigger: 'Brief-mandated or opted-in demo, walkthrough, or pitch video planning',
    summary:
      'Locks the exact brief duration cap (~130-145 words/min narration), creates timestamped shot lists, valid .srt subtitles, and CapCut/OBS/open-source editing guides.',
    outputs: [
      'outputs/videos/[COURSE]_[TASK]_script-and-shotlist.md',
      'outputs/videos/[COURSE]_[TASK]_captions.srt',
    ],
    reads: ['outputs/state/project-state.yaml', 'references/platform-app-guide.md'],
    guardrail: 'Students record their own authentic screen and voice—zero fake demos.',
    iconKind: 'video',
  },
  {
    id: 'saga-research-synthesizer',
    priority: 'P1',
    title: 'Research Synthesizer',
    path: 'skills/saga-research-synthesizer/SKILL.md',
    trigger: 'Confirmed literature search, source verification, or citation cleanup',
    summary:
      'Verifies peer-reviewed sources with clickable DOIs/URLs, recency/venue rules, single-style EN/BM bibliographies (APA 7th, IEEE, Harvard, BM), and thematic matrices.',
    outputs: [
      'outputs/research/[COURSE]_[TASK]_source-ledger.md',
      'outputs/research/[COURSE]_[TASK]_synthesis-matrix.md',
    ],
    reads: ['references/citation-styles.md', 'references/rubric-anti-traps.md'],
    guardrail: 'Zero fabrication: offline hosts fall back to exact Google Scholar search queries.',
    iconKind: 'research',
  },
]

export const OUTPUT_FOLDERS: OutputFolder[] = [
  {
    name: 'state/',
    createdWhen: 'Only on setup, chained projects, or opt-in sync',
    contains: 'Student profile defaults, slide preferences, project-state.yaml, tally-manifest.json',
    exampleFile: 'outputs/state/project-state.yaml',
  },
  {
    name: 'research/',
    createdWhen: 'When literature verification or synthesis is requested',
    contains: 'Verified source ledgers, DOI/access-date tables, single-style bibliographies',
    exampleFile: 'outputs/research/CS301_A2_source-ledger.md',
  },
  {
    name: 'reports/',
    createdWhen: 'When drafting, structuring, or merging written coursework',
    contains: 'Google Docs-ready A4 Markdown drafts, .docx exports, role-scoped slots',
    exampleFile: 'outputs/reports/CS301_A2_draft.md',
  },
  {
    name: 'presentations/',
    createdWhen: 'Only after confirming slides or pitch deck deliverables',
    contains: 'Slide-by-slide outlines (Google Slides / Canva / PPTX), timed speaker notes',
    exampleFile: 'outputs/presentations/CS301_A2_speaker-notes.md',
  },
  {
    name: 'diagrams/',
    createdWhen: 'When system architecture, ERD, DFD, or UML diagrams are needed',
    contains: 'Mermaid, PlantUML, and draw.io diagram specifications',
    exampleFile: 'outputs/diagrams/system-erd.mmd',
  },
  {
    name: 'code/',
    createdWhen: 'Strictly when the lecturer brief mandates executable code or SQL',
    contains: 'Source modules, database.sql, custom branding & defense notes',
    exampleFile: 'outputs/code/database.sql',
  },
  {
    name: 'videos/',
    createdWhen: 'Only when brief mandates or you opt into demo video planning',
    contains: 'Timestamped scripts, shot lists, .srt captions, CapCut/OBS guides',
    exampleFile: 'outputs/videos/CS301_demo_script-and-shotlist.md',
  },
  {
    name: 'templates/',
    createdWhen: 'When generating reusable cover sheets or team slot skeletons',
    contains: 'Locked cover metadata and group-member slot templates',
    exampleFile: 'outputs/templates/CS301_cover-and-slots.md',
  },
  {
    name: 'submissions/',
    createdWhen: 'When running brief breakdowns, sync diffs, or Pre-Flight QA',
    contains: 'Pre-flight QA verdict reports, brief breakdowns, ZIP staging checklists',
    exampleFile: 'outputs/submissions/CS301_A2_preflight-qa.md',
  },
]

export const HANDOFF_MATRIX: HandoffRow[] = [
  {
    deliverable: 'Written Reports & Essays',
    primaryTool: 'Google Docs (A4 PDF)',
    alternatives: '.docx or clean copy-paste .md',
    handoffOutput:
      'Auto monochrome cover page + structured headings + 3-step A4 (21.0 x 29.7 cm) export checklist.',
    consentNote: 'Local-first — zero cloud write without permission',
    iconKind: 'doc',
  },
  {
    deliverable: 'Presentations & Pitch Decks',
    primaryTool: 'Google Slides (Default)',
    alternatives: 'Canva (optional) · PowerPoint (.pptx)',
    handoffOutput:
      'Visual-first slide outline, backup demo slots, auto-even presenter splits & timed Q&A cues.',
    consentNote: 'Canva MCP requires explicit student approval first',
    iconKind: 'slides',
  },
  {
    deliverable: 'Demo & Pitch Videos',
    primaryTool: 'CapCut / OBS / DaVinci',
    alternatives: 'Shotcut · Kdenlive (open-source)',
    handoffOutput:
      'Exact-duration script (~135 wpm), shot list, optional .srt captions & local track checklist.',
    consentNote: 'Authentic student voice & live screen capture only',
    iconKind: 'video',
  },
  {
    deliverable: 'Code & Technical Artifacts',
    primaryTool: 'Local Runtime / GitHub',
    alternatives: 'Brief-mandated SQL / CAD specs',
    handoffOutput:
      'Generated strictly when required, paired with Viva/Q&A traceability notes.',
    consentNote: 'Private student work shielded via .gitignore',
    iconKind: 'code',
  },
]

export const QA_CHECKLIST: QaCheckItem[] = [
  {
    code: 'QA-01',
    category: 'Metadata Lock',
    title: 'Cover, filename & course code match',
    catches: 'Copy-pasted wrong course codes, stale semester dates, or misspelled roster names.',
    severity: 'BLOCKER',
  },
  {
    code: 'QA-02',
    category: 'Hygiene Scan',
    title: 'Zero leftover placeholder or AI tag leaks',
    catches: 'Bare [TBD], [Insert Figure], [verify exact page], or stray rationale notes in References.',
    severity: 'BLOCKER',
  },
  {
    code: 'QA-08',
    category: 'Group Merge',
    title: 'Unified terminology, IDs & single font',
    catches: 'Product-name drift, mismatched FR-xx IDs, teammate names in headings, or 7-font sprawl.',
    severity: 'BLOCKER',
  },
  {
    code: 'QA-10',
    category: 'Citations',
    title: 'Single citation style & 1:1 reference parity',
    catches: 'Mixed APA/IEEE entries, uncited bibliography padding, or unsorted reference lists.',
    severity: 'BLOCKER',
  },
  {
    code: 'QA-11',
    category: 'Export Spec',
    title: 'A4 (21.0 x 29.7 cm) & PDF size cap check',
    catches: 'US Letter accidental export in Google Docs or oversized PDFs breaking the <= 10 MB cap.',
    severity: 'POLISH',
  },
  {
    code: 'QA-15',
    category: 'Preservation',
    title: 'Real signed rosters & teammate [TBD] intact',
    catches: 'Overwritten handwritten signatures, lost figures, or silently fabricated teammate sections.',
    severity: 'BLOCKER',
  },
]

export interface CatalogTrapItem {
  code: string
  group: 'QA' | 'RB'
  severity: 'BLOCKER' | 'POLISH'
  title: string
  rule: string
}

export const FULL_QA_RUBRIC_CATALOG: CatalogTrapItem[] = [
  {
    code: 'QA-01',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Wrong-Course / Stale Copy-Paste Cover',
    rule: 'Cover code, semester, title, filename, and roster spellings must match the active brief verbatim.',
  },
  {
    code: 'QA-02',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Unfilled Literal Placeholders',
    rule: 'Zero bare [TBD], COURSE CODE, [X], or Lorem ipsum left in body prose (explicit teammate TBD tags allowed per QA-16).',
  },
  {
    code: 'QA-03',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Leftover AI Drafting Notes',
    rule: 'Strip [verify exact page], Screenshot location:, or internal prompt notes from prose and captions.',
  },
  {
    code: 'QA-04',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Uninserted Chart / Figure Placeholders',
    rule: 'Every referenced figure or table must actually exist in the document—no [Insert Figure here].',
  },
  {
    code: 'QA-05',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Stray Presentation Outline in Report',
    rule: 'Remove any blank slide outline or presenter coaching notes accidentally appended to the report PDF.',
  },
  {
    code: 'QA-06',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'AI Rationale Notes Inside References',
    rule: 'References must never contain parenthetical commentary like (Supports: ...) or (Relevance: ...).',
  },
  {
    code: 'QA-07',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Teammate Names Stuck in Headings',
    rule: 'Keep member attribution strictly in the Cover Roster & Contribution Statement, never in section headings.',
  },
  {
    code: 'QA-08',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Entity, Metric & FR-ID Drift',
    rule: 'Product names, hardware lists, metrics, and FR-01 ID formats must stay consistent across all sections.',
  },
  {
    code: 'QA-09',
    group: 'QA',
    severity: 'POLISH',
    title: 'Numbering, Caption, TOC & Font Sprawl',
    rule: 'No duplicate table/figure numbers, out-of-order captions, missing TOC entries, or multi-font group paste drift.',
  },
  {
    code: 'QA-10',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Mixed Citation Styles or Duplicates',
    rule: 'Stick to one single citation style (APA 7th, IEEE, Harvard, or BM) with sorted, deduplicated entries.',
  },
  {
    code: 'QA-11',
    group: 'QA',
    severity: 'POLISH',
    title: 'US Letter vs. A4 Export Mismatch',
    rule: 'Verify Google Docs Page Setup is A4 (21.0 x 29.7 cm), or US Letter only under IEEE 2-column override.',
  },
  {
    code: 'QA-12',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Missing Mandated Appendices / Sloppy Filenames',
    rule: 'Include brief-mandated declarations/logs and strip browser (1)/(2) suffixes or duplicate PDFs.',
  },
  {
    code: 'QA-13',
    group: 'QA',
    severity: 'POLISH',
    title: 'Document Style Default Drift',
    rule: 'Clean monochrome tables (#E5E7EB header, 0.5pt borders), suppressed Page 1 footer, zero decorative banners unless brief overrides.',
  },
  {
    code: 'QA-14',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Unresolved Conflicting Brief Rules',
    rule: 'Flag dual course codes, conflicting deadlines, or mismatched video durations and confirm which wins.',
  },
  {
    code: 'QA-15',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Existing-Draft Real Content Overwritten',
    rule: 'Never overwrite real signed teammate rosters, handwritten signatures, or authentic embedded figures.',
  },
  {
    code: 'QA-16',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Fabricated or Silently Missing Teammate Parts',
    rule: 'Mark unfinished slots [TBD - waiting for <Member/Part> to complete]—never invent or silently drop them.',
  },
  {
    code: 'QA-17',
    group: 'QA',
    severity: 'POLISH',
    title: 'Unrequested Side Files or Forced Appendices',
    rule: 'Respect strict opt-in: never bundle unsolicited scripts, captions, manifests, footnotes, or declarations.',
  },
  {
    code: 'QA-18',
    group: 'QA',
    severity: 'BLOCKER',
    title: 'Submission Channel & Packaging Mismatch',
    rule: 'Verify LMS upload, Teams hashtags, exact ZIP folder tree, Drive permissions, hardcopy, and <= 10 MB cap.',
  },
  {
    code: 'RB-01',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Plans Presented as Execution Evidence',
    rule: 'Empirical tasks (interviews, Javelin tests, live GTM, usability tests) require real evidence—plans-only scores Poor.',
  },
  {
    code: 'RB-02',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Fabricated Data, Interviews or Citations',
    rule: 'Zero invented quotes, tester counts, survey metrics, screenshots, DOIs, or benchmark runs.',
  },
  {
    code: 'RB-03',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Top-Down Vanity Market Sizing',
    rule: 'TAM/SAM/SOM must use sourced bottom-up math (customers x validated price), never blanket percentages.',
  },
  {
    code: 'RB-04',
    group: 'RB',
    severity: 'POLISH',
    title: 'Summary-by-Paper Instead of Synthesis',
    rule: 'Literature reviews must compare, analyze trade-offs, synthesize themes, and argue—not summarize sequentially.',
  },
  {
    code: 'RB-05',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Missing / Non-Digital Weighted Diagrams',
    rule: 'Provide crisp digital UML/DFD/ERD/Architecture/UI mockups (Mermaid, draw.io, Figma) when double-weighted.',
  },
  {
    code: 'RB-06',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Recency / Venue Rules & Unconfirmed Claims',
    rule: 'Enforce <= 5-10 yr peer-reviewed venues, ban Wikipedia/blogs, and tag unconfirmed claims [UNVERIFIED].',
  },
  {
    code: 'RB-07',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Hard Length, Word-Cap & Size Gates',
    rule: 'Check strict page minimums/maximums, Abstract/Exec Summary word caps, and <= 10 MB PDF limits.',
  },
  {
    code: 'RB-08',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Broken Links & Missing Backup Demo Screens',
    rule: 'Verify live prototype, YouTube, GitHub, and Drive links work publicly and attach backup pitch screenshots.',
  },
  {
    code: 'RB-09',
    group: 'RB',
    severity: 'BLOCKER',
    title: 'Methodology <-> Gantt or Module Overlap',
    rule: 'Align schedule milestones to your declared SDLC and ensure group members own distinct, non-overlapping modules.',
  },
  {
    code: 'RB-10',
    group: 'RB',
    severity: 'POLISH',
    title: 'Fragmented Group Voice or Weak Viva Defense',
    rule: 'Harmonize tone/terms in Leader Integration and prepare Q&A defense notes for technical/AI-assisted work.',
  },
  {
    code: 'RB-11',
    group: 'RB',
    severity: 'POLISH',
    title: 'Missing Rubric Handling',
    rule: 'When no rubric is supplied, mark brief-inferred checklists [UNVERIFIED] with zero invented mark weights.',
  },
]
