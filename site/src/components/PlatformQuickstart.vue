<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { CLONE_CMD, PLATFORMS, type PlatformGuide } from '../data/sagaData'

const activeId = shallowRef<PlatformGuide['id']>('antigravity')
const copiedKey = shallowRef<string>('')

const activePlatform = computed(
  () => PLATFORMS.find((p) => p.id === activeId.value) ?? PLATFORMS[0]
)

function onTabKeydown(event: KeyboardEvent, idx: number) {
  let nextIdx = idx
  if (event.key === 'ArrowRight') nextIdx = (idx + 1) % PLATFORMS.length
  else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + PLATFORMS.length) % PLATFORMS.length
  else if (event.key === 'Home') nextIdx = 0
  else if (event.key === 'End') nextIdx = PLATFORMS.length - 1
  else return

  event.preventDefault()
  activeId.value = PLATFORMS[nextIdx].id
  const tabEl = document.getElementById(`tab-${PLATFORMS[nextIdx].id}`)
  tabEl?.focus()
}

async function copyText(text: string, key: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    window.setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = ''
    }, 2200)
  } catch {
    copiedKey.value = ''
  }
}
</script>

<template>
  <section id="quickstart" class="section">
    <div class="container">
      <div class="section-header section-header--split">
        <div>
          <span class="folio-tag">01 / Quickstart Tutorial</span>
          <h2 class="section-title">
            Start in <em>under 2 minutes</em> on your AI app
          </h2>
        </div>
        <p class="section-lead">
          No terminal wizardry required. Pick the AI platform you already use—SAGA ships thin
          adapters (<span class="code-pill">CLAUDE.md</span> and <span class="code-pill">AGENTS.md</span>)
          that route every session through one shared <span class="code-pill">SAGA.md</span>.
        </p>
      </div>

      <!-- Platform selector bar -->
      <div class="platform-shell">
        <div class="platform-tabs" role="tablist" aria-label="Choose your AI platform">
          <button
            v-for="(platform, idx) in PLATFORMS"
            :id="`tab-${platform.id}`"
            :key="platform.id"
            type="button"
            role="tab"
            :aria-selected="activeId === platform.id"
            :aria-controls="`panel-${platform.id}`"
            :tabindex="activeId === platform.id ? 0 : -1"
            class="platform-tab"
            :class="{ 'platform-tab--active': activeId === platform.id }"
            @click="activeId = platform.id"
            @keydown="onTabKeydown($event, idx)"
          >
            <span class="platform-tab__name">{{ platform.name }}</span>
            <span class="platform-tab__entry">{{ platform.entrypoint }}</span>
          </button>
        </div>

        <div
          :id="`panel-${activePlatform.id}`"
          role="tabpanel"
          class="platform-panel"
        >
          <div class="platform-panel__meta">
            <div class="meta-chip">
              <span class="meta-chip__label">Routing Chain</span>
              <code>{{ activePlatform.adapterChain }}</code>
            </div>
            <div class="meta-chip">
              <span class="meta-chip__label">Output Rule</span>
              <span>{{ activePlatform.outputBehavior }}</span>
            </div>
          </div>

          <ol class="setup-steps">
            <li
              v-for="(step, idx) in activePlatform.steps"
              :key="step.title"
              class="setup-step"
            >
              <div class="setup-step__num" aria-hidden="true">0{{ idx + 1 }}</div>
              <div class="setup-step__body">
                <h3>{{ step.title }}</h3>
                <p>{{ step.detail }}</p>
                <div v-if="step.snippet" class="snippet-box">
                  <code>{{ step.snippet }}</code>
                  <button
                    type="button"
                    class="copy-btn"
                    :aria-label="`Copy command for step ${idx + 1}`"
                    @click="copyText(step.snippet, `${activePlatform.id}-${idx}`)"
                  >
                    <svg v-if="copiedKey !== `${activePlatform.id}-${idx}`" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.8" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="1.8" />
                    </svg>
                    <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" />
                    </svg>
                    <span>{{ copiedKey === `${activePlatform.id}-${idx}` ? 'Copied' : 'Copy' }}</span>
                  </button>
                </div>
              </div>
            </li>
          </ol>

          <div class="starter-bar">
            <div class="starter-bar__text">
              <span class="starter-bar__label">RECOMMENDED FIRST MESSAGE</span>
              <p>{{ activePlatform.starterPrompt }}</p>
            </div>
            <div class="starter-bar__actions">
              <button
                type="button"
                class="btn btn--secondary"
                @click="copyText(CLONE_CMD, 'clone-cmd')"
              >
                <span>{{ copiedKey === 'clone-cmd' ? 'Clone Command Copied' : 'Copy git clone' }}</span>
              </button>
              <button
                type="button"
                class="btn btn--primary"
                @click="copyText(activePlatform.starterPrompt, 'starter-prompt')"
              >
                <span>{{ copiedKey === 'starter-prompt' ? 'Prompt Copied' : 'Copy Starter Prompt' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <span class="sr-only" aria-live="polite">
        {{ copiedKey ? 'Copied to clipboard.' : '' }}
      </span>
    </div>
  </section>
</template>

<style scoped>
.platform-shell {
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.platform-tabs {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  background: var(--bg-subtle);
  border-bottom: 1.5px solid var(--border-strong);
}

@media (min-width: 720px) {
  .platform-tabs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.platform-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  min-height: 68px;
  padding: 0.95rem 1.25rem;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--border-rule);
  text-align: left;
  transition: background-color var(--dur-fast) var(--ease-out);
}

@media (min-width: 720px) {
  .platform-tab {
    border-bottom: 0;
    border-right: 1px solid var(--border-rule);
  }
  .platform-tab:last-child {
    border-right: 0;
  }
}

.platform-tab:hover {
  background: var(--bg-hover);
}

.platform-tab--active {
  background: var(--bg-card);
  box-shadow: inset 0 -3px 0 var(--accent-vermilion);
}

.platform-tab__name {
  font-family: var(--font-serif);
  font-size: 1.32rem;
  font-weight: 600;
  color: var(--ink-primary);
}

.platform-tab__entry {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-cobalt);
}

.platform-panel {
  padding: clamp(1.25rem, 3vw, 2.25rem);
}

.platform-panel__meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.9rem;
  padding-bottom: 1.5rem;
  margin-bottom: 1.75rem;
  border-bottom: 1px solid var(--border-rule);
}

