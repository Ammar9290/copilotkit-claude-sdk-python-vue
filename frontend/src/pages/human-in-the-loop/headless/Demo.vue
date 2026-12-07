<script setup lang="ts">
/**
 * "Provider setup": the page's `src/App.vue` (panel + chat under the provider).
 * CHANGED: wrapped in `CopilotChatConfigurationProvider agent-id` (one agent per
 * route in this harness); DemoFrame / enable-inspector are HARNESS chrome.
 */
import { CopilotChat, CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import HeadlessApprovalPanel from "./HeadlessApprovalPanel.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop/headless" subtitle="agent: human-in-the-loop-headless">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <CopilotChatConfigurationProvider agent-id="human-in-the-loop-headless">
        <div class="flex h-full flex-col">
          <HeadlessApprovalPanel />
          <div class="min-h-0 flex-1"><CopilotChat /></div>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
