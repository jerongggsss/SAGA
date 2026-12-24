# UMS / FKI Formatting & Document Standards Reference

Configurable everyday baseline derived from anonymized UMS/FKI coursework analysis. Used by SAGA skills as configurable defaults whenever an assignment brief, rubric, or official template does not specify stricter rules.

## 1. Override Priority Rule (Non-Negotiable)

1. **Lecturer brief, marking rubric, or supplied official template ALWAYS wins** (e.g., official submission `FORM 1`, IEEE 2-column `.docx`, or explicit font/margin/citation instructions).
2. Apply SAGA's configurable UMS/FKI defaults only where the brief is silent.
3. Never invent unstated institutional rules as confirmed policy—configurable defaults come from the student's profile; flag genuinely unconfirmed requirements or missing rubrics as `[UNVERIFIED]`.

## 2. Configurable Everyday Defaults & Auto-Generated Front Page

- **Configurable defaults:** A4 (`21.0 x 29.7 cm`), 1 in margins, Times New Roman 12 pt, 1.5 line spacing, justified body text, monochrome black-on-white cover, blank header, page-number-only footer with Page 1 suppressed, table-based TOC, and footnotes off by default.
- **Auto standard front page:** Standard reports/drafts automatically build the UMS/FKI cover page from `templates/ums-fki-cover-page.md` unless overridden by `FORM 1`, IEEE 2-column (`templates/ieee-paper-override.md`), or a short lab sheet.
- **Local `images/` header:** When generating local `.docx` files, check `images/` locally for the official UMS header image and embed it centered (~40–50% page width). If `images/` is empty/missing or editing in plain Google Docs/chat output, keep `[UMS_OFFICIAL_LOGO_PLACEHOLDER]` with a 1-line manual insert hint. Never commit `images/` to Git.

## 3. Google Docs → PDF Export Standard

Empirical submissions follow a **Google Docs → Download as PDF** pipeline. Because Google Docs defaults to **US Letter (`8.5 × 11 in`)**, nearly all unverified exports accidentally violate **A4** requirements.

**Mandatory 3-Step Google Docs Export Checklist:**

1. **Import & Page Setup:** Paste/import draft into Google Docs → `File → Page setup → Paper size → A4 (21.0 × 29.7 cm)` & `Margins: 2.54 cm (1 in)` *(use US Letter + `0.67 in` only when `templates/ieee-paper-override.md` applies)*.
2. **Cover & Numbering:** Insert the official university logo locally on Page 1 (`templates/ums-fki-cover-page.md`) and suppress page numbering on Cover Page (`Different first page`).
3. **Export & Rename:** `File → Download → PDF Document (.pdf)` and rename cleanly to the brief's exact pattern (no `(1)`/`(2)` suffixes or spelling errors).

## 4. Formatting Conventions (Configurable Defaults vs. Overrides)

| Dimension | Standard UMS/FKI Report | IEEE 2-Column Override | Verification Status |
| --- | --- | --- | --- |
| **Page Size** | **A4 (`21.0 × 29.7 cm`)** | **US Letter (`8.5 × 11 in`)** | Confirmed in formal briefs & IEEE template |
| **Margins** | **1 in (`2.54 cm`)** normal | **0.67 in (`16.9 mm`)** all sides; 2 cols (`3.5 in`, `0.17 in` gutter) | Confirmed in explicit briefs & IEEE XML; `[UNVERIFIED]` where brief omits margins |
| **Body Font & Size** | **Times New Roman, 12 pt** *(uniform across all sections)* | **Times New Roman, 10 pt** | Confirmed in explicit briefs; avoid multi-font drift during group merges |
| **Headings** | Larger bold sans-serif (`Arial`/`Tahoma`) or `Times New Roman Bold` | Centered ALL-CAPS Roman (`I.`); left italic (`A.`); indented (`1)`, `a)`) | Confirmed |
| **Line Spacing** | **1.5 line spacing** | **Single-spaced** | Confirmed in explicit briefs & IEEE template |
| **Alignment** | **Justified** body prose; **Left-aligned** tables, captions, code | **Full justification** | Confirmed |
| **Page Numbering** | Cover page suppressed; Arabic numerals (`1, 2, 3...` or `2, 3...`) in footer | Bottom/header per template | Confirmed; Roman front-matter (`i, ii`) used only when brief mandates `[UNVERIFIED]` |
| **Table of Contents** | Include for reports **`> 10 pages`** or whenever brief requires | Omitted in IEEE papers | Empirically observed threshold (`>10p`) |
| **Heading Numbering** | Hierarchical numeric (`1.0`, `1.1`, `1.1.1`) | Roman / Letter (`I.`, `A.`, `1)`) | Confirmed |
| **Captions** | **Table** caption **above** table; **Figure** caption **below** figure; continuous or section-matched numbering | `TABLE I` (Roman, above); `Fig. 1.` (Arabic, below) | Confirmed; every visual must be referenced and discussed in body prose |
| **Language** | Match brief (`EN`, `BM`, or localized customer content if brief allows) | English | Confirmed; cover-page table headers must match document language (`Full Name / Matric No.` vs. `Nama / No. Matrik`) |

