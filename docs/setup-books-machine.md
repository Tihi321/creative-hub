# Setting up a lean books machine

For an AI agent (Claude Code) on a NEW, weaker Windows PC, opened in the cloned `creative-hub` folder. Follow it top to bottom. Written 2026-12-19 from the main PC; **never run on a weaker machine yet**. Anything the repos did not answer is marked `TODO (ask the user): ...`; ask, do not guess.

## Agent checklist

Each step has a done-check. Do not skip a STOP-AND-ASK step.

1. Prerequisites installed (section 2). Done when `git --version`, `pwsh --version` (7.x), `fnm --version`, `node --version` (v24.x) and `yarn --version` (4.x) all print.
2. Repos cloned under `$ROOT` (section 3). Done when each clone path in the table has a `package.json` (VibeTTS: `pyproject.toml`).
3. Installed and built (section 4). Done when `scriptorium\out\engine\index.js`, `book-translator\out\engine\index.js` and `api-acp-proxy\dist\index.js` exist.
4. Config written with SAFE values (section 5). Done when `~\Scriptorium\config\factory.md` says `paused: true` and `budget.md` says `daily_cap_usd: 0` BEFORE Scriptorium is ever started.
5. STOP-AND-ASK: accounts and keys (section 6). Done when the user says "signed in".
6. Services started in order, Scriptorium paused (section 7). Done when `hub.ps1` status shows `acp-proxy` and `book-translator` up.
7. Verified (section 8). Done when every check there passes or is listed to the user as failed.
8. STOP-AND-ASK: Taleidea / Tale Library publishing (section 9), only if the user wants this machine to publish. This machine only publishes books; it never deploys.
9. Report to the user: what passed, what failed, what is UNTESTED.

Rules for the whole guide: never start Scriptorium's factory unpaused without asking (it spends). Never print, log, copy or commit a key, token or password. Put scratch files in `.claude/temp/`.

## 1. Purpose and scope

A machine that writes and translates books and, optionally, makes audio and publishes to Taleidea / Tale Library. It uses cloud models only, through the ACP proxy (the only route any app uses to reach an LLM).

On it: creative-hub (hub.ps1, scripts, skills), Scriptorium, Book Translator, the ACP proxy (Claude, Codex, Antigravity accounts), Scriptorium's nomic embeddings (served by the proxy's small llama server), the taleidea repo (`add-book`). Optional: VibeTTS (local Kokoro voices), flow-music-mcp (ElevenLabs free tier, Gemini TTS).

Left out, and why: ComfyUI, Strata, Gufo and the local chat models (need a big GPU and tens of GB); VN Studio, Pixel, Chiptune, Cartoon and Edu studios (need ComfyUI, Blender or GPU art). The hub's `.mcp.json` still lists them; they will show as failed to connect. That is expected.

## 2. Prerequisites

Windows 11 (the apps are Windows builds). Install from a normal PowerShell:

```powershell
winget install --id Git.Git -e
winget install --id Microsoft.PowerShell -e          # pwsh 7: hub.ps1 refuses Windows PowerShell 5.1
winget install --id Schniz.fnm -e
winget install --id GitHub.cli -e                     # clone private repos: then `gh auth login` (user step)
winget install --id astral-sh.uv -e                   # only for Tale Library covers (section 9)
winget install --id Gyan.FFmpeg -e                    # only for add-book covers and audio cuts
winget install --id Python.Python.3.13 -e             # only for VibeTTS from source, or add-book align
```

Open a NEW shell, then Node 24 and yarn. The repos want Node 24 (taleidea: `>=24.14.0 <25`) and yarn 4 through corepack:

```powershell
fnm install 24; fnm default 24
fnm env --use-on-cd | Out-String | Invoke-Expression
corepack enable
```

**fnm and yarn (known problem on the main PC).** `fnm exec --using default yarn ...` and `npm` fail with "Can't spawn program: program not found" because fnm cannot spawn `.cmd` shims. Put the fnm default alias folder on PATH instead, in every new shell:

