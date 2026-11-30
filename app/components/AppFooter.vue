<script setup lang="ts">
const { locale, copy } = useLocale()

const links = computed(() => [
  { to: '/', label: copy.value.nav.home },
  { to: '/services', label: copy.value.nav.services },
  { to: '/portfolio', label: copy.value.nav.portfolio },
  { to: '/pricing', label: copy.value.nav.pricing },
  { to: '/contact', label: copy.value.nav.contact },
])

const name = computed(() => (locale.value === 'fa' ? copy.value.brand.nameFa : copy.value.brand.nameEn))
</script>

<template>
  <footer class="border-t border-line bg-card">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:justify-between">
      <div class="max-w-md">
        <p class="text-base font-semibold text-ink">{{ name }}</p>
        <p class="mt-2 text-sm leading-relaxed text-muted">{{ copy.footer.note }}</p>
      </div>
      <nav :aria-label="copy.nav.footer">
        <ul class="flex flex-col gap-2">
          <li v-for="link in links" :key="link.to">
            <NuxtLink class="text-sm font-medium text-pine underline-offset-4 hover:underline" :to="link.to">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
