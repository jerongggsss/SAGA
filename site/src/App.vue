<script setup lang="ts">
import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SiteNav from './components/SiteNav.vue'
import SagaLogoMark from './components/SagaLogoMark.vue'
import HeroBlueprintSvg from './components/HeroBlueprintSvg.vue'
import PillarArtSvg from './components/PillarArtSvg.vue'
import PlatformQuickstart from './components/PlatformQuickstart.vue'
import PauseGateSimulator from './components/PauseGateSimulator.vue'
import WorkflowTutorial from './components/WorkflowTutorial.vue'
import SkillMatrix from './components/SkillMatrix.vue'
import WorkspaceBlueprint from './components/WorkspaceBlueprint.vue'
import HandoffAndQa from './components/HandoffAndQa.vue'
import { CLONE_CMD, CORE_PILLARS, REPO_URL } from './data/sagaData'

gsap.registerPlugin(ScrollTrigger)

const pageRef = ref<HTMLElement | null>(null)
const theme = shallowRef<'light' | 'dark'>('light')
const footerCopied = shallowRef(false)

let mm: gsap.MatchMedia | null = null
let revealTweens: gsap.core.Tween[] = []

function handleHashJump() {
  revealTweens.forEach((tw) => tw.progress(1))
  ScrollTrigger.refresh()
}

function applyTheme(next: 'light' | 'dark') {
  theme.value = next
  document.documentElement.setAttribute('data-theme', next)
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', next === 'dark' ? '#10141B' : '#F6F3EC')
  }
  try {
    localStorage.setItem('saga-theme', next)
  } catch {
    // ignore storage limits
  }
}

function toggleTheme() {
  applyTheme(theme.value === 'light' ? 'dark' : 'light')
}

async function copyCloneCommand() {
  try {
    await navigator.clipboard.writeText(CLONE_CMD)
    footerCopied.value = true
    window.setTimeout(() => {
      footerCopied.value = false
    }, 2200)
  } catch {
    footerCopied.value = false
  }
}

const integrityRules = [
  {
    num: 'I',
    title: 'Lecturer override wins',
    detail:
      'Supplied briefs, rubrics, FORM 1 templates, and IEEE 2-column overrides always outrank SAGA defaults.',
  },
  {
    num: 'II',
    title: 'Zero fabricated evidence',
    detail:
      'Never invents citations, DOIs, interviews, screenshots, or rubric weights—unconfirmed items stay tagged [UNVERIFIED].',
  },
  {
    num: 'III',
    title: 'Strict group boundaries',
    detail:
      'Single-Member Slot Mode edits only your section, preserves signed rosters, and marks missing parts [TBD].',
  },
  {
    num: 'IV',
    title: 'Explicit tool consent',
    detail:
      'Defaults to local-first Google Docs, Google Slides, and CapCut—external MCP connectors run only with approval.',
  },
]

onMounted(() => {
  const initial = document.documentElement.getAttribute('data-theme')
  if (initial === 'dark' || initial === 'light') {
    theme.value = initial
  } else {
    try {
      const saved = localStorage.getItem('saga-theme')
      if (saved === 'dark' || saved === 'light') {
        applyTheme(saved)
      }
    } catch {
      // ignore
    }
  }

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    if (!pageRef.value) return
    revealTweens = []
    const revealEls = pageRef.value.querySelectorAll<HTMLElement>('[data-reveal]')
    revealEls.forEach((el) => {
      const tw = gsap.from(el, {
        opacity: 0,
        y: 14,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      })
      revealTweens.push(tw)
    })
  })
  window.addEventListener('hashchange', handleHashJump)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', handleHashJump)
  revealTweens = []
  mm?.revert()
})
</script>

