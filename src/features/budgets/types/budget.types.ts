export interface Budget {
  id: string;
  category: string;
  amount: number;
}

export interface BudgetFormValues {
  category: string;
  amount: number | undefined;
}
