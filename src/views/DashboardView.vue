<script setup lang="ts">
import { computed } from 'vue';
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  CreditCard,
  Wallet,
} from '@lucide/vue';
import StatCard from '../components/StatCard.vue';
import RecentTransactions from '../features/transactions/components/RecentTransactions.vue';
import CategoryTotals from '../features/categories/components/CategoryTotals.vue';
import CurrencySelector from '../components/CurrencySelector.vue';
import { useCurrency } from '../composables/useCurrency';
import { useTransactions } from '../features/transactions/composables/useTransactions';
import { formatCurrency } from '../utils/formatCurrency';

const { transactions } = useTransactions();
const { currency } = useCurrency();

const totalIncome = computed(() =>
  transactions.value
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0),
);

const totalExpenses = computed(() =>
  transactions.value
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0),
);

const balance = computed(() => totalIncome.value - totalExpenses.value);

function totalsByCategory(type: 'income' | 'expense') {
  const totals = new Map<string, number>();

  for (const transaction of transactions.value) {
    if (transaction.type === type) {
      totals.set(
        transaction.category,
        (totals.get(transaction.category) ?? 0) + transaction.amount,
      );
    }
  }

  return [...totals.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

const expenseTotalsByCategory = computed(() =>
  totalsByCategory('expense'),
);

const incomeTotalsByCategory = computed(() =>
  totalsByCategory('income'),
);

const recentTransactions = computed(() =>
  [...transactions.value]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5),
);

const statistics = computed(() => [
  {
    label: 'Total Balance',
    value: formatCurrency(balance.value, currency.value),
    icon: Wallet,
    iconClass: 'bg-blue-50 text-blue-600',
  },
  {
    label: 'Total Income',
    value: formatCurrency(totalIncome.value, currency.value),
    icon: ArrowUpFromLine,
    iconClass: 'bg-emerald-50 text-emerald-600',
  },
  {
    label: 'Total Expenses',
    value: formatCurrency(totalExpenses.value, currency.value),
    icon: ArrowDownToLine,
    iconClass: 'bg-red-50 text-red-600',
  },
  {
    label: 'Transactions',
    value: String(transactions.value.length),
    icon: CreditCard,
    iconClass: 'bg-violet-50 text-violet-600',
  },
]);
</script>

<template>
  <section>
    <header
      class="sticky top-0 z-20 -mx-3 mb-5 bg-slate-100 px-3 py-3 sm:-mx-6 sm:px-6 rounded-2xl"
    >
      <div class="flex flex-wrap items-start justify-between gap-4 bg-slate-100 rounded-2xl">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl">Dashboard</h1>
          <p class="mt-2 text-slate-700">
            Here is an overview of your financial activity.
          </p>
        </div>
        <CurrencySelector v-model="currency" />
      </div>
    </header>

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

    <div class="mt-4">
      <div class="grid gap-4 lg:grid-cols-2">
        <CategoryTotals
          title="Expenses by Category"
          description="How your spending is distributed."
          type="expense"
          :totals="expenseTotalsByCategory"
          :currency="currency"
        />
        <CategoryTotals
          title="Income by Category"
          description="Where your income comes from."
          type="income"
          :totals="incomeTotalsByCategory"
          :currency="currency"
        />
      </div>
    </div>

    <div class="mt-4">
      <RecentTransactions
        :transactions="recentTransactions"
        :currency="currency"
      />
    </div>
  </section>
</template>
