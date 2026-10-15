
<script setup lang="ts">
import { ref, computed } from 'vue';
import type { CategoryType } from '../types/category.types';

interface Category {
  id: string;
  name: string;
  type: CategoryType;
}

const categories = ref<Category[]>([
  { id: 'expense-food', name: 'Food', type: 'expense' },
  { id: 'expense-transportation', name: 'Transportation', type: 'expense' },
  { id: 'expense-shopping', name: 'Shopping', type: 'expense' },
  { id: 'expense-bills', name: 'Bills', type: 'expense' },
  { id: 'expense-other', name: 'Other', type: 'expense' },
  { id: 'income-salary', name: 'Salary', type: 'income' },
  { id: 'income-freelance', name: 'Freelance', type: 'income' },
  { id: 'income-business', name: 'Business', type: 'income' },
  { id: 'income-other', name: 'Other', type: 'income' },
]);

const selectedType = ref<CategoryType>('expense');
const categoryName = ref('');
const errorMessage = ref('');

const filteredCategories = computed(() =>
  categories.value.filter(
    (category) => category.type === selectedType.value,
  ),
);

function addCategory() {
  const name = categoryName.value.trim();

  if (!name) {
    errorMessage.value = 'Please enter a category name.';
    return;
  }

  const alreadyExists = categories.value.some(
    (category) =>
      category.type === selectedType.value &&
      category.name.toLowerCase() === name.toLowerCase(),
  );

  if (alreadyExists) {
    errorMessage.value =
      'This category already exists for the selected type.';
    return;
  }

  categories.value.push({
    id: crypto.randomUUID(),
    name,
    type: selectedType.value,
  });

  categoryName.value = '';
  errorMessage.value = '';
}


function deleteCategory(id: string, name: string) {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${name}"?`,
  );

  if (!confirmed) return;

  categories.value = categories.value.filter((category) => category.id !== id);

  errorMessage.value = '';
}

</script>

<template>
  <section
    class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
  >
    <div class="mb-5">
      <h2 class="text-xl font-semibold text-slate-800">
        Manage Categories
      </h2>
      <p class="mt-1 text-sm text-slate-500">
        Create categories that match your spending and income.
      </p>
    </div>

    <div class="mb-5 grid grid-cols-2 gap-3">
      <button
        type="button"
        :class="[
          'rounded-lg border px-4 py-2.5 font-medium transition',
          selectedType === 'expense'
            ? 'border-red-500 bg-red-50 text-red-700'
            : 'border-slate-200 text-slate-600 hover:bg-slate-50',
        ]"
        @click="selectedType = 'expense'; errorMessage = ''"
      >
        Expenses
      </button>

      <button
        type="button"
        :class="[
          'rounded-lg border px-4 py-2.5 font-medium transition',
          selectedType === 'income'
            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
            : 'border-slate-200 text-slate-600 hover:bg-slate-50',
        ]"
        @click="selectedType = 'income'; errorMessage = ''"
      >
        Income
      </button>
    </div>

    <form class="mb-5 space-y-2" @submit.prevent="addCategory">
      <label
        for="new-category"
        class="block text-sm font-medium text-slate-700"
      >
        New category
      </label>

      <div class="flex gap-2">
        <input
          id="new-category"
          v-model="categoryName"
          type="text"
          maxlength="40"
          placeholder="e.g. Coffee"
          class="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="submit"
          class="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <p v-if="errorMessage" class="text-sm text-red-600">
        {{ errorMessage }}
      </p>
    </form>

    <div>
      <h3 class="mb-3 text-sm font-semibold text-slate-700">
        {{ selectedType === 'expense' ? 'Expense' : 'Income' }}
        categories ({{ filteredCategories.length }})
      </h3>

      <p
        v-if="filteredCategories.length === 0"
        class="rounded-lg bg-slate-50 px-4 py-6 text-center text-sm text-slate-500"
      >
        No categories yet. Add your first one above.
      </p>

      <ul v-else class="divide-y divide-slate-100">
        <li
          v-for="category in filteredCategories"
          :key="category.id"
          class="flex items-center justify-between gap-3 py-3"
        >
          <span class="text-sm font-medium text-slate-700">
            {{ category.name }}
          </span>

          <button
            type="button"
            :aria-label="`Delete ${category.name} category`"
            class="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            @click="deleteCategory(category.id, category.name)"
          >
            Delete
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>
