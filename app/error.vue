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
  <div class="min-h-screen bg-night text-white">
    <main id="main" class="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-16">
      <p class="text-sm font-semibold text-pine">{{ error.statusCode }}</p>
      <h1 class="mt-3 text-3xl font-semibold text-ink">{{ copy.error.title }}</h1>
      <p class="mt-4 text-lg leading-relaxed text-lavender">{{ copy.error.lede }}</p>
      <button type="button" class="mt-8 min-h-11 w-fit rounded-full bg-blue px-5 text-sm font-semibold text-white" @click="goHome">
        {{ copy.error.home }}
      </button>
    </main>
  </div>
</template>
