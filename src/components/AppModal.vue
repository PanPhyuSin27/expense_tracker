<script setup lang="ts">
import { X } from '@lucide/vue';

defineProps<{
  title: string;
}>();

const emit = defineEmits<{
  (event: 'close'): void;
}>();
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="presentation"
      @click.self="emit('close')"
    >
      <section
        class="w-full max-w-xl rounded-2xl bg-slate-50 shadow-xl"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <div class="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <h2 class="text-xl font-semibold text-slate-800">{{ title }}</h2>
          <button
            type="button"
            aria-label="Close dialog"
            title="Close dialog"
            class="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            @click="emit('close')"
          >
            <X :size="20" />
          </button>
        </div>
        <div class="p-4">
          <slot />
        </div>
      </section>
    </div>
  </Teleport>
</template>
