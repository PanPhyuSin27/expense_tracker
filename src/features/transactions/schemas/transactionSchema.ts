import { z } from 'zod';

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.number().positive('Amount must be greater than zero'),
  category: z.string().trim().min(1, 'Category is required'),
  date: z.string().min(1, 'Date is required'),
  note: z.string(),
});

export type TransactionFormValues = z.infer<typeof transactionSchema>;