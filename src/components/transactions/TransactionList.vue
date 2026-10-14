
<script setup lang="ts">
import { useTransactionStore } from '../../stores/transactionStore';
import { ref, computed, watch } from 'vue';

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
    selectedTransactionIds.value =
      selectedTransactionIds.value.filter(
        (selectedId) => selectedId !== id,
      );
  }
}

function handleEdit(id: string) {
  emit('edit', id);
}

// Pagination
const currentPage = ref(1);
const itemsPerPage = 5;

// Bulk delete selection
const selectedTransactionIds = ref<string[]>([]);

const totalPages = computed(() =>
  Math.ceil(transactionStore.transactions.length / itemsPerPage),
);

const paginatedTransactions = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return transactionStore.transactions.slice(start, end);
});

const isAllSelected = computed(
  () =>
    paginatedTransactions.value.length > 0 &&
    paginatedTransactions.value.every((transaction) =>
      selectedTransactionIds.value.includes(transaction.id),
    ),
);

function toggleSelectAll() {
  const pageIds = paginatedTransactions.value.map(
    (transaction) => transaction.id,
  );

  if (isAllSelected.value) {
    selectedTransactionIds.value =
      selectedTransactionIds.value.filter(
        (id) => !pageIds.includes(id),
      );
  } else {
    selectedTransactionIds.value = [
      ...new Set([...selectedTransactionIds.value, ...pageIds]),
    ];
  }
}

function toggleTransaction(id: string) {
  if (selectedTransactionIds.value.includes(id)) {
    selectedTransactionIds.value =
      selectedTransactionIds.value.filter(
        (selectedId) => selectedId !== id,
      );
  } else {
    selectedTransactionIds.value.push(id);
  }
}

// Keep selection valid if a transaction is deleted or the data changes.
watch(
  () => transactionStore.transactions.map((transaction) => transaction.id),
  (currentIds) => {
    selectedTransactionIds.value =
      selectedTransactionIds.value.filter((id) =>
        currentIds.includes(id),
      );

    if (currentPage.value > totalPages.value) {
      currentPage.value = Math.max(1, totalPages.value);
    }
  },
);


function handleBulkDelete() {
  if (selectedTransactionIds.value.length === 0) return;

  const count = selectedTransactionIds.value.length;

  const confirmed = window.confirm(
    `Are you sure you want to delete ${count} selected transaction(s)?`,
  );

  if (!confirmed) return;

  selectedTransactionIds.value.forEach((id) => {
    transactionStore.deleteTransaction(id);
  });

  selectedTransactionIds.value = [];
}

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

      <label
        v-if="paginatedTransactions.length > 0"
        class="mt-4 flex w-fit cursor-pointer items-center gap-2 text-sm font-medium text-slate-700"
      >
        <input
          type="checkbox"
          :checked="isAllSelected"
          @change="toggleSelectAll"
          class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        Select all on this page
      </label>

      
<button
  v-if="selectedTransactionIds.length > 0"
  type="button"
  @click="handleBulkDelete"
  class="mt-4 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
>
  Delete Selected ({{ selectedTransactionIds.length }})
</button>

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
        <div class="flex min-w-0 items-start gap-3">
          <input
            type="checkbox"
            :checked="selectedTransactionIds.includes(transaction.id)"
            @change="toggleTransaction(transaction.id)"
            :aria-label="`Select ${transaction.category} transaction`"
            class="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />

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
