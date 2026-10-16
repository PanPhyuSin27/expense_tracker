
<script setup lang="ts">
import { ref, computed } from 'vue';
import BaseButton from '../../../components/BaseButton.vue';
import AppModal from '../../../components/AppModal.vue';
import { useCategories } from '../composables/useCategories';
import { useNotifications } from '../../../composables/useNotifications';
import type { Category, CategoryType } from '../types/category.types';

const selectedType = ref<CategoryType>('expense');
const categoryName = ref('');
const errorMessage = ref('');
const categoryToDelete = ref<Category | null>(null);
const { categories, addCategory: saveCategory, deleteCategory: removeCategory } =
  useCategories();
const { showNotification } = useNotifications();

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

  const saved = saveCategory({
    id: crypto.randomUUID(),
    name,
    type: selectedType.value,
  });

  if (!saved) {
    errorMessage.value =
      'This category already exists for the selected type.';
    return;
  }

  categoryName.value = '';
  errorMessage.value = '';
  showNotification(`${name} category added successfully.`);
}


function deleteCategory(id: string, name: string) {
  categoryToDelete.value = { id, name, type: selectedType.value };
}

function cancelDelete() {
  categoryToDelete.value = null;
}

function confirmDelete() {
  if (categoryToDelete.value) {
    removeCategory(categoryToDelete.value.id);
    showNotification('Category deleted successfully.');
  }
  cancelDelete();
  errorMessage.value = '';
}

</script>

<template>
  <section
    class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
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

        <BaseButton label="Add" type="submit" />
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

          <BaseButton
            :label="`Delete ${category.name} category`"
            variant="delete"
            @click="deleteCategory(category.id, category.name)"
          />
        </li>
      </ul>
    </div>
  </section>

  <AppModal
    v-if="categoryToDelete"
    variant="confirm"
    title="Delete category"
    :message="`Are you sure you want to delete &quot;${categoryToDelete.name}&quot;?`"
    @cancel="cancelDelete"
    @confirm="confirmDelete"
    @close="cancelDelete"
  />
</template>
