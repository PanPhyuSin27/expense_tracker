import { ref, watch } from 'vue';
import type { Budget } from '../types/budget.types';

const storageKey = 'expense-tracker-budgets';

function loadBudgets(): Budget[] {
  const saved = localStorage.getItem(storageKey);

  if (!saved) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is Budget => {
      if (!item || typeof item !== 'object') {
        return false;
      }

      const budget = item as Record<string, unknown>;
      return (
        typeof budget.id === 'string' &&
        typeof budget.category === 'string' &&
        budget.category.trim().length > 0 &&
        typeof budget.amount === 'number' &&
        Number.isFinite(budget.amount) &&
        budget.amount > 0
      );
    });
  } catch (error) {
    console.error('Failed to read budgets:', error);
    return [];
  }
}

export function useBudgets() {
  const budgets = ref<Budget[]>(loadBudgets());

  watch(
    budgets,
    (newBudgets) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(newBudgets));
      } catch (error) {
        console.error('Failed to save budgets:', error);
      }
    },
    { deep: true },
  );

  function addBudget(budget: Budget): boolean {
    if (budgets.value.some((item) => item.category === budget.category)) {
      return false;
    }

    budgets.value.push(budget);
    return true;
  }

  function updateBudget(budget: Budget): boolean {
    const index = budgets.value.findIndex((item) => item.id === budget.id);

    if (index === -1) {
      return false;
    }

    const duplicate = budgets.value.some(
      (item) => item.id !== budget.id && item.category === budget.category,
    );

    if (duplicate) {
      return false;
    }

    budgets.value[index] = budget;
    return true;
  }

  function deleteBudget(id: string): boolean {
    const originalLength = budgets.value.length;
    budgets.value = budgets.value.filter((item) => item.id !== id);
    return budgets.value.length < originalLength;
  }

  return {
    budgets,
    addBudget,
    updateBudget,
    deleteBudget,
  };
}
