
<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod';
import { useForm, useField } from 'vee-validate';
import type { Transaction, TransactionType } from '../../types/transaction';
import { transactionSchema } from '../../schemas/transactionSchema';
import {watch, computed} from 'vue';
import { useCategoryStore } from '../../stores/categoryStore';

const props = defineProps<{
    transactionToEdit?: Transaction | null;
}>();

const categoryStore = useCategoryStore();
const availableCategories = computed(() =>
  categoryStore.categories.filter(
    (item) => item.type === type.value,
  ),
);

const emit = defineEmits<{
  (event: 'submit', transaction: Transaction): void;
  (event: 'cancel'): void;
}>();

const isEditing = computed(() => Boolean(props.transactionToEdit));

const { handleSubmit, resetForm, setFieldError } = useForm({
  validationSchema: toTypedSchema(transactionSchema),
  initialValues: {
    type: props.transactionToEdit?.type ?? 'expense',
    amount: props.transactionToEdit?.amount,
    category: props.transactionToEdit?.category ?? '',
    date: props.transactionToEdit?.date ?? new Date().toISOString().slice(0, 10),
    note: props.transactionToEdit?.note ?? '',
  },
});

const { value: type } = useField<TransactionType>('type');
const { value: amount, errorMessage: amountError } =
  useField<number | undefined>('amount');
const { value: category, errorMessage: categoryError } =
  useField<string>('category');
const { value: date, errorMessage: dateError } =
  useField<string>('date');
const { value: note } = useField<string>('note');


watch(
  () => props.transactionToEdit,
  (transaction) => {
    console.log('Form received transaction:', transaction);

    resetForm({
      values: {
        type: transaction?.type ?? 'expense',
        amount: transaction?.amount,
        category: transaction?.category ?? '',
        date: transaction?.date ?? new Date().toISOString().slice(0, 10),
        note: transaction?.note ?? '',
      },
    });
  },
  { immediate: true },
);

    
watch(type, (newType, oldType) => {
  if (newType !== oldType) {
    category.value = '';
  }
});


const onSubmit = handleSubmit((values) => {
  const categoryExists = categoryStore.categories.some(
    (item) =>
      item.type === values.type &&
      item.name === values.category.trim(),
  );

  if (!categoryExists) {
    setFieldError(
      'category',
      'Please select a valid category for this transaction type.',
    );
    return;
  }

  const transaction: Transaction = {
    id: props.transactionToEdit?.id ?? crypto.randomUUID(),
    type: values.type,
    amount: values.amount,
    category: values.category.trim(),
    date: values.date,
    note: values.note.trim() || null,
  };

  emit('submit', transaction);
  resetForm({
    values: {
      type: 'expense',
      amount: undefined,
      category: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
    },
  });
});
</script>

<template>
  <form
    class="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    @submit="onSubmit"
  >
    <div>
      <h2 class="text-xl font-semibold text-slate-800">
         {{ isEditing ? 'Edit Transaction' : 'Add Transaction' }}
      </h2>
      <p class="mt-1 text-sm text-slate-500">
        Record your income or expenses.
      </p>
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium text-slate-700">
        Transaction Type
      </label>

      <div class="grid grid-cols-2 gap-3">
        <button
          type="button"
          :class="[
            'rounded-lg border px-4 py-2.5 font-medium transition',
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
            'rounded-lg border px-4 py-2.5 font-medium transition',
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
      <label
        for="amount"
        class="mb-2 block text-sm font-medium text-slate-700"
      >
        Amount
      </label>

      <input
        id="amount"
        v-model="amount"
        type="number"
        min="0.01"
        step="any"
        placeholder="Enter amount"
        class="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      <p v-if="amountError" class="mt-1 text-sm text-red-600">
        {{ amountError }}
      </p>
    </div>

    <div>
      <label
        for="category"
        class="mb-2 block text-sm font-medium text-slate-700"
      >
        Category
      </label>



<select
  id="category"
  v-model="category"
  class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
>
  <option value="" disabled>Select a category</option>

  <option
    v-for="item in availableCategories"
    :key="item.id"
    :value="item.name"
  >
    {{ item.name }}
  </option>
</select>


      <p v-if="categoryError" class="mt-1 text-sm text-red-600">
        {{ categoryError }}
      </p>
    </div>

    <div>
      <label
        for="date"
        class="mb-2 block text-sm font-medium text-slate-700"
      >
        Date
      </label>

      <input
        id="date"
        v-model="date"
        type="date"
        class="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      <p v-if="dateError" class="mt-1 text-sm text-red-600">
        {{ dateError }}
      </p>
    </div>

    <div>
      <label
        for="note"
        class="mb-2 block text-sm font-medium text-slate-700"
      >
        Note
        <span class="font-normal text-slate-400">(Optional)</span>
      </label>

      <textarea
        id="note"
        v-model="note"
        rows="3"
        placeholder="Add a note..."
        class="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>


    <div class="flex gap-3">
    <button
        type="submit"
        class="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
    >
        {{ isEditing ? 'Save Changes' : 'Add Transaction' }}
    </button>

    <button
        v-if="isEditing"
        type="button"
        class="rounded-lg border border-slate-300 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
        @click="emit('cancel')"
    >
        Cancel
    </button>
    </div>
  </form>
</template>
