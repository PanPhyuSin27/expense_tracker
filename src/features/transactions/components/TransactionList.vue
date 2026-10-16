<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ReceiptText } from '@lucide/vue';
import TransactionItem from './TransactionItem.vue';
import TransactionPagination from './TransactionPagination.vue';
import EmptyState from '../../../components/EmptyState.vue';
import type { Transaction } from '../types/transaction.types';

const props = defineProps<{
  transactions: Transaction[];
}>();

const emit = defineEmits<{
  (event: 'edit', id: string): void;
  (event: 'delete', id: string): void;
  (event: 'delete-selected', ids: string[]): void;
  (event: 'add'): void;
}>();

const selectedIds = ref<string[]>([]);

const isAllSelected = computed(
  () =>
    props.transactions.length > 0 &&
    props.transactions.every((transaction) =>
      selectedIds.value.includes(transaction.id),
    ),
);

const selectedCount = computed(() => selectedIds.value.length);
const pageSize = ref(10);
const currentPage = ref(1);
const totalPages = computed(() =>
  Math.max(1, Math.ceil(props.transactions.length / pageSize.value)),
);
const paginatedTransactions = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return props.transactions.slice(start, start + pageSize.value);
});
const firstItem = computed(() =>
  props.transactions.length === 0
    ? 0
    : (currentPage.value - 1) * pageSize.value + 1,
);
const lastItem = computed(() =>
  Math.min(currentPage.value * pageSize.value, props.transactions.length),
);

function toggleSelectAll() {
  selectedIds.value = isAllSelected.value
    ? []
    : props.transactions.map((transaction) => transaction.id);
}

function toggleSelection(id: string) {
  selectedIds.value = selectedIds.value.includes(id)
    ? selectedIds.value.filter((selectedId) => selectedId !== id)
    : [...selectedIds.value, id];
}

function deleteSelected() {
  if (selectedIds.value.length === 0) {
    return;
  }

  emit('delete-selected', [...selectedIds.value]);
  selectedIds.value = [];
}

function updatePageSize(size: number) {
  pageSize.value = size;
  currentPage.value = 1;
}

watch(
  () => props.transactions.map((transaction) => transaction.id),
  (currentIds) => {
    selectedIds.value = selectedIds.value.filter((id) =>
      currentIds.includes(id),
    );
  },
);
</script>

<template>
  <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div class="px-4 pt-4">
      <h2 class="text-lg font-semibold text-slate-800">Transactions</h2>
    <p class="mt-1 text-sm text-slate-500">
      View your recorded income and expenses.
    </p>
    </div>

    <div
      v-if="transactions.length > 0"
      class="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-slate-100 px-4 py-3"
    >
      <label class="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          :checked="isAllSelected"
          class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          @change="toggleSelectAll"
        />
        Select all
      </label>

      <button
        v-if="selectedCount > 0"
        type="button"
        class="inline-flex items-center rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        @click="deleteSelected"
      >
        Delete selected ({{ selectedCount }})
      </button>
    </div>

    <EmptyState
      v-if="transactions.length === 0"
      title="No transactions found"
      description="You have not added any transactions yet. Start by recording your first transaction."
      action-label="Add transaction"
      :icon="ReceiptText"
      @action="emit('add')"
    />

    <div
      v-if="transactions.length > 0"
      class="mt-4 hidden grid-cols-[minmax(120px,1.1fr)_minmax(110px,1fr)_minmax(95px,0.9fr)_minmax(120px,1.3fr)_100px_76px] gap-3 border-y border-slate-100 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid"
    >
      <span>Transaction</span>
      <span>Category</span>
      <span>Date</span>
      <span>Note</span>
      <span>Amount</span>
      <span class="text-right">Actions</span>
    </div>

    <div
      v-if="transactions.length > 0"
      class="mt-4 max-h-[calc(100vh-20rem)] overflow-y-auto overscroll-contain"
    >
      <ul class="divide-y divide-slate-100">
        <TransactionItem
          v-for="transaction in paginatedTransactions"
          :key="transaction.id"
          :transaction="transaction"
          :selected="selectedIds.includes(transaction.id)"
          @toggle-selection="toggleSelection"
          @edit="emit('edit', $event)"
          @delete="emit('delete', $event)"
        />
      </ul>
    </div>

    <TransactionPagination
      :current-page="currentPage"
      :total-pages="totalPages"
      :page-size="pageSize"
      :total-items="transactions.length"
      :first-item="firstItem"
      :last-item="lastItem"
      @update:current-page="currentPage = $event"
      @update:page-size="updatePageSize"
    />
  </section>
</template>
