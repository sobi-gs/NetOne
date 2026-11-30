<script setup lang="ts">
const { locale, copy, setLocale } = useLocale()
</script>

<template>
  <div
    class="inline-flex rounded-full border border-ink/10 bg-paper p-0.5"
    role="group"
    :aria-label="copy.language.label"
  >
    <button
      type="button"
      class="min-h-9 rounded-full px-2.5 text-xs font-semibold"
      :class="locale === 'fa' ? 'bg-blue text-white' : 'text-ink'"
      :aria-pressed="locale === 'fa'"
      @click="setLocale('fa')"
    >
      {{ copy.language.fa }}
    </button>
    <button
      type="button"
      class="min-h-9 rounded-full px-2.5 text-xs font-semibold"
      :class="locale === 'en' ? 'bg-blue text-white' : 'text-ink'"
      :aria-pressed="locale === 'en'"
      @click="setLocale('en')"
    >
      {{ copy.language.en }}
    </button>
  </div>
</template>
