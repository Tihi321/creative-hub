# REQ-0039 handoff

## T0 / T1 (2026-12-19)

- T0 released by the director 2026-12-19 (REQ-0038 done; user approved starting both services and unpausing the factory).
- Before-state (true before-state, T8 restores): hub.ps1 status: only vibetts up (7723). `factory.md` `paused: true`, no `only:`. `budget.md` `daily_cap_usd: 0`, `monthly_cap_usd: 40`, `per_book_cap_usd: null`. jobs queued 0, running 0.
- True restore target (T8): `paused: false`, no `only:`, `daily_cap_usd: 20`, then `hub.ps1 stop scriptorium`.
- Started: acp-proxy (8787, pid 49608), scriptorium (7341, pid 54584, `start scriptorium -Force`). Strata not started.
- Health: proxy /v1/models lists claude/claude-opus-5, claude-sonnet-5, antigravity/gemini-4-neon, gemini-4-hydrogen, codex/gpt-6-luna (all present). factory_status: paused true, spend today 0, month 0.100069, dailyCap 0, 108 published, 1 rejected, 5 soother ideas blocked as before. formats.md has `id: novella`. list_series works (3 existing series).
- Scriptorium roles.md lists Strata last in every role (director change; backup `.claude/temp/REQ-0041/roles.md.bak`; do not revert). Books use their own `models` map, so the roles change does not affect them.
- Tools: `.claude/temp/REQ-0039/mcpcall.sh`, `.claude/temp/REQ-0039/t4/mc.sh` and `w.sh` (run from t4/).
- Taleidea is on master (TAL-0070 already merged into master, commit cd528cd, category `dystopian-futures` exists). Kit edit for REQ-0039 is therefore on master, uncommitted: `kit/category-map.json` overrides for both slugs.

## T2a (2026-12-19) fact check
Output: source-check.md. All 13 facts verified (8 reworded); book 1 has 10 real facts, book 2 has 9. findahelpline.com loads (200) with a by-country list. WHO guidance: "Preventing suicide: a resource for media professionals, update 2023". Name clashes: Hale (the-tide-table, the-automaton-who-confessed) and Petrak (the-plain-title-page) -> renamed Tolland and Veasey; Fenner rejected (clash), Tolland 0 hits. Title "The Reasons to Stay" echoes Haig's "Reasons to Stay Alive" -> director decision: book 1 is now "The Work of Staying" (`the-work-of-staying`). Hardwig stays in afterword with rejecting wording.
Kit: `taleidea/kit/category-map.json` overrides added for `the-work-of-staying` and `who-keeps-the-lights-on` (master, uncommitted); story-kit tests 14 files / 50 tests pass.

## T2b / T3 (2026-12-19)
- cards.md frozen (T2b; payloads in .claude/temp/REQ-0039/t3/, generator gen.py/texts.py). Decisions: book 1 = The Work of Staying; Hale -> Tolland, Petrak -> Veasey; front content note + framing line in chapter 1; age_band 16+ is a book.md field set by hand after publish (add_story has no field). Margery's 2043 death is a short coda at end of ch 9 in book 2.
- Scriptorium (via .claude/temp/REQ-0039/mcf.py <tool> <args.json>, since curl args are too long for big payloads): add_series `what-kind-of-world`; add_story `the-work-of-staying` (series_index 1); add_story **`who-keeps-the-lights`** (series_index 2; the engine dropped "on" from the slug; title is still "Who Keeps the Lights On"). Use the slug `who-keeps-the-lights` everywhere. Taleidea kit override fixed to match.
- Factory unpaused (set_factory_paused false; factory.md paused: false). budget daily_cap_usd 0, spend today 0.

