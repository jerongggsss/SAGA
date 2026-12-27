# Citation Styles & Source Verification Reference

Single-style citation rules, source verification, and academic integrity standards used by `saga-research-synthesizer`, `saga-report-builder`, and `saga-rubric-preflight-qa`.

## 1. Single-Style Consistency Rule

- Lock **one** citation style per assignment in `outputs/state/project-state.yaml`.
- Lecturer brief always overrides the student's profile default (**Harvard** fallback when unstated; if the brief mandates APA 7th, IEEE, BM-Footnote, etc., that style wins immediately).
- Apply the same citation rules consistently across English and Bahasa Melayu (BM) submissions; the brief's language rule wins.
- **Never mix citation systems inside one document** (e.g., APA + Harvard in the same reference list, or Bahasa Melayu footnotes + inline APA citations in different chapters of a group essay).
- **Never attach AI commentary or relevance rationale notes** (e.g., `(Supports: Section 3...)`, `(Relevance: ...)`) inside any final bibliography or reference list—keep research commentary strictly inside `outputs/research/[COURSE]_[TASK]_source-ledger.md`.
- **Banned Source Rule:** Where a brief forbids low-credibility sources, strictly exclude **Wikipedia, personal blogs, and unverified social-media posts**; prioritize peer-reviewed journals, major conferences, and authoritative national/global institutions.

## 2. Supported Citation Styles

| Style | In-Text Format | Reference List Format | Key Rules |
| --- | --- | --- | --- |
| **Harvard** *(Default)* | `(Author Year)` or `(Author, Year)` — keep punctuation uniform throughout | Alphabetical by surname; web sources include `Available at: <URL> (Accessed: DD Month YYYY)` | Everyday default when the brief does not specify a style; brief override wins. |
| **APA 7th** | `(Author, Year)` or `Author (Year)`; `(Author, Year, p. X)` for quotes/specific data | Alphabetical by surname; hanging indent; include DOI or direct URL | Apply when mandated by brief. Prefer peer-reviewed journals & authoritative bodies (e.g., central banks, national statistics departments, ADB, IMF, World Bank, OECD, BIS). Avoid Wikipedia/unverified blogs. |
| **IEEE** | Sequential square brackets `[1]`, `[2]`, `[1]–[3]` in order of first appearance; sentence punctuation follows bracket `[1].` | Numbered `[1]`..`[N]` in citation order (not alphabetical) | Apply when mandated by brief. Give all authors' initials + surnames per IEEE template; include venue, vol./no., pp., month/year, or `[Online]. Available:` + URL. |
| **BM Footnotes + Rujukan** | Superscript footnote number¹ with full/short footnote at page bottom using `hlm.` for page numbers | Alphabetical `Rujukan` bibliography at end of essay | Enforce uniform footnote usage across every group member's section; do not switch to inline APA mid-essay. |

*Clickable Links, Access Dates & Timestamps Rule:* Whenever a brief mandates web verification (e.g., startup case studies, market/competitor pricing, or podcast/video sources), every reference entry MUST include its **clickable direct URL**, **exact access date**, and **page number or video/podcast timestamp** (`MM:SS`) for specific claims. Check pricing/statistics at the original primary source—never rely solely on AI summaries or third-party blogs.

## 3. Source Verification & `[UNVERIFIED]` Rule

- Cite verified facts, quotes, and statistics directly from inspected primary or reputable sources, recording exact source ID + page number, table/section, or video/podcast timestamp + access date.
- Clearly separate verified source facts from your own analytical reasoning or calculations by stating the source inputs and assumption/formula used.
- Flag any claim that is unconfirmed, unavailable offline, or still needs primary-source verification as `[UNVERIFIED]`, and state where you looked or what the student must verify before submission.
- **Google Scholar / no-browse fallback:** When the AI host has no live web search, suggest peer-reviewed venues (Google Scholar, IEEE, ACM, Scopus, etc.) and ask the student for PDFs, DOIs, or direct links instead of fabricating references, DOIs, or page numbers.

## 4. Zero-Fabrication Rules (Hard Stop)

1. **Never invent** author names, publication years, article titles, journal names, DOIs, URLs, page numbers, timestamps, direct quotes, or statistics.
2. **Never guess** missing figures from memory when the primary source was not inspected—mark `[UNVERIFIED]` and prompt the student to verify or upload the source.
3. **Deduplicate & verify** before pasting into a final report: every in-text citation must have a matching reference entry, and every reference entry must be cited in the text (no orphan entries, no duplicates).
4. **Standards, statutes & bibliographic hygiene:** Verify cited technical standards and laws are current—note superseded standards or amended acts rather than presenting them as current/unamended. Strip AI rationale notes (`(Supports: ...)`) from References, and catch duplicate years or missing page/article ranges by flagging them without inventing missing numbers.
