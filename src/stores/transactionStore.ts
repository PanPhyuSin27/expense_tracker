
import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Transaction } from '../types/transaction';
import type { TransactionType } from '../types/transaction';

export const useTransactionStore = defineStore('transactions', () => {
  
function loadTransactions(): Transaction[] {
  try {
    const saved = localStorage.getItem('expense-tracker-transactions');

    if (saved) {
      const parsed: unknown = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.every(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            (item.type === 'income' || item.type === 'expense') &&
            typeof item.amount === 'number' &&
            typeof item.category === 'string' &&
            typeof item.date === 'string' &&
            (typeof item.note === 'string' || item.note === null),
        )
      ) {
        return parsed as Transaction[];
      }
    }
  } catch {
    // Use an empty list if saved transactions cannot be read.
  }

  return [];
}

const transactions = ref<Transaction[]>(loadTransactions());

watch(
  transactions,
  (newTransactions) => {
    try {
      localStorage.setItem(
        'expense-tracker-transactions',
        JSON.stringify(newTransactions),
      );
    } catch (error) {
      console.error('Failed to save transactions:', error);
    }
  },
  { deep: true },
);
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
