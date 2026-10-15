export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'BDT' | 'INR' | 'MMK';

export const currencies: Array<{
  code: CurrencyCode;
  label: string;
  symbol: string;
}> = [
  { code: 'USD', label: 'US Dollar', symbol: '$' },
  { code: 'EUR', label: 'Euro', symbol: '€' },
  { code: 'GBP', label: 'British Pound', symbol: '£' },
  { code: 'BDT', label: 'Bangladeshi Taka', symbol: '৳' },
  { code: 'INR', label: 'Indian Rupee', symbol: '₹' },
  { code: 'MMK', label: 'Myanmar Kyat', symbol: '' },
];

export function formatCurrency(
  amount: number,
  currency: CurrencyCode = 'USD',
): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
