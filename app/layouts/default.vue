<template>
  <div class="min-h-screen bg-paper text-ink">
    <AppSkipLink />
    <AppHeader />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
