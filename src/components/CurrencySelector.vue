<script setup lang="ts">
import { Coins } from '@lucide/vue';
import {
  currencies,
  type CurrencyCode,
} from '../utils/formatCurrency';

defineProps<{
  modelValue: CurrencyCode;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: CurrencyCode): void;
}>();
</script>

<template>
  <label
    class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm"
  >
    <Coins :size="17" class="text-indigo-600" />
    <span class="sr-only">Currency</span>
    <select
      :value="modelValue"
      aria-label="Choose currency"
      class="cursor-pointer bg-transparent outline-none"
      @change="
        emit(
          'update:modelValue',
          ($event.target as HTMLSelectElement).value as CurrencyCode,
        )
      "
    >
      <option
        v-for="currency in currencies"
        :key="currency.code"
        :value="currency.code"
      >
        {{ currency.symbol }} {{ currency.code }}
      </option>
    </select>
  </label>
</template>