```powershell
$env:Path = "$env:APPDATA\fnm\aliases\default;$env:Path"      # PowerShell
# Bash: export PATH="/c/Users/<you>/AppData/Roaming/fnm/aliases/default:$PATH"
```

The user's global rule is that Node comes from fnm; if `node` is not on PATH, `fnm exec --using default node ...` works, and `yarn`/`npm` need the PATH line above. The taleidea README writes `fnm exec --using default yarn.cmd ...`; with the PATH line plain `yarn ...` is the same.

Check `claude --version` is installed for the agent itself (user step if missing).

**Minimum hardware (estimate, untested):** 4 cores, 8 GB RAM (16 GB comfortable: Scriptorium and the proxy are two Electron apps plus the embedding server), 20 GB free disk plus room for books (a book is a few MB; audio is much larger), no GPU needed if the embeddings run on the CPU (section 5.2). Stable internet. Book writing is slow-ish but network-bound.

## 3. Repos

`$ROOT` = `C:/projects/Personal`. **Use this exact value.** `services.json` and other files hard-code it (below); a different root means editing them, and this guide does not.

| Name | Remote URL | Default branch | Clone path | Needed |
|---|---|---|---|---|
| creative-hub | https://github.com/Tihi321/creative-hub.git | master | `$ROOT/creative-hub` | yes |
| scriptorium | git@github.com:Tihi321/scriptorium.git | master | `$ROOT/scriptorium` | yes |
| book-translator | git@github.com:Tihi321/book-translator.git | master | `$ROOT/book-translator` | yes |
| api-acp-proxy | git@github.com:Tihi321/api-acp-proxy.git | master | `$ROOT/api-acp-proxy` | yes |
| taleidea | git@github.com:Tihi321/taleidea.git | master | `$ROOT/taleidea` | for publishing |
| vibe-tts-flow | git@github.com:Tihi321/vibe-tts-flow.git | master | `$ROOT/vibe-tts-flow` | optional |
| flow-music-mcp | git@github.com:Tihi321/flow-music-mcp.git | master | `$ROOT/flow-music-mcp` | optional |

The remotes are SSH except creative-hub. If the new PC has no SSH key, use `https://github.com/Tihi321/<name>.git` after `gh auth login` (STOP-AND-ASK: the user signs in; a private repo needs their access).

```powershell
New-Item -ItemType Directory -Force C:/projects/Personal | Out-Null
git clone https://github.com/Tihi321/creative-hub.git C:/projects/Personal/creative-hub   # already done if you are reading this
# for each other repo in the table:
git clone https://github.com/Tihi321/scriptorium.git C:/projects/Personal/scriptorium
```

**Hard-coded paths that must match or be changed** (found on the main PC; none is fixed by this guide):

- `services.json`: every `repo` is `C:\projects\Personal\<name>`; `data` folders are `~\Scriptorium`, `~\BookTranslator`, `~\.flow-music-mcp`, `~\AppData\Roaming\api-acp-proxy` (these follow the Windows user, fine); `comfy-mcp` data and `--out` is `C:\projects\Personal\creative-hub\output\comfy` (unused here); `vibetts` is `D:\Programs\VibeTTS` and its start exe `D:\Programs\VibeTTS\VibeTTS.exe`; `strata` is `D:\Strata*` (unused here).
- `scripts/hub.ps1` lines 282, 596 and 605: `D:\Programs\VibeTTS\config.toml` and `VibeTTS.exe` (used by `setup -EnableVibeTts`).
- `%APPDATA%\api-acp-proxy\settings.json` (written on the first proxy start): local-model paths `D:\Gufo`, `D:\LlamaCpp\models`, `D:\LlamaCpp\bin`, `D:\Strata`. Irrelevant for cloud models; `D:\LlamaCpp\models` matters for the embedding model (5.2) unless changed in the app.
- taleidea `add-book`: default books folder is `C:\Users\Infplane\Scriptorium\books` when `SCRIPTORIUM_ROOT` is unset. On the new PC set `SCRIPTORIUM_ROOT` (user env var) to `~\Scriptorium` or pass `--data`.
- `hub.ps1 start` with no ids starts the default set, which includes the studios that are not on this machine. Always name the ids.

