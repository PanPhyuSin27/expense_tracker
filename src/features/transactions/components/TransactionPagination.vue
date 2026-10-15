<script setup lang="ts">
defineProps<{
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  firstItem: number;
  lastItem: number;
}>();

const emit = defineEmits<{
  (event: 'update:currentPage', page: number): void;
  (event: 'update:pageSize', size: number): void;
}>();
</script>

<template>
  <div
    v-if="totalItems > 0"
    class="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between"
  >
    <p>
      Showing <span class="font-medium text-slate-800">{{ firstItem }}</span>
      –
      <span class="font-medium text-slate-800">{{ lastItem }}</span>
      of
      <span class="font-medium text-slate-800">{{ totalItems }}</span>
    </p>

    <div class="flex items-center justify-between gap-2 sm:justify-end">
      <select
        :value="pageSize"
        aria-label="Transactions per page"
        class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        @change="
          emit(
            'update:pageSize',
            Number(($event.target as HTMLSelectElement).value),
          )
        "
      >
        <option :value="5">5 per page</option>
        <option :value="10">10 per page</option>
        <option :value="25">25 per page</option>
      </select>
      <button
        type="button"
        :disabled="currentPage === 1"
        class="rounded-lg border border-slate-200 px-3 py-2 font-medium transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        @click="emit('update:currentPage', currentPage - 1)"
      >
        Prev
      </button>
      <span class="whitespace-nowrap px-1">
        {{ currentPage }} / {{ totalPages }}
      </span>
      <button
        type="button"
        :disabled="currentPage === totalPages"
        class="rounded-lg border border-slate-200 px-3 py-2 font-medium transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        @click="emit('update:currentPage', currentPage + 1)"
      >
        Next
      </button>
    </div>
  </div>
</template>
