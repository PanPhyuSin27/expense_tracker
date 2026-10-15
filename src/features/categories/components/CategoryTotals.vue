<script setup lang="ts">
import { computed } from 'vue';
import { ArrowDownToLine, ArrowUpFromLine } from '@lucide/vue';
import EmptyState from '../../../components/EmptyState.vue';
import {
  formatCurrency,
  type CurrencyCode,
} from '../../../utils/formatCurrency';
import type { CategoryTotal } from '../types/categoryTotal.types';
import type { CategoryType } from '../types/category.types';

const props = defineProps<{
  title: string;
  description: string;
  type: CategoryType;
  totals: CategoryTotal[];
  currency: CurrencyCode;
}>();

const maximumAmount = computed(() =>
  Math.max(...props.totals.map((item) => item.amount), 0),
);

const icon = computed(() =>
  props.type === 'income' ? ArrowUpFromLine : ArrowDownToLine,
);

const colorClasses = computed(() =>
  props.type === 'income'
    ? {
        icon: 'bg-emerald-50 text-emerald-600',
        amount: 'text-emerald-600',
        bar: 'bg-emerald-500',
      }
    : {
        icon: 'bg-red-50 text-red-600',
        amount: 'text-red-600',
        bar: 'bg-red-500',
      },
);

const emptyStateTitle = computed(() =>
  props.type === 'income' ? 'No income transactions' : 'No expense transactions',
);

const emptyStateDescription = computed(() =>
  props.type === 'income'
      ? 'Add an income transaction to see your income breakdown by category.'
      : 'Add an expense transaction to see your spending breakdown by category.',
);

function barWidth(amount: number): string {
  return maximumAmount.value === 0
    ? '0%'
    : `${(amount / maximumAmount.value) * 100}%`;
}
</script>

<template>
  <section class="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex items-start gap-3">
      <span :class="['rounded-xl p-2.5', colorClasses.icon]">
        <component :is="icon" :size="20" />
      </span>
      <div>
        <h2 class="text-lg font-semibold text-slate-800">{{ title }}</h2>
        <p class="mt-1 text-sm text-slate-500">{{ description }}</p>
      </div>
    </div>

    <EmptyState
      v-if="totals.length === 0"
      :title="emptyStateTitle"
      :description="emptyStateDescription"
      action-label="Add transaction"
      :icon="icon"
      @action="$router.push('/transactions')"
    />

    <ul v-else class="mt-5 space-y-4">
      <li v-for="item in totals" :key="item.category">
        <div class="flex items-center justify-between gap-3 text-sm">
          <span class="truncate font-medium text-slate-700">
            {{ item.category }}
          </span>
          <span :class="['shrink-0 font-semibold tabular-nums', colorClasses.amount]">
            {{ formatCurrency(item.amount, currency) }}
          </span>
        </div>
        <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            :class="['h-full rounded-full transition-all', colorClasses.bar]"
            :style="{ width: barWidth(item.amount) }"
          />
        </div>
      </li>
    </ul>
  </section>
</template>
