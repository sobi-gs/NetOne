<script setup lang="ts">
const emit = defineEmits<{ navigate: [] }>()

const { copy } = useLocale()
const route = useRoute()

const links = computed(() => [
  { to: '/services', label: copy.value.nav.services },
  { to: '/portfolio', label: copy.value.nav.portfolio },
  { to: '/pricing', label: copy.value.nav.pricing },
  { to: '/', label: copy.value.nav.home },
])

function current(path: string) {
  return route.path === path
}
</script>

<template>
  <ul class="flex flex-col gap-1 lg:flex-row lg:items-center">
    <li v-for="link in links" :key="link.to">
      <NuxtLink
        :to="link.to"
        class="block rounded-full px-3 py-2 text-sm font-medium text-ink/80 hover:text-ink"
        :class="current(link.to) ? 'text-ink' : ''"
        :aria-current="current(link.to) ? 'page' : undefined"
        @click="emit('navigate')"
      >
        <span
          class="inline-block"
          :class="current(link.to) ? 'bg-gradient-to-r from-blue via-violet to-orange bg-[length:100%_2px] bg-bottom bg-no-repeat pb-0.5' : ''"
        >
          {{ link.label }}
        </span>
      </NuxtLink>
    </li>
  </ul>
</template>
