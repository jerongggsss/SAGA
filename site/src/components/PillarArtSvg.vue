<script setup lang="ts">
defineProps<{
  kind: 'gate' | 'optin' | 'lazy'
}>()
</script>

<template>
  <!-- 1. Pause-and-Ask Gate Architectural SVG -->
  <svg
    v-if="kind === 'gate'"
    viewBox="0 0 120 84"
    fill="none"
    aria-hidden="true"
    class="pillar-svg"
  >
    <rect x="6" y="10" width="108" height="64" rx="4" stroke="var(--border-rule)" stroke-width="1.2" />
    <path d="M16 42H46" stroke="var(--ink-primary)" stroke-width="1.8" stroke-dasharray="3 3" />
    <path d="M74 42H104" stroke="var(--accent-cobalt)" stroke-width="1.8" />
    <rect x="46" y="20" width="28" height="44" rx="3" fill="var(--bg-ink-panel)" stroke="var(--accent-vermilion)" stroke-width="1.8" />
    <rect x="54" y="32" width="4" height="20" rx="1" fill="#F4F1EA" />
    <rect x="62" y="32" width="4" height="20" rx="1" fill="var(--accent-vermilion)" />
    <circle cx="24" cy="42" r="4" fill="var(--bg-card)" stroke="var(--ink-primary)" stroke-width="1.6" />
    <path d="M98 37L105 42L98 47" stroke="var(--accent-cobalt)" stroke-width="1.8" stroke-linecap="square" />
    <text x="14" y="22" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">UPLOAD</text>
    <text x="80" y="22" font-family="var(--font-mono)" font-size="7.5" fill="var(--accent-cobalt)">CONFIRM</text>
  </svg>

  <!-- 2. Strict Opt-In Filter Aperture SVG -->
  <svg
    v-else-if="kind === 'optin'"
    viewBox="0 0 120 84"
    fill="none"
    aria-hidden="true"
    class="pillar-svg"
  >
    <rect x="6" y="10" width="108" height="64" rx="4" stroke="var(--border-rule)" stroke-width="1.2" />
    <!-- Top blocked noise file -->
    <rect x="16" y="19" width="38" height="14" rx="2" fill="var(--bg-subtle)" stroke="var(--border-rule)" stroke-dasharray="2 2" />
    <path d="M58 26H72M69 22L75 30M75 22L69 30" stroke="var(--ink-muted)" stroke-width="1.4" />
    <!-- Middle confirmed file passing through -->
    <rect x="16" y="37" width="44" height="16" rx="2" fill="var(--accent-vermilion-soft)" stroke="var(--accent-vermilion)" stroke-width="1.6" />
    <path d="M60 45H96" stroke="var(--accent-vermilion)" stroke-width="1.8" />
    <circle cx="99" cy="45" r="5" fill="var(--accent-verified)" />
    <path d="M96.5 45L98.3 46.8L101.8 43.2" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="square" />
    <!-- Bottom blocked noise file -->
    <rect x="16" y="57" width="38" height="12" rx="2" fill="var(--bg-subtle)" stroke="var(--border-rule)" stroke-dasharray="2 2" />
    <path d="M58 63H72M69 59L75 67M75 59L69 67" stroke="var(--ink-muted)" stroke-width="1.4" />
  </svg>

  <!-- 3. Targeted Lazy & Chunked Reading Folio Scanner SVG -->
  <svg
    v-else
    viewBox="0 0 120 84"
    fill="none"
    aria-hidden="true"
    class="pillar-svg"
  >
    <rect x="6" y="10" width="108" height="64" rx="4" stroke="var(--border-rule)" stroke-width="1.2" />
    <!-- Back pages muted -->
    <rect x="22" y="20" width="32" height="44" rx="2" fill="var(--bg-subtle)" stroke="var(--border-rule)" stroke-width="1.2" />
    <rect x="44" y="20" width="32" height="44" rx="2" fill="var(--bg-subtle)" stroke="var(--border-rule)" stroke-width="1.2" />
    <!-- Highlighted active chunk page -->
    <rect x="66" y="18" width="34" height="48" rx="2" fill="var(--bg-card)" stroke="var(--accent-cobalt)" stroke-width="1.8" />
    <path d="M73 29H93M73 37H89M73 45H93" stroke="var(--ink-primary)" stroke-width="1.5" />
    <rect x="73" y="51" width="16" height="6" rx="1" fill="var(--accent-vermilion)" />
    <!-- Framing lens brackets -->
    <path d="M62 24V15H71M95 15H104V24M62 60V69H71M95 69H104V60" stroke="var(--accent-vermilion)" stroke-width="1.5" />
  </svg>
</template>

<style scoped>
.pillar-svg {
  display: block;
  width: 120px;
  height: 84px;
}
</style>
