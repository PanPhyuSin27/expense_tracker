<template>
  <div class="min-h-screen bg-slate-100">
    <Sidebar />
    <NotificationHost />
    <main class="ml-16 min-h-screen min-w-0 px-3 py-4 sm:ml-64 sm:px-6 sm:py-6">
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
