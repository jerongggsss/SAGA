<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { TUTORIAL_STEPS } from '../data/sagaData'
import StepIllustrationSvg from './StepIllustrationSvg.vue'

const activeIndex = shallowRef(0)

const currentStep = computed(() => TUTORIAL_STEPS[activeIndex.value])

function prevStep() {
  activeIndex.value = activeIndex.value === 0 ? TUTORIAL_STEPS.length - 1 : activeIndex.value - 1
}

function nextStep() {
  activeIndex.value = activeIndex.value === TUTORIAL_STEPS.length - 1 ? 0 : activeIndex.value + 1
}
</script>

<template>
  <section id="tutorial" class="section">
    <div class="container">
      <div class="section-header section-header--split">
        <div>
          <span class="folio-tag">03 / End-to-End Student Walkthrough</span>
          <h2 class="section-title">
            Seven steps from <em>brief drop</em> to verified submission
          </h2>
        </div>
        <p class="section-lead">
          Walk through the full SAGA lifecycle step by step. Every phase is engineered to keep your
          token footprint light, your group boundaries clean, and your final PDF compliant with
          lecturer overrides.
        </p>
      </div>

      <div class="tutorial-layout">
        <!-- Left Rail: 7 selectable editorial index entries -->
        <div class="step-rail" role="tablist" aria-label="SAGA 7-step tutorial">
          <button
            v-for="(step, idx) in TUTORIAL_STEPS"
            :key="step.num"
            type="button"
            role="tab"
            :aria-selected="activeIndex === idx"
            class="rail-item"
            :class="{ 'rail-item--active': activeIndex === idx }"
            @click="activeIndex = idx"
          >
            <span class="rail-item__num">{{ step.num }}</span>
            <span class="rail-item__copy">
              <span class="rail-item__phase">{{ step.phase }}</span>
              <span class="rail-item__title">{{ step.title }}</span>
            </span>
          </button>
        </div>

        <!-- Right Stage: Visual SVG Blueprint + Detailed Action Guide -->
        <article class="step-stage" role="tabpanel" aria-live="polite">
          <div class="step-stage__top">
            <div>
              <span class="badge badge--p0">STEP {{ currentStep.num }} · {{ currentStep.phase }}</span>
              <h3 class="step-stage__title">{{ currentStep.title }}</h3>
            </div>
            <div class="step-stage__nav">
              <button
                type="button"
                class="nav-step-btn"
                aria-label="Previous tutorial step"
                @click="prevStep"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
                </svg>
              </button>
              <span class="step-counter">{{ activeIndex + 1 }} / {{ TUTORIAL_STEPS.length }}</span>
              <button
                type="button"
                class="nav-step-btn"
                aria-label="Next tutorial step"
                @click="nextStep"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
                </svg>
              </button>
            </div>
          </div>

          <StepIllustrationSvg :kind="currentStep.svgKind" />

          <p class="step-stage__summary">{{ currentStep.summary }}</p>

          <div class="step-cards">
            <div class="step-card">
              <span class="step-card__label">WHAT YOU DO</span>
              <p>{{ currentStep.action }}</p>
            </div>
            <div class="step-card">
              <span class="step-card__label">ARTIFACT / TARGET</span>
              <code>{{ currentStep.artifact }}</code>
            </div>
          </div>

          <div class="step-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" />
              <path d="M12 8V12.5M12 16H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
            </svg>
            <span>{{ currentStep.note }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tutorial-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}

@media (min-width: 960px) {
  .tutorial-layout {
    grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
    align-items: start;
  }
}

.step-rail {
  display: flex;
  flex-direction: column;
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.rail-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 66px;
  padding: 0.85rem 1.1rem;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--border-rule);
  border-left: 4px solid transparent;
  text-align: left;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);
}

.rail-item:last-child {
  border-bottom: 0;
}

.rail-item:hover {
  background: var(--bg-subtle);
}

.rail-item--active {
  background: var(--bg-paper);
  border-left-color: var(--accent-vermilion);
}

.rail-item__num {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--ink-muted);
  min-width: 26px;
}

.rail-item--active .rail-item__num {
  color: var(--accent-vermilion);
}

.rail-item__copy {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
}

.rail-item__phase {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
}

.rail-item__title {
  font-size: 0.94rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.step-stage {
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-offset);
  padding: clamp(1.25rem, 3vw, 2rem);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.step-stage__top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.step-stage__title {
  margin: 0.5rem 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.55rem, 2.5vw, 2.05rem);
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink-primary);
}

.step-stage__nav {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.nav-step-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: var(--bg-paper);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-xs);
  color: var(--ink-primary);
  transition: background-color var(--dur-fast) var(--ease-out);
}

.nav-step-btn:hover {
  background: var(--bg-subtle);
}

.step-counter {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--ink-muted);
  min-width: 48px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.step-stage__summary {
  margin: 0;
  font-size: 0.98rem;
  color: var(--ink-secondary);
  line-height: 1.65;
}

.step-cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.9rem;
}

@media (min-width: 640px) {
  .step-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.step-card {
  padding: 0.9rem 1rem;
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-sm);
}

.step-card__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
  margin-bottom: 0.35rem;
}

.step-card p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-primary);
}

.step-card code {
  font-size: 0.82rem;
  color: var(--accent-cobalt);
  overflow-wrap: anywhere;
}

.step-note {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 0.95rem;
  background: var(--accent-cobalt-soft);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-xs);
  font-size: 0.88rem;
  color: var(--accent-cobalt);
  font-weight: 500;
}

.step-note svg {
  flex-shrink: 0;
}
</style>
