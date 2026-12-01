<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const { copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.errorTitle,
})))

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="min-h-dvh bg-black text-ink">
    <main id="main" class="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-4 py-16">
      <p class="text-sm font-semibold text-muted">{{ error.statusCode }}</p>
      <h1 class="font-display mt-3 text-3xl font-semibold text-white">{{ copy.error.title }}</h1>
      <p class="mt-4 text-lg leading-relaxed text-muted">{{ copy.error.lede }}</p>
      <button type="button" class="btn-solid mt-8 w-fit" @click="goHome">
        {{ copy.error.home }}
      </button>
    </main>
  </div>
</template>
