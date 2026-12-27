<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { FULL_QA_RUBRIC_CATALOG, HANDOFF_MATRIX, QA_CHECKLIST } from '../data/sagaData'

const checkedCodes = ref<string[]>(['QA-01', 'QA-02', 'QA-11', 'QA-15'])
const catalogOpen = shallowRef(false)
type CatalogFilter = 'ALL' | 'QA' | 'RB' | 'BLOCKER'
const catalogFilter = shallowRef<CatalogFilter>('ALL')

const filteredCatalog = computed(() => {
  if (catalogFilter.value === 'ALL') return FULL_QA_RUBRIC_CATALOG
  if (catalogFilter.value === 'BLOCKER') {
    return FULL_QA_RUBRIC_CATALOG.filter((item) => item.severity === 'BLOCKER')
  }
  return FULL_QA_RUBRIC_CATALOG.filter((item) => item.group === catalogFilter.value)
})

function toggleCheck(code: string) {
  if (checkedCodes.value.includes(code)) {
    checkedCodes.value = checkedCodes.value.filter((c) => c !== code)
  } else {
    checkedCodes.value = [...checkedCodes.value, code]
  }
}

const blockersRemaining = computed(() =>
  QA_CHECKLIST.filter((item) => item.severity === 'BLOCKER' && !checkedCodes.value.includes(item.code))
    .length
)

const verdict = computed(() =>
  blockersRemaining.value === 0 ? 'READY_FOR_EXPORT' : 'FIX_BLOCKERS_FIRST'
)
</script>

