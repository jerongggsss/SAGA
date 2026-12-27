<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { GATE_SCENARIOS, type GateScenario } from '../data/sagaData'

const activeScenarioId = shallowRef<GateScenario['id']>('group-member')
const confirmed = shallowRef(false)

const scenario = computed(
  () => GATE_SCENARIOS.find((s) => s.id === activeScenarioId.value) ?? GATE_SCENARIOS[0]
)

function selectScenario(id: GateScenario['id']) {
  activeScenarioId.value = id
  confirmed.value = false
}

function onScenarioKeydown(event: KeyboardEvent, idx: number) {
  let nextIdx = idx
  if (event.key === 'ArrowRight') nextIdx = (idx + 1) % GATE_SCENARIOS.length
  else if (event.key === 'ArrowLeft')
    nextIdx = (idx - 1 + GATE_SCENARIOS.length) % GATE_SCENARIOS.length
  else if (event.key === 'Home') nextIdx = 0
  else if (event.key === 'End') nextIdx = GATE_SCENARIOS.length - 1
  else return

  event.preventDefault()
  selectScenario(GATE_SCENARIOS[nextIdx].id)
  document.getElementById(`scenario-tab-${GATE_SCENARIOS[nextIdx].id}`)?.focus()
}

/* Interactive Gate Reply Composer */
type ComposerMode = 'solo' | 'slot' | 'leader' | 'audit'
type ComposerStage = 'draft' | 'final'
type ComposerFormat = 'gdocs' | 'docx' | 'md'
type ExtraDeliverable = 'slides' | 'video' | 'research' | 'sync'

const composerMode = shallowRef<ComposerMode>('slot')
const composerStage = shallowRef<ComposerStage>('draft')
const composerFormat = shallowRef<ComposerFormat>('gdocs')
const composerExtras = ref<ExtraDeliverable[]>([])
const composerCopied = shallowRef(false)

function toggleExtra(item: ExtraDeliverable) {
  if (composerExtras.value.includes(item)) {
    composerExtras.value = composerExtras.value.filter((x) => x !== item)
  } else {
    composerExtras.value = [...composerExtras.value, item]
  }
}

const composedReply = computed(() => {
  const modeText: Record<ComposerMode, string> = {
    solo: 'Individual assignment (fresh)',
    slot: 'Group member only — my assigned section only (leave teammates locked & mark unfinished parts [TBD])',
    leader: 'Group Leader — merge & harmonize uploaded drafts (preserve real signatures & keep [TBD] for missing slots)',
    audit: 'Audit attached draft first against the rubric without overwriting real rosters or figures',
  }
  const stageText =
    composerStage.value === 'draft'
      ? 'working draft/outline first'
      : 'submission-ready final polish'
  const delivs = [
    'Report',
    ...(composerExtras.value.includes('slides') ? ['Slides (Google Slides default)'] : []),
    ...(composerExtras.value.includes('video') ? ['Demo Video script & shot list'] : []),
    ...(composerExtras.value.includes('research') ? ['Verified Research Source Ledger'] : []),
    ...(composerExtras.value.includes('sync') ? ['Opt-in Cross-Deliverable Sync check'] : []),
  ]
  const formatText: Record<ComposerFormat, string> = {
    gdocs: 'Google Docs-ready A4 Markdown',
    docx: 'local .docx',
    md: 'clean copy-paste .md',
  }
  return `${modeText[composerMode.value]}. Goal: ${stageText}. Deliverables now: ${delivs.join(' + ')}. Target format: ${formatText[composerFormat.value]}.`
})

const composedSkills = computed(() => {
  const skills: string[] = []
  if (composerMode.value === 'audit') {
    skills.push('skills/saga-rubric-preflight-qa/SKILL.md')
  } else {
    skills.push('skills/saga-report-builder/SKILL.md')
  }
  if (composerExtras.value.includes('research')) skills.push('skills/saga-research-synthesizer/SKILL.md')
  if (composerExtras.value.includes('slides')) skills.push('skills/saga-canva-deck-builder/SKILL.md')
  if (composerExtras.value.includes('video')) skills.push('skills/saga-video-demo-planner/SKILL.md')
  if (composerExtras.value.includes('sync')) skills.push('skills/saga-deliverable-sync/SKILL.md')
  return skills
})

async function copyComposedReply() {
  try {
    await navigator.clipboard.writeText(composedReply.value)
    composerCopied.value = true
    window.setTimeout(() => {
      composerCopied.value = false
    }, 2200)
  } catch {
    composerCopied.value = false
  }
}
</script>

