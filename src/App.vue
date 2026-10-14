
<script setup lang="ts">
import TransactionForm from './components/transactions/TransactionForm.vue';
</script>

<template>
  <main class="min-h-screen bg-slate-100 px-4 py-10">
    <div class="mx-auto max-w-xl">
      <TransactionForm @submit="console.log" />
    </div>
  </main>
</template>
