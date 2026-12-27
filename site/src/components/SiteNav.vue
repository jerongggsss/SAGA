<script setup lang="ts">
import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import SagaLogoMark from './SagaLogoMark.vue'
import { REPO_URL } from '../data/sagaData'

defineProps<{
  theme: 'light' | 'dark'
}>()

const emit = defineEmits<{
  toggleTheme: []
}>()

const mobileOpen = ref(false)
const burgerRef = ref<HTMLButtonElement | null>(null)
const activeSection = shallowRef<string>('#quickstart')
const scrollProgress = shallowRef<number>(0)

const links = [
  { href: '#quickstart', label: 'Quickstart' },
  { href: '#gate-demo', label: 'Gate Demo' },
  { href: '#tutorial', label: '7-Step Guide' },
  { href: '#skills', label: '8 Skills' },
  { href: '#workspace', label: 'Workspace' },
  { href: '#preflight', label: 'Pre-Flight QA' },
]

function closeMobile(restoreFocus = false) {
  mobileOpen.value = false
  if (restoreFocus) {
    burgerRef.value?.focus()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && mobileOpen.value) {
    closeMobile(true)
  }
}

let observer: IntersectionObserver | null = null

function updateProgress() {
  const doc = document.documentElement
  const scrollable = doc.scrollHeight - window.innerHeight
  if (scrollable <= 0) {
    scrollProgress.value = 0
    return
  }
  scrollProgress.value = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('scroll', updateProgress, { passive: true })
  updateProgress()

  const sectionEls = links
    .map((l) => document.querySelector(l.href))
    .filter((el): el is Element => Boolean(el))

  if (sectionEls.length && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          activeSection.value = `#${visible[0].target.id}`
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    )
    sectionEls.forEach((el) => observer?.observe(el))
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('scroll', updateProgress)
  observer?.disconnect()
})
</script>

<template>
  <header class="site-nav">
    <div class="container site-nav__inner">
      <a href="#top" class="brand" aria-label="SAGA Home">
        <SagaLogoMark :size="32" />
        <span class="brand__text">
          <span class="brand__name">SAGA</span>
          <span class="brand__sub">Academic AI Router</span>
        </span>
      </a>

      <nav class="nav-links" aria-label="Primary navigation">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{ 'nav-link--active': activeSection === link.href }"
          :aria-current="activeSection === link.href ? 'location' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="nav-actions">
        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'light' ? 'Switch to dark study theme' : 'Switch to archival paper light theme'"
          :aria-pressed="theme === 'dark'"
          @click="emit('toggleTheme')"
        >
          <!-- Sun / Moon custom SVG -->
          <svg v-if="theme === 'dark'" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.8" />
            <path
              d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="square"
            />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 14.5A8.2 8.2 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <a
          :href="REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--secondary nav-github"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>GitHub</span>
        </a>

        <button
          ref="burgerRef"
          type="button"
          class="icon-btn nav-burger"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" id="mobile-menu" class="mobile-drawer">
      <div class="container mobile-drawer__inner">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="mobile-link"
          @click="closeMobile()"
        >
          {{ link.label }}
        </a>
        <a
          :href="REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--primary mobile-cta"
          @click="closeMobile()"
        >
          Open SAGA on GitHub
        </a>
      </div>
    </div>
    <div class="reading-rail" aria-hidden="true">
      <div class="reading-rail__fill" :style="{ transform: `scaleX(${scrollProgress / 100})` }"></div>
    </div>
  </header>
</template>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--bg-paper) 92%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-rule);
  transition:
    background-color var(--dur-mid) var(--ease-out),
    border-color var(--dur-mid) var(--ease-out);
}

.site-nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: var(--nav-height);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  min-height: 44px;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand__name {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-primary);
}

.brand__sub {
  font-size: 0.72rem;
  color: var(--ink-muted);
  font-weight: 500;
}

.nav-links {
  display: none;
  align-items: center;
  gap: 0.25rem;
}

@media (min-width: 980px) {
  .nav-links {
    display: flex;
  }
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 0.72rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--ink-secondary);
  border-radius: var(--radius-xs);
  transition: color var(--dur-fast) var(--ease-out), background-color var(--dur-fast) var(--ease-out);
}

.nav-link:hover {
  color: var(--ink-primary);
  background: var(--bg-subtle);
}

.nav-link--active {
  color: var(--accent-vermilion);
  font-weight: 600;
  background: var(--accent-vermilion-soft);
}

.reading-rail {
  position: relative;
  height: 2px;
  width: 100%;
  background: transparent;
  overflow: hidden;
}

.reading-rail__fill {
  height: 100%;
  width: 100%;
  background: var(--accent-vermilion);
  transform-origin: left center;
  will-change: transform;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: var(--bg-card);
  border: 1px solid var(--border-rule);
  border-radius: var(--radius-sm);
  color: var(--ink-primary);
  transition: border-color var(--dur-fast) var(--ease-out), background-color var(--dur-fast) var(--ease-out);
}

.icon-btn:hover {
  border-color: var(--border-strong);
  background: var(--bg-subtle);
}

.nav-github {
  display: none;
  min-height: 44px;
  padding: 0.45rem 0.95rem;
  font-size: 0.86rem;
}

@media (min-width: 640px) {
  .nav-github {
    display: inline-flex;
  }
}

.nav-burger {
  display: inline-flex;
}

@media (min-width: 980px) {
  .nav-burger {
    display: none;
  }
}

.mobile-drawer {
  border-top: 1px solid var(--border-rule);
  background: var(--bg-card);
  padding-block: 1rem 1.25rem;
}

.mobile-drawer__inner {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-link {
  display: flex;
  align-items: center;
  min-height: 46px;
  padding: 0.5rem 0.75rem;
  font-weight: 600;
  border-radius: var(--radius-sm);
  color: var(--ink-primary);
}

.mobile-link:hover {
  background: var(--bg-subtle);
}

.mobile-cta {
  margin-top: 0.75rem;
  width: 100%;
}
</style>
