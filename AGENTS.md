# SAGA — Codex / Agent Adapter

Read and follow `SAGA.md` as the master router for all academic tasks in this repository.

## Agent Execution Notes

- **Immediate trigger gate:** When assignment files are `@`-mentioned or uploaded with no prompt, apply the **Zero-Prompt Pause-and-Ask Gate**, **Strict Opt-In Rule**, and **Targeted Lazy & Chunked Reading** from `SAGA.md` immediately before writing or reading additional files.
- **Load skills from:** `skills/<skill-name>/SKILL.md` (routed via `SAGA.md`).
- **Load shared standards from:** `references/` and `templates/` on demand instead of duplicating guidance.
- **Auto-generate outputs under:** `workspace/outputs/` (if `workspace/` exists) or `outputs/` at the repository/session root, following `references/platform-app-guide.md`.
- **Privacy guardrail:** Never commit or copy private coursework, personal identifiers, or generated `outputs/` into tracked repository files; `.gitignore` protects `FKI ASSIGNMENT/`, `.saga-local/`, `workspace/`, and `outputs/`.
- **External tools:** Ask for explicit student approval before connecting or writing through optional external integrations (e.g., Canva).
