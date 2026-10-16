<template>
  <div class="min-h-screen bg-slate-100">
    <Sidebar />
    <main class="ml-16 min-h-screen min-w-0 px-3 py-6 sm:px-6 sm:py-8">
      <div class="mx-auto w-full max-w-7xl">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './components/Sidebar.vue';
</script>
