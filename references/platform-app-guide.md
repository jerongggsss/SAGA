# Chat / App-First Platform & Local Tool Handoff Guide

SAGA is designed **chat/app-first** for students uploading assignment materials directly into **Claude app**, **Codex**, or **Google Antigravity**—without requiring an IDE terminal or developer setup.

## 1. Output Root & On-Demand Creation Rule

When a student confirms a deliverable or explicitly requests a SAGA skill, create and update only the requested deliverable(s) under the session's output root (creating subfolders on demand). Never auto-fire all skills or generate side files on a zero-prompt upload (see `SAGA.md` Section 0).

- **Path Resolution Rule:**
  - If `workspace/` exists in the active working directory, write to **`workspace/outputs/`**.
  - Otherwise (standard chat/app session), write directly to **`outputs/`** at the session root.
  - Never scatter generated files outside those two documented roots.

```text
outputs/                     # (or workspace/outputs/ when workspace/ exists)
├── state/                   # student-profile.yaml, canva-preferences.yaml, project-state.yaml, tally-manifest.json
├── research/                # source ledgers, verification notes, clean reference lists
├── reports/                 # Google Docs-ready .md / .docx report drafts
├── presentations/           # Presentation slide outlines/blueprints (Google Slides default; Canva/PPTX optional), speaker notes, presenter splits
├── diagrams/                # Mermaid / PlantUML / draw.io diagram specs (DFD, ERD, UML, flows)
├── code/                    # Source code & database.sql ONLY when brief mandates code
├── videos/                  # Timed scripts, shot lists, .srt captions, CapCut/local editor guides
├── templates/               # Reusable cover pages & group-slot skeletons
└── submissions/             # Pre-flight QA reports, Video_Link.txt, ZIP staging checklists
```

### Targeted Reading & Chunked Processing Rule

- Do NOT scan entire folders or dump many PDFs at once. Read only `SAGA.md`, optional `student-profile.yaml` defaults, the directly relevant brief/rubric pages first, then target draft chunks, and the **single** matching skill.
- If a file is corrupted, scanned-image-only, or too large to parse safely, stop cleanly and ask the student for the needed excerpt or section instead of guessing.

### No-Filesystem Fallback & Editing Target Choice

If the active chat host (e.g., a pure web/mobile chat session) cannot write files to local disk directly:

1. Clarify the student's preferred target: edit in **Google Docs** in place, generate **`.docx`**, or output clean **`.md` / copy-paste text**.
2. Output clearly delimited, downloadable, or copy-paste-ready file blocks labeled with their exact target path (e.g., `Target Path: outputs/reports/<slug>.md`).
3. **Never claim a file was saved to disk** if the environment did not persist it; instead, tell the student where to save the file locally.

## 2. Multi-Platform Usage Notes

| Platform | Entrypoint | How Students Use SAGA |
| --- | --- | --- |
| **Claude app** | `CLAUDE.md` → `SAGA.md` + `skills/` | Upload brief/rubric/draft files into a Claude Project or chat; Claude follows `SAGA.md`, generates downloadable/workspace `outputs/...` files, and requests permission before using any connected MCP (e.g., Canva). |
| **Codex** | `AGENTS.md` → `SAGA.md` + `skills/` | Open repository/session and upload or reference coursework files; Codex creates/updates only confirmed `outputs/...` deliverables directly while keeping `outputs/` gitignored. |
| **Google Antigravity** | `SAGA.md` + `skills/` | Attach brief/rubric files in chat; Antigravity loads the matching skill from `skills/`, writes `outputs/...` directly, and asks consent before calling optional external MCP tools. |

## 3. Local-First, Low-Token Tool Handoff Matrix

Keep AI token usage low and student ownership high by generating compact, structured handoff artifacts instead of regenerating heavy visual/media files in chat:

| Deliverable | Primary Student Tool | SAGA Low-Token Handoff |
| --- | --- | --- |
| **Written Reports** | **Google Docs** *(default; `.docx` or `.md`/copy-paste when requested)* | Generate clean Google Docs-ready Markdown (or `.docx` when requested/supported, or copy-paste text in free web chats) with an auto-generated UMS/FKI cover page (`templates/ums-fki-cover-page.md`), native auto-updating TOC, and explicit **A4 (`21.0 x 29.7 cm`)** pre-export checklist. Polish layout locally in Google Docs. |
| **Presentations / Pitch Decks** | **Google Slides** *(default; Canva or PowerPoint `.pptx` when required)* | Suggest **Google Slides** by default with a concise slide outline + speaker notes. Switch to **Canva MCP** only with explicit student consent (or low-token Markdown Canva blueprint fallback when teammates already chose Canva); use **PowerPoint `.pptx`** when the brief provides/requires it. |
| **Demo / Pitch Videos (Brief Duration/Format)** | **Self-recorded footage + CapCut / OBS / Shotcut / Kdenlive / DaVinci Resolve** | Student records authentic screen/voice walkthrough; SAGA generates timed script, shot list, overlay cues, `.srt` captions, and step-by-step local editing checklist only when requested or brief-mandated. |
| **Code / Technical Files** | Local runtime / GitHub | Generate **only** when brief mandates executable code/SQL; include custom-branding & AI-transparency defense notes. |

## 4. Live-Document Integrity & Automation Cleanup (Google Docs / `.docx`)

- **One live source of truth:** Once editing begins, keep one live document; never paste an older draft back over a cleaned doc.
- **Preserve real content:** Every update pass must preserve existing Page 1 signed rosters, embedded handwritten signatures, and existing figures/diagrams.
- **Post-automation verification:** After automated edits/image insertions, verify `0` leftover `[ANCHOR_*]` tokens, `0` stray non-Times New Roman fonts (including inside table XML), `0` collapsed single-line code/JSON boxes, and that the embedded figure count matches captions/list. Remind the user to clear temporary `tmp-img-*` Drive files if any were created.

## 5. Pre-Submission Visual & Access Checklist (End of Google Docs / `.docx` Polish)

- Confirm `File → Page setup → A4 (21.0 x 29.7 cm)` and `1 in` (`2.54 cm`) margins.
- Confirm native **Bottom-Center Page Numbers** (`Insert → Page elements → Page numbers`) with **Different first page** checked; header must be blank.
- Click **Refresh (`↻`)** on the native **Table of Contents** (`Insert → Page elements → Table of contents`) after final edits so headings and page numbers match rendered pages.
- Check table wrapping (no mid-word breaks, no split rows, no broken checkboxes) and hardcopy legibility of wide screenshots/tables.
- Test every external Google Drive/Sheets/prototype link in an **incognito window** (`Anyone with the link → Viewer`) so evaluators never hit "Request access".
- Verify hard gates (minimum page count, abstract word cap, PDF size cap), cross-deliverable number tally (Report ↔ Slides ↔ Video ↔ Code), and strip browser download suffixes like `(1)` / `(2)` from submission filenames.

## 6. Explicit Permission & Privacy Rules

- **Always ask student approval** before connecting or invoking external MCP integrations (e.g., Canva, Google Drive) or performing external write actions.
- Keep `FKI ASSIGNMENT/`, `.saga-local/`, `images/`, `workspace/`, and `outputs/` strictly private and excluded via `.gitignore`.
