# UMS / FKI Standard Auto-Generated Cover Page Template

> **Usage & Override Rule:**
>
> - **Auto-generated default:** SAGA automatically builds this ready-to-submit monochrome cover page on every standard report/draft unless overridden by an official lecturer form (`FORM 1`), an IEEE 2-column paper (`templates/ieee-paper-override.md`), or a short lab sheet.
> - **Lecturer override wins:** If the brief supplies an official cover sheet (e.g., `FORM 1`, Faculty declaration form, or IEEE 2-column paper), use that official format instead of this default template.
> - **Local header image (`images/`):** When generating local `.docx` files, check `images/` locally for the official UMS header image and embed it centered (~40–50% page width). Keep `[UMS_OFFICIAL_LOGO_PLACEHOLDER]` with a 1-line manual insert hint when `images/` is missing/empty or when editing in plain Google Docs/chat output. Never commit `images/` to Git.
> - **Preserve-on-update rule:** When checking/updating an existing draft, NEVER overwrite real signed teammate rosters, embedded handwritten signatures, or real figures—only fix wrong-course headers, literal placeholders, and duplicate cover pages.
> - **Missing details:** Ask the student to fill in any missing roster/title/lecturer fields using clean bracketed placeholders—never invent names, matric numbers, or dates.
> - **Page setup:** Set page size to **A4 (`21.0 x 29.7 cm`)**, white background, black borders, and **suppress page numbering on Page 1** (`Different first page`).

---

## Visual Layout Wireframe (Monochrome Black-on-White Vertical Stack)

```text
+-------------------------------------------------------------------+
|                                                                   |
|               [UMS_OFFICIAL_LOGO_PLACEHOLDER]                     |
|         (Insert Official Horizontal Crest + Wordmark)             |
|                                                                   |
|                        [FACULTY_NAME]                             |
|                 [COURSE_CODE] - [COURSE_NAME]                     |
|                         [SECTION]                                 |
|                     [SEMESTER / SESSION]                          |
|                [DELIVERABLE_TYPE / TASK_LABEL]                    |
|              [GROUP_NO / TEAM_NAME]  (If Group)                   |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  |                     [ASSIGNMENT_TITLE]                      |  |
|  |               [PROJECT_SUBTITLE]  (Optional)                |  |
|  +-------------------------------------------------------------+  |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  |  LINK VIDEO / DEMO: [EXTERNAL_LINK]  (Only if required)     |  |
|  +-------------------------------------------------------------+  |
|                                                                   |
|           [INSERT APPROPRIATE ROSTER TABLE BELOW]                 |
|                                                                   |
|                  PREPARED FOR: [LECTURER_NAME]                    |
|                  SUBMISSION DATE: [SUBMISSION_DATE]               |
|                                                                   |
|                                      [ TOTAL MARKS:   / XX ]*     |
+-------------------------------------------------------------------+
(*Include Marks Box only when required, e.g., BM compulsory essays.)
```

---

## Copy-Paste Block for Google Docs / Word

**[UMS_OFFICIAL_LOGO_PLACEHOLDER]** *(Center-align image; ~40–50% page width)*

**[FACULTY_NAME]** *(Optional — bold ALL CAPS, centered)*
**[COURSE_CODE] - [COURSE_NAME]** *(Bold ALL CAPS, centered)*
**SECTION [SECTION_NO]** *(Optional — bold ALL CAPS, centered)*
**[SEMESTER_SESSION]** *(Bold ALL CAPS, centered)*
**[DELIVERABLE_TYPE / TASK_LABEL]** *(e.g., INDIVIDUAL ASSIGNMENT / GROUP PROJECT — bold ALL CAPS, centered)*
**[GROUP_NO / TEAM_NAME]** *(Remove for individual submissions)*

| **[ASSIGNMENT_TITLE]**<br>*[PROJECT_SUBTITLE — remove if unused]* |
| :---: |

(*Format above as a 1×1 full-width table with thin solid black border and generous vertical cell padding.*)

### Optional Video / Demo Link Box *(Remove if not required)*

| **LINK VIDEO / DEMO** | `[EXTERNAL_LINK_PLACEHOLDER — verify clickable before export]` |
| :--- | :--- |

---

## Student / Group Roster Table Variants *(Select ONE of the 5 variants & delete the others)*

### Variant 1 — Individual (2 Columns)

| FULL NAME | MATRIC NUMBER |
| :--- | :--- |
| `[STUDENT_NAME]` | `[MATRIC_NO]` |

### Variant 2 — Individual (3 Columns, Numbered)

| No. | Full Name | Matric No. |
| :---: | :--- | :--- |
| 1. | `[STUDENT_NAME]` | `[MATRIC_NO]` |

### Variant 3 — Group Standard (3 Columns)

| No. | Full Name | Matrics |
| :---: | :--- | :--- |
| 1. | `[STUDENT_NAME_1]` | `[MATRIC_NO_1]` |
| 2. | `[STUDENT_NAME_2]` | `[MATRIC_NO_2]` |
| 3. | `[STUDENT_NAME_3]` | `[MATRIC_NO_3]` |

### Variant 4 — Group with Signatures (4 Columns)

(*Use only when brief requires member signatures; insert signature images locally inside Google Docs — never commit signatures to Git.*)

| No. | Full Name | Matrics | Sign |
| :---: | :--- | :--- | :---: |
| 1. | `[STUDENT_NAME_1]` | `[MATRIC_NO_1]` | `[SIGN_LOCAL]` |
| 2. | `[STUDENT_NAME_2]` | `[MATRIC_NO_2]` | `[SIGN_LOCAL]` |

### Variant 5 — Bahasa Melayu Compulsory Essay (5 Columns + Marks Box)

| BIL. | NAMA AHLI KUMPULAN | NO. MATRIK | NO. TELEFON | TANDATANGAN |
| :---: | :--- | :--- | :--- | :---: |
| 1. | `[STUDENT_NAME_1]` | `[MATRIC_NO_1]` | `[PHONE_LOCAL]` | `[SIGN_LOCAL]` |
| 2. | `[STUDENT_NAME_2]` | `[MATRIC_NO_2]` | `[PHONE_LOCAL]` | `[SIGN_LOCAL]` |

*Bottom-right diagonal-slash grading box (include when required by BM essay brief):*

```text
+-----------------------+
|  JUMLAH MARKAH:  / XX |
+-----------------------+
```

---

## Optional Footer Metadata *(Include when required by brief or formal reports)*

**PREPARED FOR:** `[LECTURER_NAME]`
**SUBMISSION DATE:** `[SUBMISSION_DATE]`
