<template>
  <div class="min-h-screen bg-night text-white">
    <AppSkipLink />
    <AppHeader />
    <main id="main" class="pt-28" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
