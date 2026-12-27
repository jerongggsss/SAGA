---
name: saga-report-builder
description: Draft, structure, merge, or format Google Docs-ready A4 university reports, essays, milestones, or role-scoped group sections using configurable style defaults (all-12 pt Times New Roman, all-white tables, Harvard default citation, native auto-updating TOC, bottom-center page numbers), an auto-generated standard UMS/FKI cover page, exact brief/rubric section fidelity, anti-bloat guardrails, and strict group modes; opt-in only.
---

# SAGA Report Builder (`P0`)

## Purpose & Triggers

Load this skill when a student asks to draft, template, format, expand, or integrate an assignment report, technical specification, analytical essay, lab report, or individual group section.

## Required Inputs / Reads

- `outputs/state/project-state.yaml` *(only when present/confirmed; do not force-create)*
- `outputs/state/student-profile.yaml` *(for `document_style_defaults`; brief/template overrides)*
- `outputs/research/[COURSE]_[TASK]_source-ledger.md` *(if research exists)*
- `references/ums-fki-standards.md`
- `references/citation-styles.md`
- `templates/ums-fki-cover-page.md`
- `templates/ieee-paper-override.md` *(when brief specifies IEEE 2-column format)*
- `templates/group-member-slot.template.md` *(for group modes)*
- `templates/ai-use-declaration.template.md` *(opt-in or brief-mandated only)*

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Create/Update only the confirmed deliverable(s):**
  - `outputs/reports/[COURSE]_[TASK]_draft.md` *(Google Docs-ready clean structure; also generate `.docx` or clean copy-paste text only if requested and supported by the host)*
  - `outputs/templates/[COURSE]_cover-and-slots.md` *(only when the student asks for reusable cover & group-slot skeletons)*
- Do NOT auto-create video scripts, slides, ledgers, sync diffs, footnotes, or AI declarations.
- **No-filesystem fallback:** Emit labeled file blocks with exact target paths and never claim disk writes occurred.

## Workflow Steps

1. **Apply Style Defaults, Cover & Overrides:**
   - Read `document_style_defaults` from `outputs/state/student-profile.yaml` if present (configurable; brief/template always overrides): A4 (`21.0 x 29.7 cm`), `1 in` (`2.54 cm`) margins; **Times New Roman `12 pt` solid black (`#000000`) everywhere** including all headings/title lines/TOC/body/tables/captions/references (hierarchy via **Bold**, numbering, capitalization—never larger heading sizes unless the brief specifies); `1.5` line spacing and Justified body (compact `1.0–1.15` left-aligned only inside narrow table cells, code/JSON boxes, or path-heavy lines); **all-white tables** (`#FFFFFF` header and body, **Bold** black `12 pt` header text, thin `0.5 pt` `#000000` borders, zero grey shading/color fills/zebra striping, rows set to not split across pages, column widths sized so words/IDs/checkboxes never wrap mid-word); **Harvard** default citation style (one locked style per document; brief override wins); **native auto-updating Table of Contents** from real Heading 1–3 styles (`Insert → Page elements → Table of contents`, refreshed with **`↻`**; never a hardcoded static TOC table unless the brief specifically asks); **blank header** and **bottom-center native page number only** in the footer with **Different first page** enabled (Page 1 cover unnumbered); no em-dashes/decorative lines/colored banners; and footnotes off by default.
   - If `official_template_override` is set (e.g., `FORM 1` or IEEE 2-column via `templates/ieee-paper-override.md`), follow that official layout exactly.
   - Otherwise **auto-generate the standard UMS/FKI front page** from `templates/ums-fki-cover-page.md` (selecting the matching roster variant from the 5 options) with locked metadata from `project-state.yaml` (preventing wrong-course copy-paste bugs). Match cover labels to document language (`EN` vs. `BM`). When generating local `.docx` files, check `images/` locally for the official UMS header image and embed it centered (~40–50% width); if `images/` is missing/empty or editing in plain Google Docs/chat, insert `[UMS_OFFICIAL_LOGO_PLACEHOLDER]` with a 1-line manual insert reminder. Never invent untitled/missing roster or lecturer fields—keep clean bracketed placeholders.
   - **Existing draft update:** Inspect first and preserve real signed teammate rosters, embedded handwritten signatures, and real figures; only fix wrong-course headers, literal placeholders, and duplicate cover pages. Keep one live source of truth—never paste an older draft back over a cleaned doc.
