<script setup lang="ts">
const { copy } = useLocale()
const route = useRoute()
const open = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

const menuLabel = computed(() => (open.value ? copy.value.nav.close : copy.value.nav.open))

watch(() => route.path, () => {
  open.value = false
})

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    menuButton.value?.focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="sticky top-0 z-40 bg-pine text-white">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
      <div class="flex items-center gap-3">
        <AppLogo />
        <p class="hidden rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium sm:block">
          {{ copy.brand.sample }}
        </p>
      </div>
      <nav class="hidden lg:block" :aria-label="copy.nav.primary">
        <SiteNav tone="pine" @navigate="open = false" />
      </nav>
      <div class="flex items-center gap-2">
        <LanguageSwitch />
        <button
          ref="menuButton"
          type="button"
          class="min-h-11 rounded-full border border-white/40 px-3 text-sm font-semibold lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          @click="open = !open"
        >
          {{ menuLabel }}
        </button>
      </div>
    </div>
    <div v-show="open" id="mobile-nav" class="border-t border-white/15 bg-card text-ink lg:hidden">
      <nav class="px-4 py-3" :aria-label="copy.nav.primary">
        <SiteNav tone="paper" @navigate="open = false" />
      </nav>
    </div>
  </header>
</template>
