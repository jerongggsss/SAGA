---
name: saga-deliverable-sync
description: Opt-in reconciliation and verification of Single-Source-of-Truth consistency ("tally") across Report, Slides, Code/System, and Video Script using outputs/state/tally-manifest.json when the student asks or confirms sync.
---

# SAGA Cross-Deliverable Sync (`P1`)

## Purpose & Triggers

Load this skill **strictly opt-in**: only when a student explicitly requests sync/consistency verification after the `SAGA.md` Section 0 Gate, or they confirm using `outputs/state/tally-manifest.json` when project facts change. Never auto-run it on a zero-prompt file drop or force-create sync artifacts from another skill.

## Required Inputs / Reads

- `outputs/state/tally-manifest.json` *(only if present; do not force-create unless sync is opted in)*
- `outputs/state/project-state.yaml` *(if present)*
- Only the available artifacts the student wants compared under `outputs/reports/`, `outputs/presentations/`, `outputs/videos/`, `outputs/code/`, `outputs/research/`, or uploaded files
- `references/platform-app-guide.md`

## Chat/App File-Creation Rule

Resolve output root per `references/platform-app-guide.md` (`workspace/outputs/` or `outputs/`).

- **Only after explicit sync opt-in, create/update what was requested:**
  1. `outputs/state/tally-manifest.json`
  2. `outputs/state/project-state.yaml` *(only when canonical facts change and student confirms)*
  3. `outputs/submissions/[TASK]_sync-diff.md`
- On zero-prompt drops, do NOT create or update any of these; wait for consent.
- **No-filesystem fallback:** Output updated manifest & sync-diff blocks with exact target paths without claiming disk persistence.

## Workflow Steps

1. **Resolve Single Source of Truth (SSOT):**
   - Read all **10 shared data points** in `tally-manifest.json` (`project_name_tagline`, `problem_and_validated_metrics`, `objectives_scope_modules`, `user_roles_workflows`, `architecture_diagrams_db`, `pricing_competitors_market`, `methodology_gantt`, `testing_performance_gtm_kpis`, `team_roster_contributions`, `external_links_citations`).
   - Confirm each `canonical_value` against its declared `source_of_truth`. If two artifacts conflict, report the conflict and ask the student which value is authoritative (do not guess).
2. **Cross-Artifact Comparison:**
   - Compare canonical values across **Report ↔ Slides ↔ Code/System ↔ Video Script** (plus internal report consistency: Cover ↔ Abstract ↔ Body ↔ Conclusion, Methodology ↔ Gantt Chart, Hardware List ↔ Implementation).
   - Detect real-world drifts: product/system name changed in body but stale in Conclusion or Slide 1; sensor/component omitted in one section; `FR-` ID format mismatch; outdated TAM/SAM/SOM or benchmark numbers in slides/video script; missing demo URL on cover page.
3. **Update Manifest & Emit Exact Patch Plan:**
   - Mark each deliverable field `in_sync`, `out_of_sync`, `pending`, or `na`, increment `version`, and populate `drift_flags`.
   - Treat any teammate section containing `[TBD - waiting for <Member/Part> to complete]` as **`pending`**, never as ready/synced.
   - Write `outputs/submissions/[TASK]_sync-diff.md` listing every drifted item with **exact file/section/slide/timestamp cue** to update.
4. **Apply Safe Updates Only With Consent:**
   - Only patch files/sections owned by the active user; when `workflow_mode: single_member`, **never silently overwrite teammates' locked slots (`SAGA_LOCKED_*`/`SAGA_SLOT`) or replace `[TBD - waiting for <Member/Part> to complete]` placeholders**—flag cross-slot mismatches for the Group Leader or mark pending instead.

## Hard Stops & Academic Integrity

- Never silently resolve conflicting quantitative metrics or experimental results by picking one arbitrarily—require student confirmation.
- Never modify teammates' locked `<!-- SAGA_LOCKED_* -->` or `<!-- SAGA_SLOT -->` sections in Single-Member Slot Mode, and never overwrite or fabricate `[TBD - waiting for <Member/Part> to complete]` content.

## Next-Skill Handoff

- Patch report sections → `skills/saga-report-builder/SKILL.md`
- Patch slide deck blueprint → `skills/saga-canva-deck-builder/SKILL.md`
- Patch video script/captions → `skills/saga-video-demo-planner/SKILL.md`
- Final pre-submission gate → `skills/saga-rubric-preflight-qa/SKILL.md`
