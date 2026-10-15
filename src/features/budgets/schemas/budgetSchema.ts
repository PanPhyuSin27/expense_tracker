import { z } from 'zod';

export const budgetSchema = z.object({
  category: z.string().trim().min(1, 'Please select a category.'),
  amount: z
    .number({ invalid_type_error: 'Please enter a budget amount.' })
    .finite('Please enter a valid amount.')
    .positive('Budget amount must be greater than zero.'),
});

export type BudgetFormValues = z.infer<typeof budgetSchema>;
