<script setup lang="ts">
import { X } from '@lucide/vue';
import BaseButton from './BaseButton.vue';

const props = withDefaults(
  defineProps<{
    variant?: 'form' | 'confirm';
    title: string;
    message?: string;
    confirmLabel?: string;
  }>(),
  {
    variant: 'form',
    confirmLabel: 'Delete',
  },
);

const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'confirm'): void;
  (event: 'cancel'): void;
}>();

function closeModal() {
  emit('close');
}
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="presentation"
    >
      <section
        class="w-full max-w-lg overflow-hidden rounded-xl bg-slate-50 shadow-xl"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <div
          class="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-3"
        >
          <h2 class="text-lg font-semibold text-slate-800">{{ title }}</h2>
          <button
            type="button"
            aria-label="Close dialog"
            title="Close dialog"
            class="cursor-pointer rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            @click="closeModal"
          >
            <X :size="20" />
          </button>
        </div>

        <div v-if="props.variant === 'confirm'" class="p-4">
          <p class="text-sm leading-6 text-slate-600">{{ message }}</p>
          <div class="mt-5 flex justify-end gap-3">
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50"
              @click="emit('cancel')"
            >
              Cancel
            </button>
            <BaseButton
              :label="confirmLabel"
              variant="delete"
              :show-label="true"
              @click="emit('confirm')"
            />
          </div>
        </div>

        <div v-else class="p-3">
          <slot />
        </div>
      </section>
    </div>
  </Teleport>
</template>
