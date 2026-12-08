<script setup lang="ts">
/**
 * Components and surfaces: the Vue tab's `src/App.vue`, verbatim. Its own provider on this route,
 * pointed at the page's own runtime (genui-components/server.ts). The stylesheet and the chart /
 * map plugins of the page's `src/main.ts` are in this app's `src/main.ts`.
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: harness port (doc: 8200), QA-RULES §4 -->
  <CopilotKitProvider
    runtime-url="http://localhost:8582/api/copilotkit"
    :generativeUI="{ ui: standardUI }"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
