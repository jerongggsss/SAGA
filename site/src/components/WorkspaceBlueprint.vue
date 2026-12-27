<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { OUTPUT_FOLDERS } from '../data/sagaData'

const activeFolderName = shallowRef<string>('reports/')

const activeFolder = computed(
  () => OUTPUT_FOLDERS.find((f) => f.name === activeFolderName.value) ?? OUTPUT_FOLDERS[2]
)
</script>

<template>
  <section id="workspace" class="section">
    <div class="container">
      <div class="section-header section-header--split">
        <div>
          <span class="folio-tag">05 / Privacy &amp; Output Layout</span>
          <h2 class="section-title">
            Your coursework stays <em>strictly private</em> by design
          </h2>
        </div>
        <p class="section-lead">
          SAGA separates reusable public skills from private student assignments via
          <span class="code-pill">.gitignore</span>. Subfolders inside
          <span class="code-pill">outputs/</span> (or <span class="code-pill">workspace/outputs/</span>)
          are created strictly on demand.
        </p>
      </div>

      <div class="privacy-layout">
        <!-- Left: Architectural Cutaway SVG showing Tracked vs Gitignored Zone -->
        <div class="cutaway-card">
          <div class="cutaway-card__bar">
            <span>FIG. 02 — REPOSITORY PRIVACY BOUNDARY</span>
            <code>.gitignore ENFORCED</code>
          </div>
          <svg
            viewBox="0 0 540 310"
            fill="none"
            role="img"
            aria-label="Diagram comparing public tracked SAGA repository files against gitignored private student coursework and outputs."
            class="cutaway-svg"
          >
            <rect width="540" height="310" fill="var(--bg-card)" />

            <!-- Left half: Public Framework -->
            <rect x="20" y="24" width="224" height="262" rx="6" fill="var(--bg-paper)" stroke="var(--accent-cobalt)" stroke-width="1.6" />
            <rect x="34" y="38" width="136" height="20" rx="2" fill="var(--accent-cobalt-soft)" />
            <text x="42" y="51" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--accent-cobalt)">TRACKED IN GIT</text>
            <text x="34" y="78" font-family="var(--font-serif)" font-size="18" font-weight="600" fill="var(--ink-primary)">Shared Framework</text>

            <g font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-secondary)">
              <text x="34" y="108">├─ SAGA.md</text>
              <text x="34" y="132">├─ AGENTS.md / CLAUDE.md</text>
              <text x="34" y="156">├─ skills/ (8 SKILL.md)</text>
              <text x="34" y="180">├─ references/ (4 guides)</text>
              <text x="34" y="204">└─ templates/ (8 files)</text>
            </g>

            <rect x="34" y="232" width="196" height="38" rx="3" fill="var(--bg-card)" stroke="var(--border-rule)" />
            <text x="44" y="249" font-family="var(--font-mono)" font-size="8.6" fill="var(--ink-muted)">Safe to share &amp; update</text>
            <text x="44" y="262" font-family="var(--font-mono)" font-size="8.6" fill="var(--accent-cobalt)">github.com/jerongggsss/SAGA</text>

            <!-- Center Shield Divider -->
            <line x1="270" y1="20" x2="270" y2="290" stroke="var(--accent-vermilion)" stroke-width="2" stroke-dasharray="5 5" />
            <rect x="242" y="132" width="56" height="44" rx="4" fill="var(--bg-ink-panel)" stroke="var(--accent-vermilion)" stroke-width="1.8" />
            <path d="M270 142L279 145.5V152.5C279 157.5 275.3 161.2 270 163C264.7 161.2 261 157.5 261 152.5V145.5L270 142Z" stroke="#E86F5C" stroke-width="1.6" />
            <path d="M266.8 152.5L269 154.7L273.5 149.8" stroke="#7CC8A2" stroke-width="1.6" stroke-linecap="square" />

            <!-- Right half: Private Student Zone -->
            <rect x="296" y="24" width="224" height="262" rx="6" fill="var(--bg-ink-panel)" stroke="var(--accent-vermilion)" stroke-width="1.8" />
            <rect x="310" y="38" width="154" height="20" rx="2" fill="rgba(232,111,92,0.22)" />
            <text x="318" y="51" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#F28B7E">LOCAL ONLY · GITIGNORED</text>
            <text x="310" y="78" font-family="var(--font-serif)" font-size="18" font-weight="600" fill="#F4F1EA">Private Student Zone</text>

            <g font-family="var(--font-mono)" font-size="10.2" fill="#C4CEDC">
              <text x="310" y="106">├─ Assignment/ &amp; coursework</text>
              <text x="310" y="128">├─ outputs/ (on-demand)</text>
              <text x="310" y="150">├─ workspace/ &amp; images/</text>
              <text x="310" y="172">├─ student-profile.yaml</text>
              <text x="310" y="194">└─ .saga-local/ · .netlify/</text>
            </g>

            <rect x="310" y="232" width="196" height="38" rx="3" fill="#1E2530" stroke="rgba(244,241,234,0.16)" />
            <text x="320" y="249" font-family="var(--font-mono)" font-size="8.6" fill="#7CC8A2">✓ Never pushed to Git</text>
            <text x="320" y="262" font-family="var(--font-mono)" font-size="8.6" fill="#B4BECD">Names, drafts &amp; rubrics stay local</text>
          </svg>
        </div>

        <!-- Right: Interactive 9-folder outputs/ explorer -->
        <div class="tree-explorer">
          <div class="tree-explorer__head">
            <span class="tree-explorer__root">outputs/</span>
            <span class="tree-explorer__hint">Click a folder to inspect when SAGA creates it</span>
          </div>

          <div class="folder-grid" role="tablist" aria-label="SAGA outputs directories">
            <button
              v-for="folder in OUTPUT_FOLDERS"
              :key="folder.name"
              type="button"
              role="tab"
              :aria-selected="activeFolderName === folder.name"
              class="folder-chip"
              :class="{ 'folder-chip--active': activeFolderName === folder.name }"
              @click="activeFolderName = folder.name"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9.5L11.5 7.5H19.5A1.5 1.5 0 0 1 21 9V18.5A1.5 1.5 0 0 1 19.5 20H4.5A1.5 1.5 0 0 1 3 18.5V6.5Z"
                  stroke="currentColor"
                  stroke-width="1.7"
                />
              </svg>
              <span>{{ folder.name }}</span>
            </button>
          </div>

          <div class="folder-detail" role="tabpanel" aria-live="polite">
            <div class="folder-detail__row">
              <span class="folder-detail__label">CREATED ON DEMAND WHEN</span>
              <p>{{ activeFolder.createdWhen }}</p>
            </div>
            <div class="folder-detail__row">
              <span class="folder-detail__label">STORES</span>
              <p>{{ activeFolder.contains }}</p>
            </div>
            <div class="folder-detail__row">
              <span class="folder-detail__label">EXAMPLE OUTPUT PATH</span>
              <code class="code-pill">{{ activeFolder.exampleFile }}</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.privacy-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}

