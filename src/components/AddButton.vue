<script setup lang="ts">
import { Plus } from '@lucide/vue';

withDefaults(
  defineProps<{
    label: string;
    type?: 'button' | 'submit';
  }>(),
  {
    type: 'button',
  },
);
</script>

<template>
  <button
    :type="type"
    class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
  >
    <Plus :size="18" />
    {{ label }}
  </button>
</template>
