# Rubric Traps & Pre-Flight Anti-Defect Catalog

Actionable QA rules grounded in recurring defects observed in real submissions and high-impact UMS/FKI rubric criteria. Used by `saga-assignment-analyzer`, `saga-report-builder`, and `saga-rubric-preflight-qa`.

## Severity Definitions

- **`BLOCKER`**: Academic integrity violation, hard grading gate, broken required link, wrong cover/course metadata, or major rubric penalty. Must be fixed before submission.
- **`POLISH`**: Formatting, visual consistency, or numbering issue that risks minor deductions.

---

## Part A — Empirical Template-Copy & Lazy-Prompt Defects

| ID | Defect Pattern | Severity | Pass / Fail Check |
| --- | --- | --- | --- |
| **QA-01** | **Wrong-Course / Stale Copy-Paste Cover or Misspelled Name** | `BLOCKER` | **PASS** only if Cover Page `[COURSE_CODE]`, `[COURSE_NAME]`, `[SEMESTER]`, `[ASSIGNMENT_TITLE]`, and student/member name spellings match the active brief, filename, and `outputs/state/project-state.yaml` verbatim. |
| **QA-02** | **Unfilled Literal Placeholders** | `BLOCKER` | **FAIL** if `COURSE CODE`, bare `[TBD]`, `TBD`, `[X]`, `Lorem ipsum`, or unintended unfilled brackets remain in body text (allow intentional student identity placeholders only when profile selects manual-paste mode, and allow explicit `[TBD - waiting for <Member/Part> to complete]` teammate markers per QA-16). |
| **QA-03** | **Leftover AI Verification / Drafting Notes** | `BLOCKER` | **FAIL** if notes such as `[verify exact page]`, `Screenshot location:`, or internal prompt commentary appear anywhere in the draft or captions. |
| **QA-04** | **Uninserted Chart / Figure Placeholders** | `BLOCKER` | **FAIL** if text contains `[Insert Figure ... here]` or references a table/figure absent from the document. |
| **QA-05** | **Stray Presentation Outline Appended to Report** | `BLOCKER` | **FAIL** if a blank slide/presenter outline or bracketed presentation advice remains appended inside a written report PDF. |
| **QA-06** | **AI Rationale Notes Inside References** | `BLOCKER` | **FAIL** if parenthetical AI commentary (e.g., `(Supports: ...)` or `(Relevance: ...)`) appears inside the References / Bibliography section. |
| **QA-07** | **Teammate Names Stuck in Section Headings** | `BLOCKER` | **FAIL** if personal member names or slot labels remain inside final report section headings (move attribution exclusively to Cover Roster & Individual Contribution Statement). |
| **QA-08** | **Cross-Section Entity / Product / Hardware / `FR-` ID Drift** | `BLOCKER` | **FAIL** if project/product names contradict the Conclusion, hardware/component lists omit items discussed later in implementation, metrics disagree across sections, or requirement ID formats (`FR-01` vs `FR-XX-01`) drift mid-report or conflict with `tally-manifest.json`. |
| **QA-09** | **Numbering, Caption, TOC & Font-Sprawl Drift** | `POLISH` | **FAIL** if duplicate Table/Figure numbers occur, figures appear out of order (e.g., `Figure B` before `Figure A`), section cross-references point to shifted numbers, TOC skips top-level sections, or merged group sections introduce font sprawl (e.g., 7–9 mixed body font families). |
| **QA-10** | **Mixed Citation Styles or Duplicate References** | `BLOCKER` | **FAIL** if APA + Harvard or BM footnotes + APA inline citations coexist in one report, or if duplicate/unsorted entries exist in References. |
| **QA-11** | **US Letter vs. A4 Export Mismatch** | `POLISH` | **FAIL** if Google Docs export checklist lacks explicit **A4 (`21.0 × 29.7 cm`)** confirmation when A4 is mandated (or US Letter when `templates/ieee-paper-override.md` applies). |
| **QA-12** | **Missing Appendices, Duplicate PDFs or Sloppy Filenames** | `BLOCKER` | **FAIL** if brief-mandated AI Use Declaration, Individual Contribution Statement, or Evidence Log is missing (do not require footnotes or AI declarations when the brief does not); or if filenames contain typos, browser redownload suffixes `(1)`/`(2)`, exact duplicate PDF copies, or a filename-vs-cover course mismatch. |
| **QA-13** | **Document Style Default Drift** | `POLISH` | **FAIL** if configurable defaults are ignored when the brief is silent: em-dashes (U+2014), decorative lines, colored banners, table header fill `#E5E7EB` / body `#FFFFFF` with thin solid black (`0.5 pt`) borders and no zebra striping, blank header, page-number-only footer suppressed on Page 1, table-based TOC, or A4 export unchecked. Brief/template override wins. |
| **QA-14** | **Unresolved Conflicting Brief Rules** | `BLOCKER` | **FAIL** if dual course codes, conflicting submission times/deadlines, or conflicting video lengths/formats remain unresolved without asking the student which rule wins before finalizing. |
| **QA-15** | **Existing-Draft Real Content Overwritten** | `BLOCKER` | **FAIL** if updating an existing draft overwrites real signed teammate rosters, handwritten signatures, or embedded real figures instead of preserving them; only fix wrong-course headers, literal placeholders, and duplicate covers. |
| **QA-16** | **Fabricated or Silently Missing Teammate Sections** | `BLOCKER` | **FAIL** if unfinished teammate parts are invented or silently omitted instead of carrying `[TBD - waiting for <Member/Part> to complete]`; never overwrite locked slots in Single-Member Slot Mode. |
| **QA-17** | **Unrequested Side Files or Forced Appendices** | `POLISH` | **FAIL** if extra side files (video scripts, `.srt`, slide blueprints, research ledgers, sync diffs, manifests) or footnotes / AI Use Declarations are added when the brief neither mandates them nor the student opted in. |
| **QA-18** | **Submission Packaging / Channel Mismatch** | `BLOCKER` | **FAIL** if brief-required submission channels or packaging are unchecked: LMS upload, LMS + MS Teams hashtags, lecturer email + open Drive link, exact ZIP folder tree, hybrid softcopy + hardcopy, or PDF `≤ 10 MB` cap. |

