<script setup lang="ts">
import { computed } from 'vue';
import { CircleDollarSign, Target, WalletCards, TriangleAlert } from '@lucide/vue';
import StatCard from '../../../components/StatCard.vue';
import { formatCurrency, type CurrencyCode } from '../../../utils/formatCurrency';

const props = defineProps<{
  totalBudget: number;
  totalSpent: number;
  budgetCount: number;
  overBudgetCount: number;
  currency: CurrencyCode;
}>();

const remaining = computed(() => props.totalBudget - props.totalSpent);
const statistics = computed(() => [
  {
    label: 'Total Budget',
    value: formatCurrency(props.totalBudget, props.currency),
    icon: WalletCards,
    iconClass: 'bg-blue-50 text-blue-600',
  },
  {
    label: 'Spent This Month',
    value: formatCurrency(props.totalSpent, props.currency),
    icon: CircleDollarSign,
    iconClass: 'bg-red-50 text-red-600',
  },
  {
    label: 'Remaining',
    value: formatCurrency(remaining.value, props.currency),
    icon: Target,
    iconClass: remaining.value >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600',
  },
  {
    label: 'Over Budget',
    value: `${props.overBudgetCount} out of ${props.budgetCount}`,
    icon: TriangleAlert,
    iconClass: props.overBudgetCount > 0
      ? 'bg-red-50 text-red-600'
      : 'bg-violet-50 text-violet-600',
  },
]);
</script>

<template>
  <div class="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard
      v-for="statistic in statistics"
      :key="statistic.label"
      :label="statistic.label"
      :value="statistic.value"
      :icon="statistic.icon"
      :icon-class="statistic.iconClass"
    />
  </div>
</template>
