# Group Assignment Dual-Mode Template (Shared Locked vs. Role-Scoped Slots)

> **Operating Modes:**
>
> - **Single-Member Slot Mode (`single_member`):** Edit **ONLY** inside your assigned `<!-- SAGA_SLOT: MEMBER_X -->` block. Leave all `<!-- SAGA_LOCKED_START/END -->` sections and teammates' slots completely untouched so your section pastes cleanly into the shared Google Doc.
> - **Leader / Full-Group Integration Mode (`full_group_leader`):** Unlock shared sections, merge all teammates' completed slots, strip slot markers and personal names from headings, unify tone/citations/numbering, and run `saga-rubric-preflight-qa`.
>
> **Supported Split Patterns:**
>
> 1. **Module-based split** (e.g., 1–2 distinct non-overlapping system or UAT modules per member)
> 2. **Analytical-role split** (e.g., Macroeconomic Analyst, Policy Analyst, Financial-Market Analyst, Editor/Presenter)
> 3. **Competitor / channel / interview-quota split** (e.g., ≥1 competitor profile, ≥1 customer interview, ≥1 GTM channel & content piece per member)
> 4. **Chapter / section split** (e.g., assigned essay chapter, design act, or technical component section)

---

<!-- SAGA_LOCKED_START: SHARED_METADATA -->

## Shared Project Constants (Read-Only in Single-Member Mode)

- **Canonical System / Project Name:** `[PROJECT_NAME]`
- **Locked Citation Style:** `[Harvard (default) / APA7 / IEEE / BM-Footnote]`
- **Locked Requirement ID Prefix:** `[FR-01 .. FR-NN]`
- **Locked Figure / Table Numbering:** `[Sequential: Figure 1..N / Table 1..N]`
- **Cover Page & TOC:** Maintained in shared Google Doc using `templates/ums-fki-cover-page.md` (A4 `21.0 x 29.7 cm`, `1 in` margins, Times New Roman `12 pt` everywhere incl. headings, all-white tables, native auto-updating TOC, blank header, bottom-center page number with `Different first page`).

<!-- SAGA_LOCKED_END: SHARED_METADATA -->

---

<!-- SAGA_LOCKED_START: SHARED_FRONT_MATTER -->

## 1.0 Introduction & Shared System Overview

[Shared / Locked Section — maintained by Group Leader or agreed baseline in `outputs/state/project-state.yaml`. Do not rewrite in Single-Member Slot Mode.]

<!-- SAGA_LOCKED_END: SHARED_FRONT_MATTER -->

---

<!-- SAGA_SLOT: MEMBER_1 (UNTOUCHED PLACEHOLDER — DO NOT OVERWRITE) -->

## 2.0 [Teammate Slot — Member 1: Assigned Section / Module]

[Reserved for Member 1. Leave untouched in Single-Member Mode.]

<!-- SAGA_SLOT_END: MEMBER_1 -->

---

<!-- SAGA_SLOT: MEMBER_X (ACTIVE WRITABLE SLOT) -->

## 3.0 [Assigned Section / Module Title — Remove Personal Name Before Final Merge]

*Draft ONLY the active member's assigned content here, inheriting locked entity names, `FR-xx` IDs, figure/table caption style, and citation style from `outputs/state/project-state.yaml`.*

### 3.1 [Subsection Title]

`[Write assigned technical/analytical content here]`

### Ready-to-Merge Additions (For Group Leader)

- **Contribution Row to Paste:** `Member X | [Assigned Section / Module] | [Brief summary of completed tasks]`
- **References to Merge (Locked Style Only, Zero AI Notes):**
  - `[Add clean references cited in this slot]`

<!-- SAGA_SLOT_END: MEMBER_X -->

---

<!-- SAGA_SLOT: MEMBER_N (UNTOUCHED PLACEHOLDER — DO NOT OVERWRITE) -->

## 4.0 [Teammate Slot — Remaining Members]

[Reserved for remaining teammates. Leave untouched in Single-Member Mode.]

<!-- SAGA_SLOT_END: MEMBER_N -->

---

<!-- SAGA_LOCKED_START: SHARED_BACK_MATTER -->

## 5.0 Unified Conclusion & Recommendations

[Shared / Locked Section — reconciled by Group Leader against all merged slots and `tally-manifest.json` so conclusions match body entities and results.]

## References

[Unified single-style bibliography deduplicated and sorted during Leader Integration Mode.]

## Appendices

- **Appendix A:** Individual Contribution Statement *(see `templates/ai-use-declaration.template.md`)*
- **Appendix B:** AI Use Declaration *(see `templates/ai-use-declaration.template.md`)*

<!-- SAGA_LOCKED_END: SHARED_BACK_MATTER -->
