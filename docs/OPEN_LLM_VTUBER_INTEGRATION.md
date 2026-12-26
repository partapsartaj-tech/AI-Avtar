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


## Verified local configuration and hardware (2026-12-26)

The user supplied the contents of `config_templates/conf.default.yaml` and the accompanying `config_templates/README.md`. The README states that the default template is copied to the project root as `conf.yaml` and advises not modifying the template itself.

Observed defaults in that configuration:
- Server host `localhost`, port `12393`.
- Basic memory agent selects `ollama_llm`.
- Ollama-compatible base URL `http://localhost:11434/v1`, model string `qwen2.5:latest`.
- ASR default is `sherpa_onnx_asr` with SenseVoice; Faster-Whisper, Whisper.cpp and other options are also listed.
- TTS default is `edge_tts` with `en-US-AvaMultilingualNeural`; Piper, pyttsx3 and other options are listed.
- The shown `live_config` includes Bilibili room IDs and an optional SESSDATA cookie only. It does not show YouTube Live Chat support. YouTube must be integrated separately through its official API.

The user's PC report:
- CPU: Intel Core 5 210H.
- RAM: 15.47 GB.
- Graphics: Intel Graphics, Windows reports 2 GB adapter memory; no dedicated NVIDIA CUDA GPU was reported.
- Free space on D: drive at report time: 155.03 GB.

### Hardware-aware first test

Start with a small quantized local model (Qwen 2.5 3B is an initial candidate, not yet benchmarked); reduce to a smaller model if memory pressure or response latency is excessive. Use CPU-friendly ASR settings and test speech recognition separately. Edge TTS is the easiest initial voice smoke test but requires internet; a local TTS engine needs a separate model/setup and licence review.

Do not claim the full OBS + avatar + ASR + TTS + LLM stack is smooth until it is benchmarked simultaneously on this machine. The above configuration and hardware are recorded for planning only; the runtime has not yet been installed, configured, or tested.
