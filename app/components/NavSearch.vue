<script setup lang="ts">
const { copy } = useLocale()
const open = ref(false)
const query = ref('')
const root = ref<HTMLElement | null>(null)

const pages = computed(() => [
  { to: '/', label: copy.value.nav.home },
  { to: '/services', label: copy.value.nav.services },
  { to: '/portfolio', label: copy.value.nav.portfolio },
  { to: '/pricing', label: copy.value.nav.pricing },
  { to: '/contact', label: copy.value.nav.contact },
])

const matches = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return pages.value
  return pages.value.filter(page => page.label.toLowerCase().includes(needle))
})

function onDocument(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('click', onDocument))
onUnmounted(() => document.removeEventListener('click', onDocument))
</script>

<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="grid size-10 place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-foam motion-reduce:transition-none"
      :aria-expanded="open"
      aria-controls="nav-search"
      :aria-label="copy.studio.searchLabel"
      @click="open = !open"
    >
      <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8" />
        <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>
    </button>
    <div
      v-if="open"
      id="nav-search"
      class="absolute end-0 top-12 z-50 w-64 rounded-2xl border border-line bg-panel p-3 text-ink shadow-xl"
    >
      <label class="sr-only" for="page-search">{{ copy.studio.searchLabel }}</label>
      <input
        id="page-search"
        v-model="query"
        type="search"
        class="min-h-10 w-full rounded-full border border-line bg-black px-3 text-sm text-ink"
        :placeholder="copy.studio.searchPlaceholder"
      >
      <ul class="mt-2">
        <li v-for="page in matches" :key="page.to">
          <NuxtLink class="block min-h-11 rounded-xl px-3 py-2 text-sm hover:bg-foam" :to="page.to" @click="open = false">
            {{ page.label }}
          </NuxtLink>
        </li>
        <li v-if="matches.length === 0" class="px-3 py-2 text-sm text-muted">{{ copy.studio.noResults }}</li>
      </ul>
    </div>
  </div>
</template>
