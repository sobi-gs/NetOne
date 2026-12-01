<script setup lang="ts">
import { serviceOrder } from '~/data/catalog'

const { copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.homeTitle,
  meta: [{ name: 'description', content: copy.value.meta.homeDescription }],
})))

const cards = computed(() => serviceOrder.slice(0, 3).map(id => copy.value.services.items[id]))
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:pt-16">
      <p class="text-xs font-semibold tracking-wide text-muted">{{ copy.brand.sample }}</p>
      <h1 class="font-display mt-4 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
        {{ copy.home.line }}
      </h1>
      <p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{{ copy.home.intro }}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <NuxtLink to="/services" class="btn-solid">{{ copy.home.servicesLink }}</NuxtLink>
        <NuxtLink to="/portfolio" class="btn-line">{{ copy.home.seeSamples }}</NuxtLink>
        <NuxtLink to="/pricing" class="btn-line">{{ copy.home.seePrices }}</NuxtLink>
      </div>
    </section>

    <MotionReveal>
      <section class="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3" :aria-label="copy.home.stepsTitle">
        <div class="md:col-span-3">
          <h2 class="font-display text-2xl font-semibold text-white">{{ copy.home.stepsTitle }}</h2>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{{ copy.home.stepsLede }}</p>
        </div>
        <article
          v-for="(step, index) in copy.home.steps"
          :key="step.title"
          class="rounded-2xl border border-line bg-card p-5"
        >
          <p class="text-xs font-semibold text-muted">0{{ index + 1 }}</p>
          <h3 class="font-display mt-3 text-xl font-semibold text-white">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ step.text }}</p>
        </article>
      </section>
    </MotionReveal>

    <MotionReveal>
      <section class="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
        <div>
          <h2 class="font-display text-2xl font-semibold text-white">{{ copy.studio.expectTitle }}</h2>
          <p class="mt-3 text-sm leading-relaxed text-muted">{{ copy.studio.expectLede }}</p>
        </div>
        <ul class="flex flex-col gap-4">
          <li v-for="item in copy.studio.checklist" :key="item.title" class="border-s border-line ps-4">
            <p class="text-sm font-semibold text-white">{{ item.title }}</p>
            <p class="mt-1 text-sm leading-relaxed text-muted">{{ item.text }}</p>
          </li>
        </ul>
      </section>
    </MotionReveal>

    <MotionReveal>
      <section class="mx-auto max-w-6xl px-4 py-12" :aria-label="copy.studio.playbookTitle">
        <h2 class="font-display text-2xl font-semibold text-white">{{ copy.studio.playbookTitle }}</h2>
        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <article v-for="card in copy.studio.playbook" :key="card.tag" class="rounded-2xl border border-line bg-card p-5">
            <p class="text-xs font-semibold text-muted">{{ card.tag }}</p>
            <h3 class="font-display mt-3 text-xl font-semibold text-white">{{ card.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ card.text }}</p>
          </article>
        </div>
      </section>
    </MotionReveal>

    <MotionReveal>
      <section class="mx-auto max-w-6xl px-4 py-12">
        <p class="text-xs font-semibold tracking-wide text-muted">{{ copy.studio.momentumKicker }}</p>
        <h2 class="font-display mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {{ copy.studio.momentumTitle }}
        </h2>
        <p class="mt-4 max-w-2xl text-base leading-relaxed text-muted">{{ copy.studio.momentumLede }}</p>
      </section>
    </MotionReveal>

    <MotionReveal>
      <section class="mx-auto max-w-6xl px-4 py-12">
        <p class="text-xs font-semibold tracking-wide text-muted">{{ copy.studio.gridKicker }}</p>
        <h2 class="font-display mt-3 text-3xl font-semibold text-white">{{ copy.studio.gridTitle }}</h2>
        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <article v-for="card in cards" :key="card.title" class="rounded-2xl border border-line bg-card p-5">
            <h3 class="font-display text-xl font-semibold text-white">{{ card.title }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-muted">{{ card.summary }}</p>
          </article>
        </div>
        <NuxtLink to="/services" class="btn-line mt-6">{{ copy.home.servicesLink }}</NuxtLink>
      </section>
    </MotionReveal>

    <section class="mx-auto max-w-6xl px-4 py-16">
      <p class="text-xs font-semibold tracking-wide text-muted">{{ copy.studio.ctaKicker }}</p>
      <h2 class="font-display mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white">
        {{ copy.studio.ctaTitle }}
      </h2>
      <p class="mt-4 max-w-xl text-base leading-relaxed text-muted">{{ copy.studio.ctaLede }}</p>
      <NuxtLink to="/contact" class="btn-solid mt-8">{{ copy.studio.talk }}</NuxtLink>
    </section>
  </div>
</template>
