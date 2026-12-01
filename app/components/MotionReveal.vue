<script setup lang="ts">
const root = ref<HTMLElement | null>(null)
const waiting = ref(false)

onMounted(() => {
  const node = root.value
  if (!node) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!('IntersectionObserver' in window)) return

  const rect = node.getBoundingClientRect()
  if (rect.top < window.innerHeight * 0.92) return

  waiting.value = true
  const observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) {
      waiting.value = false
      observer.disconnect()
    }
  }, { threshold: 0.16 })
  observer.observe(node)
  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <div ref="root" class="reveal" :class="{ 'is-waiting': waiting }">
    <slot />
  </div>
</template>
