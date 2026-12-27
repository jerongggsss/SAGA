<script setup lang="ts">
defineProps<{
  size?: number
}>()
</script>

<template>
  <svg
    :width="size ?? 34"
    :height="size ?? 34"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    class="saga-mark"
  >
    <rect x="2" y="2" width="60" height="60" rx="8" fill="var(--ink-primary)" />
    <rect
      x="8"
      y="8"
      width="48"
      height="48"
      rx="4"
      stroke="var(--bg-card)"
      stroke-opacity="0.28"
      stroke-width="1.5"
    />
    <path
      d="M18 21H42M18 32H36M18 43H30"
      stroke="var(--bg-card)"
      stroke-width="2.6"
      stroke-linecap="square"
    />
    <path
      d="M35 41L40.5 46.5L49 34.5"
      stroke="var(--accent-vermilion)"
      stroke-width="3.2"
      stroke-linecap="square"
      stroke-linejoin="miter"
    />
    <circle cx="46" cy="21" r="3.5" fill="var(--accent-vermilion)" />
  </svg>
</template>

<style scoped>
.saga-mark {
  display: block;
  flex-shrink: 0;
}
</style>
