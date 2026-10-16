<script setup lang="ts">
import { CheckCircle2, Info, X, XCircle } from '@lucide/vue';
import { useNotifications } from '../composables/useNotifications';

const { notifications, removeNotification } = useNotifications();
</script>

<template>
  <div
    class="pointer-events-none fixed right-4 top-4 z-[60] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3"
    aria-live="polite"
    aria-atomic="true"
  >
    <TransitionGroup name="notification">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        :class="[
          'pointer-events-auto flex items-start gap-3 rounded-xl border-l-4 bg-indigo-950 p-4 shadow-xl ring-1 ring-white/10',
          notification.type === 'success'
            ? 'border-l-emerald-400'
            : notification.type === 'error'
              ? 'border-l-red-400'
              : 'border-l-blue-400',
        ]"
        role="status"
      >
        <CheckCircle2
          v-if="notification.type === 'success'"
          class="mt-0.5 shrink-0 rounded-full bg-emerald-400/15 p-1 text-emerald-300"
          :size="20"
        />
        <XCircle
          v-else-if="notification.type === 'error'"
          class="mt-0.5 shrink-0 rounded-full bg-red-400/15 p-1 text-red-300"
          :size="20"
        />
        <Info
          v-else
          class="mt-0.5 shrink-0 rounded-full bg-blue-400/15 p-1 text-blue-300"
          :size="20"
        />

        <p class="min-w-0 flex-1 text-sm font-medium leading-5 text-white">
          {{ notification.message }}
        </p>
        <button
          type="button"
          aria-label="Dismiss notification"
          title="Dismiss notification"
          class="cursor-pointer rounded p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
          @click="removeNotification(notification.id)"
        >
          <X :size="16" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.notification-enter-active,
.notification-leave-active {
  transition: all 0.2s ease;
}

.notification-enter-from,
.notification-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}
</style>
