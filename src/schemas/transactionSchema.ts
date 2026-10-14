
import { z } from 'zod';

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),

  amount: z
    .number({ error: 'Amount is required' })
    .positive('Amount must be greater than zero'),

  category: z
    .string()
    .trim()
    .min(1, 'Select a category or create a new one'),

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
});
