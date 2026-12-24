/**
 * Handlers for the Vue demos that need more than "type a prompt, wait".
 *
 * Every selector here was read off this repo's demo source
 * (`frontend/src/pages/**\/Demo.vue` and the components beside them) and was
 * exercised live when the page was built. Each handler checks for the *feature*,
 * not just for a reply.
 *
 * Broken and Partial pages (README §8) are not special-cased to pass. A Broken
 * page's handler checks for the real effect, so the run logs `[FAIL]` with the
 * reason and the video shows how the page behaves today. On a Partial page the
 * working half is checked hard, and the known-broken half is checked with
 * `softVisible`, which logs a warning.
 */

import { type Page } from 'playwright';
import { sendPrompt } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { type PageActionHandler, type PageRecordConfig } from '../core/types';
import { awaitReply, clickOn, expectVisible, restOn, softVisible } from './helpers';

const waitOf = (c: PageRecordConfig): number => c.waitAfterPromptMs ?? 4000;
const ASSISTANT = '[data-testid="copilot-assistant-message"]';

/** Send `prompt`, then wait for `selector` (the feature) instead of a text reply. */
// 4 min: a cold Claude CLI start on a loaded machine can take over a minute
// before the model even begins (see backend/src/agent_server.py).
async function promptFor(page: Page, prompt: string, selector: string, why: string, timeoutMs = 240000) {
  await sendPrompt(page, prompt);
  const el = await expectVisible(page, selector, why, timeoutMs);
  await sleep(1500);
  await restOn(page, el, 2500);
  return el;
}

async function textOf(page: Page, selector: string): Promise<string> {
  return ((await page.locator(selector).first().textContent()) ?? '').trim();
}

// ── Basics / Custom look and feel ───────────────────────────────────────────

/** Prebuilt Components: the "Summarize" starter suggestion, then the reply. */
export const runPrebuiltAction: PageActionHandler = async (page, config) => {
  const before = await page.locator(ASSISTANT).count();
  await clickOn(page, page.locator('button:has-text("Summarize")').first(), '"Summarize" suggestion');
  await awaitReply(page, waitOf(config), before);
};

/** Slots: the custom welcome screen's button; replies carry the toolbar-items badge. */
export const runSlotsAction: PageActionHandler = async (page) => {
  await clickOn(page, page.locator('text=Show my open tickets'), '"Show my open tickets"');
  await expectVisible(page, '[data-testid="reviewed-badge"]', 'No reply carried the toolbar-items slot badge', 240000);
  await softVisible(page, '[data-testid="custom-user-message"]', 'user-message slot not rendered', 5000);
  await restOn(page, page.locator('[data-testid="reviewed-badge"]').last(), 2500);
};

/** Fully Headless UI: the page's own composer and bubbles. */
export const HEADLESS_INPUT = 'input[aria-label="Message"]';
export const runHeadlessUiAction: PageActionHandler = async (page, config) => {
  await sendPrompt(page, config.prompt, { inputSelector: HEADLESS_INPUT, messageSelector: '[data-testid="assistant-bubble"]' });
  await expectVisible(page, '[data-testid="assistant-bubble"] li', 'Headless view rendered no markdown reply', 240000);
  await restOn(page, page.locator('[data-testid="assistant-bubble"]').last(), 2500);
};

/** Programmatic Control: no composer — the button runs the agent, the subscriber logs. */
export const runProgrammaticAction: PageActionHandler = async (page) => {
  await clickOn(page, page.locator('[data-testid="run-agent"]'), '"Run agent"');
  await expectVisible(page, '[data-testid="event-log"]:has-text("done")', 'agent.subscribe never logged the run finishing', 240000);
  await restOn(page, page.locator('.programmatic-message[data-role="assistant"]').last(), 3000);
};

// ── Threads ─────────────────────────────────────────────────────────────────

/** Thread lifecycle: run, New chat mints an id, Open conversation replays the old one. */
export const runThreadsLifecycleAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  const first = await textOf(page, '[data-testid="thread-id"]');
  await clickOn(page, page.locator('[data-testid="new-chat"]'), '"New chat"');
  await sleep(1500);
  if ((await textOf(page, '[data-testid="thread-id"]')) === first) throw new Error('New chat did not mint a new threadId');
  await clickOn(page, page.locator('[data-testid="open-conversation"]'), '"Open conversation"');
  await expectVisible(page, `${ASSISTANT}`, 'Replay restored no history', 30000);
  if ((await textOf(page, '[data-testid="thread-id"]')) !== first) throw new Error('Open conversation did not return to the first thread');
  await sleep(2500);
};

