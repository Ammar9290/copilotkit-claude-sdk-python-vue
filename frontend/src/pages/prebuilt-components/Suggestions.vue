<script setup lang="ts">
/**
 * "Starter suggestions": `useConfigureSuggestions` in a child of
 * `CopilotKitProvider`, so the nearest chat surface picks the config up.
 * CHANGED: doc (2026-12-02) now prints the config; its suggestion is used
 * verbatim (the harness's own two pills removed).
 *
 * `consumerAgentId` is set on purpose. With the default ("*"), the Vue
 * composable reloads suggestions only for agents already registered when it
 * mounts. The runtime's agents arrive later (after /info), so the pills only
 * showed up after the first reply, never on the welcome screen
 * (@copilotkit/vue 1.87.0).
 */
import { useConfigureSuggestions } from "@copilotkit/vue/v2";

useConfigureSuggestions({
  consumerAgentId: "prebuilt-components", // ADDED: see note above
  suggestions: [
    { title: "Summarize", message: "Summarize this page" },
  ],
  available: "always", // ADDED: keep the pill visible after the first reply
});
</script>

<template><slot /></template>
