---
name: saga-canva-deck-builder
description: Build report-synced presentation slide outlines, speaker notes, and group presenter splits with Google Slides as the default; optional Canva MCP/blueprint (explicit consent or when the team already chose Canva) and PowerPoint .pptx fallback; strictly opt-in.
---

# SAGA Canva Deck Builder (`P1`)

## Purpose & Triggers

Load this skill only when a student explicitly asks for or confirms presentation slides, a pitch deck, or a slide update after the `SAGA.md` Section 0 Gate. Never auto-generate slides or side files on a zero-prompt upload.

## Required Inputs / Reads

- `outputs/state/canva-preferences.yaml` *(presentation preferences; check `canva_onboarding_completed` and `target_tool`)*
- `outputs/state/project-state.yaml` *(if present)*
- `outputs/state/tally-manifest.json` *(only if present; do not force-create)*
- Finalized or current report draft (`outputs/reports/[COURSE]_[TASK]_draft.md` or uploaded draft)
- `references/platform-app-guide.md`

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Create/Update only the requested slide deliverable(s):**
  1. `outputs/presentations/[COURSE]_[TASK]_canva-blueprint.md` *(slide-by-slide outline/blueprint; filename kept for compatibility across Google Slides, Canva, or PowerPoint modes)*
  2. `outputs/presentations/[COURSE]_[TASK]_speaker-notes.md` *(only when requested, required, or speaker notes style is not `none`)*
  3. Update `slides` statuses inside `outputs/state/tally-manifest.json` *(only if the manifest already exists or cross-deliverable sync is opted in)*
- Do NOT auto-create manifests, state files, or extra side artifacts.
- **No-filesystem fallback:** Emit clearly labeled file blocks with target paths and never claim local files were written.

## Workflow Steps

1. **Opt-In & First-Time Preference Gate:**
   - Run only after the student confirms slides. If `outputs/state/canva-preferences.yaml` is missing or `canva_onboarding_completed: false`, use skip-safe defaults from Tier 2 of `skills/saga-onboarding-profile/SKILL.md` with `target_tool: google_slides` (Google Slides default).
2. **Pull Canonical Facts Only From Existing Artifacts (Report ↔ Slides Sync):**
   - Load relevant canonical values from `outputs/state/tally-manifest.json` and `outputs/state/project-state.yaml` if present, otherwise from the report draft (name/tagline, problem metrics, objectives/modules, roles, architecture, pricing/market, results/KPIs, conclusions, roster, links).
   - Honor brief slide caps and time budgets—default pitch structure when pitching is requested: **10-slide deck, `≤ 7 min` pitch + `5 min` Q&A**; or 10–15 technical slides / 15-min group deck + 5-min Q&A as required.
3. **Generate Slide Outline / Blueprint (`[COURSE]_[TASK]_canva-blueprint.md`):**
   - Include a compact **Design & Style Header** (`visual_style`, `color_palette`, typography hierarchy, `[UMS_OFFICIAL_LOGO_PLACEHOLDER]` or project logo placement, aspect ratio `16:9`).
   - For every slide (`Slide 1..N`), output:
     - **Slide Title & One Key Message**
     - **On-Slide Copy** (strictly respecting `text_density`—default `minimal_visual_first`, concise bullets, zero prose walls)
     - **Visual / Layout Cue** (chart type, diagram slot, product screenshot slot, and **mandatory backup demo screenshot slots** in case live tech fails during pitch)
     - **Assigned Presenter & Time Budget** (respecting `group_presenter_split: auto_even_with_transitions` with seamless handoff cues)
4. **Generate Speaker Notes (`[COURSE]_[TASK]_speaker-notes.md`) When Requested:**
   - Match `speaker_notes_style` (`timed_cues`, `full_script`, or `none`) plus 3–5 anticipated Q&A prompts grounded strictly in verified report facts.
5. **Select Handoff Mode:**
   - **Default Google Slides Mode (`target_tool: google_slides`):** Hand off the concise slide-by-slide outline/blueprint + optional speaker notes so the student pastes/assembles directly in **Google Slides** at zero extra AI token cost.
   - **Optional Canva MCP Mode (`target_tool: canva_mcp`):** **Only** when Canva MCP tools exist in the active app **and** the student explicitly approves connecting/creating a design (or teammates already chose Canva and the user opts in). Create a new design or autofill a user-specified brand template (`reuse_template_or_brand_kit: true`)—never overwrite an existing design silently. If Canva tools are unavailable or declined, fall back cleanly to Google Slides outline or `canva_blueprint` without erroring.
   - **Canva Blueprint Fallback (`target_tool: canva_blueprint`):** Use only when teammates already chose Canva or the student asks for Canva.
   - **PowerPoint Fallback (`target_tool: pptx_outline` or brief-supplied `.pptx`):** Provide a structured `.pptx` slide outline matching the lecturer's template when a brief supplies/requires PowerPoint.

## Hard Stops & Academic Integrity

- Never invent traction metrics, user testimonials, or statistics absent from the report, `project-state.yaml`, or `tally-manifest.json`.
- Never claim a Canva design, `.pptx`, or Google Slides file was generated unless the host/tool actually succeeded.
- Never auto-fire slides on a zero-prompt file drop or fabricate content for empty sections—use `[TBD - waiting for <Member/Part> to complete]` or ask the student.

## Next-Skill Handoff

- Verify Report ↔ Slides ↔ Video alignment → `skills/saga-deliverable-sync/SKILL.md`
- Video walkthrough/pitch planning → `skills/saga-video-demo-planner/SKILL.md`
- Pre-submission audit → `skills/saga-rubric-preflight-qa/SKILL.md`
