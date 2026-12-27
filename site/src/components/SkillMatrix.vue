<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { SAGA_SKILLS, type SagaSkill } from '../data/sagaData'
import SkillGlyphSvg from './SkillGlyphSvg.vue'

type Filter = 'ALL' | 'P0' | 'P1'

const activeFilter = shallowRef<Filter>('ALL')
const selectedSkillId = shallowRef<string>(SAGA_SKILLS[2].id)

const filteredSkills = computed(() => {
  if (activeFilter.value === 'ALL') return SAGA_SKILLS
  return SAGA_SKILLS.filter((s) => s.priority === activeFilter.value)
})

const selectedSkill = computed<SagaSkill>(
  () => SAGA_SKILLS.find((s) => s.id === selectedSkillId.value) ?? SAGA_SKILLS[0]
)

function setFilter(filter: Filter) {
  activeFilter.value = filter
  if (!filteredSkills.value.some((s) => s.id === selectedSkillId.value)) {
    selectedSkillId.value = filteredSkills.value[0].id
  }
}
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <div class="section-header section-header--split">
        <div>
          <span class="folio-tag">04 / Modular Skill Pack</span>
          <h2 class="section-title">
            Eight focused skills—<em>loaded strictly on demand</em>
          </h2>
        </div>
        <p class="section-lead">
          Rather than one bloated prompt, SAGA routes your confirmed request to the single matching
          <span class="code-pill">SKILL.md</span> file across four core <span class="code-pill">P0</span>
          and four opt-in <span class="code-pill">P1</span> workflows.
        </p>
      </div>

      <!-- Filter controls -->
      <div class="skill-toolbar">
        <div class="filter-group" role="group" aria-label="Filter skills by priority tier">
          <button
            type="button"
            class="filter-btn"
            :aria-pressed="activeFilter === 'ALL'"
            :class="{ 'filter-btn--active': activeFilter === 'ALL' }"
            @click="setFilter('ALL')"
          >
            All Skills (8)
          </button>
          <button
            type="button"
            class="filter-btn"
            :aria-pressed="activeFilter === 'P0'"
            :class="{ 'filter-btn--active': activeFilter === 'P0' }"
            @click="setFilter('P0')"
          >
            P0 · Core Pack (4)
          </button>
          <button
            type="button"
            class="filter-btn"
            :aria-pressed="activeFilter === 'P1'"
            :class="{ 'filter-btn--active': activeFilter === 'P1' }"
            @click="setFilter('P1')"
          >
            P1 · Opt-In Delivery (4)
          </button>
        </div>
        <span class="toolbar-count" aria-live="polite">
          Showing {{ filteredSkills.length }} of {{ SAGA_SKILLS.length }} verified skills
        </span>
      </div>

      <!-- Asymmetric Swiss Grid: Cards + Inspector Drawer -->
      <div class="skill-workspace">
        <div class="skill-grid">
          <button
            v-for="skill in filteredSkills"
            :key="skill.id"
            type="button"
            class="skill-card"
            :aria-pressed="selectedSkillId === skill.id"
            :class="{ 'skill-card--selected': selectedSkillId === skill.id }"
            @click="selectedSkillId = skill.id"
          >
            <div class="skill-card__head">
              <SkillGlyphSvg :kind="skill.iconKind" />
              <span
                class="badge"
                :class="skill.priority === 'P0' ? 'badge--p0' : 'badge--p1'"
              >
                {{ skill.priority }}
              </span>
            </div>
            <h3 class="skill-card__title">{{ skill.title }}</h3>
            <p class="skill-card__summary">{{ skill.summary }}</p>
            <span class="skill-card__path">{{ skill.id }}</span>
          </button>
        </div>

        <!-- Skill Spec Dossier -->
        <aside class="skill-dossier" aria-live="polite">
          <div class="dossier__top">
            <span
              class="badge"
              :class="selectedSkill.priority === 'P0' ? 'badge--p0' : 'badge--p1'"
            >
              {{ selectedSkill.priority }} SPECIFICATION
            </span>
            <h3 class="dossier__title">{{ selectedSkill.title }}</h3>
            <code class="dossier__path">{{ selectedSkill.path }}</code>
          </div>

          <div class="dossier__section">
            <span class="dossier__label">WHEN IT TRIGGERS</span>
            <p>{{ selectedSkill.trigger }}</p>
          </div>

          <div class="dossier__section">
            <span class="dossier__label">ON-DEMAND REFERENCES READ</span>
            <ul class="dossier__list">
              <li v-for="refPath in selectedSkill.reads" :key="refPath">
                <code>{{ refPath }}</code>
              </li>
            </ul>
          </div>

          <div class="dossier__section">
            <span class="dossier__label">CONFIRMED OUTPUT TARGETS</span>
            <ul class="dossier__list">
              <li v-for="out in selectedSkill.outputs" :key="out">
                <code>{{ out }}</code>
              </li>
            </ul>
          </div>

          <div class="dossier__guardrail">
            <span class="dossier__guardrail-tag">HARD-STOP INTEGRITY GUARDRAIL</span>
            <p>{{ selectedSkill.guardrail }}</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  margin-bottom: 1.4rem;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-btn {
  min-height: 44px;
  padding: 0.5rem 0.95rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  background: var(--bg-card);
  border: 1.5px solid var(--border-rule);
  border-radius: var(--radius-xs);
  color: var(--ink-secondary);
  transition: border-color var(--dur-fast) var(--ease-out);
}

