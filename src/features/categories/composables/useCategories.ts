import { ref, watch } from 'vue';
import type { Category } from '../types/category.types';

const storageKey = 'expense-tracker-categories';

const defaultCategories: Category[] = [
  { id: 'expense-food', name: 'Food', type: 'expense' },
  { id: 'expense-transportation', name: 'Transportation', type: 'expense' },
  { id: 'expense-shopping', name: 'Shopping', type: 'expense' },
  { id: 'expense-bills', name: 'Bills', type: 'expense' },
  { id: 'expense-other', name: 'Other', type: 'expense' },
  { id: 'income-salary', name: 'Salary', type: 'income' },
  { id: 'income-freelance', name: 'Freelance', type: 'income' },
  { id: 'income-business', name: 'Business', type: 'income' },
  { id: 'income-other', name: 'Other', type: 'income' },
];

function loadCategories(): Category[] {
  const saved = localStorage.getItem(storageKey);

  if (!saved) {
    return [...defaultCategories];
  }

  try {
    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [...defaultCategories];
    }

    const categories = parsed.filter((item): item is Category => {
      if (!item || typeof item !== 'object') {
        return false;
      }

      const category = item as Record<string, unknown>;
      return (
        typeof category.id === 'string' &&
        typeof category.name === 'string' &&
        category.name.trim().length > 0 &&
        (category.type === 'income' || category.type === 'expense')
      );
    });

    return categories.length > 0 ? categories : [...defaultCategories];
  } catch (error) {
    console.error('Failed to read categories:', error);
    return [...defaultCategories];
  }
}

const categories = ref<Category[]>(loadCategories());

watch(
  categories,
  (newCategories) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(newCategories));
    } catch (error) {
      console.error('Failed to save categories:', error);
    }
  },
  { deep: true },
);

export function useCategories() {
  function addCategory(category: Category): boolean {
    const alreadyExists = categories.value.some(
      (item) =>
        item.type === category.type &&
        item.name.toLowerCase() === category.name.toLowerCase(),
    );

    if (alreadyExists) {
      return false;
    }

    categories.value.push(category);
    return true;
  }

  function deleteCategory(id: string): boolean {
    const originalLength = categories.value.length;
    categories.value = categories.value.filter((category) => category.id !== id);
    return categories.value.length < originalLength;
  }

  return {
    categories,
    addCategory,
    deleteCategory,
  };
}
