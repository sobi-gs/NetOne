<script setup lang="ts">
import { formatToman } from '~/utils/formatToman'
import type { Locale } from '~/data/locale'

const props = defineProps<{
  anchor?: string
  title: string
  summary: string
  disclaimer: string
  shopName: string
  shopLine: string
  priceNote: string
  rows: { name: string, detail: string, amount: number }[]
  tone: 'warm' | 'cool' | 'steel'
  locale: Locale
  headingLevel?: 2 | 3
  href?: string
  linkLabel?: string
}>()

const frameClass = computed(() => {
  if (props.tone === 'warm') return 'bg-warm'
  if (props.tone === 'cool') return 'bg-cool'
  return 'bg-steel'
})
</script>

<template>
  <article :id="anchor" class="flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors duration-200 hover:border-white/50 motion-reduce:transition-none">
    <p class="inline-flex w-fit rounded-full bg-foam px-3 py-1 text-xs font-semibold text-pine-dark">
      {{ disclaimer }}
    </p>
    <component :is="headingLevel === 3 ? 'h3' : 'h2'" class="mt-3 text-xl font-semibold text-ink">
      {{ title }}
    </component>
    <p class="mt-2 text-sm leading-relaxed text-muted">{{ summary }}</p>
    <div class="mt-4 rounded-xl border border-line p-4" :class="frameClass">
      <component :is="headingLevel === 3 ? 'h4' : 'h3'" class="text-base font-semibold text-ink">
        {{ shopName }}
      </component>
      <p class="mt-1 text-sm leading-relaxed text-muted">{{ shopLine }}</p>
      <ul class="mt-3 flex flex-col gap-2">
        <li v-for="row in rows" :key="row.name" class="flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <span>
            <span class="font-medium text-ink">{{ row.name }}</span>
            <span class="text-muted"> — {{ row.detail }}</span>
          </span>
          <span class="font-medium text-ink">{{ formatToman(row.amount, locale) }}</span>
        </li>
      </ul>
      <p class="mt-3 text-xs leading-relaxed text-muted">{{ priceNote }}</p>
    </div>
    <NuxtLink
      v-if="href && linkLabel"
      :to="href"
      class="mt-4 text-sm font-semibold text-pine underline-offset-4 hover:underline"
    >
      {{ linkLabel }}
    </NuxtLink>
  </article>
</template>
