<script setup lang="ts">
/**
 * Prebuilt Components: the page's "Drop-in chat" plus "Starter suggestions".
 * CHANGED: 2026-12-02 the docs removed the chat / sidebar / popup / chat-controls
 * sub-pages, so the Sidebar and Popup tabs and the feedback sample are dropped.
 *
 * `useConfigureSuggestions` lives in Suggestions.vue, a child of the provider.
 * The page imports "@copilotkit/vue/styles.css" in App.vue; the harness loads it globally.
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import Suggestions from "./Suggestions.vue";
</script>

<template>
  <DemoFrame parent-path="/prebuilt-components" subtitle="agent: prebuilt-components">
    <!-- CHANGED: runtime-url / agent-id point at this harness; enable-inspector is harness-only -->
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <Suggestions>
        <CopilotChat agent-id="prebuilt-components" />
      </Suggestions>
    </CopilotKitProvider>
  </DemoFrame>
</template>
