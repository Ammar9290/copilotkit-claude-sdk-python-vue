# FINDINGS: CopilotKit Vue + Claude Agent SDK (Python)

Scope: in-scope pages of the Vue docs for the Claude Agent SDK (Python) integration (Intelligence, Backend and Deploy sections excluded, QA-RULES §9). Statuses come from the team QA doc.

Stack: `@copilotkit/vue` 1.90.2 (declared ^1.90.2) · `@copilotkit/runtime` 1.90.2 · `@ag-ui/client` 1.0.5 · `vue` 3.5.46 · `vite` 8.3.8 · `ag-ui-claude-sdk` 0.2.4 · `claude-agent-sdk` 0.2.170 · Node 24.19.0 · Python 3.13.15 (uv) · Windows 11 Pro · docs https://docs.copilotkit.ai/vue/claude-sdk-python (snapshot 2026-11-12/13, `doc-snapshot/`).

## Dev blockers

### [Sub-agents](https://docs.copilotkit.ai/vue/claude-sdk-python/multi-agent/subagents)
**#1** Missing implementation details: the page gives no Vue frontend code for the sub-agents flow, so a Vue reader cannot build the page's UI without guesswork (team QA doc: ❌).

## Minor notes

- [Shared State](https://docs.copilotkit.ai/vue/claude-sdk-python/shared-state): the notes tool the page uses is missing and never defined.
- [Agent Read-Only Context](https://docs.copilotkit.ai/vue/claude-sdk-python/shared-state/agent-readonly): a small code snippet is missing on the page.

## Build-only

None (`vue-tsc --noEmit` and `vite build` pass).
