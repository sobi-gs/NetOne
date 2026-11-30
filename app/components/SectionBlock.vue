<script setup lang="ts">
defineProps<{
  title: string
  lede?: string
}>()
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-12">
    <div class="max-w-3xl">
      <h2 class="text-2xl font-semibold text-ink sm:text-3xl">{{ title }}</h2>
      <p v-if="lede" class="mt-3 text-base leading-relaxed text-muted sm:text-lg">{{ lede }}</p>
    </div>
    <div class="mt-8">
      <slot />
    </div>
  </section>
</template>
