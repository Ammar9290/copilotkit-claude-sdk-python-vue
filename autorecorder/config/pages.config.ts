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
 * Since 2026-12-24 MCP Apps and WebMCP are removed (owner's decision); the pages after MCP Apps
 * pin their old clip number with videoFile, and five Backend pages (owner's decision, out of the
 * QA-RULES §9 exclusion) are appended as 31-35.
 *
 * Not registered (built routes stay in the app):
 *  - Inspector and Authentication: out of scope (QA-RULES §9), `excluded` in assignment.json.
 *  - Thread & History Lifecycle: Intelligence section (QA-RULES §9).
 *  - Generative UI A2UI/json-render/Hashbrown/Open Generative UI, Built-in Agent: not in the Vue
 *    sidebar. (Components and surfaces + its sub-pages: registered at the end, owner's request.)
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
    "id": "shared-state",
    "name": "Shared State",
    "videoName": "SharedState",
    "videoFile": "13-SharedState", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "14-RenderAgentStateInYourApp", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "15-StateStreaming", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "16-AgentReadOnlyContext", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "17-HITLOverview", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "18-GovernedActionApprovalUI", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "19-PausingTheAgentForInput", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "20-HeadlessInterrupts", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "21-SubAgents", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
    "videoFile": "22-ComponentsAndSurfaces", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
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
  },
  // ADDED 2026-12-08 (owner's request): the eight sub-pages of that React-sidebar page, built from
  // their Vue tabs (frontend/src/pages/generative-ui/components/<sub>/). Doc opens on the Vue tab.
  {
    "id": "generative-ui-components-surfaces",
    "name": "Components · Surfaces",
    "videoName": "ComponentsSurfaces",
    "videoFile": "23-ComponentsSurfaces", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/surfaces",
    "route": "generative-ui/components/surfaces",
    "ideFile": "frontend/src/pages/generative-ui/components/surfaces/FeaturedProducts.vue",
    "startLine": 1,
    "endLine": 20,
    "extraTabs": [
      {"filePath": "frontend/src/pages/generative-ui/components/surfaces/Demo.vue", "startLine": 22, "endLine": 40}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "featured product cards", "selector": "[data-testid=\"featured-section\"] [data-testid=\"product-card\"]"}],
    "prompt": "Show the three cheapest products in the featured row.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-catalogs",
    "name": "Components · Catalogs",
    "videoName": "ComponentsCatalogs",
    "videoFile": "24-ComponentsCatalogs", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/catalogs",
    "route": "generative-ui/components/catalogs",
    "ideFile": "frontend/src/pages/generative-ui/components/_shared/shop-ui.ts",
    "startLine": 1,
    "endLine": 22,
    "extraTabs": [
      {"filePath": "frontend/src/pages/generative-ui/components/_shared/ProductGrid.vue", "startLine": 1, "endLine": 13},
      {"filePath": "frontend/src/pages/generative-ui/components/catalogs/Demo.vue", "startLine": 10, "endLine": 38}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "product cards", "selector": "[data-testid=\"product-card\"]"}],
    "prompt": "Show me the three cheapest products in a product grid.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-standard-catalog",
    "name": "Components · Standard catalog",
    "videoName": "ComponentsStandardCatalog",
    "videoFile": "25-ComponentsStandardCatalog", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/standard-catalog",
    "route": "generative-ui/components/standard-catalog",
    "ideFile": "frontend/src/pages/generative-ui/components/standard-catalog/Demo.vue",
    "startLine": 6,
    "endLine": 29,
    "extraTabs": [
      {"filePath": "frontend/src/pages/generative-ui/components/standard-catalog/MyCard.vue", "startLine": 1, "endLine": 12}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "MyCard override", "selector": "[data-testid=\"my-card\"]"}],
    "prompt": "Put a short welcome message inside a Card.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-state-and-actions",
    "name": "Components · State and actions",
    "videoName": "ComponentsStateAndActions",
    "videoFile": "26-ComponentsStateAndActions", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/state-and-actions",
    "route": "generative-ui/components/state-and-actions",
    "ideFile": "frontend/src/pages/generative-ui/components/state-and-actions/shop-ui.ts",
    "startLine": 12,
    "endLine": 57,
    "extraTabs": [
      {"filePath": "frontend/src/pages/generative-ui/components/state-and-actions/Bindings.vue", "startLine": 1, "endLine": 16},
      {"filePath": "frontend/src/pages/generative-ui/components/state-and-actions/ProductCard.vue", "startLine": 1, "endLine": 32}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "product card", "selector": "[data-testid=\"product-card\"]"}],
    "prompt": "Show me the Mechanical Keyboard as a product card.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-theming",
    "name": "Components · Theming",
    "videoName": "ComponentsTheming",
    "videoFile": "27-ComponentsTheming", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/theming",
    "route": "generative-ui/components/theming",
    "ideFile": "frontend/src/pages/generative-ui/components/theming/Demo.vue",
    "startLine": 11,
    "endLine": 80,
    "extraTabs": [],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "Accept button", "selector": "button", "text": "Accept"}],
    "prompt": "Show a Card with a title, a sentence, and two Buttons: Accept and Decline.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-transports",
    "name": "Components · Transports",
    "videoName": "ComponentsTransports",
    "videoFile": "28-ComponentsTransports", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/transports",
    "route": "generative-ui/components/transports",
    "ideFile": "frontend/src/pages/generative-ui/components/transports/Demo.vue",
    "startLine": 9,
    "endLine": 47,
    "extraTabs": [
      {"filePath": "frontend/runtime/endpoints/section-b-transports.ts", "startLine": 1, "endLine": 29}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "slider", "selector": ".a2ui-surface input[type=\"range\"]"}],
    "prompt": "Show a slider to pick a number of seats from 1 to 50.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-markdown-mode",
    "name": "Components · Markdown mode",
    "videoName": "ComponentsMarkdownMode",
    "videoFile": "29-ComponentsMarkdownMode", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/markdown-mode",
    "route": "generative-ui/components/markdown-mode",
    "ideFile": "frontend/src/pages/generative-ui/components/markdown-mode/Demo.vue",
    "startLine": 12,
    "endLine": 61,
    "extraTabs": [],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "slider", "selector": "input[type=\"range\"]"}],
    "prompt": "Give me a plan estimator I can play with: a seats slider from 1 to 50 and the monthly price.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-from-a2ui",
    "name": "Components · Adopt from A2UI",
    "videoName": "ComponentsFromA2UI",
    "videoFile": "30-ComponentsFromA2UI", // CHANGED 2026-12-24: keeps its clip number after MCP Apps was removed (owner's decision)
    "docPath": "https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/from-a2ui",
    "route": "generative-ui/components/from-a2ui",
    "ideFile": "frontend/src/pages/generative-ui/components/from-a2ui/app-ui.ts",
    "startLine": 1,
    "endLine": 23,
    "extraTabs": [
      {"filePath": "frontend/src/pages/generative-ui/components/from-a2ui/Demo.vue", "startLine": 1, "endLine": 22}
    ],
    "docStorage": {"frontend_framework": "vue"},
    "expectUi": [{"name": "airport", "selector": "[data-testid=\"airport\"]"}],
    "prompt": "Show the route from SFO to JFK with the airports and an arrow.",
    "waitAfterPromptMs": 4000,
    // CHANGED: the React repo's SLOW timeouts for these pages: a run carries the whole catalog and guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  // ADDED 2026-12-24 (owner's decision): five Backend pages, out of the QA-RULES §9 exclusion.
  // Appended after the existing pages and numbered 31-35, so no earlier clip changes number.
  {
    "id": "backend-copilot-runtime",
    "name": "Copilot Runtime",
    "videoName": "CopilotRuntime",
    "videoFile": "31-CopilotRuntime",
    "docPath": "backend/copilot-runtime",
    "route": "backend/copilot-runtime",
    "ideFile": "frontend/runtime/endpoints/section-f-runtime.ts",
    "startLine": 28,
    "endLine": 46,
    "extraTabs": [
      {"filePath": "frontend/src/pages/backend/copilot-runtime/Demo.vue", "startLine": 29, "endLine": 31},
      {"filePath": "frontend/src/pages/backend/copilot-runtime/Demo.vue", "startLine": 94, "endLine": 105}
    ],
    "prompt": "Reply in one short sentence: which agent key answered you?",
    "prompts": ["Reply in one short sentence: which agent key answered you?", "Hello from a direct AG-UI connection! Answer in one short sentence."],
    "waitAfterPromptMs": 3000
  },
  {
    "id": "backend-runtime-endpoints",
    "name": "Runtime HTTP endpoints",
    "videoName": "RuntimeHTTPEndpoints",
    "videoFile": "32-RuntimeHTTPEndpoints",
    "docPath": "backend/runtime-endpoints",
    "route": "backend/runtime-endpoints",
    "ideFile": "frontend/src/pages/backend/runtime-endpoints/Demo.vue",
    "startLine": 46,
    "endLine": 97,
    "extraTabs": [
      {"filePath": "frontend/runtime/endpoints/section-f-single.ts", "startLine": 10, "endLine": 16}
    ],
    "prompt": "(no prompt: the page is raw HTTP against the runtime)",
    "waitAfterPromptMs": 2000
  },
  {
    "id": "backend-custom-agent",
    "name": "Use any model router",
    "videoName": "UseAnyModelRouter",
    "videoFile": "33-UseAnyModelRouter",
    "docPath": "backend/custom-agent",
    "route": "backend/custom-agent",
    "ideFile": "frontend/runtime/endpoints/section-f-router.ts",
    "startLine": 32,
    "endLine": 41,
    "extraTabs": [
      {"filePath": "frontend/runtime/endpoints/section-f-router.ts", "startLine": 60, "endLine": 74}
    ],
    "prompt": "Name three planets in one short sentence.",
    "prompts": ["Name three planets in one short sentence.", "Name three oceans in one short sentence."],
    "waitAfterPromptMs": 3000
  },
  {
    "id": "backend-agent-runner",
    "name": "AgentRunner and persistence",
    "videoName": "AgentRunnerAndPersistence",
    "videoFile": "34-AgentRunnerAndPersistence",
    "docPath": "backend/agent-runner",
    "route": "backend/agent-runner",
    "ideFile": "frontend/runtime/endpoints/section-f-runner.ts",
    "startLine": 33,
    "endLine": 55,
    "extraTabs": [],
    "prompt": "Remember the codeword PELICAN-42 and confirm it in one line.",
    "waitAfterPromptMs": 3000
  },
  {
    "id": "backend-ag-ui",
    "name": "Connect AG-UI agents",
    "videoName": "ConnectAGUIAgents",
    "videoFile": "35-ConnectAGUIAgents",
    "docPath": "backend/ag-ui",
    "route": "backend/ag-ui",
    "ideFile": "frontend/src/pages/backend/ag-ui/EventLog.vue",
    "startLine": 28,
    "endLine": 57,
    "extraTabs": [],
    "prompt": "Roll 3 dice please",
    "waitAfterPromptMs": 3000
  }
]);

/** Pages registered above that are never filmed, with the reason (none today). */
export const SKIP_RECORDING: Record<string, string> = {};
