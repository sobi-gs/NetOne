<script setup lang="ts">
import { portfolioContent, portfolioOrder } from '~/data/catalog'

const { locale, copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.portfolioTitle,
  meta: [{ name: 'description', content: copy.value.meta.portfolioDescription }],
})))

const samples = computed(() => portfolioOrder.map(id => ({
  id,
  ...portfolioContent(copy.value, id),
})))
</script>

<template>
  <div class="bg-paper pb-24 text-ink">
    <PageIntro :kicker="copy.brand.sample" :title="copy.portfolio.title" :lede="copy.portfolio.lede" />
    <MotionReveal>
    <div class="mx-auto grid max-w-6xl gap-4 px-4 py-8 lg:grid-cols-3">
      <PortfolioCard
        v-for="sample in samples"
        :key="sample.id"
        :anchor="sample.id"
        :title="sample.title"
        :summary="sample.summary"
        :disclaimer="sample.disclaimer"
        :shop-name="sample.shopName"
        :shop-line="sample.shopLine"
        :price-note="copy.portfolio.fictionalPrices"
        :rows="sample.rows"
        :tone="sample.tone"
        :locale="locale"
      />
    </div>
    </MotionReveal>
  </div>
</template>
