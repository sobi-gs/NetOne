<script setup lang="ts">
const { locale, copy, setLocale } = useLocale()
</script>

<template>
  <div
    class="inline-flex rounded-full border border-line bg-panel p-0.5"
    role="group"
    :aria-label="copy.language.label"
  >
    <button
      type="button"
      class="min-h-9 rounded-full px-2.5 text-xs font-semibold transition-colors duration-200 motion-reduce:transition-none"
      :class="locale === 'fa' ? 'bg-white text-black' : 'text-muted hover:text-white'"
      :aria-pressed="locale === 'fa'"
      @click="setLocale('fa')"
    >
      {{ copy.language.fa }}
    </button>
    <button
      type="button"
      class="min-h-9 rounded-full px-2.5 text-xs font-semibold transition-colors duration-200 motion-reduce:transition-none"
      :class="locale === 'en' ? 'bg-white text-black' : 'text-muted hover:text-white'"
      :aria-pressed="locale === 'en'"
      @click="setLocale('en')"
    >
      {{ copy.language.en }}
    </button>
  </div>
</template>
