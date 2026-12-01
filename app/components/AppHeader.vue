<script setup lang="ts">
const { copy } = useLocale()
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-black/85 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
      <AppLogo />
      <nav class="mx-auto hidden md:block" :aria-label="copy.nav.primary">
        <SiteNav />
      </nav>
      <div class="ms-auto flex items-center gap-2">
        <NavSearch />
        <LanguageSwitch />
      </div>
    </div>
  </header>
</template>
