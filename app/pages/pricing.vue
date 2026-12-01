<script setup lang="ts">
const { copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.pricingTitle,
  meta: [{ name: 'description', content: copy.value.meta.pricingDescription }],
})))
</script>

<template>
  <div class="bg-paper pb-24 text-ink">
    <PageIntro :kicker="copy.brand.sample" :title="copy.pricing.title" :lede="copy.pricing.lede" />
    <MotionReveal>
      <div class="mx-auto max-w-6xl px-4 py-8">
        <PricingTable />
      </div>
    </MotionReveal>
  </div>
</template>
