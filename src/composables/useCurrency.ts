import { ref, watch } from 'vue';
import type { CurrencyCode } from '../utils/formatCurrency';

const storageKey = 'expense-tracker-currency';
const supportedCurrencies: CurrencyCode[] = [
  'USD',
  'EUR',
  'GBP',
  'BDT',
  'INR',
  'MMK',
];

function loadCurrency(): CurrencyCode {
  const saved = localStorage.getItem(storageKey);
  return saved && supportedCurrencies.includes(saved as CurrencyCode)
    ? (saved as CurrencyCode)
    : 'USD';
}

export function useCurrency() {
  const currency = ref<CurrencyCode>(loadCurrency());

  watch(currency, (newCurrency) => {
    localStorage.setItem(storageKey, newCurrency);
  });

  return { currency };
}
