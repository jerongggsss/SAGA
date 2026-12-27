<script setup lang="ts">
import { shallowRef } from 'vue'

type StageId = 'input' | 'gate' | 'router' | 'output'

interface StageInfo {
  id: StageId
  code: string
  label: string
  caption: string
  detail: string
}

const stages: StageInfo[] = [
  {
    id: 'input',
    code: '01 / INPUT',
    label: 'Brief + Rubric Drop',
    caption: 'Targeted chunked scan',
    detail:
      'Reads only key brief/rubric pages first—never dumps entire folders or crashes your AI context.',
  },
  {
    id: 'gate',
    code: '02 / §0 GATE',
    label: 'Pause-and-Ask Gate',
    caption: 'Zero runaway writes',
    detail:
      'Detects Individual vs. Group, existing drafts, and brief conflicts—then waits for your 1-line confirmation.',
  },
  {
    id: 'router',
    code: '03 / ROUTER',
    label: 'SAGA.md Skill Match',
    caption: '1 confirmed skill at a time',
    detail:
      'Loads strictly the matching P0/P1 skill plus on-demand references & templates. Side files stay off unless opted in.',
  },
  {
    id: 'output',
    code: '04 / HANDOFF',
    label: 'Local-First Output',
    caption: 'A4 Docs · Slides · QA',
    detail:
      'Emits clean deliverables under gitignored outputs/ ready for Google Docs A4 PDF export and Pre-Flight QA.',
  },
]

const activeStage = shallowRef<StageId>('gate')

const currentInfo = () => stages.find((s) => s.id === activeStage.value) ?? stages[1]
</script>