// ── Generative UI · Declarative ─────────────────────────────────────────────

const surface = (sel: string, why: string): PageActionHandler => async (page, config) => {
  await promptFor(page, config.prompt, sel, why);
};

export const runComponentsAction = surface('.a2ui-surface table', 'No standard-catalog table rendered');
export const runCatalogsAction = surface('[data-testid="product-card"]', 'Custom catalog ProductCard never rendered');
export const runStandardCatalogAction = surface('[data-testid="my-card"]', 'Card override (MyCard) never rendered');
export const runFromA2uiAction = surface('[data-testid="airport"]', 'Converted A2UI catalog component never rendered');
export const runMarkdownModeAction = surface('.a2ui-surface input[type=range]', 'Markdown-mode a2ui fence never rendered as a surface');
export const runA2uiAction = surface('.a2ui-surface', 'No A2UI surface rendered');
export const runA2uiDynamicAction = surface('.a2ui-surface', 'No A2UI surface rendered');
/** Broken in the nav: the flight catalog cannot be built in Vue, so this fails on purpose. */
export const runA2uiFixedAction = surface('.a2ui-surface', 'Fixed-schema flight card did not render (known: "Catalog not found: copilotkit://flight-fixed-catalog")');

/** Surfaces: render into the page's `featured` target, then hand it back. */
export const runSurfacesAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, '[data-testid="featured-section"] [data-testid="product-card"]', 'render_ui never filled the featured surface');
  const second = config.prompts?.[1];
  if (second) await promptFor(page, second, '[data-testid="product-row"]', 'deleteSurface did not bring the page row back');
};

/** State and actions: one product card, then "Add to cart" twice updates the page's store. */
export const runStateAndActionsAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, 'button:has-text("Add to cart")', 'No product card with an Add to cart action');
  for (let i = 0; i < 2; i++) {
    await clickOn(page, page.locator('button:has-text("Add to cart")').last(), '"Add to cart"');
    await sleep(800);
  }
  await expectVisible(page, '[data-testid="cart-count"]:has-text("2")', 'Surface action did not reach the cart store', 10000);
  await restOn(page, page.locator('[data-testid="cart-count"]'), 2000);
};

/** Theming: surface renders with the theme, then a live accent swap restyles it. */
export const runThemingAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, '.a2ui-surface', 'No themed surface rendered');
  await clickOn(page, page.locator('[data-accent="#7c3aed"]'), 'violet accent');
  await sleep(2500);
};

/** Transports: tool transport draws a slider. */
export const runTransportsAction: PageActionHandler = async (page, config) => {
  await clickOn(page, page.locator("button:text-is('tool')"), '"tool" transport');
  await promptFor(page, config.prompt, '.a2ui-surface input[type=range]', 'Tool transport drew no slider');
};

/** JSON Render / Hashbrown (Partial): the agent's spec arrives, but only as text. */
const specAsText = (needle: string): PageActionHandler => async (page, config) => {
  await promptFor(page, config.prompt, `${ASSISTANT}:has-text('${needle}')`, `Agent never emitted the ${needle} spec`);
};
export const runJsonRenderAction = specAsText('"root"');
export const runHashbrownAction = specAsText('"ui"');

// ── Generative UI · Open-ended and tools ────────────────────────────────────

export const runOpenGenUiAction = surface('iframe.websandbox__frame', 'No sandboxed generated-UI iframe');
export const runToolBasedAction = surface('[data-testid="weather-card"]', 'useComponent WeatherCard never rendered');

/** Tool Rendering (Partial): the wildcard card renders; the per-tool card is the known gap. */
export const runToolRenderingAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, '[data-testid="copilot-tool-render"][data-status="complete"]', 'Backend tool call was never rendered');
  await softVisible(page, '[data-testid="weather-tool-card"]', 'WeatherToolCard absent — known: adapter keeps the mcp__weather__ prefix', 3000);
};

/** Frontend Tools: the browser-side handler re-filters the incident list. */
export const runFrontendToolsAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, '[data-testid="current-filter"]:has-text("sev1")', 'filter_incidents never ran in the browser');
};

