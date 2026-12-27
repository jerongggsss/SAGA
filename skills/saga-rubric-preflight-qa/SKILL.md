---
name: saga-rubric-preflight-qa
description: Audit any requested draft report, slide deck, or submission package against the rubric, configurable style defaults (all-12 pt Times New Roman, all-white tables, Harvard default citation, native auto-updating TOC, bottom-center page numbers), and empirical anti-trap defect checklist (cover mismatch, A4 setup, placeholder leaks, mixed citations, hard gates, anti-bloat, live-doc/automation leftovers, packaging) before final submission.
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
4. Verify **configurable style defaults** when the brief is silent: A4 (`21.0 x 29.7 cm`), `1 in` margins; Times New Roman `12 pt` solid black (`#000000`) everywhere including all headings/title lines/TOC/body/tables/captions/references (no larger heading sizes); `1.5` line spacing and Justified body (compact `1.0–1.15` left-aligned only inside narrow table cells/code boxes); **all-white tables** (`#FFFFFF` header and body, **Bold** black `12 pt` header text, thin `0.5 pt` `#000000` borders, no grey shading/color fills/zebra striping, rows not splitting across pages, no mid-word wraps); **Harvard** default citation when unstated (one style per doc); **native auto-updating TOC** from real Heading 1–3 styles; blank header; footer = **bottom-center native page number only** with **Different first page**; no em-dashes (U+2014), decorative lines, colored banners, or footnotes unless required.
5. Verify **preservation & conflict handling**: existing drafts did not overwrite real signed rosters, handwritten signatures, or embedded figures; conflicting brief rules (dual course codes, conflicting deadlines, conflicting video specs) are flagged for student decision; missing member sections carry `[TBD - waiting for <Member/Part> to complete]`; no unrequested side files/sections/footnotes/AI declarations were added; submission packaging matches brief channels.
6. Verify **fidelity & data hygiene**: section structure mirrors the brief/rubric verbatim; chained upstream schema/table/column names, requirement IDs, and NFR definitions are copied verbatim (upstream typos flagged, not renamed); methodology ↔ instrument tally matches 1:1 (item count, scale, task list, scoring formula); cited standards/laws are current; References have no AI rationale notes, duplicate years, or missing page/article ranges; no stale planning tense remains after real data arrived.

### Pass 2 — Anti-Trap Pre-Flight Scan (`QA-01`..`QA-25`)

Run every pass/fail check from `references/rubric-anti-traps.md`:

- `QA-01` Cover course code, course name, semester, title, and student/member name spellings match brief, filename, and `project-state.yaml`.
- `QA-02..06` Zero literal placeholders (`COURSE CODE`, bare `[TBD]`, `[X]`; explicit `[TBD - waiting for <Member/Part> to complete]` teammate markers are permitted per `QA-16`), zero leftover AI verification tags (`[verify exact page]`), zero `[Insert Figure ...]` notes, zero stray presentation outlines appended to reports, zero AI rationale notes in References.
- `QA-07..09` Zero teammate names in section headings; zero product-name, hardware-list, or `FR-` ID drift; clean sequential Table/Figure numbering, accurate section cross-references, synced TOC, and zero multi-font sprawl (e.g., 7–9 mixed fonts in merged docs).
- `QA-10` Single consistent citation style; zero duplicate/unsorted references; 1:1 in-text ↔ bibliography match.
- `QA-11` Explicit **A4 (`21.0 x 29.7 cm`)** Google Docs export reminder (or US Letter when `templates/ieee-paper-override.md` applies).
- `QA-12` Brief-mandated AI Use Declaration, Individual Contribution Statement, or Evidence Log present; clean submission filename (no typos, `(1)`/`(2)` browser suffixes, exact duplicate PDFs, or filename-vs-cover course mismatch). Do NOT fail missing footnotes or AI declarations when the brief does not require them.
- `QA-13` Document style defaults respected when the brief is silent (all-12 pt Times New Roman incl. headings, all-white tables/non-split rows, Harvard default citation, native auto-updating TOC, blank header, bottom-center page number with Different first page, no em-dashes, decorative lines, colored banners, A4 export).
- `QA-14` Conflicting brief rules resolved or flagged before finalizing.
- `QA-15` Existing-draft real signed rosters, signatures, and embedded figures preserved.
- `QA-16` Missing teammate sections show `[TBD - waiting for <Member/Part> to complete]` instead of fabricated content or silent omissions.
- `QA-17` No unrequested side files or forced appendices (footnotes/AI declarations only when brief-mandated or opted in).
- `QA-18` Submission packaging/channels checked (LMS, MS Teams hashtags, email + Drive link, ZIP trees, hybrid hardcopy, PDF size cap).
- `QA-19` Chained upstream schema/table/column names, requirement IDs, and NFR definitions copied verbatim; upstream typos flagged, not renamed.
- `QA-20` Methodology ↔ instrument 1:1 tally (exact item count, scale, task list, scoring formula).
- `QA-21` Cited standards/statutes current (superseded/amended flagged); no AI rationale notes, duplicate years, or missing page/article ranges in References.
- `QA-22` Zero unasked sections or generic AI filler across `QA-01`..`QA-25`.
- `QA-23` Planning/future tense flipped consistently to past tense once real data is supplied; clean `[TBD - waiting for <data/Member X>]` where data is still missing.
- `QA-24` Live-doc integrity (one source of truth; rosters/signatures/figures preserved) and automation cleanup (`0` `[ANCHOR_*]` tokens, `0` stray non-TNR fonts incl. table XML, `0` collapsed code/JSON boxes, figure count matches captions/list, remind to clear `tmp-img-*` Drive files).
- `QA-25` Pre-submission visual/access check (A4 + 1 in margins, bottom-center page numbers with Different first page, refreshed TOC `↻`, table wrapping/legibility, incognito-tested links, hard gates, cross-deliverable tally, clean filenames).

### Output Report Format

Write `outputs/submissions/[COURSE]_[TASK]_preflight-qa.md` with:

1. **Verdict:** `READY_FOR_EXPORT` | `FIX_BLOCKERS_FIRST`
2. **Blocking Fixes (`BLOCKER`)** — exact section/location + concrete fix
3. **Polish Fixes (`POLISH`)** — quick wins before export
4. **Rubric Coverage Table** — criterion, status, gap, next improvement
5. **Final Export & Submission Checklist** — A4 (`21.0 x 29.7 cm`) + `1 in` margins, blank header, native bottom-center page numbers with Different first page, native TOC refreshed (`↻`), table wrapping/legibility, incognito-tested links (`Anyone with the link → Viewer`), live-link test, filename pattern (no `(1)`/`(2)` suffixes), upload channels.

## Hard Stops & Academic Integrity

- Never invent grades, guaranteed marks, or fabricated rubric weights.
- Never silently "fix" missing empirical evidence by inventing fake interviews, screenshots, or citations—flag them as `BLOCKER` items for the student to supply.
- Do NOT fail missing footnotes or AI declarations unless the brief requires them; never overwrite real signed rosters, handwritten signatures, or embedded figures.
- Never fabricate missing teammate sections—flag them as `[TBD - waiting for <Member/Part> to complete]` or `BLOCKER` items.

## Next-Skill Handoff

- Report defects found → `skills/saga-report-builder/SKILL.md`
- Cross-deliverable drift found → `skills/saga-deliverable-sync/SKILL.md`
- Citation/source gaps found → `skills/saga-research-synthesizer/SKILL.md`
