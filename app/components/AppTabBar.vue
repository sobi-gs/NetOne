<script setup lang="ts">
const { copy } = useLocale()
const route = useRoute()

const links = computed(() => [
  { to: '/', label: copy.value.nav.home, icon: 'home' },
  { to: '/services', label: copy.value.nav.services, icon: 'grid' },
  { to: '/portfolio', label: copy.value.nav.portfolio, icon: 'work' },
  { to: '/pricing', label: copy.value.nav.pricing, icon: 'price' },
  { to: '/contact', label: copy.value.nav.contact, icon: 'mail' },
])

function current(path: string) {
  return route.path === path
}
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-black/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    :aria-label="copy.nav.primary"
  >
    <ul class="mx-auto grid max-w-lg grid-cols-5">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="flex min-h-14 flex-col items-center justify-center gap-1 px-1 text-[0.7rem] font-semibold"
          :class="current(link.to) ? 'text-white' : 'text-muted'"
          :aria-current="current(link.to) ? 'page' : undefined"
        >
          <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
            <path
              v-if="link.icon === 'home'"
              d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path
              v-else-if="link.icon === 'grid'"
              d="M5 5h6v6H5V5Zm8 0h6v6h-6V5ZM5 13h6v6H5v-6Zm8 0h6v6h-6v-6Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
            />
            <path
              v-else-if="link.icon === 'work'"
              d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M4 9h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path
              v-else-if="link.icon === 'price'"
              d="M12 4v16M8 8.5c0-1.4 1.8-2.5 4-2.5s4 1.1 4 2.5-1.8 2.5-4 2.5-4 1.1-4 2.5 1.8 2.5 4 2.5 4-1.1 4-2.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
            <path
              v-else
              d="M4 7h16v10H4V7Zm0 0 8 6 8-6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
          </svg>
          <span>{{ link.label }}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
