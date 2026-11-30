<script setup lang="ts">
defineProps<{
  title: string
  lede?: string
}>()
</script>

<template>
  <header class="mx-auto max-w-6xl px-4 pb-2 pt-12 sm:pt-16">
    <h1 class="max-w-3xl text-3xl font-semibold leading-snug text-ink sm:text-4xl">
      {{ title }}
    </h1>
    <p v-if="lede" class="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
      {{ lede }}
    </p>
  </header>
</template>
