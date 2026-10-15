<script setup lang="ts">
import { Pencil, Trash2 } from '@lucide/vue';
import type { Transaction } from '../types/transaction.types';

const props = defineProps<{
  transaction: Transaction;
  selected: boolean;
}>();

const emit = defineEmits<{
  (event: 'edit', id: string): void;
  (event: 'delete', id: string): void;
  (event: 'toggle-selection', id: string): void;
}>();
</script>

<template>
  <li
    class="grid gap-3 border-b border-slate-100 px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(150px,1.1fr)_minmax(130px,1fr)_minmax(110px,0.9fr)_minmax(160px,1.3fr)_110px_76px] sm:items-center"
  >
    <div class="flex min-w-0 items-center gap-3">
      <input
        type="checkbox"
        :checked="props.selected"
        :aria-label="`Select ${transaction.category} transaction`"
        class="h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        @change="emit('toggle-selection', transaction.id)"
      />

      <p
        :class="[
          'text-sm font-medium',
          transaction.type === 'income'
            ? 'text-emerald-600'
            : 'text-red-600',
        ]"
      >
        {{ transaction.type === 'income' ? 'Income' : 'Expense' }}
      </p>
    </div>

    <p class="truncate text-sm text-slate-700 sm:block" data-label="Category">
      {{ transaction.category }}
    </p>
    <p class="text-sm text-slate-600" data-label="Date">{{ transaction.date }}</p>
    <p class="truncate text-sm text-slate-500" data-label="Note">
      {{ transaction.note || '—' }}
    </p>
    <p
      :class="[
        'font-semibold tabular-nums',
        transaction.type === 'income' ? 'text-emerald-600' : 'text-red-600',
      ]"
      data-label="Amount"
    >
      {{ transaction.type === 'income' ? '+' : '-' }}
      {{ transaction.amount.toFixed(2) }}
    </p>

    <div class="flex items-center gap-2 sm:justify-end" data-label="Actions">
      <p
        class="text-xs font-medium uppercase tracking-wide text-slate-400 sm:hidden"
      >
        Actions
      </p>
      <button
        type="button"
        aria-label="Edit transaction"
        title="Edit transaction"
        class="inline-flex items-center rounded-md border border-slate-200 p-1.5 text-indigo-600 transition hover:bg-indigo-50"
        @click="emit('edit', transaction.id)"
      >
        <Pencil :size="16" />
      </button>
      <button
        type="button"
        aria-label="Delete transaction"
        title="Delete transaction"
        class="inline-flex items-center rounded-md border border-red-100 p-1.5 text-red-500 transition hover:bg-red-50"
        @click="emit('delete', transaction.id)"
      >
        <Trash2 :size="16" />
      </button>
    </div>
  </li>
</template>
