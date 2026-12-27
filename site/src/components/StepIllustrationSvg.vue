<script setup lang="ts">
import type { TutorialStep } from '../data/sagaData'

defineProps<{
  kind: TutorialStep['svgKind']
}>()
</script>

<template>
  <svg
    viewBox="0 0 420 260"
    fill="none"
    role="img"
    :aria-label="`Tutorial diagram for ${kind} step`"
    class="step-svg"
  >
    <defs>
      <pattern id="stepGrid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" stroke="var(--border-ink-panel)" stroke-width="0.6" />
      </pattern>
    </defs>

    <rect width="420" height="260" rx="6" fill="var(--bg-ink-panel)" />
    <rect width="420" height="260" rx="6" fill="url(#stepGrid)" />

    <!-- 01: LOAD SAGA -->
    <g v-if="kind === 'load'">
      <rect x="28" y="34" width="118" height="44" rx="4" fill="#1E2530" stroke="#8EB8FF" stroke-width="1.5" />
      <text x="42" y="54" font-family="var(--font-mono)" font-size="9.5" fill="#8EB8FF">CLAUDE APP</text>
      <text x="42" y="69" font-family="var(--font-mono)" font-size="9" fill="#B4BECD">CLAUDE.md</text>

      <rect x="28" y="106" width="118" height="44" rx="4" fill="#1E2530" stroke="#7CC8A2" stroke-width="1.5" />
      <text x="42" y="126" font-family="var(--font-mono)" font-size="9.5" fill="#7CC8A2">CODEX</text>
      <text x="42" y="141" font-family="var(--font-mono)" font-size="9" fill="#B4BECD">AGENTS.md</text>

      <rect x="28" y="178" width="118" height="44" rx="4" fill="#1E2530" stroke="#F3B26B" stroke-width="1.5" />
      <text x="42" y="198" font-family="var(--font-mono)" font-size="9.5" fill="#F3B26B">ANTIGRAVITY</text>
      <text x="42" y="213" font-family="var(--font-mono)" font-size="9" fill="#B4BECD">SAGA.md + skills/</text>

      <path d="M146 56 H196 V128 H234" stroke="#8EB8FF" stroke-width="1.5" class="svg-flow" />
      <path d="M146 128 H234" stroke="#7CC8A2" stroke-width="1.5" class="svg-flow" />
      <path d="M146 200 H196 V128 H234" stroke="#F3B26B" stroke-width="1.5" class="svg-flow" />

      <rect x="236" y="72" width="154" height="114" rx="6" fill="#121722" stroke="#E86F5C" stroke-width="2" />
      <text x="252" y="102" font-family="var(--font-mono)" font-size="12" font-weight="700" fill="#F4F1EA">SAGA.md</text>
      <text x="252" y="122" font-family="var(--font-mono)" font-size="9" fill="#E86F5C">MASTER ROUTER</text>
      <line x1="252" y1="136" x2="372" y2="136" stroke="#F4F1EA" stroke-opacity="0.16" />
      <text x="252" y="155" font-family="var(--font-mono)" font-size="8.8" fill="#B4BECD">8 Skills (P0 + P1)</text>
      <text x="252" y="171" font-family="var(--font-mono)" font-size="8.8" fill="#B4BECD">4 Refs · 8 Templates</text>
    </g>

    <!-- 02: UPLOAD BRIEF / RUBRIC -->
    <g v-else-if="kind === 'upload'">
      <rect x="40" y="34" width="340" height="192" rx="6" stroke="#8EB8FF" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 5" fill="#121722" />
      <text x="128" y="64" font-family="var(--font-mono)" font-size="10" fill="#8EB8FF">DROP INTO CHAT OR workspace/</text>

      <rect x="64" y="84" width="84" height="98" rx="4" fill="#1E2530" stroke="#F4F1EA" stroke-opacity="0.35" />
      <rect x="76" y="98" width="30" height="12" rx="2" fill="#E86F5C" />
      <text x="82" y="107" font-family="var(--font-mono)" font-size="7.5" fill="#FFF">PDF</text>
      <text x="74" y="132" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Brief</text>
      <path d="M74 146H134M74 156H122M74 166H128" stroke="#8B96A8" stroke-width="1.4" />

      <rect x="168" y="84" width="84" height="98" rx="4" fill="#1E2530" stroke="#7CC8A2" stroke-width="1.6" />
      <rect x="180" y="98" width="42" height="12" rx="2" fill="#7CC8A2" />
      <text x="185" y="107" font-family="var(--font-mono)" font-size="7.5" fill="#0B0E14">RUBRIC</text>
      <text x="178" y="132" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Criteria</text>
      <path d="M178 146H238M178 156H226M178 166H232" stroke="#7CC8A2" stroke-width="1.4" />

      <rect x="272" y="84" width="84" height="98" rx="4" fill="#1E2530" stroke="#F3B26B" stroke-opacity="0.7" stroke-dasharray="3 3" />
      <rect x="284" y="98" width="40" height="12" rx="2" fill="#F3B26B" />
      <text x="289" y="107" font-family="var(--font-mono)" font-size="7.5" fill="#0B0E14">DRAFT</text>
      <text x="282" y="132" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Optional</text>
      <text x="282" y="152" font-family="var(--font-mono)" font-size="8.5" fill="#B4BECD">Chunked</text>
      <text x="282" y="165" font-family="var(--font-mono)" font-size="8.5" fill="#B4BECD">read only</text>

      <text x="88" y="210" font-family="var(--font-mono)" font-size="9" fill="#7CC8A2">✓ NO SLASH COMMANDS · NO FULL-FOLDER DUMP</text>
    </g>

    <!-- 03: PAUSE-AND-ASK GATE -->
    <g v-else-if="kind === 'gate'">
      <rect x="34" y="34" width="352" height="192" rx="6" fill="#121722" stroke="#E86F5C" stroke-width="1.8" />
      <rect x="50" y="50" width="118" height="20" rx="2" fill="#E86F5C" />
      <text x="58" y="63" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#FFF">SECTION 0 · PAUSED</text>
      <text x="262" y="63" font-family="var(--font-mono)" font-size="8.8" fill="#F3B26B">0 FILES WRITTEN</text>

      <text x="50" y="96" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">&gt; Detected: Group Project + Existing Draft</text>
      <text x="50" y="118" font-family="var(--font-mono)" font-size="9.5" fill="#B4BECD">1. Report only, or slides/video too?</text>
      <text x="50" y="138" font-family="var(--font-mono)" font-size="9.5" fill="#B4BECD">2. Leader (TOC/Merge) or Group Member slot?</text>
      <text x="50" y="158" font-family="var(--font-mono)" font-size="9.5" fill="#B4BECD">3. Output: Google Docs / .docx / copy-paste .md?</text>

      <rect x="50" y="176" width="320" height="32" rx="4" fill="#1E2530" stroke="#7CC8A2" stroke-width="1.2" />
      <text x="64" y="196" font-family="var(--font-mono)" font-size="9.5" fill="#7CC8A2">Student: "Member slot — Section 3 only, Google Docs"</text>
    </g>

    <!-- 04: ROUTE TO SINGLE SKILL -->
    <g v-else-if="kind === 'route'">
      <rect x="32" y="92" width="112" height="74" rx="5" fill="#1E2530" stroke="#E86F5C" stroke-width="1.8" />
      <text x="46" y="122" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#F4F1EA">Confirmed</text>
      <text x="46" y="140" font-family="var(--font-mono)" font-size="9" fill="#E86F5C">Report Only</text>

      <path d="M144 129 H214" stroke="#7CC8A2" stroke-width="2" class="svg-flow" />
      <path d="M144 114 H182 V60 H214" stroke="#8B96A8" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3" />
      <path d="M144 144 H182 V198 H214" stroke="#8B96A8" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3" />

      <rect x="218" y="42" width="170" height="36" rx="4" fill="#121722" stroke="#8B96A8" stroke-opacity="0.35" stroke-dasharray="3 3" />
      <text x="232" y="64" font-family="var(--font-mono)" font-size="9" fill="#8B96A8">saga-canva-deck (skipped)</text>

      <rect x="218" y="96" width="170" height="66" rx="5" fill="#1E2530" stroke="#7CC8A2" stroke-width="2" />
      <text x="232" y="118" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#7CC8A2">LOADED · P0 ACTIVE</text>
      <text x="232" y="136" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">saga-report-builder</text>
      <text x="232" y="151" font-family="var(--font-mono)" font-size="8.4" fill="#B4BECD">+ auto monochrome cover</text>

      <rect x="218" y="180" width="170" height="36" rx="4" fill="#121722" stroke="#8B96A8" stroke-opacity="0.35" stroke-dasharray="3 3" />
      <text x="232" y="202" font-family="var(--font-mono)" font-size="9" fill="#8B96A8">saga-video-planner (skipped)</text>
    </g>

    <!-- 05: LOCAL-FIRST HANDOFF -->
    <g v-else-if="kind === 'handoff'">
      <!-- A4 Document wireframe -->
      <rect x="44" y="34" width="122" height="172" rx="4" fill="#F6F3EC" stroke="#E86F5C" stroke-width="2" />
      <text x="58" y="56" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="#151A22">A4 · 21.0×29.7</text>
      <line x1="58" y1="68" x2="152" y2="68" stroke="#151A22" stroke-width="1.2" />
      <rect x="80" y="78" width="50" height="14" rx="2" fill="#ECE7DC" stroke="#151A22" stroke-width="0.9" />
      <text x="88" y="88" font-family="var(--font-mono)" font-size="7" fill="#151A22">UNI LOGO</text>
      <path d="M58 112H152M58 124H144M58 136H150M58 148H132" stroke="#3B4452" stroke-width="1.5" />
      <rect x="58" y="166" width="94" height="24" rx="2" fill="#E5E7EB" stroke="#151A22" stroke-width="0.9" />
      <text x="66" y="181" font-family="var(--font-mono)" font-size="7.5" fill="#151A22">MONOCHROME TBL</text>

      <!-- Handoff Targets -->
      <rect x="206" y="42" width="176" height="48" rx="4" fill="#1E2530" stroke="#8EB8FF" stroke-width="1.5" />
      <text x="220" y="63" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="#8EB8FF">Google Docs -&gt; A4 PDF</text>
      <text x="220" y="79" font-family="var(--font-mono)" font-size="8.3" fill="#B4BECD">Default report polish</text>

      <rect x="206" y="106" width="176" height="48" rx="4" fill="#1E2530" stroke="#F3B26B" stroke-width="1.5" />
      <text x="220" y="127" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="#F3B26B">Google Slides (Default)</text>
      <text x="220" y="143" font-family="var(--font-mono)" font-size="8.3" fill="#B4BECD">Canva only with consent</text>

      <rect x="206" y="170" width="176" height="48" rx="4" fill="#1E2530" stroke="#7CC8A2" stroke-width="1.5" />
      <text x="220" y="191" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="#7CC8A2">CapCut / OBS / DaVinci</text>
      <text x="220" y="207" font-family="var(--font-mono)" font-size="8.3" fill="#B4BECD">Authentic student demo</text>

      <path d="M166 120 H206" stroke="#8EB8FF" stroke-width="1.6" class="svg-flow" />
    </g>

    <!-- 06: 10-POINT SSOT SYNC -->
    <g v-else-if="kind === 'sync'">
      <circle cx="210" cy="130" r="44" fill="#121722" stroke="#E86F5C" stroke-width="2" />
      <text x="182" y="126" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#F4F1EA">10-POINT</text>
      <text x="190" y="142" font-family="var(--font-mono)" font-size="9.5" fill="#E86F5C">SSOT</text>

      <path d="M168 112 L114 76" stroke="#7CC8A2" stroke-width="1.6" class="svg-flow" />
      <path d="M252 112 L306 76" stroke="#8EB8FF" stroke-width="1.6" class="svg-flow" />
      <path d="M168 148 L114 184" stroke="#F3B26B" stroke-width="1.6" class="svg-flow" />
      <path d="M252 148 L306 184" stroke="#7CC8A2" stroke-width="1.6" class="svg-flow" />

      <rect x="34" y="46" width="96" height="42" rx="4" fill="#1E2530" stroke="#7CC8A2" stroke-width="1.4" />
      <text x="50" y="71" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Report</text>

      <rect x="290" y="46" width="96" height="42" rx="4" fill="#1E2530" stroke="#8EB8FF" stroke-width="1.4" />
      <text x="308" y="71" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Slides</text>

      <rect x="34" y="172" width="96" height="42" rx="4" fill="#1E2530" stroke="#F3B26B" stroke-width="1.4" />
      <text x="56" y="197" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Code</text>

      <rect x="290" y="172" width="96" height="42" rx="4" fill="#1E2530" stroke="#7CC8A2" stroke-width="1.4" />
      <text x="310" y="197" font-family="var(--font-mono)" font-size="10" fill="#F4F1EA">Video</text>

      <text x="116" y="242" font-family="var(--font-mono)" font-size="8.6" fill="#B4BECD">tally-manifest.json · FR-IDs · Metrics · Roster</text>
    </g>

    <!-- 07: PRE-FLIGHT QA -->
    <g v-else>
      <rect x="36" y="28" width="348" height="204" rx="6" fill="#121722" stroke="#7CC8A2" stroke-width="1.8" />
      <rect x="54" y="44" width="136" height="20" rx="2" fill="#166534" />
      <text x="64" y="57" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#F4F1EA">READY_FOR_EXPORT</text>
      <text x="278" y="57" font-family="var(--font-mono)" font-size="8.8" fill="#7CC8A2">QA-01..QA-18</text>

      <g font-family="var(--font-mono)" font-size="9.5">
        <text x="56" y="92" fill="#7CC8A2">[PASS]</text>
        <text x="104" y="92" fill="#F4F1EA">QA-01 Cover &amp; course code match</text>

        <text x="56" y="116" fill="#7CC8A2">[PASS]</text>
        <text x="104" y="116" fill="#F4F1EA">QA-02 Zero [TBD] / placeholder leaks</text>

        <text x="56" y="140" fill="#7CC8A2">[PASS]</text>
        <text x="104" y="140" fill="#F4F1EA">QA-10 Single APA 7th bibliography</text>

        <text x="56" y="164" fill="#7CC8A2">[PASS]</text>
        <text x="104" y="164" fill="#F4F1EA">QA-11 A4 setup &amp; PDF &lt;= 10 MB</text>

        <text x="56" y="188" fill="#7CC8A2">[PASS]</text>
        <text x="104" y="188" fill="#F4F1EA">QA-15 Real signatures preserved</text>
      </g>

      <line x1="54" y1="204" x2="366" y2="204" stroke="#F4F1EA" stroke-opacity="0.14" />
      <text x="56" y="220" font-family="var(--font-mono)" font-size="8.5" fill="#B4BECD">Output: outputs/submissions/[TASK]_preflight-qa.md</text>
    </g>
  </svg>
</template>

<style scoped>
.step-svg {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-ink-panel);
}
</style>
