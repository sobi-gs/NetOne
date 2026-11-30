<script setup lang="ts">
const { copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.pricingTitle,
  meta: [{ name: 'description', content: copy.value.meta.pricingDescription }],
})))
</script>

<template>
  <div class="pb-16">
    <PageIntro :title="copy.pricing.title" :lede="copy.pricing.lede" />
    <div class="mx-auto max-w-6xl px-4 py-8">
      <PricingTable />
    </div>
  </div>
</template>
