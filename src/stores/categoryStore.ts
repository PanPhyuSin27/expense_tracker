
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Category, CategoryType } from '../types/category';

const defaultCategories: Category[] = [
  { id: 'expense-food', name: 'Food', type: 'expense' },
  { id: 'expense-transportation', name: 'Transportation', type: 'expense' },
  { id: 'expense-shopping', name: 'Shopping', type: 'expense' },
  { id: 'expense-bills', name: 'Bills', type: 'expense' },
  { id: 'expense-education', name: 'Education', type: 'expense' },
  { id: 'expense-health', name: 'Health', type: 'expense' },
  { id: 'expense-entertainment', name: 'Entertainment', type: 'expense' },
  { id: 'expense-other', name: 'Other', type: 'expense' },

  { id: 'income-salary', name: 'Salary', type: 'income' },
  { id: 'income-freelance', name: 'Freelance', type: 'income' },
  { id: 'income-business', name: 'Business', type: 'income' },
  { id: 'income-investment', name: 'Investment', type: 'income' },
  { id: 'income-gift', name: 'Gift', type: 'income' },
  { id: 'income-other', name: 'Other', type: 'income' },
];

function loadCategories(): Category[] {
  try {
    const saved = localStorage.getItem('expense-tracker-categories');

    if (saved) {
      const parsed: unknown = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.every(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            (item.type === 'income' || item.type === 'expense'),
        )
      ) {
        return parsed as Category[];
      }
    }
  } catch {
    // Use default categories if saved data cannot be read.
  }

  return defaultCategories.map((category) => ({ ...category }));
}

export const useCategoryStore = defineStore('categories', () => {
  const categories = ref<Category[]>(loadCategories());

  function saveCategories() {
    localStorage.setItem(
      'expense-tracker-categories',
      JSON.stringify(categories.value),
    );
  }

  function addCategory(name: string, type: CategoryType): boolean {
    const trimmedName = name.trim();

    if (!trimmedName) return false;

    const alreadyExists = categories.value.some(
      (category) =>
        category.type === type &&
        category.name.toLowerCase() === trimmedName.toLowerCase(),
    );

    if (alreadyExists) return false;

    categories.value.push({
      id: crypto.randomUUID(),
      name: trimmedName,
      type,
    });

    saveCategories();
    return true;
  }

  function deleteCategory(id: string): boolean {
    const categoryExists = categories.value.some(
      (category) => category.id === id,
    );

    if (!categoryExists) return false;

    categories.value = categories.value.filter(
      (category) => category.id !== id,
    );

    saveCategories();
    return true;
  }

  return {
    categories,
    addCategory,
    deleteCategory,
  };
});
