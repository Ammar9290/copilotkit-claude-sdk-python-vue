# FINDINGS: CopilotKit Vue + Claude Agent SDK (Python)

Scope: in-scope pages of the Vue docs for the Claude Agent SDK (Python) integration (Intelligence, Backend and Deploy sections excluded, QA-RULES §9). Statuses come from the team QA doc.

Stack: `@copilotkit/vue` 1.90.2 (declared ^1.90.2) · `@copilotkit/runtime` 1.90.2 · `@ag-ui/client` 1.0.5 · `vue` 3.5.46 · `vite` 8.3.8 · `ag-ui-claude-sdk` 0.2.4 · `claude-agent-sdk` 0.2.170 · Node 24.19.0 · Python 3.13.15 (uv) · Windows 11 Pro · docs https://docs.copilotkit.ai/vue/claude-sdk-python (snapshot 2026-11-12/13, `doc-snapshot/`).

## Dev blockers

### [Sub-agents](https://docs.copilotkit.ai/vue/claude-sdk-python/multi-agent/subagents)
**#1** Missing implementation details: the page gives no Vue frontend code for the sub-agents flow, so a Vue reader cannot build the page's UI without guesswork (team QA doc: ❌).

### [State Rendering](https://docs.copilotkit.ai/vue/claude-sdk-python/generative-ui/state-rendering)
**#2 Agent state never reaches the progress panel.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [HITL Overview](https://docs.copilotkit.ai/vue/claude-sdk-python/human-in-the-loop)
**#3 The time picker never appears (waited 240s), so the HITL flow can't be completed.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

## Minor notes

- [Shared State](https://docs.copilotkit.ai/vue/claude-sdk-python/shared-state): the notes tool the page uses is missing and never defined.
- [Agent Read-Only Context](https://docs.copilotkit.ai/vue/claude-sdk-python/shared-state/agent-readonly): a small code snippet is missing on the page.

## Doc drift 2026-12-02

- 22 pages under /vue/claude-sdk-python were removed from the docs (doc page removed 2026-12-02): auth, built-in-agent, custom-look-and-feel/css, generative-ui/a2ui (+ dynamic-schema, fixed-schema), generative-ui/components (+ catalogs, from-a2ui, markdown-mode, standard-catalog, state-and-actions, surfaces, theming, transports), generative-ui/hashbrown, generative-ui/json-render, generative-ui/open-generative-ui, prebuilt-components/chat, chat-controls, popup, sidebar. None had an `assignment.json` row or recorder entry, so nothing is retired from recording; their leftover route code stays in the harness.
- `generative-ui` moved to `generative-ui/tool-based` (already the tracked docPath).
- Reachability: Quickstart sidebar -> in-content (linked from the Inspector page); Programmatic Control sidebar -> none (no longer linked; not recorded, findings closed, code kept).

## Build-only

None (`vue-tsc --noEmit` and `vite build` pass).