## 5. Document Assembly Order

- **Standard Technical / Academic Report:**
  `Cover Page (unnumbered)` → `Table of Contents` *(if `>10p` or required; optional List of Figures/Tables)* → `Abstract / Executive Summary` *(if mandated)* → `Numbered Body Sections (1.0, 1.1, ...)` → `Conclusion / Reflection` → `References` → `Appendices (Evidence Logs, Individual Contribution Statement, AI Use Declaration — include only when brief-mandated or opted in)`.
- **Short Lab / Screenshot / Code Report:**
  `Cover Page` → `Task 1..N (Code/Steps + Outputs/Screenshots + Brief Explanation)` → `Final Lab Completion Proof` *(for cloud/virtual sandbox labs: ensure every required screenshot shows the generated sandbox account ID, rename instances/resources using student matric/sandbox ID per brief rules, and attach the final platform lab-completion screenshot)*.
- **Official Form / IEEE Overrides:**
  Follow the exact section order of the supplied brief/template (`FORM 1` official submission cover sheet, or `templates/ieee-paper-override.md` for IEEE 2-column papers).
- **Bahasa Melayu (BM) Compulsory Essay:**
  `BM Cover Page (5-column roster: BIL. | NAMA AHLI KUMPULAN | NO. MATRIK | NO. TELEFON | TANDATANGAN + JUMLAH MARKAH diagonal-slash marks box)` → `Senarai Kandungan` → `Numbered/Titled Body Sections` → `Kesimpulan` → `Rujukan`.

## 6. Submission Channels & Packaging Patterns

| Channel / Package Type | Observed Requirements & Checks |
| --- | --- |
| **Single LMS PDF Upload** | Standard report/essay/lab submission; verify PDF opens cleanly and stays under any brief size cap (e.g., `≤ 10 MB`). |
| **Dual-Channel LMS + MS Teams** | Submit identical final PDF to both the LMS portal and the designated Microsoft Teams channel (including any brief-mandated hashtags such as `#GoToMarket`). |
| **LMS + Lecturer Email + Open-Access Drive Link** | Submit report to LMS and lecturer email where requested; place large project archives (e.g., game/3D/raw evidence folders) on Google Drive with verified view access. |
| **Multi-Artifact ZIP Packages** | Follow the brief's exact folder tree—common verified trees include: *(a)* `Report.pdf`, `Code/`, `Output_Screenshots/`, `Video_Link.txt`; *(b)* `database/database.sql`, `system/`, `report.pdf`; or *(c)* Code + Technical Report + Presentation Slides + Unlisted Video Link. |
| **Hybrid Softcopy + Hardcopy** | Upload softcopy PDF to LMS **and** print/bind physical hardcopy for in-class or office submission before the cutoff window. |

## 7. Constants vs. Course Profile vs. Per-Assignment Variables

| Tier | Reuse Scope | Typical Fields |
| --- | --- | --- |
| **Reusable Standard** *(Bake in once)* | Institutional defaults | Boxed-title monochrome cover blueprint, A4 page setup, 1-in margins, TNR 12 pt / 1.5 / Justified, cover number suppression, Table-above / Figure-below captions, academic integrity & AI declaration defaults, IEEE override profile. |
| **Course / Semester Profile** *(Set once per course)* | Repeated across tasks in a semester | `[UNIVERSITY_NAME]`, `[FACULTY_NAME]`, `[COURSE_CODE]`, `[COURSE_NAME]`, `[SECTION]`, `[SEMESTER]`, `[LECTURER_NAME]`, language, citation style, submission channels (LMS, Teams, hardcopy), recurring team roster. |
| **Per-Assignment Variable** *(Extract from brief)* | Unique to one deliverable | `[ASSIGNMENT_TITLE]`, task weightage, mode (`individual` / `single_member` / `full_group_leader`), `[SUBMISSION_DATE]`, page/word min-max gates, mandatory sections, required external links (YouTube/GitHub/Live URL/Drive), ZIP structure & filename rule, cover overrides (`Sign`, `Phone`, Marks box, `FORM 1`), rubric criteria. |
