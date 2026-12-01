<script setup lang="ts">
const { copy } = useLocale()
</script>

<template>
  <footer class="border-t border-line">
    <div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10">
      <div class="flex flex-wrap items-center gap-3">
        <NuxtLink to="/contact" class="btn-solid">{{ copy.studio.talk }}</NuxtLink>
        <NuxtLink to="/pricing" class="btn-line">{{ copy.studio.seePrices }}</NuxtLink>
      </div>
      <p class="max-w-2xl text-sm leading-relaxed text-muted">{{ copy.studio.footerLine }}</p>
      <p class="max-w-2xl text-xs leading-relaxed text-muted">{{ copy.footer.note }}</p>
    </div>
  </footer>
</template>
