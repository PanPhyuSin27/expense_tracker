
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Transaction } from '../types/transaction';

export const useTransactionStore = defineStore('transactions', () => {
  const transactions = ref<Transaction[]>([]);

  // Add a new transaction
  function addTransaction(transaction: Transaction) {
    transactions.value.push(transaction);
  }

  // Edit an existing transaction
  function updateTransaction(
    id: string,
    updatedData: Omit<Transaction, 'id'>,
  ) {
    const index = transactions.value.findIndex(
      (transaction) => transaction.id === id,
    );

    if (index === -1) {
      return false;
    }

    transactions.value[index] = {
      id,
      ...updatedData,
    };

    return true;
  }

  // Delete a transaction
  function deleteTransaction(id: string) {
    transactions.value = transactions.value.filter(
      (transaction) => transaction.id !== id,
    );
  }

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
});
