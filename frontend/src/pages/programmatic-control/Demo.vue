<script setup lang="ts">
/** The page's `src/App.vue`: a provider, `AgentTrigger` and a `CopilotChat` on the same agent. */
// CHANGED: doc (2026-12-02) now imports CopilotChat and renders <CopilotChat agent-id="sales" /> beside AgentTrigger (agent id mapped to this harness's agent).
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import AgentTrigger from "./AgentTrigger.vue";
</script>

<template>
  <DemoFrame parent-path="/programmatic-control" subtitle="agent: programmatic-control">
    <!-- [!code highlight:4] -->
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="grid h-full grid-rows-[auto_1fr]">
        <AgentTrigger />
        <CopilotChat agent-id="programmatic-control" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
