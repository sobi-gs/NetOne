<script setup lang="ts">
const props = defineProps<{
  tone: 'pine' | 'paper'
}>()

const emit = defineEmits<{ navigate: [] }>()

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

function itemClass(path: string) {
  const active = current(path)
  if (props.tone === 'pine') {
    return active ? 'bg-white text-pine-dark' : 'text-white hover:bg-white/10'
  }
  return active ? 'bg-pine text-white' : 'text-ink hover:bg-foam'
}
</script>

<template>
  <ul class="flex flex-col gap-1 lg:flex-row lg:flex-wrap lg:items-center">
    <li v-for="link in links" :key="link.to">
      <NuxtLink
        :to="link.to"
        class="block min-h-11 rounded-full px-3 py-2 text-sm font-medium"
        :class="itemClass(link.to)"
        :aria-current="current(link.to) ? 'page' : undefined"
        @click="emit('navigate')"
      >
        {{ link.label }}
      </NuxtLink>
    </li>
  </ul>
</template>
