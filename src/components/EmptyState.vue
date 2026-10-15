<script setup lang="ts">
import { FolderOpen, Plus } from '@lucide/vue';
import type { Component } from 'vue';

const props = defineProps<{
  title: string;
  description: string;
  actionLabel: string;
  secondaryLabel?: string;
  icon?: Component;
}>();

const emptyStateIcon = props.icon ?? FolderOpen;

const emit = defineEmits<{
  (event: 'action'): void;
  (event: 'secondary'): void;
}>();
</script>

<template>
  <div class="flex flex-col items-center px-4 py-12 text-center">
    <span class="mb-4 rounded-2xl bg-indigo-50 p-4 text-indigo-500">
      <component :is="emptyStateIcon" :size="34" :stroke-width="1.5" />
    </span>
    <h3 class="text-base font-semibold text-slate-800">{{ title }}</h3>
    <p class="mt-2 max-w-sm text-sm text-slate-500">{{ description }}</p>
    <div class="mt-5 flex flex-wrap justify-center gap-3">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        @click="emit('action')"
      >
        <Plus :size="16" />
        {{ actionLabel }}
      </button>
      <button
        v-if="secondaryLabel"
        type="button"
        class="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        @click="emit('secondary')"
      >
        {{ secondaryLabel }}
      </button>
    </div>
  </div>
</template>
