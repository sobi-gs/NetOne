<script setup lang="ts">
const { copy } = useLocale()
const route = useRoute()

const links = computed(() => [
  { to: '/', label: copy.value.nav.home },
  { to: '/services', label: copy.value.nav.services },
  { to: '/portfolio', label: copy.value.nav.portfolio },
  { to: '/pricing', label: copy.value.nav.pricing },
  { to: '/contact', label: copy.value.nav.contact },
])

function current(path: string) {
  return route.path === path
}
</script>

<template>
  <ul class="flex items-center gap-1">
    <li v-for="link in links" :key="link.to">
      <NuxtLink
        :to="link.to"
        class="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none"
        :class="current(link.to) ? 'bg-white text-black' : 'text-muted hover:text-white'"
        :aria-current="current(link.to) ? 'page' : undefined"
      >
        {{ link.label }}
      </NuxtLink>
    </li>
  </ul>
</template>
