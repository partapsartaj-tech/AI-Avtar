# AI-Avtar

AI-Avtar is a local-first AI VTuber and live-commerce host for Hindi/Hinglish YouTube streams.

## Product vision
- A controllable AI host/avatar for product demonstrations and live Q&A.
- Local-first inference through Ollama; no mandatory paid AI API.
- Product catalogue with approved price, stock and product facts.
- OBS-ready scene/overlay for avatar, featured product, price and QR/checkout link.
- YouTube live chat integration with moderation, human override and quota-aware reconnects.
- Keep customer/order data minimal; use test data until a real integration is explicitly enabled.

## Architecture
- **AI-Avtar web app:** Next.js + TypeScript dashboard and control plane.
- **Avatar engine:** Open-LLM-VTuber runs as a separate local process. Integrate through a documented adapter; do not copy its code or assets blindly.
- **Local model runtime:** Ollama (optional).
- **Streaming:** OBS Studio.
- **Commerce:** local development catalogue first; external checkout links in the MVP.
- **Chat:** official YouTube APIs only, behind explicit OAuth consent.

## Development status
Phase 1 foundation is being established. Avatar, Ollama, OBS, product CRUD, overlay and YouTube integrations are not yet implemented.

## Requirements
- Node.js 20.9+ (LTS recommended)
- npm
- Windows 10/11, macOS or Linux

## Run locally
```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Safety and privacy
- Never commit secrets, OAuth tokens, local databases, model files or downloaded avatar assets.
- Never let the AI invent or change price, stock, shipping or health/product claims.
- Require human approval for stream start/stop and product changes.
- Use only avatar, voice and model assets whose licences permit the intended use, including commercial use.

## Roadmap
1. Repository foundation and CI.
2. Dashboard shell and local settings.
3. Ollama adapter and Hindi/Hinglish product-grounded responses.
4. Avatar engine adapter and voice controls.
5. Product catalogue and live product spotlight.
6. OBS browser overlay with QR/checkout link.
7. YouTube OAuth, chat moderation and reconnect handling.
8. Analytics, tests, security hardening and deployment documentation.

See [docs/ROADMAP.md](docs/ROADMAP.md) and [Open-LLM-VTuber integration design](docs/OPEN_LLM_VTUBER_INTEGRATION.md).
