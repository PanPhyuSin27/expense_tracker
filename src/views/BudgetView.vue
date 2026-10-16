<script setup lang="ts">
import { computed, ref } from 'vue';
import AppModal from '../components/AppModal.vue';
import BaseButton from '../components/BaseButton.vue';
import { useCategories } from '../features/categories/composables/useCategories';
import BudgetCategoryList from '../features/budgets/components/BudgetCategoryList.vue';
import BudgetForm from '../features/budgets/components/BudgetForm.vue';
import BudgetStats from '../features/budgets/components/BudgetStats.vue';
import { useBudgets } from '../features/budgets/composables/useBudgets';
import type { Budget } from '../features/budgets/types/budget.types';
import { useCurrency } from '../composables/useCurrency';
import { useNotifications } from '../composables/useNotifications';
import { useTransactions } from '../features/transactions/composables/useTransactions';
import { formatCurrency } from '../utils/formatCurrency';

const { budgets, addBudget, updateBudget, deleteBudget } = useBudgets();
const { transactions } = useTransactions();
const { currency } = useCurrency();
const { showNotification } = useNotifications();
const { categories } = useCategories();

const isFormOpen = ref(false);
const editingBudget = ref<Budget | null>(null);
const budgetToDelete = ref<Budget | null>(null);
const currentMonth = new Date().toISOString().slice(0, 7);

const expenseCategories = computed(() =>
  [...new Set([
    ...categories.value
      .filter((category) => category.type === 'expense')
      .map((category) => category.name),
    ...transactions.value
      .filter((transaction) => transaction.type === 'expense')
      .map((transaction) => transaction.category),
  ])]
    .sort((a, b) => a.localeCompare(b)),
);

const spentByCategory = computed(() => {
  const totals = new Map<string, number>();
  for (const transaction of transactions.value) {
    if (transaction.type === 'expense' && transaction.date.startsWith(currentMonth)) {
      totals.set(transaction.category, (totals.get(transaction.category) ?? 0) + transaction.amount);
    }
  }
  return totals;
});

const budgetProgress = computed(() =>
  budgets.value.map((budget) => {
    const spent = spentByCategory.value.get(budget.category) ?? 0;
    return {
      ...budget,
      spent,
      percentage: budget.amount > 0 ? Math.round((spent / budget.amount) * 100) : 0,
    };
  }),
);

const totalBudget = computed(() =>
  budgets.value.reduce((total, budget) => total + budget.amount, 0),
);
const totalSpent = computed(() =>
  budgetProgress.value.reduce((total, budget) => total + budget.spent, 0),
);
const overBudgetCount = computed(() =>
  budgetProgress.value.filter((budget) => budget.percentage >= 100).length,
);

function openAddForm() {
  editingBudget.value = null;
  isFormOpen.value = true;
}

function openEditForm(budget: Budget) {
  editingBudget.value = budget;
  isFormOpen.value = true;
}

function closeForm() {
  isFormOpen.value = false;
  editingBudget.value = null;
}

function saveBudget(budget: Budget) {
  const isEditing = Boolean(editingBudget.value);
  const saved = editingBudget.value
    ? updateBudget(budget)
    : addBudget(budget);

  if (!saved) {
    showNotification('A budget already exists for this category.', 'error');
    return;
  }

  closeForm();
  showNotification(
    isEditing
      ? 'Budget updated successfully.'
      : 'Budget added successfully.',
  );
}

function removeBudget(budget: Budget) {
  budgetToDelete.value = budget;
}

function cancelDeleteBudget() {
  budgetToDelete.value = null;
}

function confirmDeleteBudget() {
  if (budgetToDelete.value) {
    deleteBudget(budgetToDelete.value.id);
    showNotification('Budget deleted successfully.');
  }
  cancelDeleteBudget();
}
</script>

<template>
  <section>
    <header class="sticky top-0 z-20 -mx-3 mb-5 bg-slate-100 px-3 py-3 sm:-mx-6 sm:px-6">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl">Budget</h1>
          <p class="mt-2 text-slate-500">Plan and monitor your monthly spending limits.</p>
        </div>
        <BaseButton label="Add budget" @click="openAddForm" />
      </div>
    </header>

    <BudgetStats
      :total-budget="totalBudget"
      :total-spent="totalSpent"
      :budget-count="budgets.length"
      :over-budget-count="overBudgetCount"
      :currency="currency"
    />

    <div class="mt-4">
      <BudgetCategoryList
        :budgets="budgetProgress"
        :currency="currency"
        @add="openAddForm"
        @edit="openEditForm"
        @delete="removeBudget"
      />
    </div>

    <AppModal
      v-if="isFormOpen"
      :title="editingBudget ? 'Edit Budget' : 'Add Budget'"
      @close="closeForm"
    >
      <BudgetForm
        :budget-to-edit="editingBudget"
        :categories="expenseCategories"
        @submit="saveBudget"
        @cancel="closeForm"
      />
    </AppModal>

    <AppModal
      v-if="budgetToDelete"
      variant="confirm"
      title="Delete budget"
      :message="`Are you sure you want to delete the ${budgetToDelete.category} budget?`"
      @cancel="cancelDeleteBudget"
      @confirm="confirmDeleteBudget"
      @close="cancelDeleteBudget"
    />
  </section>
</template>