---

## Part B — Rubric Scoring Traps & Hard Gates

| ID | Rubric Trap / Hard Gate | Severity | Pass / Fail Check |
| --- | --- | --- | --- |
| **RB-01** | **Plans Presented as Execution Evidence** | `BLOCKER` | **FAIL** if empirical tasks (customer interviews, Javelin tests, live GTM sprints, usability tests, benchmarks) only describe future intentions—rubrics explicitly score plans-only as `Poor (1)`. |
| **RB-02** | **Fabricated Data or Interviews** | `BLOCKER` | **FAIL** immediately if any interview quote, tester count, campaign metric, screenshot, citation, or benchmark result was invented rather than supplied by the student or verified from a primary source. |
| **RB-03** | **Top-Down Vanity Market Sizing** | `BLOCKER` | **FAIL** if TAM/SAM/SOM uses top-down generalizations (e.g., "all smartphone users × X%") instead of sourced bottom-up math (`customers × validated price`) narrowed to the validated segment. |
| **RB-04** | **Summary-by-Paper Instead of Thematic Synthesis** | `POLISH` | **FAIL** if literature review or case analysis merely summarizes sources sequentially instead of following thematic synthesis (`READ → COMPARE → ANALYSE → SYNTHESIZE → ARGUE`) with trade-offs, causal reasoning, and local context application. |
| **RB-05** | **Missing / Non-Digital Weighted Diagrams (`×2`)** | `BLOCKER` | **FAIL** if rubric double-weights digital UML/DFD, Architecture, ERD, or UI mockups (Figma/XD/draw.io/Mermaid) and draft relies only on prose or hand-drawn placeholders. |
| **RB-06** | **Source Recency/Venue Rules or Unconfirmed Claims** | `BLOCKER` | **FAIL** when citations violate recency/venue rules (e.g., `≤ 5 yrs` major venues, `≤ 10 yrs` peer-reviewed journals, or banned Wikipedia/blogs), or when unconfirmed claims are not flagged `[UNVERIFIED]` with page/timestamp details. |
| **RB-07** | **Hard Length, Word-Cap & File-Size Gates** | `BLOCKER` | **FAIL** if report violates strict minimums, maximums, or size caps: e.g., `< 15 pages = ungraded`, `max 5–6p`, `8–10p`, Abstract `≤ 200w` or `150–350w`, Exec Summary `≤ 300w`, or PDF file size `≤ 10 MB`. |
| **RB-08** | **Unverified / Broken Links & Missing Backup Demo Screens** | `BLOCKER` | **FAIL** if required clickable links (live prototype, unlisted YouTube demo, GitHub repo, Drive evidence folder) are missing or unflagged for liveness checks (broken prototype link can cap score at `1/5`), or if live pitch decks omit backup screenshots. |
| **RB-09** | **Methodology ↔ Gantt Mismatch or Overlapping Member Modules** | `BLOCKER` | **FAIL** if project schedule phases/milestones do not tally with the declared SDLC methodology, or if group members duplicate/overlap assigned modules (e.g., distinct UAT/system modules per member). |
| **RB-10** | **Fragmented Group Voice or Weak Viva/Q&A Readiness** | `POLISH` | **FAIL** in group integration mode if tone, terminology, or depth vary starkly across merged sections (penalized under collaboration/MQF rubrics), or if technical/AI-assisted deliverables lack a Q&A defense summary (`templates/ai-use-declaration.template.md`). |
| **RB-11** | **Unverified / Missing Rubric Handling** | `POLISH` | **PASS** only when missing rubrics are explicitly declared as a brief-inferred `[UNVERIFIED]` checklist with **zero invented weights**. |