## T4 book 1 (the-work-of-staying)
- S0 outline gate (2026-12-19 ~10:45): outline read against 0.1 and 2.5: four eras in order, same choices per part, no departure scene, no child exit storyline, no protagonist exit, Provision never described. Verdict ok. Research phase took ~1.5 h (Hydrogen researchers, 30 min per job); no model change needed.
- Book 1 `the-work-of-staying` PUBLISHED: score 8.33, 31,898 words, 12 chapters, no owner rewrites needed (engine rewrote some chapters in its own round). Writer appended crisis note + afterword to ch-12 itself. Spend today 0.
- Book 2 `who-keeps-the-lights` started automatically after book 1; owner note (mirror, per-book fates, no reuse) added via add_book_note before outline. T5 worker for book 1 launched (run log runs/the-work-of-staying.md).
- T5 book 1: N1-N9 and S1-S5 PASS (run log runs/the-work-of-staying.md). Hand edits by orchestrator (backups `.claude/temp/REQ-0039/bak1/`): ch-12 back matter bold+`---` converted to `##` headings (D1); ch-06 "two of the five ... had found other work" (D2) and Owen "thirteen years" (D4); ch-09 Brenna's Wednesday calls "she rang me ... eleven years" (D5) and "the Provision has been in the law" (D6); ch-11 "core service" (D6); ch-05 Sol's joke "get myself lost" (A1). `age_band: "16+"` set in book.md; EPUB rebuilt (`.claude/temp/REQ-0039/rebuild.mts <slug>`, run with tsx from C:/projects/Personal/scriptorium). Not changed: D3 (Ilka 11 at Christmas 2029 end), D7, D9. T6 audio worker for book 1 launched.
- T6 book 1 DONE: bf_alice, 13 tracks + m3u, 171.0 min (result.json); whisper ch06 and last 60 s of ch12 OK. Deviations: chapter/part titles not spoken; "The end." precedes the crisis note (worker's patched copy of build-single.mjs in C:/ab/the-work-of-staying/drama; scripts/audiobook unchanged). Extra idea: gamebook option placing the closing line after back-matter notes.
- Book 2: S0 outline gate ok (outline + bible read; bible has book-1 "From the earlier book" lines, owner note 2 added telling the writer to ignore them). Drafting.
- Book 2 `who-keeps-the-lights` PUBLISHED: score 7.75, 30,593 words, 12 chapters. T5 worker launched.
- T7 book 1: audio-library 82 with audio; `add-book the-work-of-staying --dry-run` exit 0 (would import, audio complete; warnings recently_changed, audio_ignored); read-only import 31,867 words, audio 12/12, categories dystopian-futures + literary, `validate --kit kit` 0 errors 0 warnings, packHash sha256:5f32ad95...; pack.json carries 16+; text has the crisis note and afterword.
- T5 book 2: N1-N9, S1-S6 PASS (runs/who-keeps-the-lights.md); shingles vs book 1: 0 shared runs. Hand edits (backups .claude/temp/REQ-0039/bak2/): A1/A2 (ch 10), D1 ch12 "thirty-six years", D2 ch1 "Eight years", D3 ch3 chair, D4 ch12 roster sentence, D5 ch6, D6 baseline (father gone eleven years, house thirty-eight years; ch 2, 3), D7 leaks (ch 11, 10, 5), D9 digits in words. Left: Ivy's windows dark May 2030 (plan said 2029; consistent inside the book), A3, A4 (bridge as budget item only), D8. age_band 16+ set; EPUB rebuilt.

## T8 restore (2026-12-19, done early; both books published, audio needs no engine)
- Series `what-kind-of-world` lists both books. factory_status before stop: spend today 0, month 0.100069 (unchanged), dailyCap 0, running none.
- set_factory_paused true, `hub.ps1 stop scriptorium` (stopped; stale lock removed). Then config/factory.md `paused: false` (no `only:`), config/budget.md `daily_cap_usd: 20` (monthly 40, per_book null). roles.md untouched. ACP proxy (8787) and VibeTTS (7723) left running.
- Book 2 audio worker (T6) launched; uses no Scriptorium call.

## T6 book 2, T7, final (2026-12-19)
- Book 2 audio: af_nova, 13 tracks + m3u, 163.2 min, 30,090 words, 184 wpm; whisper ch06 and last 60 s of ch12 OK (crisis note present, no afterword).
- T7: audio-library 83 with audio (2 h 51 min and 2 h 43 min listed); `add-book --dry-run` exit 0 for both; read-only import + validate --kit kit: 0 errors 0 warnings for both (hashes in runs/what-kind-of-world.md). Series log written.
- Uncommitted: creative-hub runs/what-kind-of-world.md, the-work-of-staying.md, who-keeps-the-lights.md, tickets REQ-0039 (cards.md, source-check.md, handoff.md); taleidea kit/category-map.json (two overrides). Scriptorium books/ are outside git.
- Final Scriptorium state: stopped; factory.md paused false, no only; budget.md daily_cap_usd 20; roles.md untouched. ACP proxy and VibeTTS up.

## Polish 1 (2026-12-19, round 1 checker findings F1-F5)

- F1: both `book.md` blurbs now start with the series line (book 1 "Book 1 of What Kind of World."; book 2 "Book 2 of What Kind of World. The same people, the other road."). EPUBs rebuilt. `add-book <slug> --dry-run` exit 0 for both (taleidea on branch `TAL-0071_series-and-content-notes`, dry run only); a read-only import to `.claude/temp/REQ-0039/polish1/packs` shows the line at the start of the blurb in `text/en.json`.
- F4: book 1 ch-06:131 "Ten years old".
- F5: book 2 Ivy Kell's windows moved to November 2029 (ch-06 section opening and its dependent time words; ch-07:46 "Ten years come November"). Bible files (`bible/timeline.md:105,254`, `bible/characters/ilka-tolland.md:22`, `bible/places/small-house-and-its-street.md:25`) still say May; not edited.
- F2: `scripts/audiobook/build-single.mjs` got one config flag, `introLine` (string replaces, false drops the title track's second line); default output proved byte-identical on `five-years-elsewhere` (plan, segs.json and printed output compared against the previous script, segs.json restored). Both configs: `byline: 'Mara Kestrel'`, `introLine: 'Book N of What Kind of World.'`, `endLine: 'beforeNotes'`, `notesStart: '^If you are struggling'`. Titles (and part headings for ch 1, 4, 7, 10) prepended to `attributed/ch-NN.json`. Audio: a full re-render was started, then stopped on the director's change. Book 1 had finished rendering; book 2 stopped at chapter 3. For book 2 chapters 4, 5, 8-12 the old body wavs were reused (copied to the new segment names, backups in `.claude/temp/REQ-0039/polish1/who-keeps-the-lights-wav-old/`) and only the title segments rendered; ch06 of book 1 and ch06 and ch07 of book 2 were re-rendered because their text changed (the attributed files were updated with the same edits). Both then joined. Totals: book 1 171.7 min, book 2 164.0 min. Results are in the run logs.
- Backups: `.claude/temp/REQ-0039/polish1/` (book.md, ch-06/07 files, old audio folders, old attributed, configs, results, segs).

## Final status (DONE / NOT DONE / UNTESTED)

| Item | Status |
|---|---|
| T0 start services, record before-state | DONE |
| T1 services health, taleidea kit overrides | DONE |
| T2 source check (T2a), cards and cast, series (T2b) | DONE |
| T3 add_series and both add_story calls | DONE |
| T4 write both books (Scriptorium factory) | DONE (book 1 score 8.33, book 2 7.75) |
| T5 safe-messaging and continuity checks, hand edits | DONE (N1-N9, S1-S6 pass; polish 1 fixes F4, F5) |
| T6 single-voice audio, both books | DONE (re-rendered in polish 1 with titles); UNTESTED: nobody has listened |
| T7 dry runs, audio list, run logs | DONE (`add-book --dry-run` exit 0 for both; real add-book NOT DONE, see below) |
| T8 restore Scriptorium state, stop it | DONE |
| T9 user reads and listens, commit, --prod | NOT DONE (waits for the user) |
| Real `add-book` (local or `--prod`) | NOT DONE: must wait for TAL-0071, because age_band "16+" would shelve the books as children's books today |
| Reading the books in the apps, EPUB in a reader | UNTESTED |

## What waits for the user (T9)

1. Read both books (EPUB in `books/<slug>/out/`) and listen to the audio (`books/<slug>/out/audio/`), at least chapter 1, a part opener, and the end of chapter 12 (the end, the crisis note, no afterword).
2. Commit: creative-hub run logs, tickets REQ-0039, `scripts/audiobook` changes (master, no ticket branch); taleidea `kit/category-map.json` overrides (already on master, uncommitted; the taleidea checkout is now on branch `TAL-0071_series-and-content-notes` with other work, so commit the kit file only on master).
3. After TAL-0071 is merged and deployed: run `add-book the-work-of-staying` and `add-book who-keeps-the-lights` locally, then `--prod` with a token (dry run first). Do not run `--prod` before TAL-0071: the importer's age_band "16+" would shelve them as children's books today.
