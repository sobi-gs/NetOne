<script setup lang="ts">
import { contactTopics, validateContact, type ContactErrorCode, type ContactInput } from '~/utils/validateContact'

const { copy } = useLocale()

const form = reactive<ContactInput>({
  name: '',
  phone: '',
  business: '',
  topic: '',
  message: '',
})

const errors = ref<Partial<Record<keyof ContactInput, ContactErrorCode>>>({})
const submitted = ref(false)
const summary = useTemplateRef<HTMLElement>('summary')
const success = useTemplateRef<HTMLElement>('success')

const fieldOrder: (keyof ContactInput)[] = ['name', 'phone', 'business', 'topic', 'message']

const summaryItems = computed(() => fieldOrder.flatMap((field) => {
  const code = errors.value[field]
  if (!code) return []
  return [{
    field,
    message: `${copy.value.contact.fields[field]}: ${copy.value.contact.errors[code]}`,
  }]
}))

function errorText(field: keyof ContactInput) {
  const code = errors.value[field]
  return code ? copy.value.contact.errors[code] : ''
}

async function onSubmit() {
  submitted.value = false
  errors.value = validateContact(form)
  await nextTick()
  if (summaryItems.value.length > 0) {
    summary.value?.focus()
    return
  }
  form.name = ''
  form.phone = ''
  form.business = ''
  form.topic = ''
  form.message = ''
  submitted.value = true
  await nextTick()
  success.value?.focus()
}
</script>

<template>
  <form class="mx-auto max-w-2xl" novalidate @submit.prevent="onSubmit">
    <p class="text-sm leading-relaxed text-muted">{{ copy.contact.localOnly }}</p>
    <div
      v-if="summaryItems.length"
      ref="summary"
      tabindex="-1"
      role="alert"
      class="mt-4 rounded-2xl border border-danger bg-danger-bg px-4 py-3"
    >
      <p class="text-sm font-semibold text-danger">{{ copy.contact.fix }}</p>
      <ul class="mt-2 list-disc ps-5 text-sm text-danger">
        <li v-for="item in summaryItems" :key="item.field">
          <a class="underline underline-offset-2" :href="`#contact-${item.field}`">{{ item.message }}</a>
        </li>
      </ul>
    </div>
    <p
      v-if="submitted"
      ref="success"
      tabindex="-1"
      role="status"
      class="mt-4 rounded-2xl border border-line bg-foam px-4 py-3 text-sm leading-relaxed text-pine-dark"
    >
      {{ copy.contact.success }}
    </p>
    <div class="mt-6 flex flex-col gap-5">
      <div>
        <label class="block text-sm font-semibold text-ink" for="contact-name">
          {{ copy.contact.fields.name }}
          <span class="font-normal text-muted">({{ copy.contact.required }})</span>
        </label>
        <input
          id="contact-name"
          v-model="form.name"
          class="mt-2 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-base text-ink"
          type="text"
          name="name"
          autocomplete="name"
          :placeholder="copy.contact.placeholders.name"
          :aria-invalid="Boolean(errors.name)"
          :aria-describedby="errors.name ? 'contact-name-error' : undefined"
        >
        <p v-if="errors.name" id="contact-name-error" class="mt-1 text-sm text-danger">{{ errorText('name') }}</p>
      </div>
      <div>
        <label class="block text-sm font-semibold text-ink" for="contact-phone">
          {{ copy.contact.fields.phone }}
          <span class="font-normal text-muted">({{ copy.contact.required }})</span>
        </label>
        <input
          id="contact-phone"
          v-model="form.phone"
          class="mt-2 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-base text-ink"
          type="tel"
          name="phone"
          inputmode="tel"
          autocomplete="tel"
          :placeholder="copy.contact.placeholders.phone"
          :aria-invalid="Boolean(errors.phone)"
          :aria-describedby="errors.phone ? 'contact-phone-error' : undefined"
        >
        <p v-if="errors.phone" id="contact-phone-error" class="mt-1 text-sm text-danger">{{ errorText('phone') }}</p>
      </div>
      <div>
        <label class="block text-sm font-semibold text-ink" for="contact-business">
          {{ copy.contact.fields.business }}
          <span class="font-normal text-muted">({{ copy.contact.required }})</span>
        </label>
        <input
          id="contact-business"
          v-model="form.business"
          class="mt-2 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-base text-ink"
          type="text"
          name="organization"
          autocomplete="organization"
          :placeholder="copy.contact.placeholders.business"
          :aria-invalid="Boolean(errors.business)"
          :aria-describedby="errors.business ? 'contact-business-error' : undefined"
        >
        <p v-if="errors.business" id="contact-business-error" class="mt-1 text-sm text-danger">{{ errorText('business') }}</p>
      </div>
      <div>
        <label class="block text-sm font-semibold text-ink" for="contact-topic">
          {{ copy.contact.fields.topic }}
          <span class="font-normal text-muted">({{ copy.contact.required }})</span>
        </label>
        <select
          id="contact-topic"
          v-model="form.topic"
          class="mt-2 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-base text-ink"
          name="topic"
          :aria-invalid="Boolean(errors.topic)"
          :aria-describedby="errors.topic ? 'contact-topic-error' : undefined"
        >
          <option value="">{{ copy.contact.topicEmpty }}</option>
          <option v-for="topic in contactTopics" :key="topic" :value="topic">
            {{ copy.contact.topics[topic] }}
          </option>
        </select>
        <p v-if="errors.topic" id="contact-topic-error" class="mt-1 text-sm text-danger">{{ errorText('topic') }}</p>
      </div>
      <div>
        <label class="block text-sm font-semibold text-ink" for="contact-message">
          {{ copy.contact.fields.message }}
          <span class="font-normal text-muted">({{ copy.contact.required }})</span>
        </label>
        <textarea
          id="contact-message"
          v-model="form.message"
          class="mt-2 w-full rounded-xl border border-line bg-card px-3 py-2 text-base text-ink"
          name="message"
          rows="5"
          :placeholder="copy.contact.placeholders.message"
          :aria-invalid="Boolean(errors.message)"
          :aria-describedby="errors.message ? 'contact-message-error' : undefined"
        />
        <p v-if="errors.message" id="contact-message-error" class="mt-1 text-sm text-danger">{{ errorText('message') }}</p>
      </div>
      <button type="submit" class="btn-solid">
        {{ copy.contact.submit }}
      </button>
    </div>
  </form>
</template>
