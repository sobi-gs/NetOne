<script setup lang="ts">
import { formatToman } from '~/utils/formatToman'
import { priceAmounts, serviceOrder } from '~/data/catalog'

const { locale, copy } = useLocale()

const rows = computed(() => serviceOrder.map(id => ({
  id,
  name: copy.value.pricing.plans[id].name,
  items: copy.value.pricing.plans[id].items,
  amount: priceAmounts[id],
})))
</script>

<template>
  <p id="price-note" class="rounded-2xl border border-line bg-foam px-4 py-3 text-sm leading-relaxed text-pine-dark" role="note">
    {{ copy.pricing.note }}
  </p>
  <div class="mt-6 overflow-x-auto">
    <table class="price-table w-full border-separate border-spacing-y-3 text-start" aria-describedby="price-note">
      <caption class="sr-only">{{ copy.pricing.caption }}</caption>
      <thead>
        <tr class="text-sm text-muted">
          <th scope="col" class="px-4 py-2 font-semibold">{{ copy.pricing.columns.plan }}</th>
          <th scope="col" class="px-4 py-2 font-semibold">{{ copy.pricing.columns.price }}</th>
          <th scope="col" class="px-4 py-2 font-semibold">{{ copy.pricing.columns.includes }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.id" class="rounded-2xl bg-card">
          <th scope="row" class="rounded-s-2xl border border-e-0 border-line px-4 py-4 text-base font-semibold text-ink">
            {{ row.name }}
          </th>
          <td class="border-y border-line px-4 py-4 text-base font-semibold text-ink" :data-label="copy.pricing.columns.price">
            {{ formatToman(row.amount, locale) }}
          </td>
          <td class="rounded-e-2xl border border-s-0 border-line px-4 py-4" :data-label="copy.pricing.columns.includes">
            <ul class="flex list-disc flex-col gap-1 ps-5 text-sm leading-relaxed text-ink">
              <li v-for="item in row.items" :key="item">{{ item }}</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
@media (max-width: 639px) {
  .price-table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }

  .price-table tr {
    display: block;
    margin-bottom: 0.75rem;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: 1rem;
    background: var(--color-card);
  }

  .price-table th,
  .price-table td {
    display: block;
    border: 0;
    border-radius: 0;
    padding: 0.75rem 1rem;
  }

  .price-table td::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 0.25rem;
    color: var(--color-muted);
    font-size: 0.75rem;
    font-weight: 600;
  }
}
</style>
