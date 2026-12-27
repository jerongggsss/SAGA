---
name: saga-research-synthesizer
description: Gather, verify via Google Scholar/primary sources, and synthesize academic literature, authoritative statistics, and competitor/policy sources in one EN/BM citation style (Harvard default; APA 7th, IEEE, BM footnotes when brief-mandated) with a no-browse fallback, standards/statutes currency checks, and zero fabrication.
---

# SAGA Research Synthesizer (`P1`)

## Purpose & Triggers

Load this skill only when the student confirms research/source work through the `SAGA.md` Section 0 Gate or explicitly asks for literature, evidence, synthesis, or citation cleanup. Do not run on a zero-prompt file drop.

## Required Inputs / Reads

- `outputs/state/project-state.yaml` *(if present; citation style, minimum source count, recency/venue constraints, language)*
- Student-uploaded papers, reports, URLs, or notes (if any)
- `references/citation-styles.md`
- `references/rubric-anti-traps.md`
- `references/platform-app-guide.md`

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Only create what the student requested/confirmed (avoid automatic side files):**
  1. `outputs/research/[COURSE]_[TASK]_source-ledger.md` *(when sources/verified citations are requested; clickable links, access dates, page/video timestamps, `[UNVERIFIED]` gaps, clean single-style Bibliography block at the bottom)*
  2. `outputs/research/[COURSE]_[TASK]_synthesis-matrix.md` *(only when a synthesis/matrix is requested; `READ → COMPARE → SYNTHESIZE → ARGUE`)*
- On zero-prompt uploads, ask via the Section 0 Gate before creating any research files.
- **No-filesystem fallback:** Emit clearly labeled blocks with target paths and never claim local files were written.

## Workflow Steps

1. **Lock Research Constraints:**
   - Extract from `project-state.yaml`: locked citation style (**`Harvard` default when brief is silent**; `APA7`, `IEEE`, or `BM-Footnote` when mandated or selected), minimum source count and **recency/venue rules** (e.g., `≥ 6` articles `≤ 5 yrs` with `≥ 5` from major conferences/journals, `≥ 10` credible sources, or `≥ 20` peer-reviewed journals `≤ 10 yrs`), approved authoritative bodies (national/central banks, statistics departments, ADB, IMF, World Bank, OECD, BIS), and **banned sources** (Wikipedia, personal blogs, unverified social media where briefs forbid them).
2. **Inspect & Search Transparently:**
   - **When web/search tools are available:** Prefer **Google Scholar**/peer-reviewed databases, conference proceedings, and official institutions. For each candidate, run a targeted Google Scholar or publisher search on the exact title/DOI, inspect the source directly, and only then record bibliographic fields, clickable URL/DOI, page number or video/podcast timestamp (`MM:SS`), access date, and verification status. Never cite from a snippet alone.
   - **When offline or no web search is available (no-browse fallback):** Work strictly from student-uploaded PDFs/notes; state the offline limit explicitly, do not invent or "fill in" sources, mark unconfirmed items `[UNVERIFIED]`, and list exact Google Scholar/search queries and venues for the student to retrieve primary sources.
3. **Build the Source Ledger (`[COURSE]_[TASK]_source-ledger.md`) When Requested:**
   - Log every source in a structured table: `Source ID | Author/Org & Year | Title & Venue | Clickable URL/DOI | Access Date | Verification Status`.
   - Keep **Verified Evidence** strictly separated from `[UNVERIFIED]` gaps, student action prompts, and any internal notes so ledger commentary never leaks into the report.
   - Record extracted claims per `references/citation-styles.md`: cite verified facts directly with exact page number or video/podcast timestamp, show source inputs and formulas for derived analysis, and flag any unconfirmed or offline item `[UNVERIFIED]`.
   - Append a clearly separated **Clean Paste-Ready Bibliography** formatted strictly in the **single locked citation style** and the document's language (`EN` vs. `BM`), deduplicated, properly ordered (alphabetical for APA/Harvard/BM; citation-order for IEEE), with **zero AI commentary or rationale notes** (`(Supports: ...)`) inside entries.
4. **Build the Thematic Synthesis Matrix (`[COURSE]_[TASK]_synthesis-matrix.md`) When Requested:**
   - Synthesize themes across sources (methods, agreements, contradictions, trade-offs, local context relevance, and research gaps) to prevent weak paper-by-paper summaries.

## Hard Stops & Academic Integrity

- **ZERO FABRICATION:** Never invent authors, years, titles, DOIs, URLs, page numbers, timestamps, quotes, or statistics.
- Never mix two citation styles in the bibliography, mix EN/BM conventions within entries, or leave AI rationale commentary inside final reference entries.
- Always mark uninspected or offline claims `[UNVERIFIED]` and instruct the student to verify at the original primary source before submission.
- Verify cited technical standards and laws are current; note superseded standards or amended acts instead of citing them as current/unamended. Catch duplicate years or missing page/article ranges by flagging them without inventing missing numbers.
- Do not automatically create research ledgers, matrices, or other side files unless requested/confirmed.

## Next-Skill Handoff

- Draft report sections using verified ledger → `skills/saga-report-builder/SKILL.md`
- Sync citation/metric ledger across deliverables → `skills/saga-deliverable-sync/SKILL.md`
- Verify citation hygiene & rubric alignment → `skills/saga-rubric-preflight-qa/SKILL.md`
