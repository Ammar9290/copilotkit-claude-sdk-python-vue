/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 3 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * One entry per in-scope doc page with a demo, in the live Vue docs sidebar order.
 * Clip names are CLS-vue-<NN>-<videoName>, NN from this order; they match assignment.json.
 * Entries were taken from the source harness (generated from its nav config); the
 * generator is not part of this repo, so this file is now edited by hand.
 *
 * Not registered (built routes stay in the app):
 *  - Backend sidebar section (Runtime pages, Inspector) and Authentication: out of scope
 *    (QA-RULES §9), `excluded` in assignment.json.
 *  - Thread & History Lifecycle: Intelligence section (QA-RULES §9).
 *  - Generative UI components/A2UI/json-render/Hashbrown/Open Generative UI, Built-in Agent:
 *    not in the Vue sidebar.
 *  - Sub-agents is last and ❌ (team doc): kept so its handler stays wired; it has no clip.
 */

import { definePages } from "../core/types";

export const PAGES = definePages([
  {
    "id": "quickstart",
    "name": "Quickstart",
    "videoName": "Quickstart",
    "docPath": "quickstart",
    "route": "quickstart",
    "ideFile": "frontend/package.json",
    "startLine": 16,
    "endLine": 34,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/quickstart/Demo.vue",
        "startLine": 15,
        "endLine": 16
      },
      {
        "filePath": "frontend/src/pages/quickstart/Demo.vue",
        "startLine": 23,
        "endLine": 29
      }
    ],
    "prompt": "Tell me in one sentence what this app can do.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "prebuilt-components",
    "name": "Prebuilt Components",
    "videoName": "PrebuiltComponents",
    "docPath": "prebuilt-components",
    "route": "prebuilt-components",
    "ideFile": "frontend/src/pages/prebuilt-components/Demo.vue",
    "startLine": 19,
    "endLine": 23,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/prebuilt-components/Suggestions.vue",
        "startLine": 16,
        "endLine": 22
      }
    ],
    "prompt": "Summarize this page",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "custom-look-and-feel-slots",
    "name": "Slots",
    "videoName": "Slots",
    "docPath": "custom-look-and-feel/slots",
    "route": "custom-look-and-feel/slots",
    "ideFile": "frontend/src/pages/custom-look-and-feel/slots/Demo.vue",
    "startLine": 43,
    "endLine": 51,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/custom-look-and-feel/slots/Demo.vue",
        "startLine": 53,
        "endLine": 73
      },
      {
        "filePath": "frontend/src/pages/custom-look-and-feel/slots/Demo.vue",
        "startLine": 76,
        "endLine": 87
      }
    ],
    "prompt": "(click) Show my open tickets",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "custom-look-and-feel-headless-ui",
    "name": "Fully Headless UI",
    "videoName": "FullyHeadlessUI",
    "docPath": "custom-look-and-feel/headless-ui",
    "route": "custom-look-and-feel/headless-ui",
    "ideFile": "frontend/src/pages/custom-look-and-feel/headless-ui/Demo.vue",
    "startLine": 21,
    "endLine": 25,
    "extraTabs": [],
    "prompt": "Give me a two-item markdown list of fruits.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "programmatic-control",
    "name": "Programmatic Control",
    "videoName": "ProgrammaticControl",
    "docPath": "programmatic-control",
    "route": "programmatic-control",
    "ideFile": "frontend/src/pages/programmatic-control/Demo.vue",
    "startLine": 12,
    "endLine": 14,
    "extraTabs": [],
    "prompt": "(click) Run agent",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "prebuilt-components-copilot-threads-drawer",
    "name": "Threads Drawer",
    "videoName": "ThreadsDrawer",
    "docPath": "prebuilt-components/copilot-threads-drawer",
    "route": "prebuilt-components/copilot-threads-drawer",
    "ideFile": "frontend/src/pages/prebuilt-components/copilot-threads-drawer/Demo.vue",
    "startLine": 39,
    "endLine": 40,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/prebuilt-components/copilot-threads-drawer/Demo.vue",
        "startLine": 45,
        "endLine": 53
      }
    ],
    "prompt": "Say hi in three words.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "headless-threads",
    "name": "Headless Threads",
    "videoName": "HeadlessThreads",
    "docPath": "headless-threads",
    "route": "headless-threads",
    "ideFile": "frontend/src/pages/headless-threads/Demo.vue",
    "startLine": 17,
    "endLine": 22,
    "extraTabs": [],
    "prompt": "Say hi in three words.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "frontend-tools",
    "name": "Frontend Tools",
    "videoName": "FrontendTools",
    "docPath": "frontend-tools",
    "route": "frontend-tools",
    "ideFile": "frontend/src/pages/frontend-tools/Demo.vue",
    "startLine": 1,
    "endLine": 14,
    "extraTabs": [],
    "prompt": "Show me only sev1 incidents.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-tool-based",
    "name": "Component as tool",
    "videoName": "ComponentAsTool",
    "docPath": "generative-ui/tool-based",
    "route": "generative-ui/tool-based",
    "ideFile": "frontend/src/pages/generative-ui/tool-based/Demo.vue",
    "startLine": 1,
    "endLine": 14,
    "extraTabs": [],
    "prompt": "Show me the weather in Lisbon.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-tool-rendering",
    "name": "Tool Rendering",
    "videoName": "ToolRendering",
    "docPath": "generative-ui/tool-rendering",
    "route": "generative-ui/tool-rendering",
    "ideFile": "frontend/src/pages/generative-ui/tool-rendering/Demo.vue",
    "startLine": 1,
    "endLine": 14,
    "extraTabs": [],
    "prompt": "What's the weather in Tokyo?",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-state-rendering",
    "name": "State Rendering",
    "videoName": "StateRendering",
    "docPath": "generative-ui/state-rendering",
    "route": "generative-ui/state-rendering",
    "ideFile": "frontend/src/pages/generative-ui/state-rendering/Demo.vue",
    "startLine": 32,
    "endLine": 40,
    "extraTabs": [],
    "prompt": "Draft a one-paragraph product brief for a habit-tracking app.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-mcp-apps",
    "name": "MCP Apps",
    "videoName": "MCPApps",
    "docPath": "generative-ui/mcp-apps",
    "route": "generative-ui/mcp-apps",
    "ideFile": "frontend/src/pages/generative-ui/mcp-apps/Demo.vue",
    "startLine": 22,
    "endLine": 24,
    "extraTabs": [],
    "prompt": "Draw a simple flowchart on the whiteboard: Idea → Build → Ship.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state",
    "name": "Shared State",
    "videoName": "SharedState",
    "docPath": "shared-state",
    "route": "shared-state",
    "ideFile": "frontend/src/pages/shared-state/Demo.vue",
    "startLine": 20,
    "endLine": 23,
    "extraTabs": [],
    "prompt": "Please remember that my favourite colour is teal.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state-rendering-in-app",
    "name": "Render agent state in your app",
    "videoName": "RenderAgentStateInYourApp",
    "docPath": "shared-state/rendering-in-app",
    "route": "shared-state/rendering-in-app",
    "ideFile": "frontend/src/pages/shared-state/rendering-in-app/Demo.vue",
    "startLine": 22,
    "endLine": 25,
    "extraTabs": [],
    "prompt": "Rename the project to 'Spring launch' and add an item 'Write launch blog post'.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state-streaming",
    "name": "State Streaming",
    "videoName": "StateStreaming",
    "docPath": "shared-state/streaming",
    "route": "shared-state/streaming",
    "ideFile": "frontend/src/pages/shared-state/streaming/Demo.vue",
    "startLine": 32,
    "endLine": 40,
    "extraTabs": [],
    "prompt": "Write a three-paragraph essay about why lighthouses matter.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state-agent-readonly",
    "name": "Agent Read-Only Context",
    "videoName": "AgentReadOnlyContext",
    "docPath": "shared-state/agent-readonly",
    "route": "shared-state/agent-readonly",
    "ideFile": "frontend/src/pages/shared-state/agent-readonly/Demo.vue",
    "startLine": 20,
    "endLine": 21,
    "extraTabs": [],
    "prompt": "Which workspace am I in?",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop",
    "name": "HITL Overview",
    "videoName": "HITLOverview",
    "docPath": "human-in-the-loop",
    "route": "human-in-the-loop",
    "ideFile": "frontend/src/pages/human-in-the-loop/Demo.vue",
    "startLine": 18,
    "endLine": 18,
    "extraTabs": [],
    "prompt": "Book an intro call about the Q3 roadmap with Alice from Sales.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop-governed-actions",
    "name": "Governed Action Approval UI",
    "videoName": "GovernedActionApprovalUI",
    "docPath": "human-in-the-loop/governed-actions",
    "route": "human-in-the-loop/governed-actions",
    "ideFile": "frontend/src/pages/human-in-the-loop/governed-actions/Demo.vue",
    "startLine": 23,
    "endLine": 25,
    "extraTabs": [],
    "prompt": "Send an email to bob@example.com saying the launch moved to Friday.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop-useinterrupt",
    "name": "Pausing the Agent for Input",
    "videoName": "PausingTheAgentForInput",
    "docPath": "human-in-the-loop/useInterrupt",
    "route": "human-in-the-loop/useInterrupt",
    "ideFile": "frontend/src/pages/human-in-the-loop/useInterrupt/MeetingTool.vue",
    "startLine": 1,
    "endLine": 16,
    "extraTabs": [{"filePath":"frontend/src/pages/human-in-the-loop/useInterrupt/MeetingPicker.vue","startLine":1,"endLine":22}],
    "prompt": "Book a call about the Q3 roadmap.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop-headless",
    "name": "Headless Interrupts",
    "videoName": "HeadlessInterrupts",
    "docPath": "human-in-the-loop/headless",
    "route": "human-in-the-loop/headless",
    "ideFile": "frontend/src/pages/human-in-the-loop/headless/HeadlessApprovalPanel.vue",
    "startLine": 1,
    "endLine": 29,
    "extraTabs": [{"filePath":"frontend/src/pages/human-in-the-loop/headless/ApprovalBridge.vue","startLine":1,"endLine":24}],
    "prompt": "Delete the staging database.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "multi-agent-subagents",
    "name": "SubAgents",
    "videoName": "SubAgents",
    "docPath": "multi-agent/subagents",
    "route": "multi-agent/subagents",
    "ideFile": "frontend/src/pages/multi-agent/subagents/Demo.vue",
    "startLine": 1,
    "endLine": 23,
    "extraTabs": [],
    "prompt": "Write a short paragraph about why the Wright brothers' first flight mattered.",
    "waitAfterPromptMs": 4000
  },
  // ADDED 2026-12-08 (owner's request): React-sidebar page whose Vue tab is built here. Last, so the
  // clip numbers of the pages above stay. The doc opens on the Vue tab (docs site's persisted tab).
  {
    "id": "generative-ui-components",
    "name": "Components and surfaces",
    "videoName": "ComponentsAndSurfaces",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components",
    "route": "generative-ui/components",
    "ideFile": "frontend/genui-components/server.ts",
    "startLine": 3,
    "endLine": 40,
    "extraTabs": [
      {"filePath": "frontend/src/main.ts", "startLine": 1, "endLine": 12},
      {"filePath": "frontend/src/pages/generative-ui/components/Demo.vue", "startLine": 1, "endLine": 21}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "table", "selector": "table"}],
    "prompt": "Compare the Starter, Team, and Enterprise plans in a table",
    "waitAfterPromptMs": 4000
  }
]);

/** Pages registered above that are never filmed, with the reason (none today). */
export const SKIP_RECORDING: Record<string, string> = {};
