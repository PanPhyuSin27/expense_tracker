import { ref, watch } from 'vue';
import type { Transaction } from '../types/transaction.types';

const storageKey = 'expense-tracker-transactions';

function loadTransactions(): Transaction[] {
  const saved = localStorage.getItem(storageKey);

  if (!saved) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is Transaction => {
      if (!item || typeof item !== 'object') {
        return false;
      }

      const transaction = item as Record<string, unknown>;

      return (
        typeof transaction.id === 'string' &&
        (transaction.type === 'income' || transaction.type === 'expense') &&
        typeof transaction.amount === 'number' &&
        Number.isFinite(transaction.amount) &&
        typeof transaction.category === 'string' &&
        typeof transaction.date === 'string' &&
        (typeof transaction.note === 'string' || transaction.note === null)
      );
    });
  } catch (error) {
    console.error('Failed to read transactions:', error);
    return [];
  }
}

export function useTransactions() {
  const transactions = ref<Transaction[]>(loadTransactions());

  watch(
    transactions,
    (newTransactions) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(newTransactions));
      } catch (error) {
        console.error('Failed to save transactions:', error);
      }
    },
    { deep: true },
  );

  function addTransaction(transaction: Transaction) {
    transactions.value.push(transaction);
  }

  function updateTransaction(transaction: Transaction): boolean {
    const index = transactions.value.findIndex(
      (item) => item.id === transaction.id,
    );

    if (index === -1) {
      return false;
    }

    transactions.value[index] = transaction;
    return true;
  }

  function deleteTransaction(id: string): boolean {
    const originalLength = transactions.value.length;
    transactions.value = transactions.value.filter((item) => item.id !== id);
    return transactions.value.length < originalLength;
  }

  function deleteTransactions(ids: string[]): number {
    const idsToDelete = new Set(ids);
    const remainingTransactions = transactions.value.filter(
      (item) => !idsToDelete.has(item.id),
    );
    const deletedCount =
      transactions.value.length - remainingTransactions.length;

    transactions.value = remainingTransactions;
    return deletedCount;
  }

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    deleteTransactions,
  };
}
