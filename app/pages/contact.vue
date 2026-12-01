<script setup lang="ts">
const { copy } = useLocale()

useHead(computed(() => ({
  title: copy.value.meta.contactTitle,
  meta: [{ name: 'description', content: copy.value.meta.contactDescription }],
})))
</script>

<template>
  <div class="bg-paper pb-24 text-ink">
    <PageIntro :kicker="copy.brand.sample" :title="copy.contact.title" :lede="copy.contact.lede" />
    <MotionReveal>
      <div class="mx-auto max-w-6xl px-4 py-8">
        <p class="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-muted">{{ copy.contact.area }}</p>
        <ContactForm />
      </div>
    </MotionReveal>
  </div>
</template>
