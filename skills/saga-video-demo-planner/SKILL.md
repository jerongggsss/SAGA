---
name: saga-video-demo-planner
description: Opt-in planner for student self-recorded demo, walkthrough, or pitch videos at the exact brief duration/format with synced narration scripts, shot lists, .srt captions, and local CapCut/OBS/open-source editing guides.
---

# SAGA Video Demo Planner (`P1`)

## Purpose & Triggers

Load this skill **only when strictly opted in**: the brief explicitly mandates a recorded video, or the student explicitly requests a video script/shot list after confirming the `SAGA.md` Section 0 Gate. Never auto-generate video side files on a zero-prompt file drop.

## Required Inputs / Reads

- `outputs/state/project-state.yaml` *(if present)*
- `outputs/state/tally-manifest.json` *(if present; do not force-create)*
- `outputs/state/student-profile.yaml` *(preferred local video editor & screen recorder)*
- Current report draft (`outputs/reports/[COURSE]_[TASK]_draft.md`) and slide blueprint (`outputs/presentations/[COURSE]_[TASK]_canva-blueprint.md`), if they exist
- The brief's exact video duration/format section
- `references/platform-app-guide.md`

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Create only what the student requested/confirmed:**
  1. `outputs/videos/[COURSE]_[TASK]_script-and-shotlist.md` *(requested script/shot list)*
  2. `outputs/videos/[COURSE]_[TASK]_captions.srt` *(only when captions are requested or brief-mandated)*
  3. `outputs/videos/[COURSE]_[TASK]_capcut-guide.md` *(only when an editing guide is requested)*
- Do NOT auto-create `Video_Link.txt`, update `tally-manifest.json`, or add other side files unless explicitly requested/opted in.
- **No-filesystem fallback:** Emit labeled file blocks with target paths and never claim local files were written.

## Workflow Steps

1. **Lock Exact Brief Time Budget & Format:**
   - Use **exactly** the duration cap and delivery format stated in the brief (e.g., `60–90s`, `2–3 min`, `3–5 min`, or a mandated `.avi` movie duration); never substitute a default length. Ask if the brief is silent.
   - Confirm narration rules (student's own voice) and mandatory items to show on screen (compilation/execution, core user flow, error handling, multi-role login, performance results).
   - Calculate spoken word budget (~130–145 words/min for clear student narration) so the script fits comfortably inside the limit.
2. **Build Synced Script & Shot List (`[COURSE]_[TASK]_script-and-shotlist.md`):**
   - Pull canonical titles, features, metrics, and presenter names from existing state/manifest files only if present; otherwise verify against the report draft.
   - Structure a timestamped table: `Timecode | Visual Source (Webcam / Screen Recording / Slide Overlay / Live Demo Step) | On-Screen Action & Zoom/Callout Cue | Spoken Narration | Presenter`.
   - Include a **pre-recording checklist** (close private tabs, pre-load live prototype/database, test microphone, verify sample data only—no real personal data on screen).
3. **Generate Local Editing Guide (`[COURSE]_[TASK]_capcut-guide.md`) Only If Requested:**
   - Tailor concise step-by-step assembly instructions to the student's preferred local tool (**CapCut**, **OBS**, **Shotcut**, **Kdenlive**, or **DaVinci Resolve**): track layout, audio normalization, and exact format export per brief.
   - Remind the student to verify any required upload is viewable in an incognito window and to paste the link where the brief requires (e.g., `Video_Link.txt` or Report Cover) themselves.
4. **Generate Valid `.srt` Captions (`[COURSE]_[TASK]_captions.srt`) Only When Requested:**
   - Output properly numbered subtitle cues (`1..N`) with valid `HH:MM:SS,mmm --> HH:MM:SS,mmm` timecodes synchronized to the narration script (short readable lines ≤2 lines per cue).

## Hard Stops & Academic Integrity

- **Student records their own authentic demo and voice**—never suggest faking live functionality, fabricating execution outputs, or impersonating the student's voice/face.
- Never claim a video was rendered or uploaded; the student records, edits locally, uploads, and inserts the verified clickable URL.
- Do not auto-create video scripts, captions, guides, link files, or manifest updates unless the brief mandates them or the student opts in.

## Next-Skill Handoff

- Verify Script ↔ Slides ↔ Report alignment → `skills/saga-deliverable-sync/SKILL.md`
- Final pre-submission check (including clickable video link check) → `skills/saga-rubric-preflight-qa/SKILL.md`
