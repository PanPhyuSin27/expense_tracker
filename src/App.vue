<template>
  <div class="flex-h-screen md-overflow-hidden bg-vanila-100">
    <Sidebar />
    <NotificationHost />
    <main class="ml-16  min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:ml-64 sm:px-6 sm:py-6">
      <div class="mx-auto w-full max-w-7xl">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './components/Sidebar.vue';
import NotificationHost from './components/NotificationHost.vue';
</script>
