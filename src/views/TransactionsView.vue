<script setup lang="ts">
import { computed, ref } from 'vue';
import AppModal from '../components/AppModal.vue';
import BaseButton from '../components/BaseButton.vue';
import TransactionForm from '../features/transactions/components/TransactionForm.vue';
import TransactionFilters from '../features/transactions/components/TransactionFilters.vue';
import TransactionList from '../features/transactions/components/TransactionList.vue';
import { useTransactions } from '../features/transactions/composables/useTransactions';
import type { TransactionFilters as FilterValues } from '../features/transactions/types/transactionFilter.types';
import type { Transaction } from '../features/transactions/types/transaction.types';
import { formatCurrency } from '../utils/formatCurrency';
import { useCurrency } from '../composables/useCurrency';
import { useNotifications } from '../composables/useNotifications';

const {
  transactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  deleteTransactions,
} = useTransactions();
const { currency } = useCurrency();
const { showNotification } = useNotifications();

const editingTransaction = ref<Transaction | null>(null);
const isFormOpen = ref(false);
const pendingDelete = ref<{ ids: string[]; message: string } | null>(null);
const filters = ref<FilterValues>({
  search: '',
  type: 'all',
  category: 'all',
  period: 'all',
  startDate: '',
  endDate: '',
  month: new Date().toISOString().slice(0, 7),
  year: String(new Date().getFullYear()),
});

function clearFilters() {
  filters.value = {
    search: '',
    type: 'all',
    category: 'all',
    period: 'all',
    startDate: '',
    endDate: '',
    month: new Date().toISOString().slice(0, 7),
    year: String(new Date().getFullYear()),
  };
  showNotification('Transaction filters cleared.', 'info');
}

function openAddForm() {
  editingTransaction.value = null;
  isFormOpen.value = true;
}

const availableCategories = computed(() =>
  [...new Set(
    transactions.value
      .filter(
        (transaction) =>
          filters.value.type === 'all' ||
          transaction.type === filters.value.type,
      )
      .map((transaction) => transaction.category),
  )].sort((a, b) => a.localeCompare(b)),
);

const periodFilteredTransactions = computed(() =>
  transactions.value.filter((transaction) => matchesPeriod(transaction.date)),
);

const filteredTransactions = computed(() => {
  const query = filters.value.search.trim().toLowerCase();

  return periodFilteredTransactions.value.filter((transaction) => {
    const matchesType =
      filters.value.type === 'all' || transaction.type === filters.value.type;
    const matchesCategory =
      filters.value.category === 'all' ||
      transaction.category === filters.value.category;
    const searchableText =
      `${transaction.category} ${transaction.note ?? ''}`.toLowerCase();

    return (
      matchesType &&
      matchesCategory &&
      (!query || searchableText.includes(query))
    );
  });
});

const periodTotal = computed(() =>
  periodFilteredTransactions.value
    .filter(
      (transaction) =>
        filters.value.category === 'all' ||
        transaction.category === filters.value.category,
    )
    .filter(
      (transaction) =>
        filters.value.type === 'all' ||
        transaction.type === filters.value.type,
    )
    .reduce((total, transaction) => total + transaction.amount, 0),
);

const periodTotalLabel = computed(() => {
  if (filters.value.type === 'income') {
    return 'Income total for selected period';
  }

  if (filters.value.type === 'expense') {
    return 'Expense total for selected period';
  }

  return 'Total for selected period';
});

function matchesPeriod(date: string): boolean {
  const { period, startDate, endDate, month, year } = filters.value;

  if (period === 'custom') {
    return (
      (!startDate || date >= startDate) &&
      (!endDate || date <= endDate)
    );
  }

  if (period === 'month') {
    return Boolean(month) && date.startsWith(month);
  }

  if (period === 'year') {
    return Boolean(year) && date.startsWith(year);
  }

  return true;
}

function handleSubmit(transaction: Transaction) {
  if (editingTransaction.value) {
    updateTransaction(transaction);
    editingTransaction.value = null;
    isFormOpen.value = false;
    showNotification('Transaction updated successfully.');
    return;
  }

  addTransaction(transaction);
  isFormOpen.value = false;
  showNotification('Transaction added successfully.');
}

function handleEdit(id: string) {
  const transaction = transactions.value.find((item) => item.id === id);

  if (transaction) {
    editingTransaction.value = { ...transaction };
    isFormOpen.value = true;
  }
}

function handleDelete(id: string) {
  pendingDelete.value = {
    ids: [id],
    message: 'Are you sure you want to delete this transaction?',
  };
}

function cancelEditing() {
  editingTransaction.value = null;
  isFormOpen.value = false;
}

function handleDeleteSelected(ids: string[]) {
  const count = ids.length;
  pendingDelete.value = {
    ids,
    message: `Are you sure you want to delete ${count} selected transaction(s)?`,
  };
}

function cancelDelete() {
  pendingDelete.value = null;
}

function confirmDelete() {
  const ids = pendingDelete.value?.ids;

  if (!ids) {
    return;
  }

  if (ids.length === 1 && ids[0]) {
    deleteTransaction(ids[0]);
    showNotification('Transaction deleted successfully.');
  } else {
    deleteTransactions(ids);
    showNotification(`${ids.length} transactions deleted successfully.`);
  }

  if (editingTransaction.value && ids.includes(editingTransaction.value.id)) {
    editingTransaction.value = null;
  }

  pendingDelete.value = null;
}
</script>

<template>
  <section>
    <header
      class="sticky top-0 z-20 -mx-3 mb-5 bg-slate-100 px-3 py-3 sm:-mx-6 sm:px-6"
    >
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl">Transactions</h1>
          <p class="mt-2 text-slate-500">
            Manage your income and expenses in one place.
          </p>
        </div>
        <BaseButton
          label="Add Transaction"
          @click="openAddForm"
        />
      </div>
    </header>

    <TransactionFilters
      v-model="filters"
      :categories="availableCategories"
      @clear="clearFilters"
    />

    <div class="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
      <p class="text-sm font-medium text-blue-700">{{ periodTotalLabel }}</p>
      <p class="mt-1 text-2xl font-bold text-blue-900">
        {{ formatCurrency(periodTotal, currency) }}
      </p>
    </div>

    <div class="mt-4">
      <TransactionList
        :transactions="filteredTransactions"
        @edit="handleEdit"
        @delete="handleDelete"
        @delete-selected="handleDeleteSelected"
        @add="openAddForm"
      />
    </div>

    <AppModal
      v-if="isFormOpen"
      :title="editingTransaction ? 'Edit Transaction' : 'Add Transaction'"
      @close="cancelEditing"
    >
      <TransactionForm
        :transaction-to-edit="editingTransaction"
        @submit="handleSubmit"
        @cancel="cancelEditing"
      />
    </AppModal>

    <AppModal
      v-if="pendingDelete"
      variant="confirm"
      title="Confirm deletion"
      :message="pendingDelete.message"
      @cancel="cancelDelete"
      @confirm="confirmDelete"
      @close="cancelDelete"
    />
  </section>
</template>
