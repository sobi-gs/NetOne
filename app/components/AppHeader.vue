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
  <header class="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
    <div class="pointer-events-auto mx-auto max-w-5xl rounded-full bg-white px-3 py-2 text-ink shadow-[0_12px_40px_rgba(0,0,0,0.28)]">
      <div class="flex items-center gap-2">
        <AppLogo />
        <nav class="mx-auto hidden lg:block" :aria-label="copy.nav.primary">
          <SiteNav @navigate="open = false" />
        </nav>
        <div class="ms-auto flex items-center gap-2">
          <NavSearch />
          <div class="hidden sm:block">
            <LanguageSwitch />
          </div>
          <NuxtLink
            to="/contact"
            class="inline-flex min-h-10 items-center rounded-full bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-deep"
          >
            {{ copy.studio.talk }}
          </NuxtLink>
          <button
            ref="menuButton"
            type="button"
            class="min-h-10 rounded-full border border-ink/10 px-3 text-xs font-semibold lg:hidden"
            :aria-expanded="open"
            aria-controls="mobile-nav"
            @click="open = !open"
          >
            {{ menuLabel }}
          </button>
        </div>
      </div>
      <div v-show="open" id="mobile-nav" class="mt-2 border-t border-line px-2 py-3 lg:hidden">
        <nav :aria-label="copy.nav.primary">
          <SiteNav @navigate="open = false" />
        </nav>
        <div class="mt-3">
          <LanguageSwitch />
        </div>
      </div>
    </div>
  </header>
</template>
