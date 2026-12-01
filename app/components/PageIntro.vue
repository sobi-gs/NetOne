<script setup lang="ts">
defineProps<{
  kicker?: string
  title: string
  lede?: string
}>()
</script>

<template>
  <header class="mx-auto max-w-6xl px-4 pb-2 pt-10 sm:pt-14">
    <p v-if="kicker" class="text-xs font-semibold tracking-wide text-muted">{{ kicker }}</p>
    <h1 class="font-display mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
      {{ title }}
    </h1>
    <p v-if="lede" class="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
      {{ lede }}
    </p>
  </header>
</template>
