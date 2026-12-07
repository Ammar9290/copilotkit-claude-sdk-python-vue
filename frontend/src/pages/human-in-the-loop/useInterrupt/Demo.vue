<script setup lang="ts">
/**
 * "Provider setup": the page's `src/App.vue` (MeetingTool under the provider).
 * CHANGED: wrapped in `CopilotChatConfigurationProvider agent-id` (this harness
 * names one agent per route); DemoFrame / enable-inspector are HARNESS chrome.
 */
import { CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import MeetingTool from "./MeetingTool.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop/useInterrupt" subtitle="agent: human-in-the-loop-useinterrupt">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <CopilotChatConfigurationProvider agent-id="human-in-the-loop-useinterrupt">
        <div class="flex h-full flex-col"><div class="min-h-0 flex-1">
          <MeetingTool />
        </div></div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
