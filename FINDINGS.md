# FINDINGS: CopilotKit Vue + Claude Agent SDK (Python)

Scope: in-scope pages of the Vue docs for the Claude Agent SDK (Python) integration (Intelligence, Backend and Deploy sections excluded, QA-RULES §9). Statuses come from the team QA doc.

Stack: `@copilotkit/vue` 1.91.0 (declared ^1.91.0) · `@copilotkit/runtime` 1.91.0 · `@ag-ui/client` 1.0.5 · `vue` 3.5.47 · `vite` 8.4.1 · `ag-ui-claude-sdk` 0.2.4 · `claude-agent-sdk` 0.2.170 · Node 24.19.0 · Python 3.13.15 (uv) · Windows 11 Pro · docs https://docs.copilotkit.ai/vue/claude-sdk-python (snapshot 2026-11-12/13, `doc-snapshot/`).

## Dev blockers

### [Sub-agents](https://docs.copilotkit.ai/vue/claude-sdk-python/multi-agent/subagents)
**#1** Missing implementation details: the page gives no Vue frontend code for the sub-agents flow, so a Vue reader cannot build the page's UI without guesswork (team QA doc: ❌).

### [State Rendering](https://docs.copilotkit.ai/vue/claude-sdk-python/generative-ui/state-rendering)
**#2 Agent state never reaches the progress panel.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [HITL Overview](https://docs.copilotkit.ai/vue/claude-sdk-python/human-in-the-loop)
**#3 The time picker never appears (waited 240s), so the HITL flow can't be completed.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [Components and surfaces](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components) (React sidebar page, Vue tab)
**#4 Every run of the page's agent fails: `chat() needs a threadId`, so no table renders.**
- **Doc:** Step 2 `server.ts` (BuiltInAgent `type: "tanstack"`, `factory: ({ input, abortController }) => chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts, tools, abortController })`), Step 3 `<CopilotKitProvider runtime-url="http://localhost:8200/api/copilotkit" :generativeUI="{ ui: standardUI }">` + `<CopilotChat />`, prompt "Compare the Starter, Team, and Enterprise plans in a table".
- **Result:** the runtime logs `Agent execution failed: Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` (`@tanstack/ai` 1.11.0) on every run; the chat shows no reply and no table (probe 2/2, 2026-12-08). Once, the unhandled error also took the `server.ts` process down (`node:events` "Unhandled 'error' event").

### [Adopt from A2UI](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/from-a2ui) (React sidebar page, Vue tab)
**#5 The Vue "After" catalog cannot load: `z`, `Airport` and `Arrow` are never imported or defined on the page.**
- **Doc:** Vue tab, "Convert a custom catalog", After: `import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui"; export const appUI = createGenerativeUI({ id: "acme/flights@1", extends: [standardUI], components: { Airport: { component: Airport, ..., props: z.object({ code: z.string(), city: z.string() }) }, Arrow: { component: Arrow, ... } } });` (the Vue tab also says `@copilotkit/vue` has no custom v0.9 catalog, so there are no renderers to carry over).
- **Error:** the demo fails to load: `ReferenceError: Airport is not defined` (app-ui.after.ts:9). Local probe 2/2 fail, 2026-12-08.
- **Confirmed by harness:** with `z` imported and harness-written `Airport.vue` / `Arrow.vue` (`from-a2ui/app-ui.ts`, not mounted) the catalog loads.

## Minor notes

- [Shared State](https://docs.copilotkit.ai/vue/claude-sdk-python/shared-state): the notes tool the page uses is missing and never defined.
- [Agent Read-Only Context](https://docs.copilotkit.ai/vue/claude-sdk-python/shared-state/agent-readonly): a small code snippet is missing on the page.
- [Surfaces](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/surfaces) (Vue tab): `FeaturedProducts.vue` imports `type { Product } from "../product"` and `ProductRow from "./ProductRow.vue"`, neither shown on the page; the catalog's "copy every value from a product of a tool result" names no tool (harness `get_products`).
- [Theming](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/theming) (Vue tab): the theme applies on every run, but in 4 of 7 probes the Accept/Decline Buttons the agent wrote showed "Part of this UI couldn't be shown" (model-written props, the runtime reported no rejected operation); the Card and its text always render themed.

## Doc drift 2026-12-02

- 22 pages under /vue/claude-sdk-python were removed from the docs (doc page removed 2026-12-02): auth, built-in-agent, custom-look-and-feel/css, generative-ui/a2ui (+ dynamic-schema, fixed-schema), generative-ui/components (+ catalogs, from-a2ui, markdown-mode, standard-catalog, state-and-actions, surfaces, theming, transports), generative-ui/hashbrown, generative-ui/json-render, generative-ui/open-generative-ui, prebuilt-components/chat, chat-controls, popup, sidebar. None had an `assignment.json` row or recorder entry, so nothing is retired from recording; their leftover route code stays in the harness.
- `generative-ui` moved to `generative-ui/tool-based` (already the tracked docPath).
- Reachability: Quickstart sidebar -> in-content (linked from the Inspector page); Programmatic Control sidebar -> none (no longer linked; not recorded, findings closed, code kept).

## Build-only

- [Catalogs](https://docs.copilotkit.ai/claude-sdk-python/generative-ui/components/catalogs) (React sidebar page, Vue tab): `exportA2UICatalog(shopUI, { title: "Acme shop" })` fails `vue-tsc` with TS2345 (the Vue `createGenerativeUI` result is not assignable to `GenerativeUI<GenerativeUIDefinitions, GenerativeUIAnyComponent>`); Vite dev runs it.