<template>
  <figure class="blueprint-frame">
    <div class="blueprint-frame__bar">
      <div class="blueprint-frame__title">
        <span class="blueprint-dot" aria-hidden="true"></span>
        <span>FIG. 01 — SAGA EXECUTION ARCHITECTURE</span>
      </div>
      <span class="blueprint-frame__meta">REV P0+P1 · CHAT-FIRST</span>
    </div>

    <div class="blueprint-canvas">
      <svg
        viewBox="0 0 680 420"
        fill="none"
        role="img"
        aria-label="SAGA architecture schematic: assignment files enter the Section 0 Pause-and-Ask Gate, route through SAGA.md to a single matching skill, and output clean local-first deliverables."
        class="blueprint-svg"
      >
        <defs>
          <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="var(--border-rule)"
              stroke-opacity="0.55"
              stroke-width="0.7"
            />
          </pattern>
          <marker
            id="arrowInk"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink-primary)" />
          </marker>
          <marker
            id="arrowVermilion"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent-vermilion)" />
          </marker>
          <marker
            id="arrowCobalt"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent-cobalt)" />
          </marker>
        </defs>

        <!-- Drafting paper background & registration crop marks -->
        <rect x="0" y="0" width="680" height="420" fill="var(--bg-card)" />
        <rect x="0" y="0" width="680" height="420" fill="url(#bpGrid)" />
        <g stroke="var(--ink-muted)" stroke-opacity="0.45" stroke-width="1">
          <path d="M14 26V14H26" />
          <path d="M654 14H666V26" />
          <path d="M14 394V406H26" />
          <path d="M654 406H666V394" />
        </g>

        <!-- Top architectural ruler annotations -->
        <g font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-secondary)">
          <text x="34" y="34">ZONE A · UPLOAD</text>
          <text x="208" y="34">ZONE B · §0 CHECKPOINT</text>
          <text x="454" y="34">ZONE C · CONFIRMED OUTPUTS</text>
        </g>

        <!-- Signal lines connecting zones -->
        <path
          d="M174 128 H222"
          stroke="var(--ink-primary)"
          stroke-width="1.6"
          marker-end="url(#arrowInk)"
        />
        <path
          d="M174 202 H222"
          stroke="var(--ink-primary)"
          stroke-width="1.6"
          marker-end="url(#arrowInk)"
        />
        <path
          d="M174 274 H202 V224 H222"
          stroke="var(--ink-muted)"
          stroke-width="1.2"
          stroke-dasharray="4 4"
        />

        <!-- Active flow from Gate to SAGA.md -->
        <path
          d="M320 228 V264"
          stroke="var(--accent-vermilion)"
          stroke-width="2"
          class="svg-flow"
          marker-end="url(#arrowVermilion)"
        />

        <!-- Flow from SAGA.md Router to Output Cards -->
        <path
          d="M416 308 H442 V118 H468"
          stroke="var(--accent-cobalt)"
          stroke-width="1.8"
          class="svg-flow"
          marker-end="url(#arrowCobalt)"
        />
        <path
          d="M416 322 H452 V214 H468"
          stroke="var(--ink-primary)"
          stroke-width="1.5"
          marker-end="url(#arrowInk)"
        />
        <path
          d="M416 336 H468"
          stroke="var(--accent-verified)"
          stroke-width="1.6"
          marker-end="url(#arrowInk)"
        />

        <!-- ZONE A: Uploaded Files Stack -->
        <g
          class="bp-node"
          :class="{ 'bp-node--active': activeStage === 'input' }"
          @click="activeStage = 'input'"
        >
          <!-- File 1 -->
          <rect
            x="34"
            y="96"
            width="140"
            height="58"
            rx="4"
            fill="var(--bg-paper)"
            :stroke="activeStage === 'input' ? 'var(--accent-vermilion)' : 'var(--border-strong)'"
            :stroke-width="activeStage === 'input' ? 2.2 : 1.4"
          />
          <path d="M156 96V112H174" stroke="var(--border-rule)" stroke-width="1.2" />
          <rect x="46" y="108" width="32" height="14" rx="2" fill="var(--accent-vermilion-soft)" />
          <text
            x="52"
            y="118"
            font-family="var(--font-mono)"
            font-size="8.5"
            font-weight="600"
            fill="var(--accent-vermilion)"
          >
            PDF
          </text>
          <text
            x="46"
            y="138"
            font-family="var(--font-mono)"
            font-size="11"
            font-weight="600"
            fill="var(--ink-primary)"
          >
            Brief.pdf
          </text>

          <!-- File 2 -->
          <rect
            x="34"
            y="172"
            width="140"
            height="58"
            rx="4"
            fill="var(--bg-paper)"
            :stroke="activeStage === 'input' ? 'var(--accent-vermilion)' : 'var(--border-strong)'"
            :stroke-width="activeStage === 'input' ? 2.2 : 1.4"
          />
          <rect x="46" y="184" width="44" height="14" rx="2" fill="var(--accent-cobalt-soft)" />
          <text
            x="51"
            y="194"
            font-family="var(--font-mono)"
            font-size="8.5"
            font-weight="600"
            fill="var(--accent-cobalt)"
          >
            RUBRIC
          </text>
          <text
            x="46"
            y="214"
            font-family="var(--font-mono)"
            font-size="11"
            font-weight="600"
            fill="var(--ink-primary)"
          >
            Marking.pdf
          </text>

          <!-- File 3 (Draft optional) -->
          <rect
            x="34"
            y="248"
            width="140"
            height="52"
            rx="4"
            fill="var(--bg-subtle)"
            stroke="var(--ink-muted)"
            stroke-width="1.2"
            stroke-dasharray="4 3"
          />
          <text
            x="46"
            y="270"
            font-family="var(--font-mono)"
            font-size="9"
            fill="var(--ink-secondary)"
          >
            OPTIONAL DRAFT
          </text>
          <text
            x="46"
            y="287"
            font-family="var(--font-mono)"
            font-size="10.5"
            fill="var(--ink-primary)"
          >
            Team_v1.docx
          </text>
        </g>

        <!-- ZONE B (Top): §0 Pause-and-Ask Gate -->
        <g
          class="bp-node"
          :class="{ 'bp-node--active': activeStage === 'gate' }"
          @click="activeStage = 'gate'"
        >
          <rect
            x="224"
            y="78"
            width="192"
            height="148"
            rx="6"
            fill="var(--bg-ink-panel)"
            :stroke="activeStage === 'gate' ? 'var(--accent-vermilion)' : 'var(--border-strong)'"
            :stroke-width="activeStage === 'gate' ? 2.4 : 1.5"
          />
          <!-- Vermilion corner tab -->
          <rect x="236" y="90" width="90" height="18" rx="2" fill="var(--accent-vermilion)" />
          <text
            x="244"
            y="102"
            font-family="var(--font-mono)"
            font-size="9"
            font-weight="600"
            fill="#FFFFFF"
          >
            §0 GATE ACTIVE
          </text>

          <!-- Pause icon mark -->
          <rect x="386" y="90" width="5" height="16" rx="1" fill="#F3B26B" />
          <rect x="395" y="90" width="5" height="16" rx="1" fill="#F3B26B" />

          <text
            x="238"
            y="132"
            font-family="var(--font-serif)"
            font-size="18"
            font-weight="600"
            fill="#F4F1EA"
          >
            Pause-and-Ask
          </text>
          <text
            x="238"
            y="152"
            font-family="var(--font-mono)"
            font-size="9.5"
            fill="#B4BECD"
          >
            1. Draft or finalize?
          </text>
          <text
            x="238"
            y="168"
            font-family="var(--font-mono)"
            font-size="9.5"
            fill="#B4BECD"
          >
            2. Report only or slides?
          </text>
          <text
            x="238"
            y="184"
            font-family="var(--font-mono)"
            font-size="9.5"
            fill="#B4BECD"
          >
            3. Solo / Slot / Leader?
          </text>

          <line
            x1="238"
            y1="196"
            x2="402"
            y2="196"
            stroke="#F4F1EA"
            stroke-opacity="0.16"
            stroke-width="1"
          />
          <text
            x="238"
            y="213"
            font-family="var(--font-mono)"
            font-size="9"
            font-weight="600"
            fill="#7CC8A2"
          >
            ✓ WAITS FOR USER CONFIRM
          </text>
        </g>

        <!-- ZONE B (Bottom): SAGA.md Master Router -->
        <g
          class="bp-node"
          :class="{ 'bp-node--active': activeStage === 'router' }"
          @click="activeStage = 'router'"
        >
          <rect
            x="224"
            y="266"
            width="192"
            height="104"
            rx="6"
            fill="var(--bg-paper)"
            :stroke="activeStage === 'router' ? 'var(--accent-cobalt)' : 'var(--border-strong)'"
            :stroke-width="activeStage === 'router' ? 2.4 : 1.5"
          />
          <text
            x="238"
            y="289"
            font-family="var(--font-mono)"
            font-size="11.5"
            font-weight="700"
            fill="var(--ink-primary)"
          >
            SAGA.md Router
          </text>
          <text
            x="238"
            y="307"
            font-family="var(--font-mono)"
            font-size="9.2"
            fill="var(--ink-muted)"
          >
            AGENTS.md · CLAUDE.md
          </text>

          <!-- Skill chips inside router -->
          <rect x="238" y="318" width="76" height="20" rx="2" fill="var(--accent-vermilion-soft)" stroke="var(--accent-vermilion)" stroke-width="0.9" />
          <text x="247" y="331" font-family="var(--font-mono)" font-size="8.8" font-weight="600" fill="var(--accent-vermilion)">
            4× P0 Core
          </text>

          <rect x="322" y="318" width="80" height="20" rx="2" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" stroke-width="0.9" />
          <text x="331" y="331" font-family="var(--font-mono)" font-size="8.8" font-weight="600" fill="var(--accent-cobalt)">
            4× P1 Opt-In
          </text>

          <text
            x="238"
            y="358"
            font-family="var(--font-mono)"
            font-size="8.8"
            fill="var(--ink-secondary)"
          >
            Loads 1 skill + refs on demand
          </text>
        </g>

        <!-- ZONE C: Confirmed Local-First Outputs -->
        <g
          class="bp-node"
          :class="{ 'bp-node--active': activeStage === 'output' }"
          @click="activeStage = 'output'"
        >
          <!-- Output 1: Report -->
          <rect
            x="470"
            y="78"
            width="176"
            height="78"
            rx="5"
            fill="var(--bg-paper)"
            :stroke="activeStage === 'output' ? 'var(--accent-cobalt)' : 'var(--border-strong)'"
            :stroke-width="activeStage === 'output' ? 2.2 : 1.4"
          />
          <text
            x="484"
            y="100"
            font-family="var(--font-mono)"
            font-size="9"
            font-weight="600"
            fill="var(--accent-cobalt)"
          >
            outputs/reports/
          </text>
          <text
            x="484"
            y="120"
            font-family="var(--font-serif)"
            font-size="16"
            font-weight="600"
            fill="var(--ink-primary)"
          >
            Google Docs A4 Draft
          </text>
          <text
            x="484"
            y="140"
            font-family="var(--font-mono)"
            font-size="8.8"
            fill="var(--ink-muted)"
          >
            21.0 × 29.7 cm · Auto Cover
          </text>

          <!-- Output 2: Slides / Opt-In -->
          <rect
            x="470"
            y="176"
            width="176"
            height="76"
            rx="5"
            fill="var(--bg-paper)"
            :stroke="activeStage === 'output' ? 'var(--accent-cobalt)' : 'var(--border-rule)'"
            :stroke-width="activeStage === 'output' ? 2.2 : 1.4"
          />
          <text
            x="484"
            y="198"
            font-family="var(--font-mono)"
            font-size="9"
            font-weight="600"
            fill="var(--ink-muted)"
          >
            OPT-IN HANDOFF
          </text>
          <text
            x="484"
            y="218"
            font-family="var(--font-serif)"
            font-size="16"
            font-weight="600"
            fill="var(--ink-primary)"
          >
            Slides &amp; Video Plan
          </text>
          <text
            x="484"
            y="237"
            font-family="var(--font-mono)"
            font-size="8.8"
            fill="var(--ink-muted)"
          >
            Google Slides · CapCut / OBS
          </text>

          <!-- Output 3: Pre-Flight QA -->
          <rect
            x="470"
            y="272"
            width="176"
            height="98"
            rx="5"
            fill="var(--bg-paper)"
            :stroke="activeStage === 'output' ? 'var(--accent-verified)' : 'var(--border-strong)'"
            :stroke-width="activeStage === 'output' ? 2.2 : 1.4"
          />
          <rect x="484" y="286" width="124" height="17" rx="2" fill="var(--accent-verified-soft)" />
          <text
            x="491"
            y="298"
            font-family="var(--font-mono)"
            font-size="8.6"
            font-weight="700"
            fill="var(--accent-verified)"
          >
            READY_FOR_EXPORT
          </text>
          <text
            x="484"
            y="324"
            font-family="var(--font-serif)"
            font-size="16"
            font-weight="600"
            fill="var(--ink-primary)"
          >
            Pre-Flight QA Audit
          </text>
          <text
            x="484"
            y="344"
            font-family="var(--font-mono)"
            font-size="8.8"
            fill="var(--ink-muted)"
          >
            QA-01..QA-18 · Rubric Match
          </text>
          <text
            x="484"
            y="359"
            font-family="var(--font-mono)"
            font-size="8.5"
            fill="var(--accent-verified)"
          >
            .gitignore shielded locally
          </text>
        </g>

        <!-- Bottom scale / architectural dimension bar -->
        <g font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-secondary)">
          <line x1="34" y1="396" x2="646" y2="396" stroke="var(--border-rule)" stroke-width="1" />
          <text x="34" y="411">CLICK ANY STAGE NODE OR BUTTON BELOW TO INSPECT</text>
          <text x="530" y="411">ZERO FABRICATION</text>
        </g>
      </svg>
    </div>

    <!-- Accessible keyboard selector & live caption bar -->
    <figcaption class="blueprint-inspector">
      <div class="blueprint-tabs" role="tablist" aria-label="Architecture diagram stages">
        <button
          v-for="stage in stages"
          :key="stage.id"
          type="button"
          role="tab"
          :aria-selected="activeStage === stage.id"
          class="blueprint-tab"
          :class="{ 'blueprint-tab--active': activeStage === stage.id }"
          @click="activeStage = stage.id"
        >
          <span class="blueprint-tab__code">{{ stage.code }}</span>
          <span class="blueprint-tab__label">{{ stage.label }}</span>
        </button>
      </div>
      <div class="blueprint-detail" aria-live="polite">
        <span class="blueprint-detail__pill">{{ currentInfo().caption }}</span>
        <p>{{ currentInfo().detail }}</p>
      </div>
    </figcaption>
  </figure>
