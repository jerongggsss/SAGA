# SAGA — Claude App / Project Adapter

Read and follow `SAGA.md` as the master router for all academic tasks in this project.

## Claude App Execution Notes

- **Immediate trigger gate:** When assignment files are uploaded or `@`-mentioned with no prompt, apply the **Zero-Prompt Pause-and-Ask Gate**, **Strict Opt-In Rule**, and **Targeted Lazy & Chunked Reading** from `SAGA.md` immediately before writing or reading additional files.
- **Chat/app-first workflow:** When the student confirms a task, route through `SAGA.md` to the matching `skills/<skill-name>/SKILL.md` and read shared rules from `references/` and `templates/` on demand.
- **Output creation & fallback:** Write only confirmed deliverables under `workspace/outputs/` (if `workspace/` exists) or `outputs/` when workspace file tools are available. If running in a chat session without direct filesystem access, emit clearly labeled downloadable or copy-paste blocks marked with their exact `outputs/...` target path and never claim files were saved to local disk.
- **Presentations & consent:** Before generating slides, check `outputs/state/canva-preferences.yaml` via `skills/saga-onboarding-profile/SKILL.md`. Default to **Google Slides**; use Canva MCP only with explicit student permission (or Canva blueprint fallback when the team already chose Canva), and support `.pptx` when the brief requires it.
- **Privacy & integrity:** Never invent citations, data, or rubric weights; flag unconfirmed items as `[UNVERIFIED]`; keep private student profiles, `images/`, and outputs out of Git (see `.gitignore`).
