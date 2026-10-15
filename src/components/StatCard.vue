<script setup lang="ts">
import type { Component } from 'vue';

defineProps<{
  label: string;
  value: string;
  icon: Component;
  iconClass: string;
}>();
</script>

<template>
  <article class="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <div class="flex min-w-0 items-start gap-3">
      <span :class="['shrink-0 rounded-xl p-2.5 sm:p-3', iconClass]">
        <component :is="icon" :size="20" />
      </span>
      <div class="min-w-0">
        <p class="text-sm font-medium text-slate-500">{{ label }}</p>
        <p class="mt-2 break-words text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
          {{ value }}
        </p>
      </div>
    </div>
  </article>
</template>