<template>
  <div id="top" ref="pageRef" class="page-root">
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <SiteNav :theme="theme" @toggle-theme="toggleTheme" />

    <main id="main-content">
      <!-- Editorial Masthead Hero -->
      <section class="hero">
        <div class="container">
          <div class="masthead-bar">
            <span class="masthead-bar__item">OPEN-SOURCE ACADEMIC FRAMEWORK</span>
            <span class="masthead-bar__sep" aria-hidden="true">/</span>
            <span class="masthead-bar__item">ALL FACULTIES · SOLO &amp; GROUP</span>
            <span class="masthead-bar__sep" aria-hidden="true">/</span>
            <span class="masthead-bar__item">CLAUDE · CODEX · ANTIGRAVITY</span>
          </div>

          <div class="hero-grid">
            <div class="hero-copy">
              <p class="hero-kicker">
                Structured Academic Guidance &amp; Assignments
              </p>
              <h1 class="hero-title">
                Your academic work.<br />
                Your AI.<br />
                <em>One structured workflow.</em>
              </h1>
              <p class="hero-lead">
                Stop feeding messy PDFs into unstructured chats. SAGA gives university students a
                chat-first router (<span class="code-pill">SAGA.md</span>), eight modular skills,
                a Pause-and-Ask Gate, and an 18-point Pre-Flight QA audit—so you spend less time on
                formatting chaos and more time on real thinking.
              </p>

              <div class="hero-actions">
                <a href="#quickstart" class="btn btn--primary">
                  <span>Start the Tutorial</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
                  </svg>
                </a>
                <a href="#gate-demo" class="btn btn--secondary">
                  <span>Try Gate Simulator</span>
                </a>
                <a
                  :href="REPO_URL"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--ghost"
                >
                  <span>View Repository</span>
                </a>
              </div>

              <!-- Architectural Metric Ledger -->
              <dl class="hero-ledger">
                <div class="ledger-cell">
                  <dt>Modular Skills</dt>
                  <dd>08 <span>P0 + P1</span></dd>
                </div>
                <div class="ledger-cell">
                  <dt>Unsolicited Files</dt>
                  <dd>00 <span>Strict Opt-In</span></dd>
                </div>
                <div class="ledger-cell">
                  <dt>QA Anti-Traps</dt>
                  <dd>18 <span>QA-01..18</span></dd>
                </div>
                <div class="ledger-cell">
                  <dt>Export Target</dt>
                  <dd>A4 <span>21.0×29.7cm</span></dd>
                </div>
              </dl>
            </div>

            <div class="hero-visual">
              <HeroBlueprintSvg />
            </div>
          </div>
        </div>
      </section>

      <!-- Three Core Pillars Editorial Band -->
      <section class="pillars-band" aria-label="Core architectural principles">
        <div class="container">
          <div class="pillars-grid" data-reveal>
            <article v-for="pillar in CORE_PILLARS" :key="pillar.id" class="pillar-card">
              <div class="pillar-card__head">
                <span class="pillar-code">{{ pillar.code }}</span>
                <PillarArtSvg :kind="pillar.id" />
              </div>
              <h2 class="pillar-title">{{ pillar.title }}</h2>
              <p class="pillar-sub">{{ pillar.subtitle }}</p>
              <p class="pillar-desc">{{ pillar.description }}</p>
              <div class="pillar-proof">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12.5L9.5 17L19 7.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="square" />
                </svg>
                <span>{{ pillar.proof }}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div data-reveal>
        <PlatformQuickstart />
      </div>

      <div data-reveal>
        <PauseGateSimulator />
      </div>

      <div data-reveal>
        <WorkflowTutorial />
      </div>

      <div data-reveal>
        <SkillMatrix />
      </div>

      <div data-reveal>
        <WorkspaceBlueprint />
      </div>

      <div data-reveal>
        <HandoffAndQa />
      </div>

      <!-- Academic Integrity Manifesto & Final CTA -->
      <section class="section manifesto-section" data-reveal>
        <div class="container">
          <div class="manifesto-box">
            <div class="manifesto-left">
              <span class="folio-tag">07 / Responsible AI Manifesto</span>
              <blockquote class="manifesto-quote">
                “Students should not need to become AI engineers to benefit from AI. They should be
                able to provide their assignment, explain what they need, and let a structured
                assistant guide the work.”
              </blockquote>
              <p class="manifesto-sub">
                Ready to use SAGA on your next report, lab, group milestone, or pitch deck? Clone
                the repository and open it in Claude, Codex, or Google Antigravity.
              </p>
              <div class="clone-bar">
                <code>{{ CLONE_CMD }}</code>
                <button type="button" class="btn btn--on-dark" @click="copyCloneCommand">
                  <span>{{ footerCopied ? 'Copied Command' : 'Copy git clone' }}</span>
                </button>
              </div>
            </div>

            <div class="manifesto-rules">
              <div v-for="rule in integrityRules" :key="rule.num" class="rule-row">
                <span class="rule-num">{{ rule.num }}</span>
                <div>
                  <h3>{{ rule.title }}</h3>
                  <p>{{ rule.detail }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Editorial Colophon Footer -->
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <SagaLogoMark :size="30" />
          <div>
            <strong>SAGA</strong> — Structured Academic Guidance &amp; Assignments
            <div class="footer-domain">Hosted on Netlify at <code>saga.hezllau.my</code></div>
          </div>
        </div>

        <nav class="footer-links" aria-label="Repository links">
          <a :href="REPO_URL" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
          <a :href="`${REPO_URL}/blob/main/SAGA.md`" target="_blank" rel="noopener noreferrer">SAGA.md</a>
          <a :href="`${REPO_URL}/blob/main/CLAUDE.md`" target="_blank" rel="noopener noreferrer">CLAUDE.md</a>
          <a :href="`${REPO_URL}/blob/main/AGENTS.md`" target="_blank" rel="noopener noreferrer">AGENTS.md</a>
          <a :href="`${REPO_URL}/blob/main/README.md`" target="_blank" rel="noopener noreferrer">README.md</a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.hero {
  padding-block: clamp(2rem, 4.5vw, 4rem) clamp(3rem, 6vw, 5rem);
}

.masthead-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.75rem;
  padding-bottom: 1.15rem;
  margin-bottom: clamp(1.75rem, 3.5vw, 2.75rem);
  border-bottom: 1.5px solid var(--border-strong);
  font-family: var(--font-mono);
  font-size: 0.73rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
}

