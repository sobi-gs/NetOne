<script setup lang="ts">
defineProps<{
  anchor?: string
  title: string
  summary: string
  points?: string[]
  href?: string
  linkLabel?: string
  headingLevel?: 2 | 3
}>()
</script>

<template>
  <article :id="anchor" class="flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors duration-200 hover:border-white/50 motion-reduce:transition-none">
    <component :is="headingLevel === 3 ? 'h3' : 'h2'" class="text-xl font-semibold text-ink">
      {{ title }}
    </component>
    <p class="mt-2 text-sm leading-relaxed text-muted">{{ summary }}</p>
    <ul v-if="points?.length" class="mt-4 flex list-disc flex-col gap-1.5 ps-5 text-sm leading-relaxed text-ink">
      <li v-for="point in points" :key="point">{{ point }}</li>
    </ul>
    <NuxtLink
      v-if="href && linkLabel"
      :to="href"
      class="mt-4 text-sm font-semibold text-pine underline-offset-4 hover:underline"
    >
      {{ linkLabel }}
    </NuxtLink>
  </article>
</template>
