---
name: saga-assignment-analyzer
description: Parse uploaded briefs (including single-PDF briefs that bundle the task, report outline, and rubric), rubrics, templates, or drafts in targeted chunks after the Pause-and-Ask Gate is confirmed, extracting deliverables, exact required section structure, formatting defaults/overrides, rubric hard gates, conflicting brief rules, and group boundaries into opt-in state files.
---

# SAGA Assignment Analyzer (`P0`)

## Purpose & Triggers

Load this skill only after the student confirms a task through the `SAGA.md` Section 0 Gate (or explicitly asks to analyze/start a brief). On a zero-prompt file upload, wait for the Gate reply before writing any files or state artifacts.

## Required Inputs / Reads

- Student-uploaded assignment materials (brief, rubric, template, prior draft)
- `outputs/state/student-profile.yaml` *(if present; missing profile is not a blocker—do not launch a full onboarding questionnaire on a file drop)*
- Existing files in `outputs/state/` *(only when chained continuation is confirmed)*
- `references/ums-fki-standards.md`
- `references/rubric-anti-traps.md`
- `templates/project-state.template.yaml`
- `templates/tally-manifest.template.json`
- `templates/ieee-paper-override.md` *(when brief specifies IEEE 2-column format)*
- **Reading discipline:** Read the brief/rubric pages first, then any attached draft in targeted chunks—never scan entire folders or dump a pile of PDFs at once.

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Only after Gate confirmation / explicit request (minimal opt-in default):**
  1. `outputs/state/project-state.yaml` *(only when multi-step/chained work or the student opts in)*
  2. `outputs/submissions/[TASK]_brief-breakdown.md` *(only when the student wants a breakdown or the brief is complex)*
  3. `outputs/state/tally-manifest.json` *(only when multi-deliverable sync/chaining is opted in)*
- On zero-prompt uploads, **pause with the Section 0 Gate questions before writing `project-state.yaml`, `tally-manifest.json`, or `_brief-breakdown.md`**.
- Do NOT auto-create video scripts, slide blueprints, research ledgers, footnotes, or AI declarations.
- **No-filesystem fallback:** Output clearly labeled file blocks with exact target paths and never claim files were written to disk.

## Workflow Steps

1. **Confirm Scope & Read in Chunks:** Apply the `SAGA.md` Section 0 Gate; after the reply, read only the relevant brief/rubric pages first, then the attached draft in chunks. Never dump whole folders.
2. **Single-PDF Brief + Embedded Rubric + Built-In Outline Parsing:**
   - Many university assignments arrive as a **single PDF** that already bundles all three elements: (1) task description/deliverables, (2) the exact required report outline/section list (e.g., Abstract, Introduction, Methodology, Results, Conclusion, Appendices), and (3) the marking rubric/criteria table.
   - Always scan through the **full** brief PDF (in safe chunks if long) to locate embedded rubrics, section lists, formatting tables, and page/word gates **before** declaring a rubric missing or inventing a generic report outline.
   - **Mirror the PDF's exact section structure verbatim** as the report skeleton—use the exact sections and sequence listed in the brief/rubric; do not invent alternative chapter structures when the brief already lists them.
   - **Resolve brief contradictions early:** flag internal contradictions inside the brief (dual course codes, conflicting submission times across pages, conflicting video durations/formats) before drafting so the student can confirm which rule wins.
3. **Detect Mode, Draft State & Conflicts:**
   - Identify **Individual vs. Group**, **fresh start vs. existing draft attached**, **standalone vs. chained** continuation, rubric present vs. missing, and **listed deliverables** (report / slides / video), plus the exact brief-listed section order.
   - Flag **conflicting brief rules** (dual course codes, conflicting submission times/deadlines, or conflicting video lengths/formats) and ask which rule wins before finalizing.
   - Note official overrides (`FORM 1`, IEEE 2-column via `templates/ieee-paper-override.md`, lab sheet) and language (`EN`/`BM`/mixed).
   - **Chained exact-ID rule:** when continuing an earlier assignment/proposal/SRS, copy exact schema/table/column names, requirement IDs, and NFR definitions verbatim from the upstream doc and flag upstream typos rather than silently renaming them.
4. **Detect Chained Assignment Memory:**
   - Only if continuation is confirmed, check `outputs/state/` for matching course/project/system names (supporting within-semester and cross-semester chains).
   - If an upstream state exists, add it to `linked_upstream_projects` and inherit `canonical_facts` so the student does not re-upload baseline briefs.
   - If no upstream state exists, ask for the missing prior report/decisions instead of inventing prior titles, scope, or `FR-xx` IDs; mark unresolved assumptions `[UNVERIFIED]`.
5. **Extract Verified Requirements vs. AI Recommendations:**
   - **Formatting, Packaging & Overrides:** Extract page size (`A4 21.0 x 29.7 cm` vs. `Letter-IEEE`), configurable `document_style_defaults` unless overridden (all-12 pt Times New Roman incl. headings, 1.5 justified, all-white tables, Harvard default citation, native auto-updating TOC, blank header, bottom-center page number with Different first page), the exact brief-listed section outline, language, citation style, exact submission filename pattern, **PDF file-size cap** (e.g., `≤ 10 MB`), **submission channels** (LMS, LMS + MS Teams hashtags, LMS + email + Drive, hybrid softcopy + hardcopy), **exact ZIP trees**, and any official cover/template override.
   - **Rubric Criteria, Recency & Hard Gates:** Extract exact criteria, weights, and hard gates (min/max pages, Abstract/Exec Summary word caps, minimum references + **recency/venue rules**, digital diagram `×2` weights, non-overlapping member modules, live URLs, AI Use Declaration, Individual Contribution Statement).
   - **Missing Rubric Rule:** Only if the full brief PDF (including any embedded rubric pages) has been scanned and still shows no formal rubric, set `has_formal_rubric: false`, `weights_status: "[UNVERIFIED]"`, and create a brief-inferred checklist with **zero invented weights**.
   - **Methodology ↔ Instrument tally:** When a brief specifies a questionnaire, test protocol, or appendix instrument, record exact item count, response scale, task list, and scoring formula so the methods section can tally 1:1.
6. **Map Group Boundaries:** For group assignments, list **Shared/Locked sections** vs. **Role-Scoped Member Slots** (module-based, analytical-role, competitor/channel/interview-quota, or chapter-based) and note the student's assigned part when they are a group member.
7. **Write Opt-In State Artifacts:** Only when confirmed/needed, update `outputs/state/project-state.yaml`, optional `outputs/state/tally-manifest.json`, and optional `outputs/submissions/[TASK]_brief-breakdown.md`, keeping **Verified Brief Requirements** separate from **AI Workflow Recommendations**.

## Hard Stops & Academic Integrity

- Never invent rubric weights, deadlines, submission rules, prior project titles, or grading bands absent from uploaded files; tag unknowns `[UNVERIFIED]` in `unverified_gaps`.
- Lecturer instructions and official templates always override `references/ums-fki-standards.md` and `document_style_defaults`.
- Never auto-write side files or launch all skills on a zero-prompt file drop.

## Next-Skill Handoff

- Research/literature/citations required → `skills/saga-research-synthesizer/SKILL.md`
- Written report / group slot draft → `skills/saga-report-builder/SKILL.md`
- Presentation / pitch slides → `skills/saga-canva-deck-builder/SKILL.md`
- Demo / walkthrough video → `skills/saga-video-demo-planner/SKILL.md`
