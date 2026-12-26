# Open-LLM-VTuber integration design

## Decision

Use Open-LLM-VTuber as a separately installed local avatar/voice runtime. AI-Avtar remains the TypeScript control dashboard and commerce/stream orchestration layer.

Do not copy the upstream repository, its Python source, frontend submodule, downloaded models, or avatar assets into this repository. Keep upstream updates and licence obligations separate.

## What the local inspection confirmed

The inspected Windows checkout contains the Python project configuration, `src`, `frontend`, `avatars`, `live2d-models`, configuration templates, and a Git submodule declaration for the frontend:
- submodule path: `frontend`
- upstream: `https://github.com/Open-LLM-VTuber/Open-LLM-VTuber-Web`
- branch: `build`

The upstream README describes Windows support, offline/local model operation, Live2D, ASR, TTS, and multiple LLM backends. It also says v2.0 is in early planning; treat the checked-out v1 interface as version-sensitive.

## Runtime topology

```text
AI-Avtar Next.js dashboard (TypeScript)
  |-- local product catalogue and approved product facts
  |-- host controls / connection status
  |-- future OBS browser overlay
  |
  +---- localhost adapter ----> Open-LLM-VTuber local server
                                  |-- Live2D frontend
                                  |-- ASR microphone input
                                  |-- LLM provider (Ollama preferred for local use)
                                  |-- TTS voice output

OBS Studio captures the avatar window/browser and AI-Avtar overlay.
YouTube chat integration is a later, separately authorized feature.
```

## Integration rules

1. Keep the VTuber runtime on the user's PC. Do not expose its control port to the public internet.
2. Bind local services to loopback where supported. If a remote browser is ever used, require HTTPS and explicit authentication; never assume localhost security extends across devices.
3. Do not guess upstream HTTP/WebSocket routes. Before implementing an adapter, inspect the exact installed version's docs/source and verify the supported health, chat, interrupt, and audio-control interfaces.
4. Put upstream-specific requests behind a typed TypeScript adapter so the dashboard does not depend on undocumented endpoints.
5. Start with read-only connection/health status. Add chat/voice commands only after the protocol is verified.
6. Never start a livestream automatically. Require a human action and provide mute/interrupt/emergency-stop controls.
7. Keep product price, stock, checkout URL, and product claims in the approved catalogue. The model may explain these facts but must not invent or edit them.
8. Use dummy products during development. Do not connect GOCHNI, BPositive, or any production database as part of this integration.
9. Review the upstream MIT licence and the separate Live2D/model/voice asset licences. The repository licence does not automatically grant commercial rights to bundled or downloaded assets.

## Configuration direction

AI-Avtar will eventually use local-only settings similar to:
- `OPEN_LLM_VTUBER_BASE_URL=http://127.0.0.1:<verified-port>`
- `OLLAMA_BASE_URL=http://127.0.0.1:11434`

These are design placeholders, not verified working endpoints. Do not add secrets or commit a real `.env.local`. The actual VTuber port and API paths must be confirmed from the installed version before implementation.

## Delivery sequence

- [x] Confirm the extracted Windows source tree and identify its frontend submodule.
- [x] Record the separate-runtime architecture and safety/licensing boundaries.
- [ ] Verify the exact upstream startup procedure and local server port on the user's PC.
- [ ] Verify health/chat/interrupt protocol from the installed upstream version.
- [ ] Implement a typed TypeScript adapter with timeout, cancellation, and unavailable states.
- [ ] Add dashboard connection controls and manual voice mute/interrupt.
- [ ] Connect the product-grounded host prompt and test with dummy products.
- [ ] Add OBS overlay, then YouTube chat only after separate OAuth approval.

## Current status

The integration is designed but not connected. No Python runtime, model, avatar, microphone, OBS, or YouTube integration has been started by AI-Avtar yet.
