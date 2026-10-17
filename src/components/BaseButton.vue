<script setup lang="ts">
import { computed } from 'vue';
import { Pencil, Plus, Trash2 } from '@lucide/vue';

type ButtonVariant = 'add' | 'edit' | 'delete';

const props = withDefaults(
  defineProps<{
    label: string;
    variant?: ButtonVariant;
    type?: 'button' | 'submit';
    showLabel?: boolean;
  }>(),
  {
    variant: 'add',
    type: 'button',
    showLabel: false,
  },
);

const icon = computed(() => {
  if (props.variant === 'edit') {
    return Pencil;
  }

  if (props.variant === 'delete') {
    return Trash2;
  }

  return Plus;
});

const iconSize = computed(() => (props.variant === 'add' ? 18 : 16));

const buttonClasses = computed(() =>
  props.variant === 'add'
    ? 'inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-900 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-500 sm:px-4 sm:py-3 sm:text-base'
    : props.variant === 'edit'
      ? 'inline-flex cursor-pointer items-center rounded-md border border-slate-200 p-1.5 text-indigo-600 transition hover:bg-indigo-50'
      : props.showLabel
        ? 'inline-flex cursor-pointer items-center rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white transition hover:bg-red-700'
        : 'inline-flex cursor-pointer items-center rounded-md border border-red-100 p-1.5 text-red-500 transition hover:bg-red-50',
);
</script>

<template>
  <button
    :type="type"
    :aria-label="variant === 'add' ? undefined : label"
    :title="variant === 'add' ? undefined : label"
    :class="buttonClasses"
  >
    <component v-if="!showLabel" :is="icon" :size="iconSize" />
    <span v-if="variant === 'add' || showLabel">{{ label }}</span>
  </button>
</template>
