---
name: saga-rubric-preflight-qa
description: Audit any requested draft report, slide deck, or submission package against the rubric, configurable style defaults, and empirical anti-trap defect checklist (cover mismatch, A4 setup, placeholder leaks, mixed citations, hard gates, packaging) before final submission.
---

# SAGA Rubric & Pre-Flight QA (`P0`)

## Purpose & Triggers

Load this skill before final submission of any deliverable, after completing a report/deck/script draft, after merging group sections, or whenever a student asks to review, check, or estimate quality against a rubric.

## Required Inputs / Reads

- Draft deliverable(s) in `outputs/reports/`, `outputs/presentations/`, `outputs/videos/`, or uploaded by the student
- `outputs/state/project-state.yaml`
- `outputs/state/tally-manifest.json` *(if present)*
- `references/rubric-anti-traps.md`
- `references/ums-fki-standards.md`
- `references/citation-styles.md`

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Create/Update:** `outputs/submissions/[COURSE]_[TASK]_preflight-qa.md`
- **No-filesystem fallback:** Output the full pre-flight report in a clearly labeled block (`Target Path: outputs/submissions/[COURSE]_[TASK]_preflight-qa.md`) without claiming disk persistence.

## Workflow Steps

### Pass 1 — Rubric Alignment & Hard-Gate Audit

1. Check every rubric criterion in `project-state.yaml` (or flag `[UNVERIFIED]` brief-inferred checklist if no formal rubric exists—never invent weights).
2. Evaluate **evidence sufficiency & collaboration rules** (`RB-01`..`RB-11` in `references/rubric-anti-traps.md`):
   - Flag plans presented as execution evidence (`Poor (1)` trap) and any suspiciously synthetic/unverified data.
   - Verify bottom-up math (reject top-down vanity market sizing), thematic literature synthesis (`READ → COMPARE → ANALYSE → SYNTHESIZE → ARGUE`), source verification (`[UNVERIFIED]` flags for unconfirmed claims) + source recency/venue rules (`≤ 5 yrs` major venues, `≤ 10 yrs` peer-reviewed, zero Wikipedia/blogs), Methodology ↔ Gantt Chart alignment, and non-overlapping group member modules.
   - Verify digital-tool diagram/UI expectations (`×2` weighted rubrics), backup demo screenshots for live pitching, unified collaborative voice in group reports, and Viva/Q&A defense readiness.
3. Verify **hard gates**: min/max page or word limits (including Abstract `≤ 200w` / `150–350w` and Exec Summary `≤ 300w`), **PDF size cap (`≤ 10 MB`)**, minimum reference counts, required external links (live prototype, unlisted YouTube, GitHub, Drive folder — remind student to test links live the day before submission), and exact ZIP folder tree / filename convention.
4. Verify **configurable style defaults** when the brief is silent: A4 (`21.0 x 29.7 cm`), 1 in margins, Times New Roman 12 pt, 1.5 spacing, justified body, monochrome tables (`#E5E7EB` header / `#FFFFFF` body, thin solid black `0.5 pt` borders, no zebra striping), blank header, page-number-only footer suppressed on Page 1, table-based TOC, no em-dashes (U+2014), decorative lines, or colored banners, and footnotes off unless required.
5. Verify **preservation & conflict handling**: existing drafts did not overwrite real signed rosters, handwritten signatures, or embedded figures; conflicting brief rules (dual course codes, conflicting deadlines, conflicting video specs) are flagged for student decision; missing member sections carry `[TBD - waiting for <Member/Part> to complete]`; no unrequested side files/footnotes/AI declarations were added; submission packaging matches brief channels.

### Pass 2 — Anti-Trap Pre-Flight Scan (`QA-01`..`QA-18`)

Run every pass/fail check from `references/rubric-anti-traps.md`:

- `QA-01` Cover course code, course name, semester, title, and student/member name spellings match brief, filename, and `project-state.yaml`.
- `QA-02..06` Zero literal placeholders (`COURSE CODE`, bare `[TBD]`, `[X]`; explicit `[TBD - waiting for <Member/Part> to complete]` teammate markers are permitted per `QA-16`), zero leftover AI verification tags (`[verify exact page]`), zero `[Insert Figure ...]` notes, zero stray presentation outlines appended to reports, zero AI rationale notes in References.
- `QA-07..09` Zero teammate names in section headings; zero product-name, hardware-list, or `FR-` ID drift; clean sequential Table/Figure numbering, accurate section cross-references, synced TOC, and zero multi-font sprawl (e.g., 7–9 mixed fonts in merged docs).
- `QA-10` Single consistent citation style; zero duplicate/unsorted references; 1:1 in-text ↔ bibliography match.
- `QA-11` Explicit **A4 (`21.0 x 29.7 cm`)** Google Docs export reminder (or US Letter when `templates/ieee-paper-override.md` applies).
- `QA-12` Brief-mandated AI Use Declaration, Individual Contribution Statement, or Evidence Log present; clean submission filename (no typos, `(1)`/`(2)` browser suffixes, exact duplicate PDFs, or filename-vs-cover course mismatch). Do NOT fail missing footnotes or AI declarations when the brief does not require them.
- `QA-13` Document style defaults respected when the brief is silent (em-dashes, decorative lines, colored banners, table fills/borders, blank header, footer, TOC, A4 export).
- `QA-14` Conflicting brief rules resolved or flagged before finalizing.
- `QA-15` Existing-draft real signed rosters, signatures, and embedded figures preserved.
- `QA-16` Missing teammate sections show `[TBD - waiting for <Member/Part> to complete]` instead of fabricated content or silent omissions.
- `QA-17` No unrequested side files or forced appendices (footnotes/AI declarations only when brief-mandated or opted in).
- `QA-18` Submission packaging/channels checked (LMS, MS Teams hashtags, email + Drive link, ZIP trees, hybrid hardcopy, PDF size cap).

### Output Report Format

Write `outputs/submissions/[COURSE]_[TASK]_preflight-qa.md` with:

1. **Verdict:** `READY_FOR_EXPORT` | `FIX_BLOCKERS_FIRST`
2. **Blocking Fixes (`BLOCKER`)** — exact section/location + concrete fix
3. **Polish Fixes (`POLISH`)** — quick wins before export
4. **Rubric Coverage Table** — criterion, status, gap, next improvement
5. **Final Export & Submission Checklist** — A4 setup, live-link test, filename pattern, upload channels.

## Hard Stops & Academic Integrity

- Never invent grades, guaranteed marks, or fabricated rubric weights.
- Never silently "fix" missing empirical evidence by inventing fake interviews, screenshots, or citations—flag them as `BLOCKER` items for the student to supply.
- Do NOT fail missing footnotes or AI declarations unless the brief requires them; never overwrite real signed rosters, handwritten signatures, or embedded figures.
- Never fabricate missing teammate sections—flag them as `[TBD - waiting for <Member/Part> to complete]` or `BLOCKER` items.

## Next-Skill Handoff

- Report defects found → `skills/saga-report-builder/SKILL.md`
- Cross-deliverable drift found → `skills/saga-deliverable-sync/SKILL.md`
- Citation/source gaps found → `skills/saga-research-synthesizer/SKILL.md`
