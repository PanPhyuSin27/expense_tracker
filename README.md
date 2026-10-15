# Expense Tracker

A responsive expense-tracking dashboard built with Vue 3, TypeScript, Vite, Tailwind CSS, and local browser storage.

The application helps users record income and expenses, review financial activity, set monthly category budgets, and monitor spending progress without requiring a backend or account.

## Features

- Dashboard with:
  - Total balance
  - Total income
  - Total expenses
  - Transaction count
  - Recent five transactions
  - Income totals by category
  - Expense totals by category
- Transaction management:
  - Add transactions
  - Edit transactions
  - Delete individual transactions
  - Select and delete multiple transactions
  - Search and filter by type, category, and date period
  - Monthly, yearly, and custom date-range totals
  - Pagination
- Budget management:
  - Add monthly budgets by expense category
  - Edit budgets
  - Delete budgets
  - Spending progress by category
  - Total budget, monthly spending, remaining amount, and over-budget statistics
- Currency selection with support for:
  - USD
  - EUR
  - GBP
  - BDT
  - INR
  - MMK
- Responsive layout with a fixed sidebar and sticky page headers
- Reusable empty states for transactions, categories, budgets, and summaries
- Client-side form validation with Zod and vee-validate
- Lucide icons
- LocalStorage persistence

## Tech Stack

- [Vue 3](https://vuejs.org/) with `<script setup>`
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Vue Router](https://router.vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [vee-validate](https://vee-validate.logaretm.com/v4/)
- [Zod](https://zod.dev/)
- [Lucide Vue](https://lucide.dev/)

## Requirements

- Node.js `22.18+` or Node.js `24.12+`
- npm

The supported Node.js versions are also declared in `package.json`.

## Getting Started

Clone the project and install its dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will print the local development URL in the terminal, normally:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run type-check` | Run Vue and TypeScript type checking with `vue-tsc` |
| `npm run build-only` | Build the production bundle with Vite |
| `npm run build` | Run type checking and the production build |
| `npm run preview` | Preview the production build locally |

Before submitting changes, run:

```bash
npm run build
```

## Application Routes

| Route | Page |
| --- | --- |
| `/` | Dashboard |
| `/transactions` | Transaction management |
| `/budget` | Budget management |

The category components are currently used for category summaries and category-related UI. A dedicated Categories route can be added when category management is exposed through the application navigation.

## Project Structure

```text
src/
├── components/                 # Reusable UI components
│   ├── AddButton.vue
│   ├── AppModal.vue
│   ├── CurrencySelector.vue
│   ├── DeleteButton.vue
│   ├── EditButton.vue
│   ├── EmptyState.vue
│   ├── Sidebar.vue
│   └── StatCard.vue
├── composables/                # Reusable application-wide state
│   └── useCurrency.ts
├── features/
│   ├── budgets/                # Budget components, state, schemas, and types
│   ├── categories/             # Category components and category types
│   └── transactions/           # Transaction components, state, schemas, and types
├── router/                     # Vue Router configuration
├── utils/                      # Shared pure utilities
│   └── formatCurrency.ts
├── views/                      # Route-level page components
│   ├── BudgetView.vue
│   ├── DashboardView.vue
│   ├── CategoriesView.vue
│   └── TransactionsView.vue
├── App.vue                     # Global shell and RouterView
├── main.ts                     # Application entry point
└── style.css                   # Global styles and Tailwind setup
```

## Feature Architecture

The project uses a feature-first structure. Each feature keeps its related responsibilities together:

```text
features/<feature>/
├── components/                 # Feature-specific presentation components
├── composables/                # Feature state and persistence
├── schemas/                    # Zod validation schemas
└── types/                      # TypeScript types
```

The main responsibilities are:

- **Views** coordinate a complete page and connect feature components.
- **Components** render UI and emit user actions.
- **Composables** own reactive state and localStorage persistence.
- **Schemas** validate form input.
- **Types** describe stored data and component contracts.
- **Utils** contain reusable, side-effect-free helper functions.

## Data Persistence

The application stores data in the browser's `localStorage`:

| Data | Storage key |
| --- | --- |
| Transactions | `expense-tracker-transactions` |
| Budgets | `expense-tracker-budgets` |
| Selected currency | `expense-tracker-currency` |

There is no backend database or authentication layer. Data is specific to the current browser and device.

To reset the application data, remove these keys from the browser's localStorage through Developer Tools, or run the following in the browser console:

```js
localStorage.removeItem('expense-tracker-transactions');
localStorage.removeItem('expense-tracker-budgets');
localStorage.removeItem('expense-tracker-currency');
```

## Validation and Type Safety

Forms use vee-validate with Zod:

```ts
const { handleSubmit } = useForm({
  validationSchema: toTypedSchema(transactionSchema),
});
```

Form types are inferred from their schemas with `z.infer`:

```ts
export type BudgetFormValues = z.infer<typeof budgetSchema>;
```

This keeps runtime validation and TypeScript types synchronized.

## Development Notes

- The project intentionally does not use Pinia. State is managed with Vue composables and `localStorage`.
- Global components belong in `src/components`.
- Feature-specific components belong in `src/features/<feature>/components`.
- Stored data types belong in the feature's `types` folder.
- Form validation belongs in the feature's `schemas` folder.
- Prefer the existing global action buttons, modal, stat cards, empty states, and currency utilities before creating duplicate UI.

## Recommended IDE Setup

For the best Vue and TypeScript experience, use:

- [Visual Studio Code](https://code.visualstudio.com/)
- [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

If Vetur is installed, disable it when using Vue - Official.

## Production Build

Create a production build with:

```bash
npm run build
```

The generated files are placed in the `dist/` directory. To preview that build locally:

```bash
npm run preview
```