<template>
  <section id="gate-demo" class="section">
    <div class="container">
      <div class="section-header section-header--split">
        <div>
          <span class="folio-tag">02 / Interactive Gate Lab</span>
          <h2 class="section-title">
            See why SAGA <em>pauses</em> before writing a single word
          </h2>
        </div>
        <p class="section-lead">
          Ordinary AI chats immediately dump generic essays and overwrite teammate files when you
          drop a PDF. Test SAGA’s <strong>Section 0 Pause-and-Ask Gate</strong> across four real
          university scenarios below.
        </p>
      </div>

      <!-- Scenario selector strip -->
      <div class="scenario-strip" role="tablist" aria-label="Select an assignment scenario">
        <button
          v-for="(item, idx) in GATE_SCENARIOS"
          :id="`scenario-tab-${item.id}`"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="activeScenarioId === item.id"
          :tabindex="activeScenarioId === item.id ? 0 : -1"
          class="scenario-pill"
          :class="{ 'scenario-pill--active': activeScenarioId === item.id }"
          @click="selectScenario(item.id)"
          @keydown="onScenarioKeydown($event, idx)"
        >
          <span class="scenario-pill__tag">{{ item.tag }}</span>
          <span class="scenario-pill__label">{{ item.label }}</span>
        </button>
      </div>

      <!-- Interactive two-column transcript + routing outcome console -->
      <div class="sim-grid">
        <!-- Left: Simulated Chat Transcript -->
        <div class="sim-console">
          <div class="sim-console__header">
            <span class="sim-status" :class="confirmed ? 'sim-status--go' : 'sim-status--pause'">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="5" fill="currentColor" />
              </svg>
              <span>{{ confirmed ? 'CONFIRMED · SKILL EXECUTING' : '§0 PAUSE-AND-ASK GATE · 0 FILES WRITTEN' }}</span>
            </span>
            <span class="sim-console__filecount">{{ scenario.attachedFiles.length }} files attached</span>
          </div>

          <div class="sim-body">
            <!-- Student Drop -->
            <div class="msg msg--student">
              <div class="msg__role">STUDENT UPLOAD</div>
              <div class="file-row">
                <span v-for="file in scenario.attachedFiles" :key="file" class="file-chip">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 3H14L19 8V21H6V3Z" stroke="currentColor" stroke-width="1.8" />
                    <path d="M14 3V8H19" stroke="currentColor" stroke-width="1.8" />
                  </svg>
                  {{ file }}
                </span>
              </div>
              <p class="msg__drop">{{ scenario.studentDrop }}</p>
            </div>

            <!-- SAGA Light Scan + Gate Pause -->
            <div class="msg msg--saga">
              <div class="msg__role">SAGA · LIGHT BRIEF/RUBRIC SCAN</div>
              <ul class="detect-list">
                <li v-for="d in scenario.sagaDetects" :key="d">{{ d }}</li>
              </ul>

              <div class="gate-questions">
                <span class="gate-questions__label">SAGA PAUSES AND ASKS:</span>
                <p v-for="q in scenario.gateMessage" :key="q">{{ q }}</p>
              </div>
            </div>

            <!-- Student Reply (unlocked on click) -->
            <div v-if="confirmed" class="msg msg--reply">
              <div class="msg__role">STUDENT CONFIRMS SCOPE</div>
              <p>“{{ scenario.sampleReply }}”</p>
            </div>

            <div class="sim-controls">
              <button
                type="button"
                class="btn"
                :class="confirmed ? 'btn--on-dark-secondary' : 'btn--on-dark'"
                @click="confirmed = !confirmed"
              >
                <svg v-if="!confirmed" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 4L20 12L6 20V4Z" fill="currentColor" />
                </svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12A8 8 0 1 1 7.2 18.4M4 12V7M4 12H9" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" />
                </svg>
                <span>
                  {{ confirmed ? 'Reset to Gate Pause' : 'Send Student Reply & Route Skill' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right: Live Routing & File Guard Inspector -->
        <aside class="sim-inspector" aria-live="polite">
          <div class="inspector-block">
            <span class="inspector-label">ACTIVE ROUTED SKILL</span>
            <div class="inspector-route" :class="{ 'inspector-route--locked': !confirmed }">
              <code v-if="confirmed">{{ scenario.routedSkill }}</code>
              <span v-else>Waiting at SAGA.md §0 Gate — no skill fired yet.</span>
            </div>
          </div>

          <div class="inspector-block">
            <span class="inspector-label">CONFIRMED OUTPUTS WRITTEN</span>
            <ul v-if="confirmed" class="inspector-list inspector-list--created">
              <li v-for="file in scenario.createdOutputs" :key="file">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" />
                </svg>
                <code>{{ file }}</code>
              </li>
            </ul>
            <p v-else class="inspector-empty">
              <code>0 files written</code> — safe to inspect brief conflicts and confirm deliverables first.
            </p>
          </div>

          <div class="inspector-block">
            <span class="inspector-label">STRICT OPT-IN · INTENTIONALLY SKIPPED</span>
            <ul class="inspector-list inspector-list--skipped">
              <li v-for="skip in scenario.skippedSideFiles" :key="skip">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" />
                </svg>
                <span>{{ skip }}</span>
              </li>
            </ul>
          </div>

          <!-- Compact SVG signal meter -->
          <svg
            viewBox="0 0 320 56"
            fill="none"
            aria-hidden="true"
            class="gate-meter-svg"
          >
            <rect x="1" y="1" width="318" height="54" rx="4" fill="var(--bg-paper)" stroke="var(--border-rule)" />
            <circle cx="28" cy="28" r="7" fill="var(--accent-cobalt)" />
            <text x="42" y="25" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-muted)">SCAN</text>
            <text x="42" y="37" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--ink-primary)">CHUNKED</text>

            <line x1="94" y1="28" x2="128" y2="28" stroke="var(--ink-primary)" stroke-width="1.5" />
            <rect
              x="130"
              y="14"
              width="66"
              height="28"
              rx="3"
              :fill="confirmed ? 'var(--accent-verified-soft)' : 'var(--accent-vermilion-soft)'"
              :stroke="confirmed ? 'var(--accent-verified)' : 'var(--accent-vermilion)'"
              stroke-width="1.5"
            />
            <text
              x="141"
              y="32"
              font-family="var(--font-mono)"
              font-size="9"
              font-weight="700"
              :fill="confirmed ? 'var(--accent-verified)' : 'var(--accent-vermilion)'"
            >
              {{ confirmed ? 'OPENED' : 'PAUSED' }}
            </text>

            <line
              x1="196"
              y1="28"
              x2="232"
              y2="28"
              :stroke="confirmed ? 'var(--accent-verified)' : 'var(--border-rule)'"
              stroke-width="1.6"
              :class="{ 'svg-flow': confirmed }"
            />
            <circle
              cx="244"
              cy="28"
              r="7"
              :fill="confirmed ? 'var(--accent-verified)' : 'var(--bg-subtle)'"
              :stroke="confirmed ? 'var(--accent-verified)' : 'var(--border-rule)'"
              stroke-width="1.5"
            />
            <text x="258" y="25" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-muted)">WRITE</text>
            <text x="258" y="37" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--ink-primary)">
              {{ confirmed ? 'SCOPED' : 'LOCKED' }}
            </text>
          </svg>
        </aside>
      </div>

      <!-- Interactive Gate Reply Composer -->
      <div class="composer-card">
        <div class="composer-card__head">
          <div>
            <span class="composer-eyebrow">HANDS-ON TOOL · COPY-READY GATE REPLY COMPOSER</span>
            <h3 class="composer-title">Compose your own 1-line SAGA reply for tonight’s assignment</h3>
          </div>
          <span class="badge badge--p1">STRICT OPT-IN PREVIEW</span>
        </div>

        <div class="composer-controls">
          <fieldset class="composer-group">
            <legend>1. Assignment Mode</legend>
            <div class="chip-row">
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerMode === 'solo'"
                :class="{ 'choice-chip--active': composerMode === 'solo' }"
                @click="composerMode = 'solo'"
              >
                Solo Brief
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerMode === 'slot'"
                :class="{ 'choice-chip--active': composerMode === 'slot' }"
                @click="composerMode = 'slot'"
              >
                Group Member Slot
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerMode === 'leader'"
                :class="{ 'choice-chip--active': composerMode === 'leader' }"
                @click="composerMode = 'leader'"
              >
                Group Leader Merge
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerMode === 'audit'"
                :class="{ 'choice-chip--active': composerMode === 'audit' }"
                @click="composerMode = 'audit'"
              >
                Audit Existing Draft
              </button>
            </div>
          </fieldset>

          <fieldset class="composer-group">
            <legend>2. Stage &amp; Output Format</legend>
            <div class="chip-row">
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerStage === 'draft'"
                :class="{ 'choice-chip--active': composerStage === 'draft' }"
                @click="composerStage = 'draft'"
              >
                Working Draft
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerStage === 'final'"
                :class="{ 'choice-chip--active': composerStage === 'final' }"
                @click="composerStage = 'final'"
              >
                Submission-Ready
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerFormat === 'gdocs'"
                :class="{ 'choice-chip--active': composerFormat === 'gdocs' }"
                @click="composerFormat = 'gdocs'"
              >
                Google Docs A4
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerFormat === 'docx'"
                :class="{ 'choice-chip--active': composerFormat === 'docx' }"
                @click="composerFormat = 'docx'"
              >
                .docx
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerFormat === 'md'"
                :class="{ 'choice-chip--active': composerFormat === 'md' }"
                @click="composerFormat = 'md'"
              >
                Copy-Paste .md
              </button>
            </div>
          </fieldset>

          <fieldset class="composer-group">
            <legend>3. Opt-In P1 Extras (Unchecked = Never Generated)</legend>
            <div class="chip-row">
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerExtras.includes('slides')"
                :class="{ 'choice-chip--active': composerExtras.includes('slides') }"
                @click="toggleExtra('slides')"
              >
                + Slides
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerExtras.includes('video')"
                :class="{ 'choice-chip--active': composerExtras.includes('video') }"
                @click="toggleExtra('video')"
              >
                + Demo Video Plan
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerExtras.includes('research')"
                :class="{ 'choice-chip--active': composerExtras.includes('research') }"
                @click="toggleExtra('research')"
              >
                + Research Ledger
              </button>
              <button
                type="button"
                class="choice-chip"
                :aria-pressed="composerExtras.includes('sync')"
                :class="{ 'choice-chip--active': composerExtras.includes('sync') }"
                @click="toggleExtra('sync')"
              >
                + 10-Point Tally Sync
              </button>
            </div>
          </fieldset>
        </div>

        <div class="composer-output">
          <div class="composer-output__reply">
            <span class="composer-output__label">PASTE AFTER SAGA PAUSES AT SECTION 0</span>
            <p aria-live="polite">“{{ composedReply }}”</p>
          </div>
          <div class="composer-output__footer">
            <div class="composer-skills">
              <span class="composer-skills__label">SKILLS TRIGGERED:</span>
              <code v-for="sk in composedSkills" :key="sk">{{ sk }}</code>
            </div>
            <button type="button" class="btn btn--on-dark" @click="copyComposedReply">
              <span>{{ composerCopied ? 'Reply Copied!' : 'Copy Gate Reply' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.scenario-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
  margin-bottom: 1.5rem;
}

@media (min-width: 820px) {
  .scenario-strip {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.scenario-pill {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.22rem;
  min-height: 64px;
  padding: 0.85rem 1rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border-rule);
  border-radius: var(--radius-sm);
  text-align: left;
  transition:
    border-color var(--dur-fast) var(--ease-out),
    transform var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
}

.scenario-pill:hover {
  border-color: var(--border-strong);
}

.scenario-pill--active {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-offset-vermilion);
  transform: translate(-1px, -1px);
}

.scenario-pill__tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--accent-vermilion);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.scenario-pill__label {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--ink-primary);
}

