<script setup lang="ts">
const { locale, copy } = useLocale()
const name = computed(() => (locale.value === 'fa' ? copy.value.brand.nameFa : copy.value.brand.nameEn))
</script>

<template>
  <footer class="relative overflow-hidden bg-night text-white">
    <div class="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.35),rgba(139,92,246,0.15)_40%,transparent_70%)]" />
    <div class="relative mx-auto flex max-w-3xl flex-col items-center px-4 pb-28 pt-20 text-center">
      <AppLogo />
      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        <NuxtLink to="/contact" class="inline-flex min-h-11 items-center rounded-full bg-blue px-5 text-sm font-semibold text-white hover:bg-blue-deep">
          {{ copy.studio.talk }}
        </NuxtLink>
        <NuxtLink to="/pricing" class="inline-flex min-h-11 items-center rounded-full border border-white px-5 text-sm font-semibold text-white">
          {{ copy.studio.seePrices }}
        </NuxtLink>
      </div>
      <p class="mt-10 max-w-xl text-sm leading-relaxed text-lavender">{{ copy.studio.footerLine }}</p>
      <p class="mt-3 max-w-xl text-xs leading-relaxed text-lavender/80">{{ copy.footer.note }}</p>
      <p class="mt-8 text-sm text-lavender">{{ name }}</p>
    </div>
    <svg class="absolute inset-x-0 bottom-0 h-24 w-full text-night" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#07060c" d="M0 80C240 20 480 0 720 28C960 56 1200 120 1440 80V120H0Z" />
    </svg>
  </footer>
</template>