// ── Shared state / HITL / Sub-agents ────────────────────────────────────────

export const runUseInterruptAction: PageActionHandler = async (page, config) => {
  const btn = 'button:has-text("Tomorrow at 09:00"):not([disabled])';
  await promptFor(page, config.prompt, btn, 'Meeting picker never appeared');
  const before = await page.locator(ASSISTANT).count();
  await clickOn(page, page.locator(btn).last(), '"Tomorrow at 09:00"');
  await awaitReply(page, waitOf(config), before);
};

export const runHeadlessInterruptAction: PageActionHandler = async (page, config) => {
  const btn = 'section button:has-text("Approve")';
  await promptFor(page, config.prompt, btn, 'Headless approval panel never appeared');
  const before = await page.locator(ASSISTANT).count();
  await clickOn(page, page.locator(btn).first(), '"Approve"');
  await awaitReply(page, waitOf(config), before);
};

/** Broken in the nav on this machine (raw Messages API, needs ANTHROPIC_API_KEY) — fails on the note. */
export const runSharedStateAction: PageActionHandler = async (page, config) => {
  await clickOn(page, page.locator('[data-testid="tone-concise"]'), '"concise" tone');
  await promptFor(page, config.prompt, '[data-testid="note"]', 'Agent never wrote a note into shared state', 60000);
};

export const runRenderingInAppAction: PageActionHandler = async (page, config) => {
  await clickOn(page, page.locator('[data-id="prototype"]'), 'canvas item');
  await promptFor(page, config.prompt, '[data-testid="canvas-title"]:has-text("Spring launch")', 'Canvas never re-rendered from agent state');
};

export const runAgentReadonlyAction: PageActionHandler = async (page, config) => {
  await page.locator('[data-testid="workspace-select"]').selectOption('aurora');
  await sleep(1000);
  await promptFor(page, config.prompt, `${ASSISTANT}:has-text("aurora")`, 'Agent did not see the read-only context value');
};

export const runHitlAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, '[data-testid="time-slot"]', 'Time picker never appeared');
  await clickOn(page, page.locator('[data-testid="time-slot"]').first(), 'first time slot');
  await expectVisible(page, '[data-testid="time-picked"]', 'Slot choice was not recorded', 10000);
  await sleep(8000);
};

export const runGovernedAction: PageActionHandler = async (page, config) => {
  await promptFor(page, config.prompt, '[data-testid="governed-approve"]', 'Approval card never appeared');
  await clickOn(page, page.locator('[data-testid="governed-approve"]').last(), '"Approve"');
  await expectVisible(page, '[data-testid="governed-submitted"]', 'Approval was not submitted', 10000);
  await sleep(8000);
};

/** Broken in the nav on this machine (raw Messages API, needs ANTHROPIC_API_KEY) — fails on the log. */
export const runSubagentsAction = surface('[data-testid="delegation-entry"]', 'No delegation recorded');

// ── Built-in agent / Runtime ────────────────────────────────────────────────

/** Built-in Agent (Partial): registration is visible; the model call needs a key. */
export const runBuiltInAgentAction: PageActionHandler = async (page, config) => {
  await expectVisible(page, '[data-testid="bia-info"]', 'BuiltInAgent not listed by /info', 15000);
  await sendPrompt(page, config.prompt);
  await softVisible(page, `${ASSISTANT}`, 'No reply — known: BuiltInAgent needs ANTHROPIC_API_KEY in the runtime env', 20000);
};

// CHANGED 2026-12-24 (owner's decision: the five Backend pages are out of the QA-RULES §9 exclusion).
// Each check proves the page's own claim, not just that some reply arrived.

/** Text a failed run still prints into the chat (runtime / agent error wording). */
const RUN_ERROR_TEXT = /needs a threadId|Agent execution failed|fetch failed|RUN_ERROR|API key is missing|Error:/i;

async function lastAssistantText(page: Page): Promise<string> {
  const msgs = page.locator(ASSISTANT);
  const n = await msgs.count();
  return n ? ((await msgs.nth(n - 1).innerText().catch(() => '')) || '').trim() : '';
}

