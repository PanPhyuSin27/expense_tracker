<script setup lang="ts">
import { computed, watch } from 'vue';
import { toTypedSchema } from '@vee-validate/zod';
import { useField, useForm } from 'vee-validate';
import {
  budgetSchema,
  type BudgetFormValues,
} from '../schemas/budgetSchema';
import type { Budget } from '../types/budget.types';

const props = defineProps<{
  budgetToEdit?: Budget | null;
  categories: string[];
}>();

const emit = defineEmits<{
  (event: 'submit', budget: Budget): void;
  (event: 'cancel'): void;
}>();

const defaultValues = () => ({
  category: '',
  amount: undefined as BudgetFormValues['amount'] | undefined,
});

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(budgetSchema),
  initialValues: defaultValues(),
});

const { value: category, errorMessage: categoryError } =
  useField<BudgetFormValues['category']>('category');
const { value: amount, errorMessage: amountError } =
  useField<BudgetFormValues['amount'] | undefined>('amount');

const isEditing = computed(() => Boolean(props.budgetToEdit));

watch(
  () => props.budgetToEdit,
  (budget) => {
    resetForm({
      values: budget
        ? { category: budget.category, amount: budget.amount }
        : defaultValues(),
    });
  },
  { immediate: true },
);

const submitForm = handleSubmit((values: BudgetFormValues) => {
  emit('submit', {
    id: props.budgetToEdit?.id ?? crypto.randomUUID(),
    category: values.category.trim(),
    amount: values.amount,
  });

  if (!props.budgetToEdit) {
    resetForm({ values: defaultValues() });
  }
});

function cancelForm() {
  resetForm({ values: defaultValues() });
  emit('cancel');
}
</script>

<template>
  <form class="space-y-4" @submit="submitForm">
    <p class="text-sm text-slate-500">
      Set a monthly spending limit for an expense category.
    </p>

    <div>
      <label for="budget-category" class="mb-1 block text-sm font-medium text-slate-700">
        Category
      </label>
      <select
        id="budget-category"
        v-model="category"
        class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        <option value="" disabled>Select a category</option>
        <option v-for="item in categories" :key="item" :value="item">
          {{ item }}
        </option>
      </select>
      <p v-if="categoryError" class="mt-1 text-sm text-red-600">
        {{ categoryError }}
      </p>
    </div>

    <div>
      <label for="budget-amount" class="mb-1 block text-sm font-medium text-slate-700">
        Monthly budget
      </label>
      <input
        id="budget-amount"
        v-model.number="amount"
        type="number"
        min="0.01"
        step="any"
        placeholder="Enter amount"
        class="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
      <p v-if="amountError" class="mt-1 text-sm text-red-600">
        {{ amountError }}
      </p>
    </div>

    <div class="flex gap-3">
      <button
        type="button"
        class="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50"
        @click="cancelForm"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="flex-1 rounded-lg bg-indigo-900 px-4 py-2.5 font-semibold text-white transition hover:bg-cyan-500"
      >
        {{ isEditing ? 'Save Changes' : 'Add Budget' }}
      </button>
    </div>
  </form>
</template>