## 4. Install and build

Run each in its repo, with the PATH line from section 2 in the shell. Order matters little, but the proxy comes before Scriptorium is started.

```powershell
cd C:/projects/Personal/api-acp-proxy;   yarn install; npm run build      # desktop app, built to dist/
cd C:/projects/Personal/scriptorium;     yarn install; yarn build           # postinstall runs install-electron
cd C:/projects/Personal/book-translator; yarn install; yarn build:engine
cd C:/projects/Personal/taleidea;        yarn install                       # yarn 4.18.1 via corepack
```

Or after cloning, `pwsh -File C:\projects\Personal\creative-hub\scripts\hub.ps1 build scriptorium book-translator acp-proxy` runs each repo's `build` from `services.json` (it does not run `yarn install`).

If Electron says "uninstall" or is missing: `node node_modules/electron/install.js` in that repo.

Optional, VibeTTS from source (Windows, Python 3.11+; the main PC uses the installed `VibeTTS.exe`, which is not available here):

```powershell
cd C:/projects/Personal/vibe-tts-flow
python -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m vibetts.model_setup                # Kokoro model; --supertonic, --higgs, --kitten are optional and large
```

Optional, flow-music-mcp: `cd C:/projects/Personal/flow-music-mcp; yarn install; yarn build`.

## 5. Config

### 5.1 Scriptorium first-run (do this BEFORE the first start)

The seed (`scriptorium/seed/config/`) is NOT safe: it has `paused: false` and `daily_cap_usd: 5`, so a first start would resume the factory and spend. Create the data folder without starting the engine, then fix it:

```powershell
cd C:/projects/Personal/scriptorium
node out/engine/index.js --data "$HOME\Scriptorium" --once      # creates ~\Scriptorium from the seed and exits; never overwrites
```

