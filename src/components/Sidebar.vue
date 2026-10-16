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
  <aside class="group fixed inset-y-0 left-0 z-30 flex w-16 flex-col overflow-y-auto bg-indigo-900 p-3 text-white transition-[width] duration-200 hover:w-64">
    <div class="flex items-center gap-3 overflow-hidden border-b border-indigo-800 pb-6">
      <span class="rounded-lg bg-cyan-500 p-2 text-indigo-950">
        <BarChart3 :size="22" />
      </span>
      <span class="whitespace-nowrap text-lg font-bold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        Expense Tracker
      </span>
    </div>

    <nav class="mt-8 space-y-2" aria-label="Main navigation">
      <RouterLink
        v-for="item in navigationItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 overflow-hidden whitespace-nowrap rounded-lg px-3 py-3 text-indigo-200 transition hover:bg-indigo-900 hover:text-white"
        active-class="bg-cyan-500 text-indigo-950 hover:bg-cyan-400"
      >
        <component :is="item.icon" :size="20" />
        <span class="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {{ item.label }}
        </span>
      </RouterLink>
    </nav>
  </aside>
</template>
