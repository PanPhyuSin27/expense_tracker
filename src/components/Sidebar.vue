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
  <aside class="fixed left-0 top-0 z-30 flex h-screen w-64 flex-col overflow-y-auto bg-indigo-950 p-5 text-white">
    <div class="flex items-center gap-3 overflow-hidden border-b border-indigo-800 pb-6">
      <span class="rounded-lg bg-cyan-500 p-2 text-indigo-950">
        <BarChart3 :size="22" />
      </span>
      <span class="whitespace-nowrap text-lg font-bold">
        Expense Tracker
      </span>
    </div>

    <nav class="mt-8 space-y-2" aria-label="Main navigation">
      <RouterLink
        v-for="item in navigationItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 rounded-lg px-3 py-3 text-indigo-200 transition-colors hover:bg-cyan-500 hover:text-indigo-950"
        active-class="bg-cyan-500 text-indigo-950"
      >
        <component :is="item.icon" :size="20" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
