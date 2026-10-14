
import { z } from 'zod';

export const expenseCategories = [
  'Food',
  'Transportation',
  'Shopping',
  'Bills',
  'Education',
  'Health',
  'Entertainment',
  'Other',
] as const;

export const incomeCategories = [
  'Salary',
  'Freelance',
  'Business',
  'Investment',
  'Gift',
  'Other',
] as const;

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),

  amount: z
    .number({ error: 'Amount is required' })
    .positive('Amount must be greater than zero'),

  category: z.string().min(1, 'Please select a category'),

  date: z
    .string()
    .min(1, 'Date is required')
    .refine(
      (value) =>
        /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        !Number.isNaN(Date.parse(value)) &&
        new Date(`${value}T00:00:00.000Z`)
          .toISOString()
          .startsWith(value),
      'Please enter a valid date',
    ),

  note: z.string(),
}).superRefine((values, ctx) => {
  const allowedCategories =
    values.type === 'expense' ? expenseCategories : incomeCategories;

  if (!(allowedCategories as readonly string[]).includes(values.category)) {
    ctx.addIssue({
      code: 'custom',
      path: ['category'],
      message: 'Please select a category for the chosen transaction type',
    });
  }
});
