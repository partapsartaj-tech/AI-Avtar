# AI-Avtar implementation roadmap

## Phase 1 — Repository foundation
- Next.js + TypeScript scaffold, strict type checking and linting.
- Safe environment template and ignore rules.
- GitHub Actions CI.
- Dashboard shell and documented architecture.

## Phase 2 — Dashboard and local settings
- Overview, AI Host, Products, Live Studio, YouTube, Chat Moderation and Analytics pages.
- Accessible navigation, responsive layout and explicit offline/connected states.
- No production integrations or real customer data.

## Phase 3 — Local AI host
- Ollama health check and model selection.
- Hindi/Hinglish system persona.
- Product-grounded answers from approved catalogue facts only.
- Timeouts, cancellation, graceful unavailable state and tests.

## Phase 4 — Avatar and voice
- Separate adapter for Open-LLM-VTuber; do not vendor/copy upstream source without a deliberate licence and update strategy.
- Connection status, voice selection, mute, interrupt and emergency stop.
- Verify every model, voice and avatar asset licence before commercial use.

## Phase 5 — Product catalogue
- Local development storage and seed-only dummy products.
- Product name, description, approved price, stock, image and checkout URL.
- Human-confirmed product spotlight; AI cannot modify commercial facts.

## Phase 6 — OBS shopping overlay
- Browser-source overlay with avatar region, featured product, price and QR/checkout link.
- Preview mode and responsive safe layout.
- Never expose private API keys in browser source.

## Phase 7 — YouTube live chat
- Official OAuth flow and least-privilege scopes.
- Moderation, rate limits, quota handling, reconnect and human override.
- No chat access until the channel owner explicitly authorizes it.

## Phase 8 — Analytics and release hardening
- Click/engagement metrics without unnecessary personal data.
- Unit, integration and end-to-end tests using isolated dummy data.
- Security review, accessibility, backup/recovery and deployment guide.

## Acceptance rule
A phase is not complete until its checks pass and the UI accurately reports what is implemented versus planned. Do not claim a live integration is working until it has been tested against the real service with explicit user authorization.
