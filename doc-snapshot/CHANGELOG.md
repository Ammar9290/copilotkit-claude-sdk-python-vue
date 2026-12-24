# Doc snapshot changelog

What each `drift.mjs --sync` took into the snapshot (newest first).

## 2026-12-24 (owner's page list; Backend pages by hand: drift.mjs skips backend/*)

- generative-ui/mcp-apps, webmcp: removed from the harness (owner's decision); snapshot pages deleted.
- backend/copilot-runtime: prose, Steps layout, Learning section moved out; code unchanged.
- backend/runtime-endpoints: prose; single-route Express sample now imports express and creates `app`.
- backend/custom-agent: Quick Starts call `createCopilotRuntimeHandler` (was `createCopilotEndpoint`); TanStack With Tools passes `tools`.
- backend/agent-runner: SqliteAgentRunner install step added (`npm install @copilotkit/sqlite-runner better-sqlite3`).
- backend/ag-ui: now shows the HttpAgent registration sample; still no Vue subscription code.

## 2026-12-09 (webmcp, inspector)

- inspector: LOW prose (+11 / -6)
- webmcp: HIGH code, structure (+113 / -127)

## 2026-12-07

- quickstart: LOW prose (+1 / -1)
- shared-state: LOW prose (+1 / -1)
- shared-state/streaming: LOW prose (+1 / -1)
- webmcp: HIGH code, structure (+111 / -28)
- shared-state/agent-readonly: LOW prose (+1 / -1)
- custom-look-and-feel/css: live HTTP 404, snapshot left as is
- auth: live HTTP 404, snapshot left as is
- built-in-agent: live HTTP 404, snapshot left as is
- generative-ui/a2ui: live HTTP 404, snapshot left as is
- generative-ui/a2ui/dynamic-schema: live HTTP 404, snapshot left as is
- generative-ui/a2ui/fixed-schema: live HTTP 404, snapshot left as is
- generative-ui/components/catalogs: live HTTP 404, snapshot left as is
- generative-ui/components/from-a2ui: live HTTP 404, snapshot left as is
- generative-ui/components/state-and-actions: live HTTP 404, snapshot left as is
- generative-ui/components: live HTTP 404, snapshot left as is
- generative-ui/components/standard-catalog: live HTTP 404, snapshot left as is
- generative-ui/components/markdown-mode: live HTTP 404, snapshot left as is
- generative-ui/components/theming: live HTTP 404, snapshot left as is
- generative-ui/components/transports: live HTTP 404, snapshot left as is
- generative-ui/components/surfaces: live HTTP 404, snapshot left as is
- generative-ui/open-generative-ui: live HTTP 404, snapshot left as is
- generative-ui/hashbrown: live HTTP 404, snapshot left as is
- prebuilt-components/chat-controls: live HTTP 404, snapshot left as is
- generative-ui/json-render: live HTTP 404, snapshot left as is
- prebuilt-components/popup: live HTTP 404, snapshot left as is
- prebuilt-components/chat: live HTTP 404, snapshot left as is
- prebuilt-components/sidebar: live HTTP 404, snapshot left as is

## 2026-12-02

- programmatic-control: HIGH code, structure (+10 / -20)
- quickstart: LOW prose (+14 / -17)
- custom-look-and-feel/slots: HIGH code, structure (+30 / -22)
- prebuilt-components/copilot-threads-drawer: HIGH code, structure (+46 / -45)
- prebuilt-components: HIGH code, structure (+13 / -16)
- custom-look-and-feel/headless-ui: MEDIUM structure (+15 / -26)
- headless-threads: HIGH code, structure (+15 / -17)
- frontend-tools: LOW prose (+13 / -5)
- generative-ui/tool-based: LOW prose (+5 / -3)
- generative-ui/tool-rendering: HIGH code, structure (+45 / -49)
- generative-ui/state-rendering: HIGH code, structure (+3 / -8)
- generative-ui/mcp-apps: MEDIUM structure (+10 / -16)
- shared-state: HIGH code, structure (+7 / -13)
- shared-state/rendering-in-app: MEDIUM structure (+6 / -11)
- shared-state/streaming: HIGH code, structure (+5 / -11)
- human-in-the-loop: HIGH code, structure (+40 / -12)
- human-in-the-loop/useInterrupt: NEW new (+163 / -0)
- shared-state/agent-readonly: MEDIUM structure (+3 / -8)
- human-in-the-loop/governed-actions: HIGH code, structure (+6 / -10)
- webmcp: NEW new (+161 / -0)
- human-in-the-loop/headless: NEW new (+125 / -0)
- auth: live HTTP 404, snapshot left as is
- multi-agent/subagents: HIGH code, structure (+19 / -27)
- inspector: LOW prose (+25 / -28)
- built-in-agent: live HTTP 404, snapshot left as is
- custom-look-and-feel/css: live HTTP 404, snapshot left as is
- generative-ui/a2ui/fixed-schema: live HTTP 404, snapshot left as is
- generative-ui/a2ui/dynamic-schema: live HTTP 404, snapshot left as is
- generative-ui/components/catalogs: live HTTP 404, snapshot left as is
- generative-ui/components: live HTTP 404, snapshot left as is
- generative-ui/a2ui: live HTTP 404, snapshot left as is
- generative-ui: HIGH code, structure (+81 / -12)
- generative-ui/components/from-a2ui: live HTTP 404, snapshot left as is
- generative-ui/components/markdown-mode: live HTTP 404, snapshot left as is
- generative-ui/components/state-and-actions: live HTTP 404, snapshot left as is
- generative-ui/components/standard-catalog: live HTTP 404, snapshot left as is
- generative-ui/components/surfaces: live HTTP 404, snapshot left as is
- generative-ui/components/theming: live HTTP 404, snapshot left as is
- generative-ui/components/transports: live HTTP 404, snapshot left as is
- generative-ui/hashbrown: live HTTP 404, snapshot left as is
- generative-ui/json-render: live HTTP 404, snapshot left as is
- generative-ui/open-generative-ui: live HTTP 404, snapshot left as is
- prebuilt-components/chat-controls: live HTTP 404, snapshot left as is
- prebuilt-components/chat: live HTTP 404, snapshot left as is
- prebuilt-components/popup: live HTTP 404, snapshot left as is
- prebuilt-components/sidebar: live HTTP 404, snapshot left as is
- threads-lifecycle: MEDIUM structure (+10 / -19)
- sidebar: baseline saved (36 pages)