<template>
  <section id="preflight" class="section">
    <div class="container">
      <div class="section-header section-header--split">
        <div>
          <span class="folio-tag">06 / Handoffs &amp; Pre-Flight QA</span>
          <h2 class="section-title">
            Local-first tools, backed by an <em>18-point submission audit</em>
          </h2>
        </div>
        <p class="section-lead">
          Keep visual polish in the everyday tools students already use—Google Docs, Google Slides,
          and CapCut—then run <span class="code-pill">saga-rubric-preflight-qa</span> to eliminate
          silly rubric deductions before exporting PDF.
        </p>
      </div>

      <!-- Local-First Tool Handoff Cards -->
      <div class="handoff-grid">
        <article v-for="row in HANDOFF_MATRIX" :key="row.deliverable" class="handoff-card">
          <div class="handoff-card__icon" aria-hidden="true">
            <svg v-if="row.iconKind === 'doc'" width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M6 3.5H17L22 8.5V24.5H6V3.5Z" stroke="currentColor" stroke-width="1.7" />
              <path d="M17 3.5V8.5H22" stroke="currentColor" stroke-width="1.5" />
              <path d="M9.5 13H18.5M9.5 17H18.5M9.5 21H15" stroke="var(--accent-vermilion)" stroke-width="1.6" />
            </svg>
            <svg v-else-if="row.iconKind === 'slides'" width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="3.5" y="5.5" width="21" height="14" rx="1.5" stroke="currentColor" stroke-width="1.7" />
              <path d="M14 19.5V24M9.5 24H18.5" stroke="currentColor" stroke-width="1.7" />
              <rect x="7" y="9" width="6.5" height="6.5" stroke="var(--accent-cobalt)" stroke-width="1.5" />
              <path d="M16 10.5H21M16 14H20" stroke="currentColor" stroke-width="1.5" />
            </svg>
            <svg v-else-if="row.iconKind === 'video'" width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="3.5" y="6" width="21" height="15" rx="2" stroke="currentColor" stroke-width="1.7" />
              <path d="M12 10.5L17.8 13.5L12 16.5V10.5Z" fill="var(--accent-vermilion)" />
              <path d="M6.5 24H21.5" stroke="var(--accent-cobalt)" stroke-width="1.7" />
            </svg>
            <svg v-else width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M10 9.5L5.5 14L10 18.5M18 9.5L22.5 14L18 18.5M15.5 7L12.5 21" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" />
            </svg>
          </div>
          <h3>{{ row.deliverable }}</h3>
          <div class="handoff-card__primary">{{ row.primaryTool }}</div>
          <div class="handoff-card__alt">Also supports: {{ row.alternatives }}</div>
          <p class="handoff-card__desc">{{ row.handoffOutput }}</p>
          <span class="handoff-card__consent">{{ row.consentNote }}</span>
        </article>
      </div>

      <!-- Interactive Pre-Flight QA Checklist -->
      <div class="qa-board">
        <div class="qa-board__head">
          <div>
            <span class="qa-board__eyebrow">INTERACTIVE PRE-FLIGHT SIMULATOR · QA-01..QA-18 SAMPLE</span>
            <h3>Check off every BLOCKER before you click Export PDF</h3>
          </div>
          <div
            class="verdict-pill"
            :class="verdict === 'READY_FOR_EXPORT' ? 'verdict-pill--ready' : 'verdict-pill--fix'"
            aria-live="polite"
          >
            <svg v-if="verdict === 'READY_FOR_EXPORT'" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" />
            </svg>
            <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 7V13M12 17H12.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" />
              <path d="M12 3L21 19H3L12 3Z" stroke="currentColor" stroke-width="1.8" />
            </svg>
            <span>{{ verdict }}</span>
          </div>
        </div>

        <div class="qa-grid">
          <button
            v-for="item in QA_CHECKLIST"
            :key="item.code"
            type="button"
            role="checkbox"
            :aria-checked="checkedCodes.includes(item.code)"
            class="qa-item"
            :class="{ 'qa-item--checked': checkedCodes.includes(item.code) }"
            @click="toggleCheck(item.code)"
          >
            <span class="qa-checkbox" aria-hidden="true">
              <svg v-if="checkedCodes.includes(item.code)" width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" />
              </svg>
            </span>
            <span class="qa-item__content">
              <span class="qa-item__top">
                <code class="qa-code">{{ item.code }}</code>
                <span class="qa-cat">{{ item.category }}</span>
                <span
                  class="badge"
                  :class="item.severity === 'BLOCKER' ? 'badge--p0' : 'badge--amber'"
                >
                  {{ item.severity }}
                </span>
              </span>
              <span class="qa-item__title">{{ item.title }}</span>
              <span class="qa-item__catches">{{ item.catches }}</span>
            </span>
          </button>
        </div>

        <div class="qa-footer">
          <span class="qa-reminder">
            <strong>Export Reminder:</strong> In Google Docs, always confirm
            <code>File -&gt; Page setup -&gt; A4 (21.0 x 29.7 cm)</code> (or US Letter for IEEE
            2-column override) before exporting your final PDF.
          </span>
          <div class="qa-footer__right">
            <span class="qa-progress">
              {{ checkedCodes.length }} / {{ QA_CHECKLIST.length }} verified ·
              {{ blockersRemaining }} blocker{{ blockersRemaining === 1 ? '' : 's' }} left
            </span>
            <button
              type="button"
              class="btn btn--secondary qa-catalog-toggle"
              :aria-expanded="catalogOpen"
              aria-controls="full-qa-catalog"
              @click="catalogOpen = !catalogOpen"
            >
              <span>{{ catalogOpen ? 'Hide Full 29-Rule Catalog' : 'View All 18 QA + 11 Rubric Gates' }}</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                :style="{ transform: catalogOpen ? 'rotate(180deg)' : 'rotate(0deg)' }"
              >
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
              </svg>
            </button>
          </div>
        </div>

        <div v-if="catalogOpen" id="full-qa-catalog" class="catalog-drawer">
          <div class="catalog-toolbar">
            <div class="catalog-filters" role="group" aria-label="Filter complete QA and rubric catalog">
              <button
                type="button"
                class="catalog-pill"
                :aria-pressed="catalogFilter === 'ALL'"
                :class="{ 'catalog-pill--active': catalogFilter === 'ALL' }"
                @click="catalogFilter = 'ALL'"
              >
                All Rules (29)
              </button>
              <button
                type="button"
                class="catalog-pill"
                :aria-pressed="catalogFilter === 'QA'"
                :class="{ 'catalog-pill--active': catalogFilter === 'QA' }"
                @click="catalogFilter = 'QA'"
              >
                QA-01..18 Defects (18)
              </button>
              <button
                type="button"
                class="catalog-pill"
                :aria-pressed="catalogFilter === 'RB'"
                :class="{ 'catalog-pill--active': catalogFilter === 'RB' }"
                @click="catalogFilter = 'RB'"
              >
                RB-01..11 Rubric Gates (11)
              </button>
              <button
                type="button"
                class="catalog-pill"
                :aria-pressed="catalogFilter === 'BLOCKER'"
                :class="{ 'catalog-pill--active': catalogFilter === 'BLOCKER' }"
                @click="catalogFilter = 'BLOCKER'"
              >
                Blockers Only
              </button>
            </div>
            <span class="catalog-source">Source: <code>references/rubric-anti-traps.md</code></span>
          </div>

          <div class="catalog-list">
            <div v-for="entry in filteredCatalog" :key="entry.code" class="catalog-row">
              <div class="catalog-row__meta">
                <code>{{ entry.code }}</code>
                <span
                  class="badge"
                  :class="entry.severity === 'BLOCKER' ? 'badge--p0' : 'badge--amber'"
                >
                  {{ entry.severity }}
                </span>
              </div>
              <div class="catalog-row__body">
                <strong>{{ entry.title }}</strong>
                <p>{{ entry.rule }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.handoff-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin-bottom: 2.25rem;
}

