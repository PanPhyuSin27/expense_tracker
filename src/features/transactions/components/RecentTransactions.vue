<script setup lang="ts">
import { ReceiptText } from '@lucide/vue';
import type { Transaction } from '../types/transaction.types';
import {
  formatCurrency,
  type CurrencyCode,
} from '../../../utils/formatCurrency';
import EmptyState from '../../../components/EmptyState.vue';

defineProps<{
  transactions: Transaction[];
  currency: CurrencyCode;
}>();
</script>

<template>
  <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-semibold text-slate-800">
          Recent Transactions
        </h2>
        <p class="mt-1 text-sm text-slate-500">
          Your five most recent transactions.
        </p>
      </div>
      <RouterLink
        to="/transactions"
        class="text-sm font-semibold text-blue-600 hover:text-blue-700"
      >
        View all
      </RouterLink>
    </div>

    <EmptyState
      v-if="transactions.length === 0"
      title="No transactions found"
      description="Add your first transaction to see your financial activity here."
      action-label="Add transaction"
      :icon="ReceiptText"
      @action="$router.push('/transactions')"
      @secondary="$router.push('/transactions')"
    />

    <ul v-else class="mt-5 divide-y divide-slate-100">
      <li
        v-for="transaction in transactions"
        :key="transaction.id"
        class="flex items-center justify-between gap-4 py-4 first:pt-0"
      >
        <div class="flex min-w-0 items-center gap-3">
          <div class="min-w-0">
            <p class="truncate font-medium text-slate-800">
              {{ transaction.category }}
            </p>
            <p class="mt-1 text-xs text-slate-500">
              {{ transaction.date }}
            </p>
          </div>
        </div>
        <p
          :class="[
            'shrink-0 font-semibold tabular-nums',
            transaction.type === 'income'
              ? 'text-emerald-600'
              : 'text-red-600',
          ]"
        >
          {{ transaction.type === 'income' ? '+' : '-' }}
          {{ formatCurrency(transaction.amount, currency) }}
        </p>
      </li>
    </ul>
  </section>
</template>
