<script setup lang="ts">
import type { SagaSkill } from '../data/sagaData'

defineProps<{
  kind: SagaSkill['iconKind']
}>()
</script>

<template>
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" class="skill-glyph">
    <rect x="1.5" y="1.5" width="33" height="33" rx="4" stroke="var(--border-rule)" stroke-width="1.2" />

    <!-- profile -->
    <template v-if="kind === 'profile'">
      <circle cx="18" cy="13.5" r="4.5" stroke="currentColor" stroke-width="1.7" />
      <path d="M10.5 26.5C11.4 22.3 14.3 20.5 18 20.5C21.7 20.5 24.6 22.3 25.5 26.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" />
      <circle cx="27" cy="10" r="2.2" fill="var(--accent-vermilion)" />
    </template>

    <!-- analyzer -->
    <template v-else-if="kind === 'analyzer'">
      <rect x="9" y="8" width="14" height="19" rx="1.5" stroke="currentColor" stroke-width="1.6" />
      <path d="M12.5 13H19.5M12.5 17H17.5" stroke="currentColor" stroke-width="1.5" />
      <circle cx="22.5" cy="22.5" r="4.5" fill="var(--bg-card)" stroke="var(--accent-vermilion)" stroke-width="1.8" />
      <path d="M26 26L29 29" stroke="var(--accent-vermilion)" stroke-width="2" stroke-linecap="square" />
    </template>

    <!-- report -->
    <template v-else-if="kind === 'report'">
      <path d="M10 8H22L26 12V28H10V8Z" stroke="currentColor" stroke-width="1.6" />
      <path d="M22 8V12H26" stroke="currentColor" stroke-width="1.4" />
      <path d="M13.5 16.5H22.5M13.5 20.5H22.5M13.5 24.5H18.5" stroke="currentColor" stroke-width="1.5" />
      <rect x="13.5" y="11" width="5" height="2.4" fill="var(--accent-vermilion)" />
    </template>

    <!-- qa -->
    <template v-else-if="kind === 'qa'">
      <path d="M18 7.5L27 11V18.5C27 23.6 23.2 27.3 18 29C12.8 27.3 9 23.6 9 18.5V11L18 7.5Z" stroke="currentColor" stroke-width="1.6" />
      <path d="M14 18.5L16.8 21.3L22.5 15.2" stroke="var(--accent-verified)" stroke-width="2" stroke-linecap="square" />
    </template>

    <!-- slides -->
    <template v-else-if="kind === 'slides'">
      <rect x="7.5" y="10" width="21" height="14" rx="1.5" stroke="currentColor" stroke-width="1.6" />
      <path d="M18 24V28.5M13.5 28.5H22.5" stroke="currentColor" stroke-width="1.6" />
      <rect x="11" y="13.5" width="7" height="7" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" stroke-width="1.2" />
      <path d="M20.5 15H25M20.5 18.5H24" stroke="currentColor" stroke-width="1.5" />
    </template>

    <!-- sync -->
    <template v-else-if="kind === 'sync'">
      <circle cx="11.5" cy="12" r="3" stroke="currentColor" stroke-width="1.6" />
      <circle cx="24.5" cy="12" r="3" stroke="var(--accent-cobalt)" stroke-width="1.6" />
      <circle cx="11.5" cy="24" r="3" stroke="var(--accent-cobalt)" stroke-width="1.6" />
      <circle cx="24.5" cy="24" r="3" stroke="currentColor" stroke-width="1.6" />
      <path d="M14.5 12H21.5M11.5 15V21M24.5 15V21M14.5 24H21.5" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.2 2.2" />
    </template>

    <!-- video -->
    <template v-else-if="kind === 'video'">
      <rect x="8" y="10.5" width="20" height="15" rx="2" stroke="currentColor" stroke-width="1.6" />
      <path d="M15.5 14.5L22 18L15.5 21.5V14.5Z" fill="var(--accent-cobalt)" />
      <path d="M11 28.5H25" stroke="var(--accent-vermilion)" stroke-width="1.6" />
    </template>

    <!-- research -->
    <template v-else>
      <path d="M8.5 11.5C11.5 10.2 15 10.2 18 11.8V26C15 24.5 11.5 24.5 8.5 25.8V11.5Z" stroke="currentColor" stroke-width="1.6" />
      <path d="M27.5 11.5C24.5 10.2 21 10.2 18 11.8V26C21 24.5 24.5 24.5 27.5 25.8V11.5Z" stroke="currentColor" stroke-width="1.6" />
      <path d="M21 16H24.5M21 19.5H24.5" stroke="var(--accent-cobalt)" stroke-width="1.4" />
    </template>
  </svg>
</template>

<style scoped>
.skill-glyph {
  display: block;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  color: var(--ink-primary);
}
</style>