Edit these files in `~\Scriptorium\config\` (front matter only; keep the rest):

- `factory.md`: `paused: true`. (The main PC also has `max_books_in_progress: 5`; use 1 or 2 on a weak PC.)
- `budget.md`: `daily_cap_usd: 0`. `monthly_cap_usd`: the user decides; main PC uses 40. Cloud models through the proxy are subscription calls, counted as 0.0000 USD; a paid API such as DeepSeek would count.
- `settings.md`: `fallbacks` must list only cloud rows. The main PC uses `acp/claude/claude-sonnet-5`, `acp/antigravity/gemini-4-hydrogen`, `acp/codex/gpt-6-luna` (add `deepseek/deepseek-flash` only if the user has that key). Remove every `acp/strata/*`, `acp/gufo/*`, `acp/llama/qwen*` and `acp/ollama/*` row. `byline`: the user's pen name (main PC: "Mara Kestrel"). Leave `kindle_*`/`smtp_*` empty.
- `providers.md`: keep provider `acp` (`base_url: http://127.0.0.1:8787/v1`, `json_schema: false`) and its embedding row `llama/nomic-embed-text-v1.5`. The local chat rows may stay; they are never used if no role names them.
- `roles.md` (main PC, 2026-12-19): Strata is the LAST model in every role there (the researcher starts with Claude). On the books machine edit `~\Scriptorium\config\roles.md`: the researcher's first model is `acp/claude/claude-sonnet-5` (Claude subscription through the ACP proxy, no API key), then `acp/antigravity/gemini-4-neon`, then `paid`; every `acp/strata/...` line is removed, because Strata is not installed on this machine. If any role is left with only `paid`, put an `acp/claude/...` or `acp/antigravity/...` row first (with no API key the `paid` alias has no row). The `acp` alias is the first ACP row of `fallbacks` in `settings.md`; after the edit above that is a cloud row. Keep the `embeddings: acp/llama/nomic-embed-text-v1.5` line.
- Per book: `no_local_fallback: true` (story file, or MCP `add_story` / `update_story` `noLocalFallback`). It forbids every model on this machine outside the book's own list, so a book never waits on a missing local model.

The `~\Scriptorium\ideas`, `books`, `series` folders start empty. Do NOT copy any book or idea data from another PC.

### 5.2 ACP proxy

Settings: `%APPDATA%\api-acp-proxy\settings.json`, created with defaults on the first start (host 127.0.0.1, port 8787). Start the proxy once (section 7), then open its window (tray icon, Open settings) for these:

- Providers `claude`, `codex`, `antigravity`: enabled. Auth methods on the main PC: Claude `claude-ai-login` (subscription only), Antigravity `oauth-personal` (the user must accept its terms in the app; the main PC accepted that Antigravity through the proxy breaks clause 6 of Antigravity's terms; the new machine's user decides again, STOP-AND-ASK), Codex ChatGPT login in the proxy's own `codex-home`. Caps per provider (main PC): codex 4, antigravity 3, claude 2.
- Local providers `gufo`, `strata`, `llama` (chat), `ollama`: leave unconfigured or disabled. Do not set them up.
- Embeddings (Scriptorium needs them: they index the book memory; without them drafts skip search and `index_chapter` waits):
  - The proxy serves `POST /v1/embeddings` for `acp/llama/nomic-embed-text-v1.5` from its own small `llama-server` on port 8083 (`providers.llama.embedding`). It is off by default (`enabled: false`) and starts only from the desktop app (the hub starts the app, so that is fine; headless `node dist/index.js` never starts it).
  - It needs a `llama-server.exe` build and the GGUF file `nomic-ai/nomic-embed-text-v1.5-GGUF/nomic-embed-text-v1.5.Q4_K_M.gguf` under `modelsDir` (default `D:\LlamaCpp\models`; on a PC without a D: drive set another folder on the Llama.cpp page).
  - **No GPU needed:** in the app, Llama.cpp page, build: Managed, source `ggml-org`, backend `cpu` (the main PC uses `rocm`), then Install; in the Embeddings card set Enabled, Port 8083, Model file, Context 2048, and GPU layers `0` (the main PC has `all`). The model is 84 MB. Install or backend failures are shown on that page.
  - **Get the nomic GGUF (decided 2026-12-19: download it from Hugging Face; the new PC has internet).** The proxy does not download the embedding file; its Model file picker only lists files already in `modelsDir` (Rescan). The main PC uses exactly `D:\LlamaCpp\models\nomic-ai\nomic-embed-text-v1.5-GGUF\nomic-embed-text-v1.5.Q4_K_M.gguf`, set in its `settings.json` as `providers.llama.embedding.modelFile = nomic-ai/nomic-embed-text-v1.5-GGUF/nomic-embed-text-v1.5.Q4_K_M.gguf` (port 8083, `gpuLayers` `all`, `binary.backend` `rocm`). Download the same file (repo `nomic-ai/nomic-embed-text-v1.5-GGUF`, file `nomic-embed-text-v1.5.Q4_K_M.gguf`; the repo page and the file URL answered from the main PC on 2026-12-19: the repo API returned 200 and the file URL a 302 to the CDN; the download itself was not run):

    ```powershell
    $models = "C:\LlamaCpp\models"        # modelsDir; any folder you can write to, set the same value in the app
    $dir = "$models\nomic-ai\nomic-embed-text-v1.5-GGUF"
    New-Item -ItemType Directory -Force $dir | Out-Null
    curl.exe -L -o "$dir\nomic-embed-text-v1.5.Q4_K_M.gguf" "https://huggingface.co/nomic-ai/nomic-embed-text-v1.5-GGUF/resolve/main/nomic-embed-text-v1.5.Q4_K_M.gguf"
    ```

    Then in the proxy's Llama.cpp page: set `modelsDir` to `$models` (default `D:\LlamaCpp\models` does not exist without a D: drive), build Managed, backend `cpu`, Install; Embeddings card: Enabled, Port 8083, Model file `nomic-ai/nomic-embed-text-v1.5-GGUF/nomic-embed-text-v1.5.Q4_K_M.gguf` (Rescan if it is not listed), Context 2048, GPU layers `0`. The file is about 84 MB; check the size after the download. Vectors from a different file are not comparable; the new machine has its own empty index, so this only matters if a library index is copied.
  - Untested here: the proxy README says live embedding behaviour is UNTESTED in its own AAP-43 note; on the main PC it is in use.
- Leave `listBareAliases: false`, `timeoutMs` 900000 as defaults.

### 5.3 `.mcp.json` (creative-hub)

The file registers ten servers; a Claude session in this folder needs only these four on this machine: `scriptorium` (7341), `book-translator` (47811, header `Authorization: Bearer ${BOOK_TRANSLATOR_MCP_TOKEN}`), `vibetts` (7723, optional) and `flow-music-mcp` (7462, optional). Leave the file as it is: the other six show "failed to connect", which is harmless. Run `hub.ps1 setup` once (section 7) so the `BOOK_TRANSLATOR_MCP_TOKEN` user env var exists, then restart the Claude session so it is read.

## 6. Accounts and keys: STOP-AND-ASK

Stop here and tell the user exactly this list. The USER does each item; the agent never types a secret.

1. `gh auth login` (private repos), if clones failed.
2. In the proxy app: Log in for Claude (browser or `claude auth login --claudeai`), Codex (ChatGPT sign-in), Antigravity (Google sign-in). Which of the three the user wants is their choice; Scriptorium's `fallbacks` must list only signed-in providers.
3. Optional, ElevenLabs free tier: the user creates the key and puts it in the user environment variable `ELEVENLABS_API_KEY` or `ELEVEN_CREATOR_KEY`, or in `~/.flow-music-mcp/.env` (see `flow-music-mcp/.env.example`). Never past the free quota. Only checks: `hub.ps1` prints `set` / `not set`.
4. Optional, Gemini TTS: the user puts a Google AI Studio key (https://aistudio.google.com/apikey, free tier is enough) in the flow-music-mcp `.env` as `GEMINI_API_KEY` (from `flow-music-mcp/.env.example`; the model can be set with `FLOW_MUSIC_MCP_GEMINI_TTS`).
5. Optional, flow-music-mcp Flow/Music: `yarn login` in its own Chrome profile (needs Chrome).
6. Optional, DeepSeek or other paid API for Scriptorium: `yarn key:set <ENV_NAME>` in the scriptorium repo (hidden prompt, Windows credential store). Skip unless the user wants it.
7. Publishing token (section 9): the user copies the SAME `TALEIDEA_TOKEN` value used on the main PC by hand into a user-scope environment variable on this machine, and sets `TALEIDEA_API_URL` beside it.

Wait for "signed in" before section 7. Keys never go in a repo, a log, a run log or a commit.

## 7. Start

Use PowerShell 7 and name every id (never bare `start`).

```powershell
cd C:/projects/Personal/creative-hub
pwsh -File scripts\hub.ps1 setup                       # once: Book Translator MCP token (user env var)
pwsh -File scripts\hub.ps1 start acp-proxy             # desktop app, tray, --hidden; also serves embeddings
pwsh -File scripts\hub.ps1 start book-translator
```

Then Scriptorium. **Ask the user first.** Starting the engine resumes the factory. Check the files from 5.1 still say `paused: true` and `daily_cap_usd: 0`, then:

```powershell
pwsh -File scripts\hub.ps1 start scriptorium -Force    # requires acp-proxy, which hub.ps1 starts first
```

Optional: `pwsh -File scripts\hub.ps1 setup -EnableVibeTts` only works with the installed `D:\Programs\VibeTTS` layout. On this machine start VibeTTS from source instead: `cd C:/projects/Personal/vibe-tts-flow; .\.venv\Scripts\python.exe -m vibetts --mcp-only` (port 7723; no `speak`; the hub does not manage it). flow-music-mcp: `pwsh -File scripts\hub.ps1 start flow-music-mcp`.

Logs: `pwsh -File scripts\hub.ps1 logs scriptorium`. Restart the Claude session afterwards so MCP servers that were down reconnect (or `/mcp`).

## 8. Verify

1. Proxy: `curl http://127.0.0.1:8787/healthz`, then `curl http://127.0.0.1:8787/v1/models`. Pass: lists `claude/...`, `codex/...`, `antigravity/...` (for the providers signed in) and, when embeddings are enabled, `llama/nomic-embed-text-v1.5` with `kind: embedding`. A provider that needs login shows 503 `provider_auth_required`; send the user back to section 6.
2. Embeddings: `curl http://127.0.0.1:8787/v1/embeddings -H "Content-Type: application/json" -d '{"model":"llama/nomic-embed-text-v1.5","input":"hello"}'`. Pass: 768 numbers. 503 `local_server_not_running` means the embeddings are not started in the app.
3. Scriptorium: `pwsh -File scripts\hub.ps1 call scriptorium factory_status '{}'`. Pass: `paused: true`, daily cap 0, `embeddings` not `down`, `dataDir` is `~\Scriptorium`.
4. Book Translator: `pwsh -File scripts\hub.ps1 check book-translator`. Pass: MCP handshake and a tool count.
5. VibeTTS (if used): `pwsh -File scripts\hub.ps1 call vibetts list_voices '{}'`. Pass: Kokoro voice ids.
6. Taleidea: `cd C:/projects/Personal/taleidea/packages/story-kit; yarn.cmd test` (runs `vitest run`; with the fnm default alias dir on PATH, section 2). Do not use the root `yarn test`, which runs every workspace.
7. Hub scripts: `cd C:/projects/Personal/creative-hub; node --test scripts/video-plan.test.mjs` (optional).

**$0 smoke test (STOP-AND-ASK, user says yes):** write one short idea fable: `add_story` with a one-line idea, `no_local_fallback: true`, format the user picks (see taleidea `docs/content-rules.md` section 9 for `format`, `line`, `byline`), then unpause only for it (`resume` in the app, or set `paused: false`), watch `factory_status` and `wait_for_book`, and set `paused: true` again at the end. Cost expected: 0.0000 USD on subscription models; read `budget.md` afterwards.

## 8b. Audiobooks (optional)

Single-voice audiobooks use only VibeTTS (Kokoro, through its MCP on port 7723), `ffmpeg`/`ffprobe` and, for the optional whisper check, a small Python venv (`faster-whisper`, `numpy`). **ComfyUI is NOT needed and the ACP proxy is not involved in audio.** The scripts are in this repo: `scripts/audiobook/` (`narr-only.mjs`, `build-single.mjs`, `mcp.mjs`, `config.example.mjs`, `tx.py`, `requirements.txt`, and a README with the steps: narr-only, plan, render, join, whisper check, audio-library). Paths come from `SCRIPTORIUM_ROOT` (default `~/Scriptorium`), `AUDIOBOOK_WORK` (default `C:/ab`) and `VIBETTS_URL` (default `http://127.0.0.1:7723`). Start VibeTTS from source as in section 7 first. Rendering is slow on a weak CPU and was not run on a weaker machine; only `narr-only` and `plan` were proved (no audio) against an existing book.

## 9. Publish a book to Taleidea / Tale Library (Cloudflare)

How a finished Scriptorium book reaches the live apps. Source: taleidea README ("Write a new book", "Add a new book with audio", "Production deploy"), `packages/story-kit/scripts/add-book.ts`, `docs/owner-checklist.md`, the wrangler files. Read `docs/content-rules.md` for the book's kind first.

**What add-book --prod actually needs.** It talks to the live API over HTTPS with a bearer token. It does NOT call wrangler, and needs no Cloudflare login, no `CLOUDFLARE_API_TOKEN` and no account id. The pack is uploaded to R2 through URLs the API presigns, and the API publishes it. So the books machine needs exactly:

| Name (env var) | What | Who sets it |
|---|---|---|
| `TALEIDEA_API_URL` | `https://api.taleidea.com` (README; the API worker also answers `api.talelibrary.com`); a public URL, not a secret | the agent may set it, user scope |
| `TALEIDEA_TOKEN` | the SAME service token as the main PC (scopes `packs:write` and `packs:publish`) | the USER only, by hand, user-scope env var |
| `SCRIPTORIUM_ROOT` | `~\Scriptorium` (books are read from `<root>\books`) | the agent |

**Token (decided 2026-12-19):** this machine uses the same service token as the main PC. No new token is created. The user copies the existing `TALEIDEA_TOKEN` value by hand into a user-scope environment variable on this machine (System Properties, Environment Variables, or `[Environment]::SetEnvironmentVariable("TALEIDEA_TOKEN", "<paste>", "User")` in their own shell), together with `TALEIDEA_API_URL=https://api.taleidea.com`. The agent stops and asks the user to do this; it never writes, reads back or prints the token. The consequence of one shared token: revoking it on one machine revokes it on both. `add-book` checks the scopes with `GET /v1/service/whoami` before doing anything and never prints the token (exit 2 if a scope is missing).

**STOP-AND-ASK:** the user creates the token and sets it as a user environment variable (or in their own shell for one run), never in a file in a repo, a run log or a commit. The agent must not read it back.

**Local tools add-book may call** (only on the steps that need them):
- ffmpeg: covers become webp, audio cuts, EPUB cover JPEG. If missing, a png cover is kept with a warning.
- Tale Library covers: `uv` and Google Chrome (the template cover build runs `uv run --with playwright --with pillow kit/cover-art/build.py`). Missing `uv` or Chrome stops that step with a hint; `--no-cover` skips it. Taleidea idea fables use the same build and stop when the fable has no reviewed topic line.
- Read-along alignment (`story-kit align`): Python with stable-ts and faster-whisper `small.en` in a venv under `taleidea/.claude/temp/align-venv`, CPU only (heavy and slow on a weak PC: `--no-align` skips it; the pack then uploads without read-along). The venv is NOT created automatically; it was made by hand (TAL-0008 plan T3, `.claude/tickets/TAL-0008-music-and-read-along/plan.md`, about 1 GB, at least 5 GB free advised). From the taleidea repo root in PowerShell:
  ```powershell
  $env:PIP_CACHE_DIR = "$PWD\.claude\temp\pip-cache"
  py -3.13 -m venv .claude\temp\align-venv
  .claude\temp\align-venv\Scripts\python.exe -m pip install --upgrade pip
  .claude\temp\align-venv\Scripts\python.exe -m pip install torch==2.15.0 torchaudio==2.11.1 --index-url https://download.pytorch.org/whl/cpu
  .claude\temp\align-venv\Scripts\python.exe -m pip install -r packages\story-kit\tools\requirements-align.txt
  ```
  The `small.en` model (about 0.45 GB) downloads on the first align run into `.claude/temp/align-models` (Hugging Face; `align.py` `download_root`). Override the interpreter with `STORY_KIT_PYTHON`. Not run on the new machine yet.

**Steps (from the README):**
1. In Scriptorium, make the idea with `format`, `byline`, and for line books `line` and `line_ref`; add the kit entries the guide lists.
2. Sync the line rules into Scriptorium: `yarn story-kit sync-scriptorium --data ~\Scriptorium --dry-run`, then without `--dry-run` (writes only `prompts/_lines`, `refs/source-works`, `refs/real-events` in the Scriptorium folder).
3. Write the book in Scriptorium (paused factory plus the smoke-test rule above).
4. Audio (optional): build it with `scripts/audiobook/` (section 8b); the result is the book's `out/audio/<slug>-chNN.mp3`; refresh the list with `node C:/projects/Personal/creative-hub/scripts/audio-library.mjs`.
5. Local rehearsal, no network writes to prod: `yarn add-book <slug> --dry-run` (prints each step, writes nothing). Idea fables first need the slug in `kit/idea-topics.json`.
6. Production, only when the user says so: `$env:TALEIDEA_API_URL="https://api.taleidea.com"; yarn add-book <slug> --dry-run --prod`, then `yarn add-book <slug> --prod`. Steps inside: import (read only), align (when audio), upload with EPUB (it syncs the kit first), publish. Exit 0 all steps ran; 1 a book failed a step; 2 usage, env, token or connection. Read the last summary line and its `failed:` lists.
7. After a text or audio change in Scriptorium, run the same command again (it is idempotent: an unchanged pack has the same hash).
8. The first production library upload carries a CPU-limit caveat in the README ("Production deploy"): `exceededCpu` on large audio books; the owner decided to optimise before paying for Cloudflare. For a new audio book, upload the smallest first, and report an `exceededCpu` to the user.

**This machine only publishes books and never deploys (decided 2026-12-19).** No wrangler, no WSL, no Cloudflare login, no Worker deploys and no D1 migrations on this machine. Do not install wrangler or WSL, do not run `deploy:prod`, and do not ask for `CLOUDFLARE_API_TOKEN` or `CLOUDFLARE_ACCOUNT_ID`. Deploys stay on the main machine. The list below is context only, for understanding what `add-book --prod` talks to; nothing in it is done here. As the config names them (names, never values):
- Workers: `taleidea-api` (routes `api.taleidea.com`, `api.talelibrary.com`), `taleidea-web` (`app.taleidea.com`, `app.talelibrary.com`), `taleidea-site` (`taleidea.com`), `talelibrary-site` (`talelibrary.com`).
- D1 `taleidea-db`; R2 bucket `taleidea-content`; Queues `taleidea-tasks` and `taleidea-tasks-dlq`; Workers AI binding `AI`; cron every 30 minutes.
- Worker secret names on `taleidea-api`: `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `RESEND_API_KEY`, `TURNSTILE_SECRET` (optional).
- Deploy tokens (CI and local): `CLOUDFLARE_API_TOKEN` (Account Workers Scripts Edit, D1 Edit, Queues Edit, Account Settings Read, Zone Workers Routes Edit on `taleidea.com` and `talelibrary.com`) and `CLOUDFLARE_ACCOUNT_ID` (not secret). The local backup deploy reads them from a file outside any repo.

**Verify without writing to prod:**
- `yarn add-book <slug> --dry-run` (local, writes nothing).
- `yarn add-book <slug> --dry-run --prod` with the env vars set: it runs the whoami scope check first (`add-book.ts` step 1 runs whenever `--prod` is set, before the dry-run stops it), so a clean dry-run proves the token and both scopes (exit 2 names a missing one).
- `curl https://api.taleidea.com/v1/health` (the API's own smoke check URL; read only).
- `wrangler whoami` is not needed for add-book and wrangler is not installed globally; skip it.

## 10. Troubleshooting

- `hub.ps1` fails with a version error: you are in Windows PowerShell 5.1. Use `pwsh`.
- `yarn`/`npm` "program not found" under `fnm exec`: put `%APPDATA%\fnm\aliases\default` on PATH (section 2).
- `hub.ps1` says unknown service or a repo path is missing: the clone path differs from `C:\projects\Personal\<name>` (section 3).
- Scriptorium MCP refuses to start: another copy holds `~\Scriptorium\index\engine.lock`; the desktop app and a headless start cannot share the data folder. `hub.ps1 stop scriptorium`, then start.
- Port in use: 8787 proxy, 7341 Scriptorium, 47811 Book Translator, 7723 VibeTTS, 8083 embeddings, 7462 flow-music-mcp. `Get-NetTCPConnection -LocalPort <n>`.
- `provider_auth_required` / "needs login": section 6, item 2. `provider_busy`: another Claude Code process holds the OAuth lock; retry in a minute.
- Embeddings 503: the proxy desktop app is not running, or Embeddings is not enabled, or the GGUF or llama-server is missing (5.2).
- Scriptorium jobs queue and nothing runs: `factory_status.blocked` says why (a provider down, a login missing). With `no_local_fallback` and only cloud rows listed, a signed-out provider leaves jobs waiting by design.
- Book Translator 401: restart the Claude session after `hub.ps1 setup` so `BOOK_TRANSLATOR_MCP_TOKEN` is read.
- `.mcp.json` servers show "failed to connect" for the studios: expected.
- `add-book` cannot find books: set `SCRIPTORIUM_ROOT` or pass `--data`.
- Electron "uninstall": `node node_modules/electron/install.js`.
