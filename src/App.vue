
<script setup lang="ts">
import { ref } from 'vue';
import TransactionForm from './components/transactions/TransactionForm.vue';
import TransactionList from './components/transactions/TransactionList.vue';
import { useTransactionStore } from './stores/transactionStore';
import type { Transaction } from './types/transaction';
import CategoryManager from './components/transactions/CategoryManager.vue';

const transactionStore = useTransactionStore();

const editingTransaction = ref<Transaction | null>(null);

function handleSubmit(transaction: Transaction) {
  if (editingTransaction.value) {
    transactionStore.updateTransaction(transaction.id, {
      type: transaction.type,
      amount: transaction.amount,
      category: transaction.category,
      date: transaction.date,
      note: transaction.note,
    });

    editingTransaction.value = null;
    return;
  }

  transactionStore.addTransaction(transaction);
}

function handleEdit(id: string) {
  const transaction = transactionStore.transactions.find(
    (item) => item.id === id,
  );

  if (transaction) {
    editingTransaction.value = transaction;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleCancel() {
  editingTransaction.value = null;
}
</script>

<template>
  <main class="min-h-screen bg-slate-100 px-4 py-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8">
        <h1 class="text-3xl font-bold text-slate-900">
          Expense Tracker
        </h1>
        <p class="mt-2 text-slate-500">
          Manage your income and expenses in one place.
        </p>
      </header>

      <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <TransactionForm
          :transaction-to-edit="editingTransaction"
          @submit="handleSubmit"
          @cancel="handleCancel"
        />

        <TransactionList @edit="handleEdit" />
      </div>
            <div class="mt-6">
        <CategoryManager />
      </div>
    </div>
  </main>
</template>
