# Creative hub

The starting point for making books, translations, art, music, voices, visual novels and children's picture books with the local tools on this PC. Each tool is its own repo and app with its own MCP server. This folder holds the map, the MCP config, the start/stop script, and the workflow skill that chains them.

Give Claude an idea or theme in a session opened here and say what you want (for example "make a choice visual novel about a lighthouse keeper's daughter, pixel art, chiptune music"). The `make-visual-novel` skill (`.claude/skills/make-visual-novel/SKILL.md`) runs the chain.

```
idea / theme
   │
   ▼
Scriptorium ──► book folder (script + bible + outline + vn/pack.json + vn/text/en.json)
   │                                                        │
   │  └─► screenplay (short film, cartoon; get_screenplay) ──► make-video skill ──► Flow (images, video, voices) ──► assembled video
   │                                                        ├─► Book Translator: reader EPUB (32 languages)
   │                                                        └─► Book Translator: VN pack text catalog ──► edition ──► VN Studio
   ▼                                                        ▼
VN Studio: analyse ► art ► music ► generate ► voice ► stage ► build ► lint ──► HTML5 visual novel or children's picture book (one illustration per page, text below; PC; hr/en UI, any edition text)
               │         │            │           │
               │         │            │           └── VibeTTS (Kokoro / Supertonic)
               │         │            └── ComfyUI (Qwen-Image, BiRefNet, ACE-Step) / Pixel Studio
               │         │                (standalone CGs, edits, cutouts, music, speech: comfy-mcp)
               │         └── Chiptune Studio or ComfyUI music (Chiptune Studio also makes SFX and ambience)
               │     art, voices and music can also come from Google Flow (flow-music-mcp)
               │     a story can stop for a logic puzzle (puzzle beats, code-made and proved)
               └── LLMs: the ACP proxy (`acp`: local Gufo, Strata and Llama.cpp models, and the Codex, Antigravity and Claude subscriptions), paid APIs (per repo config/roles.md), or Claude Code itself (`client` provider, see the skill)
```

The VN pack (HUB-16) is the translation seam: `vn/pack.json` is the fixed template (IDs, looks, scene and cue descriptions, puzzle logic), `vn/text/<lang>.json` is the only translatable text. Book Translator translates that catalog only; VN Studio imports the pack by ID and reuses every image, music and SFX from the original. Menus, Skip, settings and the language switcher are VN Studio's own `ui-strings.ts` (English source, Croatian table), never part of the book. A children's picture book (HUB-17) uses the same pack: Scriptorium writes format `kids-picture-book` (one page per scene, no dialogue or sound cues) and VN Studio renders each scene as one illustration with the text below it.

## The tools

