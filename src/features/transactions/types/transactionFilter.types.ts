import type { TransactionType } from './transaction.types';

export type TransactionPeriod = 'all' | 'custom' | 'month' | 'year';

export interface TransactionFilters {
  search: string;
  type: TransactionType | 'all';
  category: string;
  period: TransactionPeriod;
  startDate: string;
  endDate: string;
  month: string;
  year: string;
}