.sim-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}

@media (min-width: 980px) {
  .sim-grid {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
    align-items: stretch;
  }
}

.sim-console {
  background: var(--bg-ink-panel);
  color: var(--ink-on-dark);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.sim-console__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.78rem 1.1rem;
  background: var(--bg-ink-panel-elevated);
  border-bottom: 1px solid var(--border-ink-panel);
  font-family: var(--font-mono);
  font-size: 0.74rem;
}

.sim-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 700;
}

.sim-status--pause {
  color: var(--syn-flag);
}

.sim-status--go {
  color: var(--syn-string);
}

.sim-console__filecount {
  color: var(--ink-on-dark-muted);
}

.sim-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  flex: 1;
}

.msg {
  padding: 0.95rem 1.05rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-ink-panel);
}

.msg--student {
  background: rgba(255, 255, 255, 0.03);
}

.msg--saga {
  background: rgba(142, 184, 255, 0.05);
  border-left: 3px solid var(--accent-vermilion);
}

.msg--reply {
  background: rgba(124, 200, 162, 0.09);
  border-left: 3px solid var(--syn-string);
}

.msg--reply p {
  margin: 0.35rem 0 0;
  color: var(--ink-on-dark);
  font-weight: 500;
}

.msg__role {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-on-dark-muted);
  margin-bottom: 0.5rem;
}

