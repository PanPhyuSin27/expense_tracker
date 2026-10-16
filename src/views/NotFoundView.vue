<template>
  <section class="flex min-h-[60vh] items-center justify-center">
    <div class="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-8">
      <p class="text-sm font-semibold uppercase tracking-wide text-indigo-600">
        404 Error
      </p>
      <h1 class="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">URL not found</h1>
      <p class="mt-3 text-slate-500">
        The page you are looking for does not exist.
      </p>
      <RouterLink
        to="/"
        class="mt-6 inline-flex cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700"
      >
        Go to Dashboard
      </RouterLink>
    </div>
  </section>
</template>
