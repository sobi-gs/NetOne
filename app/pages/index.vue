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
    <section class="relative overflow-hidden px-4 pb-24 pt-16">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.35),rgba(139,92,246,0.18)_42%,transparent_70%)]" />
      <div class="relative mx-auto max-w-4xl text-center">
        <p class="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-lavender">
          {{ copy.brand.sample }}
        </p>
        <h1 class="text-aurora mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">
          {{ copy.home.line }}
        </h1>
        <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-lavender">
          {{ copy.home.intro }}
        </p>
      </div>
    </section>

    <section class="mx-auto grid max-w-5xl items-center gap-12 px-4 py-24 lg:grid-cols-2">
      <div class="flex justify-center">
        <div class="glow-ring" role="img" :aria-label="copy.studio.expectTitle" />
      </div>
      <div class="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <h2 class="text-2xl font-semibold text-white">{{ copy.studio.expectTitle }}</h2>
        <p class="mt-3 text-sm leading-relaxed text-lavender">{{ copy.studio.expectLede }}</p>
        <ul class="mt-6 flex flex-col gap-4">
          <li v-for="item in copy.studio.checklist" :key="item.title">
            <p class="text-sm font-semibold text-white">{{ item.title }}</p>
            <p class="mt-1 text-sm leading-relaxed text-lavender">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="mx-auto max-w-5xl px-4 py-12" :aria-label="copy.studio.playbookTitle">
      <h2 class="sr-only">{{ copy.studio.playbookTitle }}</h2>
      <article
        v-for="(card, index) in copy.studio.playbook"
        :key="card.tag"
        class="sticky mb-6 rounded-3xl border border-white/10 bg-[#17151f]/80 p-8 shadow-2xl backdrop-blur"
        :style="{ top: `${7 + index * 1.25}rem` }"
      >
        <p class="inline-flex rounded-full border border-white/15 px-3 py-1 text-xs text-lavender">{{ card.tag }}</p>
        <h3 class="mt-4 text-2xl font-semibold text-white">{{ card.title }}</h3>
        <p class="mt-3 max-w-xl text-base leading-relaxed text-lavender">{{ card.text }}</p>
      </article>
      <div class="h-24" />
    </section>

    <section class="px-4 py-28 text-center">
      <p class="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-lavender">
        {{ copy.studio.momentumKicker }}
      </p>
      <h2 class="text-aurora mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
        {{ copy.studio.momentumTitle }}
      </h2>
      <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-lavender">
        {{ copy.studio.momentumLede }}
      </p>
    </section>

    <section class="bg-paper px-4 py-24 text-ink">
      <div class="mx-auto max-w-5xl text-center">
        <p class="inline-flex rounded-full bg-white px-3 py-1 text-xs font-medium text-muted shadow-sm">
          {{ copy.studio.gridKicker }}
        </p>
        <h2 class="mt-5 text-4xl font-semibold">
          <span class="text-aurora">{{ copy.studio.gridTitle }}</span>
        </h2>
        <div class="mt-12 grid gap-4 text-start md:grid-cols-3">
          <article v-for="card in cards" :key="card.title" class="rounded-3xl bg-white p-6 text-start shadow-sm">
            <h3 class="text-xl font-semibold text-ink">{{ card.title }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-muted">{{ card.summary }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-paper px-4 pb-28 text-center text-ink">
      <p class="text-aurora text-sm font-semibold">{{ copy.studio.ctaKicker }}</p>
      <h2 class="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-tight">
        {{ copy.studio.ctaTitle }}
      </h2>
      <p class="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">{{ copy.studio.ctaLede }}</p>
      <NuxtLink to="/contact" class="mt-8 inline-flex min-h-11 items-center rounded-full bg-blue px-6 text-sm font-semibold text-white hover:bg-blue-deep">
        {{ copy.studio.talk }}
      </NuxtLink>
    </section>
  </div>
</template>
