<script setup lang="ts">
import {
  BarChart3,
  LayoutDashboard,
  Receipt,
  Tags,
  WalletCards,
} from '@lucide/vue';

const navigationItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Transactions', to: '/transactions', icon: Receipt },
  { label: 'Budget', to: '/budget', icon: WalletCards },
  { label: 'Categories', to: '/categories', icon: Tags },
];
</script>

<template>
  <aside class="fixed left-0 top-0 z-30 flex h-screen w-16 flex-col overflow-y-auto bg-indigo-950 p-3 text-white sm:w-64 sm:p-5">
    <div class="flex items-center gap-3 overflow-hidden border-b border-indigo-800 pb-4 sm:pb-6">
      <span class="rounded-lg bg-cyan-500 p-2 text-indigo-950">
        <BarChart3 :size="22" />
      </span>
      <span class="hidden whitespace-nowrap text-lg font-bold sm:inline">
        Expense Tracker
      </span>
    </div>

    <nav class="mt-6 space-y-2 sm:mt-8" aria-label="Main navigation">
      <RouterLink
        v-for="item in navigationItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center justify-center gap-3 rounded-lg px-2 py-3 text-indigo-200 transition-colors hover:bg-cyan-500 hover:text-indigo-950 sm:justify-start sm:px-3"
        active-class="bg-cyan-500 text-indigo-950"
      >
        <component :is="item.icon" :size="20" />
        <span class="hidden sm:inline">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