.masthead-bar__sep {
  color: var(--accent-vermilion);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 3.25rem);
  align-items: center;
}

@media (min-width: 1040px) {
  .hero-grid {
    grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.02fr);
  }
}

.hero-kicker {
  margin: 0 0 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-vermilion);
}

.hero-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.35rem, 4.15vw, 3.65rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.025em;
  color: var(--ink-primary);
}

.hero-title em {
  font-style: italic;
  color: var(--accent-vermilion);
  font-weight: 500;
}

.hero-lead {
  margin: 1.15rem 0 0;
  max-width: 54ch;
  font-size: 1.01rem;
  color: var(--ink-secondary);
  line-height: 1.64;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.5rem;
}

.hero-ledger {
  margin: 1.75rem 0 0;
  padding-top: 1.15rem;
  border-top: 1px solid var(--border-rule);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

@media (min-width: 560px) {
  .hero-ledger {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.ledger-cell dt {
  font-family: var(--font-mono);
  font-size: 0.69rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-muted);
}

.ledger-cell dd {
  margin: 0.2rem 0 0;
  font-family: var(--font-mono);
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.15;
  color: var(--ink-primary);
  font-variant-numeric: tabular-nums;
}

.ledger-cell dd span {
  display: block;
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--accent-cobalt);
  margin-top: 0.12rem;
}

/* Pillars band */
.pillars-band {
  border-top: 1.5px solid var(--border-strong);
  background: var(--bg-subtle);
  padding-block: clamp(2.5rem, 5vw, 4rem);
}

.pillars-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

@media (min-width: 920px) {
  .pillars-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.pillar-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.45rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-sm);
}

.pillar-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.35rem;
}

.pillar-code {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--accent-vermilion);
  padding: 0.22rem 0.5rem;
  background: var(--accent-vermilion-soft);
  border-radius: var(--radius-xs);
}

.pillar-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.48rem;
  font-weight: 600;
  line-height: 1.18;
  color: var(--ink-primary);
}

.pillar-sub {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--accent-cobalt);
}

.pillar-desc {
  margin: 0;
  font-size: 0.92rem;
  color: var(--ink-secondary);
}

.pillar-proof {
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px dashed var(--border-rule);
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent-verified);
}

/* Manifesto Section */
.manifesto-box {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  padding: clamp(1.5rem, 4vw, 2.75rem);
  background: var(--bg-ink-panel);
  color: var(--ink-on-dark);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-offset-vermilion);
}

@media (min-width: 960px) {
  .manifesto-box {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: center;
  }
}

.manifesto-quote {
  margin: 1rem 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 2.6vw, 2.15rem);
  font-style: italic;
  line-height: 1.28;
  color: var(--ink-on-dark);
}

.manifesto-sub {
  margin: 1.15rem 0 0;
  color: var(--ink-on-dark-muted);
  max-width: 54ch;
}

.clone-bar {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.8rem 0.65rem 1rem;
  background: var(--bg-ink-panel-elevated);
  border: 1px solid var(--border-ink-panel);
  border-radius: var(--radius-sm);
}

.clone-bar code {
  flex: 1 1 220px;
  font-size: 0.82rem;
  color: var(--syn-string);
  overflow-wrap: anywhere;
}

.manifesto-rules {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-ink-panel);
}

@media (min-width: 960px) {
  .manifesto-rules {
    padding-top: 0;
    padding-left: 2rem;
    border-top: 0;
    border-left: 1px solid var(--border-ink-panel);
  }
}

.rule-row {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
}

.rule-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  font-family: var(--font-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--syn-alert);
  border: 1px solid rgba(242, 139, 126, 0.45);
  border-radius: var(--radius-xs);
}

.rule-row h3 {
  margin: 0 0 0.2rem;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--ink-on-dark);
}

.rule-row p {
  margin: 0;
  font-size: 0.86rem;
  color: var(--ink-on-dark-muted);
}

/* Footer */
.site-footer {
  border-top: 1.5px solid var(--border-strong);
  background: var(--bg-card);
  padding-block: 1.75rem;
  transition:
    background-color var(--dur-mid) var(--ease-out),
    border-color var(--dur-mid) var(--ease-out);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.92rem;
  color: var(--ink-primary);
}

.footer-domain {
  font-size: 0.8rem;
  color: var(--ink-muted);
  margin-top: 0.12rem;
}

.footer-domain code {
  color: var(--accent-cobalt);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.1rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--ink-secondary);
  transition: color var(--dur-fast) var(--ease-out);
}

.footer-links a:hover {
  color: var(--accent-vermilion);
}
</style>