.filter-btn:not(.filter-btn--active):hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
  background: var(--bg-subtle);
}

.filter-btn--active,
.filter-btn--active:hover {
  background: var(--control-active-bg);
  border-color: var(--control-active-border);
  color: var(--control-active-ink);
}

.toolbar-count {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.skill-workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .skill-workspace {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.75fr);
    align-items: start;
  }
}

.skill-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}

@media (min-width: 640px) {
  .skill-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.skill-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 1.2rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border-rule);
  border-radius: var(--radius-sm);
  text-align: left;
  transition:
    border-color var(--dur-fast) var(--ease-out),
    transform var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
}

.skill-card:hover {
  border-color: var(--border-strong);
}

.skill-card--selected {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-offset);
  transform: translate(-1.5px, -1.5px);
}

.skill-card__head {
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.skill-card__title {
  margin: 0.25rem 0 0;
  font-family: var(--font-serif);
  font-size: 1.28rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ink-primary);
}

.skill-card__summary {
  margin: 0;
  font-size: 0.88rem;
  color: var(--ink-secondary);
  line-height: 1.55;
}

.skill-card__path {
  margin-top: auto;
  padding-top: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--accent-cobalt);
}

.skill-dossier {
  position: sticky;
  top: calc(var(--nav-height) + 1.25rem);
  background: var(--bg-ink-panel);
  color: var(--ink-on-dark);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.dossier__title {
  margin: 0.6rem 0 0.35rem;
  font-family: var(--font-serif);
  font-size: 1.65rem;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink-on-dark);
}

.dossier__path {
  display: block;
  font-size: 0.76rem;
  color: var(--syn-key);
  overflow-wrap: anywhere;
}

.dossier__section {
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-ink-panel);
}

.dossier__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-on-dark-muted);
  margin-bottom: 0.45rem;
}

.dossier__section p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-on-dark);
}

.dossier__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.dossier__list code {
  font-size: 0.78rem;
  color: var(--syn-string);
  overflow-wrap: anywhere;
}

.dossier__guardrail {
  padding: 0.9rem 1rem;
  background: rgba(232, 111, 92, 0.12);
  border: 1px solid rgba(232, 111, 92, 0.45);
  border-radius: var(--radius-sm);
}

.dossier__guardrail-tag {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--syn-alert);
  margin-bottom: 0.3rem;
}

.dossier__guardrail p {
  margin: 0;
  font-size: 0.87rem;
  color: var(--ink-on-dark);
}
</style>
