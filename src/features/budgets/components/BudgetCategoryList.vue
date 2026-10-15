<script setup lang="ts">
import { Pencil, Trash2, WalletCards } from '@lucide/vue';
import EmptyState from '../../../components/EmptyState.vue';
import { formatCurrency, type CurrencyCode } from '../../../utils/formatCurrency';
import type { Budget } from '../types/budget.types';

interface BudgetProgress extends Budget {
  spent: number;
  percentage: number;
}

defineProps<{
  budgets: BudgetProgress[];
  currency: CurrencyCode;
}>();

const emit = defineEmits<{
  (event: 'edit', budget: Budget): void;
  (event: 'delete', budget: Budget): void;
  (event: 'add'): void;
}>();
</script>

<template>
  <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold text-slate-800">Budget by Category</h2>
        <p class="mt-1 text-sm text-slate-500">Track your spending against each monthly limit.</p>
      </div>
      <button
        type="button"
        class="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        @click="emit('add')"
      >
        Add budget
      </button>
    </div>

    <EmptyState
      v-if="budgets.length === 0"
      title="No budgets yet"
      description="Create your first budget to start tracking spending by category."
      action-label="Add budget"
      :icon="WalletCards"
      @action="emit('add')"
    />

    <ul v-else class="mt-6 divide-y divide-slate-100">
      <li v-for="budget in budgets" :key="budget.id" class="py-4 first:pt-0 last:pb-0">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="truncate font-semibold text-slate-800">{{ budget.category }}</p>
            <p class="mt-1 text-sm text-slate-500">
              {{ formatCurrency(budget.spent, currency) }} of
              {{ formatCurrency(budget.amount, currency) }} spent
            </p>
          </div>
          <div class="flex shrink-0 items-center gap-1">
            <button
              type="button"
              :aria-label="`Edit ${budget.category} budget`"
              :title="`Edit ${budget.category} budget`"
              class="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
              @click="emit('edit', budget)"
            >
              <Pencil :size="17" />
            </button>
            <button
              type="button"
              :aria-label="`Delete ${budget.category} budget`"
              :title="`Delete ${budget.category} budget`"
              class="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
              @click="emit('delete', budget)"
            >
              <Trash2 :size="17" />
            </button>
          </div>
        </div>
        <div class="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            :class="[
              'h-full rounded-full transition-all',
              budget.percentage >= 100 ? 'bg-red-500' : budget.percentage >= 80 ? 'bg-amber-500' : 'bg-emerald-500',
            ]"
            :style="{ width: `${Math.min(budget.percentage, 100)}%` }"
          />
        </div>
        <p class="mt-1 text-right text-xs font-medium text-slate-500">
          {{ budget.percentage }}% used
        </p>
      </li>
    </ul>
  </section>
</template>
