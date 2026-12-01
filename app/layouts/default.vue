<template>
  <div class="min-h-dvh bg-black pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-ink md:pb-0">
    <AppSkipLink />
    <AppHeader />
    <main id="main" class="outline-none" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
    <AppTabBar />
  </div>
</template>
