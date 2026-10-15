<script setup lang="ts">
import { Trash2 } from '@lucide/vue';

defineProps<{
  label: string;
}>();
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    class="inline-flex items-center rounded-md border border-red-100 p-1.5 text-red-500 transition hover:bg-red-50"
  >
    <Trash2 :size="16" />
  </button>
</template>
