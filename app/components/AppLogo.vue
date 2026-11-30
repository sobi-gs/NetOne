<script setup lang="ts">
const { locale, copy } = useLocale()

const primary = computed(() => (locale.value === 'fa' ? copy.value.brand.nameFa : copy.value.brand.nameEn))
const secondary = computed(() => (locale.value === 'fa' ? copy.value.brand.nameEn : copy.value.brand.nameFa))
</script>

<template>
  <NuxtLink to="/" class="flex items-center gap-3 rounded-full" :aria-label="copy.brand.homeLink">
    <svg viewBox="0 0 32 32" class="size-9 shrink-0" aria-hidden="true">
      <rect x="2" y="8" width="16" height="16" rx="4" fill="currentColor" />
      <rect x="13" y="6" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2" />
    </svg>
    <span class="flex flex-col leading-tight">
      <span class="text-base font-semibold" :dir="locale === 'fa' ? 'rtl' : 'ltr'">{{ primary }}</span>
      <span class="text-xs opacity-80" :dir="locale === 'fa' ? 'ltr' : 'rtl'">{{ secondary }}</span>
    </span>
  </NuxtLink>
</template>