| Id | What | Repo | Port / MCP | Data folder | Run headless |
|---|---|---|---|---|---|
| `scriptorium` | Writes books, series and newspaper articles (incl. visual-novel scripts with CG/INSERT/SFX/AMBIENCE lines and aliases, picture-book scripts (`kids-picture-book`), book-to-VN adaptations, screenplays via `get_screenplay`) with ~17 agent roles, a humanizer pass on every chapter, and the language-independent VN pack (`vn/pack.json` + text catalog) | `C:\projects\Personal\scriptorium` | 7341 `/mcp` | `~\Scriptorium` | `electron . --headless` (or `yarn headless`, no covers) |
| `book-translator` | Translates EPUB/DOCX/MD/TXT/PDF and the VN pack text catalog (template stays byte-identical; editions are keyed by ID) | `C:\projects\Personal\book-translator` | 47811 `/mcp`, Bearer token | `~\BookTranslator` | `node out/engine/index.js headless` |
| `vn-studio` | Book folder or VN pack → HTML5 visual novel or children's picture book (one illustration per scene with the cast drawn in, text below, page turns); imports by ID, editions reuse every image/music/SFX, Croatian/English UI with a live language switch; drives the tools below, can use Flow as art/voice/music provider, builds puzzle beats | `C:\projects\Personal\visual-novels-orchestrator` | 7459 `/mcp` | `~\VisualNovels` | `node out/engine/index.js --mcp-only` |
| `edu-studio` | Topic or brief → a playable educational game (quiz arena, encyclopedia explorer, MindMaze castle, RPG quest, language role-play, detective / escape room; hr/en UI, any edition text): a team of roles researches the topic into a sourced fact base, writes articles and items with explanatory feedback, checks the facts, makes pictures, music and voices through ComfyUI, Pixel Studio, Chiptune Studio, VibeTTS or Flow, builds a `file://` game and plays it with an autoplay bot; `client` provider = Claude does the model work at $0. Later features: speaking practice, Android (Capacitor), classroom mode, live multiplayer quiz | `C:\projects\Personal\edu-game-studio` | 7463 `/mcp` | `~\EduGames` | `node out/engine/index.js --mcp-only` |
| `cartoon-studio` | Idea or brief → a series of 3D toon cartoons for ages 4-8 (characters and sets built in Blender 5.2 from JSON specs, toon look with outlines; creatures or vehicles with lamp-eyes and no arms or legs; a road and rail set kit; cast and sets made once and reused): 3 premise pitches the user picks from, character specs built into turnaround sheets the user approves, set specs, script with an acting library (walks, gestures, reactions, camera moves), safety review, voices (ElevenLabs free tier through flow-music-mcp first, auditioned by the user; then Gemini within the free quota; then hr OmniVoice via ComfyUI and en Kokoro), music (ComfyUI ACE-Step), six-viseme lip-sync from ElevenLabs or whisper word times, a headless Blender EEVEE render to MP4 per language (hr and en from one script) plus optional Flow intro/outro clips under a credit cap; `client` provider = Claude does the model work at $0. Needs Blender 5.2 installed. The old Canvas cutout renderer is kept frozen for pilots 1 and 2. Desktop app and headless engine | `C:\projects\Personal\cartoon-studio` | 7465 `/mcp` | `~\CartoonStudio` | `node out/engine/index.js --mcp-only` |
| `pixel-studio` | Pixel-art editor: import/convert, palettes, draw, export; its artist agent over MCP (`start_agent_run`, `get_agent_run`, `stop_agent_run`, `list_models`, PAR-22) | `C:\projects\Personal\pixel-art-generator` | 7457 `/mcp` | `~\PixelStudio` | `electron . --mcp-only` |
| `chiptune-studio` | Chiptune/MIDI composer (NES, GB, Genesis, SNES, PCE, PS1 and Dreamcast chips, and `gm`: real General MIDI instruments from the GeneralUser GS SoundFont in `~\ChiptuneStudio\soundfonts\GeneralUser-GS.sf2`; synthwave and kids' moods; textures, form and `avoid` for varied tracks): compose, render ogg/wav/mp3, MIDI | `C:\projects\Personal\midi-generator` | 7458 `/mcp` | `~\ChiptuneStudio` | `electron . --mcp-only` |
| `vibetts` | Text to speech (Kokoro English, Supertonic 31 languages) | `C:\projects\Personal\vibe-tts-flow` | 7723 `/mcp` | `D:\Programs\VibeTTS` (installed app, autostarts) | tray app; or `python -m vibetts --mcp-only` |
| `comfyui` | Image, music and TTS models (plain HTTP API; `comfy-mcp` and VN Studio drive it) | Comfy Desktop | 8188 HTTP | `%LOCALAPPDATA%\Comfy-Desktop\ComfyUI-Installs\Infplane\ComfyUI` | its venv `python -s ComfyUI\main.py --port 8188 ...` (see `services.json`; the Desktop launcher needs a click) |
| `comfy-mcp` | MCP for ComfyUI: images (Z-Image, Qwen-Image 2.1, Krea 2), Qwen edits, BiRefNet cutouts, music (ACE-Step, YuE2, MiniMax), speech (Chatterbox), saved workflows | `C:\projects\Personal\comfy-mcp` | 7460 `/mcp` | `.\output\comfy` (default; every tool takes an absolute `out`) | `node out/index.js --out <dir>` |
| `lmstudio` | not used any more and not installed (HUB-38): chat and Scriptorium's embeddings go through acp-proxy | LM Studio | 1234 `/v1` | `~\.lmstudio` | none (not installed) |
| `strata` | local LLM server, started by the ACP proxy on request; by hand only to diagnose (`hub.ps1 start strata [variant]`, list them: `hub.ps1 variants strata`) | `D:\Strata` | 8080 `/v1` | `D:\Strata-data` | `D:\Strata\terminal\run-unsloth-ud-iq4_xs-parallel.bat` |
| `acp-proxy` | the only LLM route of all seven apps, local models included (HUB-38); one local model at a time; also the Codex, Antigravity and Claude agents (subscription logins); an `openai-compat` provider `acp`; per-provider cap (AAP-25): codex 4, antigravity 3; its desktop app has a Monitor and an About page for the loaded local model (AAP-47) | `C:\projects\Personal\api-acp-proxy` | 8787 `/v1` | `%APPDATA%\api-acp-proxy` | `electron . --hidden` from the repo (desktop app; settings in its settings.json) |
| `flow-music-mcp` | Google Flow and Flow Music in its own Chrome: images, video, characters, voices, songs (MP3/WAV/M4A), plus local narration, assembly and captions; ElevenLabs text to speech, free tier only, with word timestamps (`flow_narrate` engine `elevenlabs`, `flow_elevenlabs_status`, `flow_elevenlabs_voices`; the user alone puts the key in `ELEVENLABS_API_KEY` or `ELEVEN_CREATOR_KEY` or `~/.flow-music-mcp/.env`) | `C:\projects\Personal\flow-music-mcp` | 7462 `/mcp` (Chrome CDP 9334) | `~\.flow-music-mcp` | `node dist/index.js`; sign in once with `yarn login` |

All Electron/Node repos use Node 24 through `fnm` and yarn 4. MCP servers listen on 127.0.0.1 only. Each data folder can be used by one engine at a time (`engine.lock`): if the desktop app is open, its MCP server is the one on that port, and a headless start of the same tool fails.

Docs inside the repos: Scriptorium `docs/mcp.md` and `docs/visual-novel.md` (the script format, "The VN pack (v2)" and "Picture books"); Scriptorium `docs/screenplay.md` (the screenplay format); VN Studio `docs/mcp-guide.md` (incl. "Puzzles" and "Picture books"), Edu Studio `docs/mcp-guide.md` and `docs/protocol.md` (the VN data contract and editions); Cartoon Studio `docs/mcp-guide.md`, `docs/contracts.md` (series, character, set, script, timeline schemas) and `docs/blender.md` (the Blender protocol and 5.x notes); Pixel Studio and Chiptune Studio `docs/llm-guide.md`; Book Translator, VibeTTS and comfy-mcp `README.md`. The cross-repo pack contract is `.claude/tickets/HUB-16-vn-pack/contract.md`.

## Running it

```powershell
pwsh -File scripts\hub.ps1                     # status of everything
pwsh -File scripts\hub.ps1 setup               # once: Book Translator MCP token (user env var)
pwsh -File scripts\hub.ps1 setup -EnableVibeTts  # once: turn on the VibeTTS MCP server (restarts the tray app)
pwsh -File scripts\hub.ps1 start               # default set: vn-studio, pixel-studio, chiptune-studio, book-translator, edu-studio, vibetts, comfyui, comfy-mcp, acp-proxy
pwsh -File scripts\hub.ps1 variants [service]   # list start variants (strata: Qwen, DeepSeek, ...) and the default
pwsh -File scripts\hub.ps1 start scriptorium -Force   # resumes the book factory: it writes every open idea
pwsh -File scripts\hub.ps1 start scriptorium -Force -Window   # with its window (Electron apps), MCP still on
pwsh -File scripts\hub.ps1 stop                # stops the engines the hub started (not your apps)
# a port whose service exited but a leftover process (e.g. a browser it opened) still holds shows as `orphan`; `stop <id> -Force` closes that holder
# a port that listens while the service's http URL does not answer shows as `no-http`; `start <id>` repeats the start of a service marked `startWhenSilent`, and reports the others
pwsh -File scripts\hub.ps1 build vn-studio     # rebuild a repo after pulling or editing it
pwsh -File scripts\hub.ps1 logs vn-studio
pwsh -File scripts\hub.ps1 check               # real MCP handshake + tool count per server
pwsh -File scripts\hub.ps1 call vn-studio vno_status '{"slug":"my-book"}'   # call any tool without a Claude MCP link
pwsh -File scripts\hub.ps1 comfy-patches [check|apply|revert]   # the local fixes to ComfyUI nodes that sound effects need (comfy-mcp CMC-08); status shows the check; after a node update: apply, then restart comfyui
pwsh -File scripts\wait-book.ps1 -Story <story-slug>   # fallback when the MCP link is down; otherwise scriptorium wait_for_book {slug}
```

Scriptorium, VN Studio and Book Translator can hand their model work to the Claude session instead of a model: the `client` provider, with the tools `get_client_task` / `submit_client_task` (`vno_get_task` / `vno_submit_task` in VN Studio). How to use it is in the skill, under "Doing the model work yourself".

Every app reaches LLMs through the ACP proxy. A local model (Gufo, Strata, Llama.cpp) is loaded by the proxy on the first request that names it and stays loaded; one at a time on the GPU; the first request after a switch can wait minutes. Do not run image generation in ComfyUI while a local model is loaded. Exception (HUB-39): the art-critics of VN and Edu and Cartoon's frame-critic use `acp/llama/inkling-2-mini`, so while a run makes and reviews pictures, Inkling and ComfyUI's image model share the GPU; if ComfyUI runs out of memory, free it (`vno_comfy_free`, `edu_comfy_free`) or turn the review off for that run.

VN Studio starts Pixel Studio, Chiptune Studio and ComfyUI itself when a job needs them (it reads `services.json` and waits up to `startTimeout`). It never starts Scriptorium, Strata, VibeTTS or LM Studio, and not ComfyUI while Strata answers. Off: `enabled: false` in `~\VisualNovels\config\autostart.md`, or `VNO_AUTOSTART=0`. Their output goes to `logs\<id>.out.log` / `.err.log` after a `--- started by VN Studio ... ---` line. `hub.ps1 stop` stops them; a hard kill of VN Studio leaves them running. A desktop app that holds the data folder makes the started copy exit; the job says why.

VN Studio can also use Google Flow through flow-music-mcp (`art`, `voice` and `music` provider `flow`, `vno_studios_status` shows it). Auto-start does not cover flow-music-mcp: `hub.ps1 start flow-music-mcp` first. Flow Music songs spend credits.

`.mcp.json` registers all eight MCP servers for Claude sessions opened in this folder (all over HTTP). A server that is down when the session starts stays disconnected until you reconnect it with `/mcp` or restart the session.

Setting up a new books-only machine (Scriptorium, Book Translator, the ACP proxy with cloud models, publishing to Taleidea and Tale Library): [docs/setup-books-machine.md](docs/setup-books-machine.md).

## Folder

- `services.json`: the registry `hub.ps1` reads (ports, start commands, warnings).
- `.mcp.json`: MCP servers for Claude.
- `.claude/skills/make-visual-novel/`: the end-to-end workflow.
- `.claude/skills/make-video/`: screenplay to assembled video through Scriptorium and Flow.
- `scripts/`: `hub.ps1`, `wait-book.ps1` (fallback for `wait_for_book` when the MCP link is down), `video-plan.mjs` (credit estimate and `max_credits` per call for a video; with `video-plan.test.mjs` and `fixtures/`; test: `fnm exec --using=24 node --test`).
- `runs/<slug>.md`: one log per production (ids, decisions, what was checked). `runs/<slug>/` holds books written by hand and translated editions.
- `ROADMAP.md`: the hub's tasks in order (live checks, productions, features across tools; each `HUB-NN` has a plan in `.claude/tickets/`), and where each tool's own `ROADMAP.md` lives.
- `logs/`: output of engines started by `hub.ps1` (not tracked).
- `output/comfy/`: default output folder of `comfy-mcp` (not tracked).

## Adding a tool

1. Give it an MCP server (Streamable HTTP on 127.0.0.1, like the others) and a headless start.
2. Add it to `services.json`, `.mcp.json` and the table above.
3. Add the step to the skill, note its limits in a `ROADMAP.md` in its repo, and add that repo to the table in the hub's `ROADMAP.md`.
