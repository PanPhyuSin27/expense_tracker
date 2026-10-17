<script setup lang="ts">
import { computed, watch } from 'vue';
import { toTypedSchema } from '@vee-validate/zod';
import { useField, useForm } from 'vee-validate';
import { useCategories } from '../../categories/composables/useCategories';
import { transactionSchema } from '../schemas/transactionSchema';
import type { Transaction, TransactionType } from '../types/transaction.types';

const props = defineProps<{
  transactionToEdit?: Transaction | null;
}>();

const emit = defineEmits<{
  (event: 'submit', transaction: Transaction): void;
  (event: 'cancel'): void;
}>();

const { categories } = useCategories();

function defaultValues() {
  return {
    type: 'expense' as TransactionType,
    amount: undefined as number | undefined,
    category: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
  };
}

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(transactionSchema),
  initialValues: defaultValues(),
});

const { value: type } = useField<TransactionType>('type');
const { value: amount, errorMessage: amountError } =
  useField<number | undefined>('amount');
const {
  value: category,
  errorMessage: categoryError,
  resetField: resetCategoryField,
} = useField<string>('category');
const { value: date, errorMessage: dateError } = useField<string>('date');
const { value: note } = useField<string>('note');

const availableCategories = computed(() =>
  categories.value
    .filter((category) => category.type === type.value)
    .map((category) => category.name),
);
const isEditing = computed(() => Boolean(props.transactionToEdit));

function valuesFromTransaction(transaction: Transaction | null | undefined) {
  return transaction
    ? {
        type: transaction.type,
        amount: transaction.amount,
        category: transaction.category,
        date: transaction.date,
        note: transaction.note ?? '',
      }
    : defaultValues();
}

watch(
  () => props.transactionToEdit,
  (transaction) => {
    resetForm({ values: valuesFromTransaction(transaction) });
  },
  { immediate: true },
);

watch(type, (newType, oldType) => {
  if (newType !== oldType) {
    resetCategoryField({ value: '' });
  }
});

const submitForm = handleSubmit((values) => {
  emit('submit', {
    id: props.transactionToEdit?.id ?? crypto.randomUUID(),
    type: values.type,
    amount: values.amount,
    category: values.category.trim(),
    date: values.date,
    note: values.note.trim() || null,
  });

  if (!props.transactionToEdit) {
    resetForm({ values: defaultValues() });
  }
});

function cancelForm() {
  resetForm({ values: defaultValues() });
  emit('cancel');
}
</script>

<template>
  <form
    class="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
    @submit="submitForm"
  >
    <div>
      <h2 class="text-lg font-semibold text-slate-800">
        {{ isEditing ? 'Edit Transaction' : 'Add Transaction' }}
      </h2>
      <p class="mt-1 text-xs text-slate-500">
        Record your income or expenses.
      </p>
    </div>

    <div>
      <label class="mb-1 block text-sm font-medium text-slate-700">
        Transaction Type
      </label>
      <div class="grid grid-cols-2 gap-3">
        <button
          type="button"
          :class="[
            'rounded-lg border px-3 py-2 text-sm font-medium transition',
            type === 'expense'
              ? 'border-red-500 bg-red-50 text-red-700'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50',
          ]"
          @click="type = 'expense'"
        >
          Expense
        </button>
        <button
          type="button"
          :class="[
            'rounded-lg border px-3 py-2 text-sm font-medium transition',
            type === 'income'
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50',
          ]"
          @click="type = 'income'"
        >
          Income
        </button>
      </div>
    </div>

    <div>
      <label for="amount" class="mb-1 block text-sm font-medium text-slate-700">
        Amount
      </label>
      <input
        id="amount"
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

    <div>
      <label for="category" class="mb-1 block text-sm font-medium text-slate-700">
        Category
      </label>
      <select
        id="category"
        v-model="category"
        class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        <option value="" disabled>Select a category</option>
        <option v-for="item in availableCategories" :key="item" :value="item">
          {{ item }}
        </option>
      </select>
      <p v-if="categoryError" class="mt-1 text-sm text-red-600">
        {{ categoryError }}
      </p>
    </div>

    <div>
      <label for="date" class="mb-1 block text-sm font-medium text-slate-700">
        Date
      </label>
      <input
        id="date"
        v-model="date"
        type="date"
        class="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
      <p v-if="dateError" class="mt-1 text-sm text-red-600">
        {{ dateError }}
      </p>
    </div>

    <div>
      <label for="note" class="mb-1 block text-sm font-medium text-slate-700">
        Note <span class="font-normal text-slate-400">(Optional)</span>
      </label>
      <textarea
        id="note"
        v-model="note"
        rows="2"
        placeholder="Add a note..."
        class="w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>

    <div class="flex gap-3">
      <button
        type="button"
        class="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100"
        @click="cancelForm"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="flex-1 rounded-lg bg-indigo-900 px-4 py-2.5 font-semibold text-white transition hover:bg-cyan-500"
      >
        {{ isEditing ? 'Save Changes' : 'Add Transaction' }}
      </button>
    </div>
  </form>
</template>
