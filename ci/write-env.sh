#!/usr/bin/env bash
# CI only: writes backend/.env and frontend/.env from the job's secrets (never logged). Called by
# the generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
#   backend/.env   read by the Python agent server (load_dotenv): ANTHROPIC_API_KEY. The Claude agents
#                  keep the doc's model (ANTHROPIC_MODEL default claude-sonnet-4-6).
#   frontend/.env  read by the Copilot Runtime (server.ts, dotenv/config) and Vite: OPENAI_API_KEY and
#                  ANTHROPIC_API_KEY (model-router / Built-in Agent pages), CPK_INTELLIGENCE_API_KEY (Threads).
set -eu
: > backend/.env
: > frontend/.env
add() { # file, name, warning
  local v="${!2:-}"
  if [ -n "$v" ]; then printf '%s=%s\n' "$2" "$v" >> "$1"
  else echo "::warning::secret $2 is not set; $3"; fi
}
add backend/.env ANTHROPIC_API_KEY "the servers start, but every Claude agent call fails"
add frontend/.env ANTHROPIC_API_KEY "the runtime's Anthropic-model pages fail"
add frontend/.env OPENAI_API_KEY "the model-router page's OpenAI agents fail"
add frontend/.env CPK_INTELLIGENCE_API_KEY "the Threads pages' Intelligence endpoint answers 503"

# HARNESS (owner decision 2026-12-14, was Sonnet 5.5 since 2026-12-09): run every Claude agent on Haiku 5.5 to cut API cost.
# Set through the docs' own model variables (CLAUDE_MODEL / ANTHROPIC_MODEL and the subagent ones);
# no doc code is changed. Unset these lines to go back to each page's default model.
for f in backend/.env frontend/.env; do
  printf 'CLAUDE_MODEL=claude-haiku-5-5\nCLAUDE_SUBAGENT_MODEL=claude-haiku-5-5\nANTHROPIC_MODEL=claude-haiku-5-5\nANTHROPIC_SUBAGENT_MODEL=claude-haiku-5-5\nSUBAGENTS_MODEL=claude-haiku-5-5\n' >> "$f"
done