@media (min-width: 640px) {
  .handoff-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1080px) {
  .handoff-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.handoff-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border-rule);
  border-radius: var(--radius-sm);
}

.handoff-card__icon {
  color: var(--ink-primary);
  margin-bottom: 0.25rem;
}

.handoff-card h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.28rem;
  font-weight: 600;
  line-height: 1.2;
}

.handoff-card__primary {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent-cobalt);
}

.handoff-card__alt {
  font-size: 0.8rem;
  color: var(--ink-muted);
}

.handoff-card__desc {
  margin: 0.25rem 0 0;
  font-size: 0.88rem;
  color: var(--ink-secondary);
}

.handoff-card__consent {
  margin-top: auto;
  padding-top: 0.7rem;
  border-top: 1px dashed var(--border-rule);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent-vermilion);
}

.qa-board {
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-offset);
  overflow: hidden;
}

.qa-board__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.4rem;
  background: var(--bg-subtle);
  border-bottom: 1.5px solid var(--border-strong);
}

.qa-board__eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.71rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
  margin-bottom: 0.25rem;
}

.qa-board__head h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.55rem;
  font-weight: 600;
}

.verdict-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.95rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: var(--radius-xs);
  border: 1.5px solid currentColor;
}

.verdict-pill--ready {
  color: var(--accent-verified);
  background: var(--accent-verified-soft);
}

.verdict-pill--fix {
  color: var(--accent-vermilion);
  background: var(--accent-vermilion-soft);
}

.qa-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 780px) {
  .qa-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.qa-item {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  padding: 1.15rem 1.35rem;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--border-rule);
  text-align: left;
  transition: background-color var(--dur-fast) var(--ease-out);
}

@media (min-width: 780px) {
  .qa-item:nth-child(odd) {
    border-right: 1px solid var(--border-rule);
  }
}

.qa-item:hover {
  background: var(--bg-paper);
}

.qa-item--checked {
  background: color-mix(in srgb, var(--accent-verified-soft) 45%, var(--bg-card));
}

.qa-checkbox {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-top: 2px;
  flex-shrink: 0;
  border: 1.8px solid var(--border-strong);
  border-radius: var(--radius-xs);
  background: var(--bg-card);
  color: var(--bg-card);
  transition: background-color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out);
}

.qa-item--checked .qa-checkbox {
  background: var(--accent-verified);
  border-color: var(--accent-verified);
  color: #ffffff;
}

.qa-item__content {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.qa-item__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.qa-code {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink-primary);
}

.qa-cat {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-muted);
}

.qa-item__title {
  font-weight: 600;
  font-size: 0.96rem;
  color: var(--ink-primary);
}

.qa-item__catches {
  font-size: 0.85rem;
  color: var(--ink-secondary);
}

.qa-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.95rem 1.4rem;
  background: var(--bg-paper);
  font-size: 0.86rem;
}

.qa-reminder {
  color: var(--ink-secondary);
}

.qa-reminder code {
  color: var(--accent-cobalt);
  font-size: 0.81rem;
}

.qa-progress {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--ink-primary);
  font-variant-numeric: tabular-nums;
}

.qa-footer__right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
}

.qa-catalog-toggle {
  min-height: 44px;
  padding: 0.45rem 0.9rem;
  font-size: 0.82rem;
}

.qa-catalog-toggle svg {
  transition: transform var(--dur-fast) var(--ease-out);
}

.catalog-drawer {
  border-top: 1.5px solid var(--border-strong);
  background: var(--bg-card);
  padding: 1.25rem 1.4rem;
}

.catalog-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.1rem;
}

.catalog-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.catalog-pill {
  min-height: 44px;
  padding: 0.4rem 0.78rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-xs);
  color: var(--ink-secondary);
}

.catalog-pill:not(.catalog-pill--active):hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
  background: var(--bg-subtle);
}

.catalog-pill--active,
.catalog-pill--active:hover {
  background: var(--control-active-bg);
  border-color: var(--control-active-border);
  color: var(--control-active-ink);
}

.catalog-source {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--ink-muted);
}

.catalog-source code {
  color: var(--accent-cobalt);
}

.catalog-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
}

@media (min-width: 820px) {
  .catalog-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.catalog-row {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.85rem 1rem;
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-sm);
}

.catalog-row__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.catalog-row__meta code {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--ink-primary);
}

.catalog-row__body strong {
  display: block;
  font-size: 0.92rem;
  color: var(--ink-primary);
  margin-bottom: 0.2rem;
}

.catalog-row__body p {
  margin: 0;
  font-size: 0.83rem;
  color: var(--ink-secondary);
  line-height: 1.5;
}
</style>