.file-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.55rem;
}

.file-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.22rem 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--syn-key);
  background: rgba(142, 184, 255, 0.11);
  border: 1px solid rgba(142, 184, 255, 0.28);
  border-radius: var(--radius-xs);
}

.msg__drop {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.84rem;
  color: var(--ink-on-dark-muted);
}

.detect-list {
  margin: 0 0 0.85rem;
  padding-left: 1.1rem;
  font-size: 0.86rem;
  color: var(--ink-on-dark-muted);
}

.detect-list li {
  margin-bottom: 0.25rem;
}

.gate-questions {
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-ink-panel);
}

.gate-questions__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.71rem;
  font-weight: 700;
  color: var(--syn-alert);
  margin-bottom: 0.4rem;
}

.gate-questions p {
  margin: 0 0 0.35rem;
  font-size: 0.9rem;
  color: var(--ink-on-dark);
}

.gate-questions p:last-child {
  margin-bottom: 0;
}

.sim-controls {
  margin-top: auto;
  padding-top: 0.35rem;
}

.sim-inspector {
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.inspector-block {
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--border-rule);
}

.inspector-block:last-of-type {
  border-bottom: 0;
  padding-bottom: 0;
}

.inspector-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
  margin-bottom: 0.5rem;
}

.inspector-route {
  padding: 0.7rem 0.85rem;
  background: var(--accent-verified-soft);
  border: 1px solid var(--accent-verified);
  border-radius: var(--radius-xs);
  font-size: 0.84rem;
  color: var(--accent-verified);
  font-weight: 600;
  overflow-wrap: anywhere;
}