@media (min-width: 820px) {
  .platform-panel__meta {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.meta-chip {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 0.95rem;
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  color: var(--ink-secondary);
}

.meta-chip__label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
}

.meta-chip code {
  color: var(--accent-cobalt);
  font-size: 0.83rem;
  overflow-wrap: anywhere;
}

.setup-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.4rem;
}

@media (min-width: 960px) {
  .setup-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.setup-step {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.15rem;
  background: var(--bg-paper);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-sm);
}

.setup-step__num {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-vermilion);
}

.setup-step__body h3 {
  margin: 0 0 0.45rem;
  font-size: 1.02rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--ink-primary);
}

.setup-step__body p {
  margin: 0 0 0.85rem;
  font-size: 0.91rem;
  color: var(--ink-secondary);
}

.snippet-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.55rem 0.7rem;
  background: var(--bg-ink-panel);
  color: var(--ink-on-dark);
  border-radius: var(--radius-xs);
  border: 1px solid var(--border-ink-panel);
}

.snippet-box code {
  font-size: 0.76rem;
  line-height: 1.45;
  color: var(--syn-string);
  overflow-wrap: anywhere;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
  min-height: 44px;
  padding: 0.35rem 0.72rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--ink-on-dark);
  background: var(--bg-ink-panel-elevated);
  border: 1px solid var(--border-ink-panel);
  border-radius: var(--radius-xs);
  transition: border-color var(--dur-fast) var(--ease-out);
}

.copy-btn:hover {
  border-color: var(--syn-flag);
}

.starter-bar {
  margin-top: 1.75rem;
  padding: 1.2rem 1.35rem;
  background: var(--bg-subtle);
  border: 1px solid var(--border-rule);
  border-left: 4px solid var(--accent-vermilion);
  border-radius: var(--radius-sm);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.15rem;
}

.starter-bar__text {
  flex: 1 1 320px;
}

.starter-bar__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--accent-vermilion);
  margin-bottom: 0.3rem;
}

.starter-bar__text p {
  margin: 0;
  font-size: 0.94rem;
  color: var(--ink-primary);
  font-weight: 500;
}

.starter-bar__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
</style>
