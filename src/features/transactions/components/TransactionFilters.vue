<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import type {
  TransactionFilters as FilterValues,
  TransactionPeriod,
} from '../types/transactionFilter.types';
import type { TransactionType } from '../types/transaction.types';
import { RotateCcw } from '@lucide/vue';

const props = defineProps<{
  modelValue: FilterValues;
  categories: string[];
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: FilterValues): void;
  (event: 'clear'): void;
}>();

const searchQuery = ref(props.modelValue.search);
let searchTimeout: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.modelValue.search,
  (value) => {
    if (value !== searchQuery.value) {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
        searchTimeout = undefined;
      }
      searchQuery.value = value;
    }
  },
);

function updateSearch(value: string) {
  searchQuery.value = value;

  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  searchTimeout = setTimeout(() => {
    updateFilter('search', value);
  }, 1000);
}

onBeforeUnmount(() => {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }
});

function updateFilter<K extends keyof FilterValues>(
  key: K,
  value: FilterValues[K],
) {
  const nextFilters = {
    ...props.modelValue,
    [key]: value,
  };

  if (key === 'type' && value !== 'all') {
    nextFilters.category = 'all';
  }

  emit('update:modelValue', {
    ...nextFilters,
  });
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div class="grid gap-4 md:grid-cols-4">
      <div>
        <label for="transaction-search" class="mb-2 block text-sm font-medium text-slate-700">
          Search transactions
        </label>
        <input
          id="transaction-search"
          :value="searchQuery"
          type="search"
          placeholder="Search category or note"
          class="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          @input="updateSearch(($event.target as HTMLInputElement).value)"
        />
      </div>

      <div>
        <label for="transaction-type" class="mb-2 block text-sm font-medium text-slate-700">
          Type
        </label>
        <select
          id="transaction-type"
          :value="modelValue.type"
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          @change="updateFilter('type', ($event.target as HTMLSelectElement).value as TransactionType | 'all')"
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div>
        <label for="transaction-category" class="mb-2 block text-sm font-medium text-slate-700">
          Category
        </label>
        <select
          id="transaction-category"
          :value="modelValue.category"
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          @change="updateFilter('category', ($event.target as HTMLSelectElement).value)"
        >
          <option value="all">All categories</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>

      <div>
        <label for="transaction-period" class="mb-2 block text-sm font-medium text-slate-700">
          Expense period
        </label>
        <select
          id="transaction-period"
          :value="modelValue.period"
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          @change="updateFilter('period', ($event.target as HTMLSelectElement).value as TransactionPeriod)"
        >
          <option value="all">All time</option>
          <option value="custom">Custom range</option>
          <option value="month">Monthly</option>
          <option value="year">Yearly</option>
        </select>
      </div>
    </div>

    <div v-if="modelValue.period === 'custom'" class="mt-4 grid gap-4 sm:grid-cols-2">
      <div>
        <label for="start-date" class="mb-2 block text-sm font-medium text-slate-700">
          From
        </label>
        <input
          id="start-date"
          :value="modelValue.startDate"
          type="date"
          class="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          @input="updateFilter('startDate', ($event.target as HTMLInputElement).value)"
        />
      </div>
      <div>
        <label for="end-date" class="mb-2 block text-sm font-medium text-slate-700">
          To
        </label>
        <input
          id="end-date"
          :value="modelValue.endDate"
          type="date"
          class="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          @input="updateFilter('endDate', ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <div v-if="modelValue.period === 'month'" class="mt-4">
      <label for="transaction-month" class="mb-2 block text-sm font-medium text-slate-700">
        Month
      </label>
      <input
        id="transaction-month"
        :value="modelValue.month"
        type="month"
        class="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        @input="updateFilter('month', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <div v-if="modelValue.period === 'year'" class="mt-4">
      <label for="transaction-year" class="mb-2 block text-sm font-medium text-slate-700">
        Year
      </label>
      <input
        id="transaction-year"
        :value="modelValue.year"
        type="number"
        min="2000"
        max="2100"
        class="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        @input="updateFilter('year', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <div class="mt-4 flex justify-end">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
        @click="emit('clear')"
      >
        <RotateCcw :size="14" />
        Clear filters
      </button>
    </div>
  </section>
</template>