/** Send a prompt, require a non-error assistant reply, rest on it. */
async function promptForReply(page: Page, prompt: string, waitMs: number, what: string): Promise<string> {
  const base = await sendPrompt(page, prompt);
  try {
    await awaitReply(page, waitMs, base);
  } catch (e) {
    const raw = await page.locator('[data-testid="raw-events"], [data-event-type="RUN_ERROR"]').allInnerTexts().catch(() => []);
    const err = raw.join(' ').match(/RUN_ERROR[^\n]{0,200}/)?.[0];
    throw new Error(`${what}: no assistant reply to "${prompt}"${err ? ` (${err})` : ''}: ${e instanceof Error ? e.message : String(e)}`);
  }
  const reply = await lastAssistantText(page);
  if (!reply) throw new Error(`${what}: no assistant reply to "${prompt}"`);
  if (RUN_ERROR_TEXT.test(reply)) throw new Error(`${what}: the reply is a run error: "${reply.slice(0, 160)}"`);
  await restOn(page, page.locator(ASSISTANT).last(), 2000);
  return reply;
}

/**
 * Copilot Runtime: "Setting up the runtime" + "The default agent" (`<CopilotChat />` with no
 * agent-id answers through the runtime's `default` key), then "Connecting to an AG-UI agent
 * directly" (`agents__unsafe_dev_only`): the reply must come from /agent/... with no /api request.
 */
export const runCopilotRuntimeAction: PageActionHandler = async (page, config) => {
  const prompts = config.prompts?.length ? config.prompts : [config.prompt, config.prompt];
  await promptForReply(page, prompts[0], waitOf(config), 'Runtime default agent');
  await clickOn(page, page.locator('[data-testid="mode-direct"]'), '"Direct AG-UI connection"');
  await sleep(1500);
  const direct: string[] = [];
  const viaRuntime: string[] = [];
  const onRequest = (req: { url(): string }) => {
    const path = new URL(req.url()).pathname;
    if (path.startsWith('/agent/section-f-copilot-runtime')) direct.push(path);
    else if (path.startsWith('/api/copilotkit')) viaRuntime.push(path);
  };
  page.on('request', onRequest);
  try {
    await promptForReply(page, prompts[1] ?? prompts[0], waitOf(config), 'Direct AG-UI connection');
  } finally {
    page.off('request', onRequest);
  }
  if (!direct.length) throw new Error('The direct reply did not come through the HttpAgent in agents__unsafe_dev_only (no /agent/section-f-copilot-runtime request)');
  if (viaRuntime.length) throw new Error(`The direct connection still called the runtime: ${viaRuntime[0]}`);
};

/**
 * Runtime HTTP endpoints: a real run over SSE, then the routes the page documents, each with the
 * status the page gives for this setup (in-memory runner, no identifyUser).
 */
const ENDPOINT_EXPECT: [string, string][] = [
  ['connect', '200'],
  ['connect-unknown', '404'],
  ['stop-bad', '400'],
  ['threads', '403'],
  ['messages', '200'],
  ['events', '200'],
  ['state', '200'],
  ['inspector', '204'],
  ['single-info', '200'],
];
export const runRuntimeEndpointsAction: PageActionHandler = async (page) => {
  await clickOn(page, page.locator('[data-testid="run-info"]'), '"info"');
  await expectVisible(page, '[data-testid="probe-info"] [data-testid="probe-status"]:text-is("200")', 'GET /info did not answer 200', 30000);
  await clickOn(page, page.locator('[data-testid="run-run"]'), '"run"');
  await expectVisible(page, '[data-testid="probe-run"] [data-event-type="RUN_FINISHED"]', 'POST …/agent/:agentId/run never streamed RUN_FINISHED', 240000);
  if (await page.locator('[data-testid="probe-run"] [data-event-type="RUN_ERROR"]').count()) throw new Error('POST …/run streamed a RUN_ERROR');
  const bad: string[] = [];
  for (const [id, want] of ENDPOINT_EXPECT) {
    await clickOn(page, page.locator(`[data-testid="run-${id}"]`), id);
    const status = page.locator(`[data-testid="probe-${id}"] [data-testid="probe-status"]`);
    await status.waitFor({ state: 'visible', timeout: 30000 }).catch(() => {});
    const got = ((await status.textContent().catch(() => '')) ?? '').trim();
    if (got !== want) bad.push(`${id} -> ${got || 'no answer'} (doc: ${want})`);
    await restOn(page, page.locator(`[data-testid="probe-${id}"]`), 800);
  }
  if (bad.length) throw new Error(`Routes answered differently from the page: ${bad.join('; ')}`);
};

