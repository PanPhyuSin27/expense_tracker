
<script setup lang="ts">
import { useTransactionStore } from '../../stores/transactionStore';
import { ref, computed } from 'vue';

const transactionStore = useTransactionStore();

const emit = defineEmits<{
  (event: 'edit', id: string): void;
}>();

function formatAmount(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function handleDelete(id: string) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this transaction?',
  );

  if (confirmed) {
    transactionStore.deleteTransaction(id);
  }
}


function handleEdit(id: string) {
  emit('edit', id);
}

// Pagination logic 

const currentPage = ref(1);
const itemsPerPage = 5;

const totalPages = computed(() =>
  Math.ceil(transactionStore.transactions.length / itemsPerPage),
);

const paginatedTransactions = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return transactionStore.transactions.slice(start, end);
});

</script>

<template>

  <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div class="mb-5">
      <h2 class="text-xl font-semibold text-slate-800">
        Transactions
      </h2>
      <p class="mt-1 text-sm text-slate-500">
        View your recorded income and expenses.
      </p>
    </div>
    
    <div
      v-if="transactionStore.transactions.length === 0"
      class="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center"
    >
      <p class="font-medium text-slate-600">No transactions yet</p>
      <p class="mt-1 text-sm text-slate-400">
        Add your first transaction using the form.
      </p>
    </div>

    <ul v-else class="divide-y divide-slate-100">
      <li
        v-for="transaction in paginatedTransactions"
        :key="transaction.id"
        class="flex flex-col gap-4 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="min-w-0">
          <p class="font-medium text-slate-800">
            {{ transaction.category }}
          </p>

          <p class="mt-1 text-sm text-slate-500">
            {{ transaction.date }}
            <span v-if="transaction.note">
              · {{ transaction.note }}
            </span>
          </p>

          <span
            :class="[
              'mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-medium',
              transaction.type === 'income'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700',
            ]"
          >
            {{ transaction.type === 'income' ? 'Income' : 'Expense' }}
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <p
            :class="[
              'mr-auto font-semibold tabular-nums sm:mr-0',
              transaction.type === 'income'
                ? 'text-emerald-600'
                : 'text-red-600',
            ]"
          >
            {{ transaction.type === 'income' ? '+' : '-' }}
            {{ formatAmount(transaction.amount) }}
          </p>

            <button
            type="button"
            @click="handleEdit(transaction.id)"
            class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
            Edit
            </button>

          <button
            type="button"
            class="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            @click="handleDelete(transaction.id)"
          >
            Delete
          </button>
        </div>
      </li>
    </ul>
    <!-- Pagination Controls -->
<div
  v-if="totalPages > 1"
  class="mt-6 flex items-center justify-between border-t border-slate-200 pt-4"
>
  <button
    type="button"
    :disabled="currentPage === 1"
    @click="currentPage--"
    class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
  >
    Previous
  </button>

  <p class="text-sm text-slate-600">
    Page {{ currentPage }} of {{ totalPages }}
  </p>

  <button
    type="button"
    :disabled="currentPage === totalPages"
    @click="currentPage++"
    class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
  >
    Next
  </button>
</div>

  </section>
</template>
