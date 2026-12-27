---
name: saga-onboarding-profile
description: Run compact, skip-safe student profile setup, first-time presentation preference intake (Google Slides default; optional Canva/PPTX), and Tier 3 per-assignment quick checks only when needed - never auto-interrogate on a zero-prompt file drop.
---

# SAGA Onboarding & Preference Intake (`P0`)

## Purpose & Triggers

Never run this intake automatically when a student drops assignment files with no prompt—apply the **Zero-Prompt Pause-and-Ask Gate** in `SAGA.md` first.

Load this skill only when:

- A student explicitly starts setup or asks to update preferences, and `outputs/state/student-profile.yaml` does not exist.
- A confirmed slide/presentation request arrives for the first time and `outputs/state/canva-preferences.yaml` is missing or `canva_onboarding_completed: false`.
- The student explicitly asks to set up or change their profile, tools, cover-page/style defaults, or presentation preferences.

## Required Inputs / Reads

- `templates/student-profile.template.yaml`
- `templates/canva-preferences.template.yaml` *(presentation preferences; filename kept for compatibility)*
- `references/platform-app-guide.md`
- Existing `outputs/state/student-profile.yaml` and `outputs/state/canva-preferences.yaml` (if updating)

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` if `workspace/` exists, otherwise `outputs/`).

- **Write/Update only after explicit setup or a confirmed presentation task:**
  1. `outputs/state/student-profile.yaml` *(Student Profile & configurable `document_style_defaults`)*
  2. `outputs/state/canva-preferences.yaml` *(Presentation Preferences — created only when a confirmed slide/pitch request needs it or the user asks to configure presentations)*
- **No-filesystem fallback:** If the chat host cannot write files locally, emit the completed YAML block(s) labeled with their exact target paths (`Target Path: outputs/state/student-profile.yaml` / `outputs/state/canva-preferences.yaml`) and never claim they were written to disk.

## Workflow Steps

Ask **only missing fields** in one compact, grouped message. State clearly at the top: *"Reply with brief answers or say **`default`** / **`skip`** to use sensible defaults and proceed immediately."*

### 1. Tier 1 — One-Time Student Profile *(Skip if `onboarding_completed: true`)*

1. **Identity mode:** Keep safe placeholders (`[STUDENT_NAME]`, `[MATRIC_NO]`) for manual paste in Google Docs (`identity_mode: placeholder`, *default*), or store local autofill values in gitignored `outputs/state/` (`local`)?
2. **Institution & faculty:** Default university/faculty/programme (or keep placeholders)?
3. **Language & editor:** Auto-match brief language *(default: EN)* and `primary_report_editor: google_docs` with A4 export *(default)*, or MS Word / Markdown?
4. **Citation, cover & style defaults:** Fallback citation style (**Harvard** default; brief always overrides), `use_ums_fki_cover: true`, `auto_generate_cover_page: true`, `local_ums_header_dir: "images/"`, `default_slides_tool: "google_slides"`, `include_signature_col_when_required: true`, and configurable `document_style_defaults` (A4 `21.0 x 29.7 cm`, `1 in` margins, Times New Roman `12 pt` solid black everywhere including all headings, `1.5` line spacing, justified body, all-white tables with bold black header text and thin black `0.5 pt` borders, blank header, bottom-center native page-number-only footer with Different first page, native auto-updating TOC, no em-dashes/decorative lines/colored banners, footnotes off by default)?

### 2. Tier 2 — First-Time Presentation Preferences *(Ask ONLY on a confirmed first slide/pitch request when `canva_onboarding_completed: false`)*

1. **Target tool (`target_tool`):** **Google Slides** (`google_slides`, *default*), optional Canva connector (`canva_mcp`, explicit consent first), low-token Canva Markdown blueprint fallback (`canva_blueprint`, only when teammates already chose Canva), or `pptx_outline` when a lecturer supplies/requires `.pptx`?
2. **Slide cap & style:** `default_slide_cap` / `default_time_limit_min` (`follow_brief` default) and `visual_style` / `color_palette` (`clean_academic`, `modern_pitch`, `dark_tech`, or `institutional`)?
3. **Density & speaker notes:** `text_density` (`minimal_visual_first` *default* vs. `moderate_detail`) and `speaker_notes_style` (`timed_cues` *default* vs. `full_script` vs. `none`)?
4. **Cover, brand & group split:** Logo placeholder on Slide 1 *(default)*; `reuse_template_or_brand_kit` (`false` fresh deck *default* vs. `true` with `brand_kit_or_template_ref`); `group_presenter_split` (`auto_even_with_transitions` *default* vs. `manual`)?

### 3. Tier 3 — Per-Assignment Quick Check *(only when needed after the Pause-and-Ask Gate, not automatically on every upload)*

1. **Solo or Group?** `Individual` | `Group — Single-Member Slot` (`single_member`, specify section/module) | `Group — Leader Integration` (`full_group_leader`).
2. **Rubric provided?** Rubric uploaded with the brief, or missing (generate `[UNVERIFIED]` brief-inferred checklist)?
3. **Standalone or Chained?** New standalone task, or continuation of an existing project in `outputs/state/` (within-semester or cross-semester)?
4. **Target deliverables now?** Report only; Report + Slides (Google Slides default, or Canva/PPTX if preferred/required); or Full Pack only if explicitly requested (Report + Slides + Video + Code). Generate only the confirmed items.

### 4. Persist & Proceed

- Clone `templates/student-profile.template.yaml` → `outputs/state/student-profile.yaml` (`onboarding_completed: true`).
- When Step 2 ran, clone `templates/canva-preferences.template.yaml` → `outputs/state/canva-preferences.yaml` (`canva_onboarding_completed: true`).
- Proceed immediately to the student's confirmed task without extra confirmation loops.

## Hard Stops & Academic Integrity

- **Never request or store** passwords, API keys, LMS credentials, mobile phone numbers, or teammate handwritten signatures.
- Never nag if the student skips questions—apply sensible defaults transparently and move forward.
- Never trigger a long onboarding questionnaire on a zero-prompt file drop; wait for the Pause-and-Ask Gate reply first.

## Next-Skill Handoff

- New/uploaded brief or rubric → `skills/saga-assignment-analyzer/SKILL.md`
- Presentation/Canva request (after Step 2 completes) → `skills/saga-canva-deck-builder/SKILL.md`
- Direct report drafting with existing project state → `skills/saga-report-builder/SKILL.md`
