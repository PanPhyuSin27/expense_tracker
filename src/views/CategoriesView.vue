<script setup lang="ts">
import CategoryList from '../features/categories/components/CategoryList.vue';
</script>

<template>
  <section>
    <header
      class="sticky top-0 z-20 -mx-3 mb-8 bg-slate-100 px-3 py-4 sm:-mx-6 sm:px-6"
    >
      <h1 class="text-3xl font-bold text-slate-900">Categories</h1>
      <p class="mt-2 text-slate-500">
        Manage your income and expense categories.
      </p>
    </header>

    <CategoryList />
  </section>
</template>