@media (min-width: 980px) {
  .privacy-layout {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    align-items: stretch;
  }
}

.cutaway-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.cutaway-card__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border-rule);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--ink-secondary);
}

.cutaway-card__bar code {
  color: var(--accent-vermilion);
}

.cutaway-svg {
  display: block;
  width: 100%;
  height: auto;
  margin: auto 0;
}

.tree-explorer {
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.tree-explorer__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--border-rule);
}

.tree-explorer__root {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink-primary);
}

.tree-explorer__hint {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.folder-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
}

@media (min-width: 560px) {
  .folder-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.folder-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  min-height: 44px;
  padding: 0.45rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--ink-secondary);
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-xs);
  transition: border-color var(--dur-fast) var(--ease-out);
}

.folder-chip svg {
  flex-shrink: 0;
}

.folder-chip span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.folder-chip:not(.folder-chip--active):hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
  background: var(--bg-subtle);
}

.folder-chip--active,
.folder-chip--active:hover {
  background: var(--control-active-bg);
  border-color: var(--control-active-border);
  color: var(--control-active-ink);
}

.folder-detail {
  margin-top: auto;
  padding: 1.1rem;
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-left: 3.5px solid var(--accent-cobalt);
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.folder-detail__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
  margin-bottom: 0.22rem;
}

.folder-detail p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-primary);
}
</style>
