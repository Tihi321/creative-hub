# Single-voice audiobooks (Kokoro through VibeTTS)

One narrator reads a finished Scriptorium book, one MP3 per chapter plus a title track, written to `<SCRIPTORIUM_ROOT>/books/<slug>/out/audio/`.

Needs: Node 24, VibeTTS running with its MCP on port 7723 (Kokoro voices), `ffmpeg` and `ffprobe`. Optional: a Python venv for the whisper check. Does NOT need ComfyUI or the ACP proxy. `scripts/hub.ps1` does not manage this; it is plain scripts.

Paths (env vars; defaults work on the main PC):

| Variable | Meaning | Default |
|---|---|---|
| `SCRIPTORIUM_ROOT` | Scriptorium data folder (books are read from `<root>/books/<slug>`) | `~/Scriptorium` |
| `AUDIOBOOK_WORK` | work folder; each book uses `<work>/<slug>/drama/` | `C:/ab` |
| `VIBETTS_URL` | VibeTTS MCP base URL | `http://127.0.0.1:7723` |

Steps (run from this folder; the work folder is created by `narr-only`):

1. `node narr-only.mjs <slug> '<regex of the first line to drop after, or none>'` writes `<work>/<slug>/drama/attributed/ch-NN.json`, one narrator segment per paragraph. Fables with a source list use `'^\*\*Sources\*\*'` (the research afterword before it is read, the sources are not); research-afterword books use `'^## The research behind this story'`.
2. Copy `config.example.mjs` to `<work>/<slug>/drama/config.mjs` and set slug, title, byline and the one voice (`V.NARR`, a Kokoro id from VibeTTS `list_voices`; one voice per book).
3. `node build-single.mjs <slug> plan` writes `segs.json` and prints segment and word counts per chapter. Check `UNATTRIBUTED` and `PROBLEMS` are empty.
4. `node build-single.mjs <slug> render [chapter numbers]` synthesizes the WAVs through VibeTTS (30 per batch). Slow; it uses VibeTTS, so do not run it while another job holds VibeTTS.
5. `node build-single.mjs <slug> join` concatenates with silences into `<slug>-title.mp3`, `<slug>-chNN.mp3` and `<slug>.m3u` in `out/audio`, 64 kbit mono, and writes `result.json` (minutes and MB per track).
6. Whisper check of a stretch of a track (optional, CPU, slow): `python -m venv .venv; .venv\Scripts\pip install -r requirements.txt; .venv\Scripts\python tx.py <mp3> <start-s> <duration-s>`. Prints what the voice actually said, to compare with the text. Set `HF_HOME` to reuse a downloaded `small.en`.
7. Refresh the list of books with audio: `node ../audio-library.mjs`. Then `add-book` in the taleidea repo picks the audio up (guide section 9).

`config.gamebook = true` keeps the choice-book extras (a spoken intro line on the title track and a closing "The end."). The default is the plain fable. `introLine: '<text>'` replaces the title track's second line ("Play the tracks in order."), `introLine: false` drops it. By default "The end." comes at the very end of the last chapter, after any closing notes. For a book that ends with a crisis or helpline note, set `endLine: 'beforeNotes'` and `notesStart: '<regex of the note's first line>'`: the story ends, "The end." is said, then (after a 1.5 s pause) the note. If the regex matches nothing, `plan` reports it under `PROBLEMS` and "The end." stays at the end. `node mcp.mjs test [out.mp3]` makes one test clip.