/**
 * Use any model router (factory mode): the AI SDK and TanStack AI Quick Starts must each stream a
 * reply from their BuiltInAgent factory ("Open the chat and send a message. The reply streams in").
 */
export const runCustomAgentAction: PageActionHandler = async (page, config) => {
  const prompts = config.prompts?.length ? config.prompts : [config.prompt, config.prompt];
  await promptForReply(page, prompts[0], waitOf(config), 'AI SDK Quick Start');
  await clickOn(page, page.locator('[data-testid="agent-tanstack"]'), '"TanStack AI"');
  await sleep(2500);
  await promptForReply(page, prompts[1] ?? prompts[0], waitOf(config), 'TanStack AI Quick Start');
};

/**
 * AgentRunner and persistence: the provider is destroyed and recreated with the same threadId, so
 * the conversation can only come back through the runner's `connect` replay; the runner's store
 * then serves GET /threads/:id/messages.
 */
export const runAgentRunnerAction: PageActionHandler = async (page, config) => {
  await promptForReply(page, config.prompt, waitOf(config), 'MyRunner (InMemoryAgentRunner) run');
  const mountBefore = (await page.locator('[data-testid="mount-count"]').innerText()).trim();
  await clickOn(page, page.locator('[data-testid="remount"]'), '"Remount"');
  await page.waitForFunction(
    (before) => (document.querySelector('[data-testid="mount-count"]')?.textContent ?? '').trim() !== before,
    mountBefore,
    { timeout: 10000 },
  );
  await expectVisible(page, '[data-testid="copilot-user-message"]:has-text("PELICAN-42")', 'connect() replayed no history after the remount', 30000);
  await expectVisible(page, ASSISTANT, 'connect() replayed the user message but no assistant reply', 15000);
  await clickOn(page, page.locator('[data-testid="read-store"]'), '"Read store"');
  await expectVisible(page, '[data-testid="store-status"]:has-text("200")', 'GET /threads/:id/messages did not answer 200', 15000);
  await expectVisible(page, '[data-testid="store-body"]:has-text("PELICAN-42")', 'The runner store does not hold the thread', 5000);
  await restOn(page, page.locator('[data-testid="store-body"]'), 2000);
};

/**
 * Connect AG-UI agents: the subscriber attached to the resolved AbstractAgent must log the run's
 * lifecycle, its streamed text and the tool call, not just let the chat answer.
 */
export const runAgUiAction: PageActionHandler = async (page, config) => {
  await promptForReply(page, config.prompt, waitOf(config), 'Connect AG-UI agents');
  for (const ev of ['onRunStartedEvent', 'onTextMessageContentEvent', 'onToolCallEndEvent', 'onToolCallResultEvent', 'onRunFinishedEvent']) {
    await expectVisible(page, `[data-testid="agui-events"] li[data-callback="${ev}"]`, `agent.subscribe logged no ${ev}`, 15000);
  }
  await restOn(page, page.locator('[data-testid="agui-events"]'), 2500);
};

export const runAuthAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  await clickOn(page, page.locator('[data-testid="token-bob"]'), 'Bob\'s token');
  await clickOn(page, page.locator('[data-testid="probe-messages"]'), 'read Alice\'s thread');
  await expectVisible(page, '[data-testid="probe-status"]:has-text("403")', 'Another user could read the thread', 15000);
};

// ── Pages added later: state rendering / streaming ──────────────────────────

/**
 * State Rendering (Broken in the nav): the page's raw Messages API backend needs
 * ANTHROPIC_API_KEY, and its component reads keys the backend never writes. The
 * feature is the progress panel leaving "Idle".
 */
export const runStateRenderingAction = surface(
  '[data-testid="research-status"]:not(:has-text("Idle"))',
  'Agent state never reached the progress panel (known: raw Messages API backend needs ANTHROPIC_API_KEY)',
);

/** State Streaming (Broken in the nav): the draft should grow as tool args stream. */
export const runStateStreamingAction = surface(
  '[data-testid="document-text"]:not(:has-text("Waiting for a draft"))',
  'No document streamed into shared state (known: raw Messages API backend needs ANTHROPIC_API_KEY)',
);
