<script setup lang="ts">
import { portfolioContent, serviceOrder, portfolioOrder } from '~/data/catalog'

const { locale, copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.homeTitle,
  meta: [{ name: 'description', content: copy.value.meta.homeDescription }],
})))

const services = computed(() => serviceOrder.map(id => ({
  id,
  ...copy.value.services.items[id],
})))

const samples = computed(() => portfolioOrder.map(id => ({
  id,
  ...portfolioContent(copy.value, id),
})))
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:pt-16">
      <p class="text-sm font-semibold text-pine">{{ copy.brand.sample }}</p>
      <h1 class="mt-3 max-w-4xl text-3xl font-semibold leading-snug text-ink sm:text-4xl">
        {{ copy.home.line }}
      </h1>
      <p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        {{ copy.home.intro }}
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <NuxtLink to="/pricing" class="inline-flex min-h-11 items-center rounded-full bg-pine px-5 text-sm font-semibold text-white hover:bg-pine-dark">
          {{ copy.home.seePrices }}
        </NuxtLink>
        <NuxtLink to="/portfolio" class="inline-flex min-h-11 items-center rounded-full border border-pine px-5 text-sm font-semibold text-pine-dark">
          {{ copy.home.seeSamples }}
        </NuxtLink>
      </div>
    </section>

    <SectionBlock :title="copy.home.stepsTitle" :lede="copy.home.stepsLede">
      <ol class="grid gap-4 md:grid-cols-3">
        <li v-for="(step, index) in copy.home.steps" :key="step.title" class="rounded-2xl border border-line bg-card p-5">
          <p class="text-sm font-semibold text-pine" aria-hidden="true">{{ index + 1 }}</p>
          <h3 class="mt-2 text-lg font-semibold text-ink">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ step.text }}</p>
        </li>
      </ol>
    </SectionBlock>

    <SectionBlock :title="copy.home.servicesTitle" :lede="copy.home.servicesLede">
      <div class="grid gap-4 md:grid-cols-2">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :title="service.title"
          :summary="service.summary"
          :href="`/services#${service.id}`"
          :link-label="copy.home.servicesLink"
          :heading-level="3"
        />
      </div>
    </SectionBlock>

    <SectionBlock :title="copy.home.portfolioTitle" :lede="copy.home.portfolioLede">
      <div class="grid gap-4 lg:grid-cols-3">
        <PortfolioCard
          v-for="sample in samples"
          :key="sample.id"
          :title="sample.title"
          :summary="sample.summary"
          :disclaimer="sample.disclaimer"
          :shop-name="sample.shopName"
          :shop-line="sample.shopLine"
          :price-note="copy.portfolio.fictionalPrices"
          :rows="sample.rows"
          :tone="sample.tone"
          :locale="locale"
          :heading-level="3"
          :href="`/portfolio#${sample.id}`"
          :link-label="copy.home.portfolioLink"
        />
      </div>
    </SectionBlock>

    <SectionBlock :title="copy.home.pricingTitle" :lede="copy.home.pricingLede">
      <PricingTable />
      <NuxtLink to="/pricing" class="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-pine underline-offset-4 hover:underline">
        {{ copy.home.pricingLink }}
      </NuxtLink>
    </SectionBlock>

    <SectionBlock :title="copy.home.contactTitle" :lede="copy.home.contactLede">
      <NuxtLink to="/contact" class="inline-flex min-h-11 items-center rounded-full bg-pine px-5 text-sm font-semibold text-white hover:bg-pine-dark">
        {{ copy.home.contactLink }}
      </NuxtLink>
    </SectionBlock>
  </div>
</template>
