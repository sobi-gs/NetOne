<script setup lang="ts">
const { locale, copy, setLocale } = useLocale()
</script>

<template>
  <div
    class="inline-flex rounded-full border border-white/40 p-0.5"
    role="group"
    :aria-label="copy.language.label"
  >
    <button
      type="button"
      class="min-h-11 rounded-full px-3 text-sm font-semibold"
      :class="locale === 'fa' ? 'bg-white text-pine-dark' : 'text-white'"
      :aria-pressed="locale === 'fa'"
      @click="setLocale('fa')"
    >
      {{ copy.language.fa }}
    </button>
    <button
      type="button"
      class="min-h-11 rounded-full px-3 text-sm font-semibold"
      :class="locale === 'en' ? 'bg-white text-pine-dark' : 'text-white'"
      :aria-pressed="locale === 'en'"
      @click="setLocale('en')"
    >
      {{ copy.language.en }}
    </button>
  </div>
</template>
