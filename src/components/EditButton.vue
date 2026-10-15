<script setup lang="ts">
import { Pencil } from '@lucide/vue';

defineProps<{
  label: string;
}>();
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    class="inline-flex items-center rounded-md border border-slate-200 p-1.5 text-indigo-600 transition hover:bg-indigo-50"
  >
    <Pencil :size="16" />
  </button>
</template>
