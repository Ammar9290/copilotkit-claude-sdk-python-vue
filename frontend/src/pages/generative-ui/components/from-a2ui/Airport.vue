<script setup lang="ts">
/** ADDED: stand-in for the reader's existing "Airport" renderer (the page never shows it). */
defineProps<{ code: string; city: string }>();
</script>

<template>
  <div class="inline-flex flex-col items-center rounded-lg border border-slate-200 px-4 py-2 dark:border-slate-700" data-testid="airport">
    <span class="text-2xl font-bold tracking-wider">{{ code }}</span>
    <span class="text-xs text-slate-500">{{ city }}</span>
  </div>
</template>
