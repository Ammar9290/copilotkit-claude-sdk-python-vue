#!/usr/bin/env bash
# CHANGED: harness start script: every Claude Agent SDK (Python) + Vue server on its harness ports
# (QA-RULES §4: never 3000/8000), each set through the app's own env override (README §5):
#   8581 Claude Agent SDK (Python) agent server (backend/src/agent_server.py; source: 8100, via AGENT_PORT)
#   8580 Copilot Runtime (frontend/server.ts; source: 8300, via PORT); reaches the agent through AGENT_URL
#   8582 "Components and surfaces" (React-sidebar page, Vue tab): the page's own server.ts
#        (frontend/genui-components/server.ts; doc: 8200, CHANGED in the file); OPENAI_API_KEY from frontend/.env
#   5200 Vite (source: 5273, via VITE_PORT); VITE_RUNTIME_ORIGIN / VITE_AGENT_ORIGIN point its proxy at 8580 / 8581
# Keys: backend/.env (ANTHROPIC_API_KEY) and frontend/.env (OPENAI_API_KEY, ANTHROPIC_API_KEY,
# CPK_INTELLIGENCE_API_KEY); see .env.example. Missing env files start the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && AGENT_PORT=8581 uv run python src/agent_server.py > ../logs/agent-8581.log 2>&1) &
(cd frontend && PORT=8580 AGENT_URL=http://localhost:8581 npx tsx server.ts > ../logs/runtime-8580.log 2>&1) &
(cd frontend && npx tsx --env-file-if-exists=.env genui-components/server.ts > ../logs/genui-runtime-8582.log 2>&1) &
(cd frontend && VITE_PORT=5200 VITE_RUNTIME_ORIGIN=http://localhost:8580 VITE_AGENT_ORIGIN=http://localhost:8581 npx vite --port 5200 --strictPort > ../logs/vite-5200.log 2>&1) &
wait
