<script setup lang="ts">
import { serviceOrder } from '~/data/catalog'

const { copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.servicesTitle,
  meta: [{ name: 'description', content: copy.value.meta.servicesDescription }],
})))

const services = computed(() => serviceOrder.map(id => ({
  id,
  ...copy.value.services.items[id],
})))
</script>

<template>
  <div class="bg-paper pb-24 text-ink">
    <PageIntro :title="copy.services.title" :lede="copy.services.lede" />
    <div class="mx-auto grid max-w-6xl gap-4 px-4 py-8 md:grid-cols-2">
      <ServiceCard
        v-for="service in services"
        :key="service.id"
        :anchor="service.id"
        :title="service.title"
        :summary="service.summary"
        :points="service.points"
      />
    </div>
  </div>
</template>