.inspector-route--locked {
  background: var(--accent-amber-soft);
  border-color: var(--accent-amber);
  color: var(--accent-amber);
}

.inspector-empty {
  margin: 0;
  font-size: 0.89rem;
  color: var(--ink-secondary);
}

.inspector-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
  font-size: 0.86rem;
}

.inspector-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.inspector-list svg {
  margin-top: 2px;
  flex-shrink: 0;
}

.inspector-list--created {
  color: var(--accent-verified);
}

.inspector-list--created code {
  color: var(--ink-primary);
  font-size: 0.82rem;
  overflow-wrap: anywhere;
}

.inspector-list--skipped {
  color: var(--ink-muted);
}

.gate-meter-svg {
  margin-top: auto;
  width: 100%;
  height: auto;
  display: block;
}

/* Interactive Gate Reply Composer */
.composer-card {
  margin-top: 1.75rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.composer-card__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding: 1.15rem 1.35rem;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border-rule);
}

.composer-eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--accent-vermilion);
  margin-bottom: 0.2rem;
}

.composer-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.composer-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.15rem;
  padding: 1.3rem 1.35rem;
}

@media (min-width: 960px) {
  .composer-controls {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.composer-group {
  margin: 0;
  padding: 0;
  border: 0;
}

.composer-group legend {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-muted);
  margin-bottom: 0.6rem;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.choice-chip {
  min-height: 44px;
  padding: 0.45rem 0.78rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--ink-secondary);
  background: var(--bg-paper);
  border: 1.25px solid var(--border-rule);
  border-radius: var(--radius-xs);
  transition: border-color var(--dur-fast) var(--ease-out);
}

.choice-chip:not(.choice-chip--active):hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
  background: var(--bg-subtle);
}

.choice-chip--active,
.choice-chip--active:hover {
  background: var(--control-active-bg);
  border-color: var(--control-active-border);
  color: var(--control-active-ink);
}

.composer-output {
  background: var(--bg-ink-panel);
  color: var(--ink-on-dark);
  padding: 1.25rem 1.35rem;
  border-top: 1.5px solid var(--border-strong);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.composer-output__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--syn-flag);
  margin-bottom: 0.4rem;
}

.composer-output__reply p {
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.58;
  color: var(--ink-on-dark);
}

.composer-output__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-ink-panel);
}

.composer-skills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.6rem;
  flex: 1 1 320px;
}

.composer-skills__label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--ink-on-dark-muted);
}

.composer-skills code {
  padding: 0.16rem 0.48rem;
  font-size: 0.74rem;
  color: var(--syn-string);
  background: var(--bg-ink-panel-elevated);
  border: 1px solid var(--border-ink-panel);
  border-radius: var(--radius-xs);
  overflow-wrap: anywhere;
}
</style>
