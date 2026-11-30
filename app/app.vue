<script setup lang="ts">
const { lang, dir } = useLocale()

useHead(computed(() => ({
  htmlAttrs: {
    lang: lang.value,
    dir: dir.value,
  },
})))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