2. **Execute the Active Workflow Mode:**
   - **Individual Mode (`mode.type: individual`):** Follow the student's confirmed status—**draft/working outline** (to review & edit) or **finalize ready-for-submission**—using the exact section structure listed in the brief/rubric (mirror it verbatim; do not invent alternative chapters when the brief already lists them), assembly order (native TOC if `>10p` or required), and single locked citation style.
   - **Group Member only (`workflow_mode: single_member`):** Use `templates/group-member-slot.template.md`. Draft **ONLY** the active member's assigned part inside their `<!-- SAGA_SLOT: MEMBER_X -->` block. Match teammates' style/terminology/numbering, leave locked/shared sections and teammates' slots untouched, and insert **`[TBD - waiting for <Member/Part> to complete]`** on unfinished parts. Include a ready-to-merge Contribution row and clean single-style References block.
   - **Group Leader (`workflow_mode: full_group_leader`):** Support two sub-modes: **(a) Draft** the course Table of Contents & deliverable split/skeleton, OR **(b) Finalize/merge** uploaded member drafts without fabricating missing work:
     - Strip teammate names and slot markers from section headings.
     - Fix font sprawl, hardware/product-name drift, `FR-xx` ID drift, and broken cross-references; unify tone, headings, numbering, and one citation style.
     - Reconcile Abstract/Executive Summary, Body, and Conclusion against `project-state.yaml`.
     - Rebuild TOC, sequential Figure/Table captions (Table above, Figure below), Individual Contribution Statement, and AI Use Declaration only if brief-mandated or opted in.
     - **Keep `[TBD - waiting for <Member/Part> to complete]` for missing member sections; never invent them.**
3. **Anti-Bloat, Fidelity & Data-Readiness Rules:**
   - **Zero unasked AI fluff or extra sections:** Never add unrequested sections (extra AI conclusion wrap-ups, unrequested reflections, executive summaries, AI declaration appendices, future-work essays, or extra side documents) that were neither listed in the brief/rubric nor requested by the user.
   - **No generic AI filler prose:** Ban padded openings, repetitive summary paragraphs, and generic buzzwords; tie every paragraph directly to the project's concrete facts, design choices, or brief criteria.
   - **No fabricated data + post-data tense flip:** Keep `[TBD - waiting for <data/Member X>]` cleanly for missing empirical/user-test data or unfinished teammate parts. Once real data is supplied, update planning/future tense ("will be evaluated", "are recruited") to past tense consistently across Abstract, Methodology, Results, and Conclusion.
   - **Methodology ↔ Instrument 1:1 tally:** Verify that the methods section matches the actual appendix/questionnaire/test protocol (exact item count, scale, task list, and scoring formula).
   - **Chained exact-ID verification:** When continuing an earlier assignment/proposal/SRS, copy exact schema/table/column names, requirement IDs, and NFR definitions verbatim from the upstream doc; flag upstream typos rather than silently renaming them.
   - **Citation hygiene:** Keep one locked style; verify cited technical standards and laws are current (note superseded standards or amended acts rather than citing them as current/unamended), strip AI rationale notes (`(Supports: ...)`) from References, and catch duplicate years or missing page/article ranges without inventing missing numbers.
4. **Append Local-First 3-Step Google Docs Export Checklist:** Clarify the editing target (Google Docs in place / `.docx` / `.md` copy-paste text). End the handoff notes—separate from report body so they are never accidentally submitted—with: `1. Import → File → Page setup → A4 (21.0 x 29.7 cm) & 1 in margins (or US Letter if IEEE override) → 2. Insert official logo locally if placeholder, blank header, native bottom-center page numbers with Different first page → 3. Click Refresh (↻) on native TOC, verify cover/links & Export PDF`.
5. **Update Sync State Only If Already In Use / Opted In:** Flag updated canonical facts for `outputs/state/tally-manifest.json` only when it exists or the student opts into cross-deliverable sync; never auto-create side manifests.

## Hard Stops & Academic Integrity

- **Never fabricate** interview transcripts, survey counts, user feedback, screenshots, benchmark timings, experimental outputs, teammates' sections, roster names, or citations—insert explicit `[STUDENT_INPUT_REQUIRED: ...]` or `[TBD - waiting for <Member/Part> to complete]` action items in a separate checklist/placeholder instead of leaving silent fake data.
- **Never overwrite or invent teammates' sections** in Single-Member Slot Mode, and never overwrite real signed rosters, handwritten signatures, or embedded real figures when updating an existing draft.
- **Never append blank presentation outlines** or internal AI verification notes inside report body text or References.
- Footnotes and AI Use Declarations are **opt-in or brief-mandated only**—do not force them when not required.
- **Live-doc & automation cleanup:** After automated edits/image insertions, verify `0` leftover `[ANCHOR_*]` tokens, `0` stray non-Times New Roman fonts (including table XML), `0` collapsed single-line code/JSON boxes, and embedded figure count matching captions/list; remind the user to clear temporary `tmp-img-*` Drive files if any were created.

## Next-Skill Handoff

- Multi-deliverable consistency check → `skills/saga-deliverable-sync/SKILL.md`
- Mandatory pre-submission audit → `skills/saga-rubric-preflight-qa/SKILL.md`
- Slide creation from completed report → `skills/saga-canva-deck-builder/SKILL.md`