</template>

<style scoped>
.blueprint-frame {
  margin: 0;
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-offset);
  overflow: hidden;
}

.blueprint-frame__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem 0.75rem;
  padding: 0.65rem 1rem;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border-rule);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--ink-secondary);
}

.blueprint-frame__title {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.blueprint-dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--accent-vermilion);
}

.blueprint-frame__meta {
  color: var(--ink-muted);
}

.blueprint-canvas {
  width: 100%;
  overflow: hidden;
}

.blueprint-svg {
  display: block;
  width: 100%;
  height: auto;
}

.bp-node {
  cursor: pointer;
  transition: opacity var(--dur-fast) var(--ease-out);
}

.bp-node:hover {
  opacity: 0.92;
}

.blueprint-inspector {
  border-top: 1px solid var(--border-rule);
  background: var(--bg-paper);
}

.blueprint-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-bottom: 1px solid var(--border-rule);
}

@media (min-width: 640px) {
  .blueprint-tabs {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.blueprint-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.12rem;
  min-height: 48px;
  padding: 0.6rem 0.75rem;
  background: transparent;
  border: 0;
  border-right: 1px solid var(--border-rule);
  border-bottom: 2px solid transparent;
  text-align: left;
  transition:
    background-color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);
}

.blueprint-tab:last-child {
  border-right: 0;
}

.blueprint-tab:hover {
  background: var(--bg-subtle);
}

.blueprint-tab--active {
  background: var(--bg-card);
  border-bottom-color: var(--accent-vermilion);
}

.blueprint-tab__code {
  font-family: var(--font-mono);
  font-size: 0.67rem;
  font-weight: 600;
  color: var(--accent-vermilion);
}

.blueprint-tab__label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.blueprint-detail {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1rem;
  padding: 0.8rem 1rem;
}

.blueprint-detail__pill {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--accent-cobalt);
  background: var(--accent-cobalt-soft);
  padding: 0.18rem 0.5rem;
  border-radius: var(--radius-xs);
}

.blueprint-detail p {
  margin: 0;
  font-size: 0.88rem;
  color: var(--ink-secondary);
  flex: 1 1 280px;
}
</style>
