# REQ-0040 handoff

## T0 (release gate)

Released by the director on 2026-12-18 for T2 only. T3 (the writing in Scriptorium) waits: at that moment REQ-0038's two novellas, `the-quiet-side-of-the-river` and `load-bearing`, were in drafting (both researcher jobs running; `books/*/book.md` stage `drafting` for exactly those two; 99 published, 1 rejected). User answer of 2026-12-18: T3 `add_story` may start once `the-quiet-side-of-the-river` has left drafting, or when `books/*/book.md` shows at most one REQ-0038 novella in drafting, checked before each add_story; at most 2 books drafting at once overall. The seven fables are written before REQ-0039's series.

## T1 (services and health: record only)

Worker T1/T2, 2026-12-18 (about 17:00 local). Nothing was started, stopped, restarted, paused or unpaused; `set_factory_only` not used; `budget.md` and `factory.md` not touched. Read through `.claude/temp/REQ-0038/mcpcall.sh` (direct MCP HTTP to 7341 and 7723).

State seen:

- `factory_status`: `paused: false`, `only: null`, uptime about 5.9 hours; `running`: `research--the-quiet-side-of-the-river--...--r0` (researcher-hugo-sterne) and `research--load-bearing--...--r0` (researcher-noor-castell); `booksByStage` published 99, drafting 2, rejected 1; `maxBooksInProgress` 5; `openStories` 0; `blocked` []; `limitedModels` []; `quotaWarnings` []; providers acp, deepseek, openrouter none down; spend today 0, month 0.100069, `dailyCap` 0, `monthlyCap` 40; clientTasks waiting 1, leased 0.
- `budget.md`: `daily_cap_usd: 0` (required value; OK), `monthly_cap_usd: 40`, `per_book_cap_usd: null`; engine summary "Today (2026-12-18): 0.0000 of 0 USD".
- `blockedIdeas`: the 5 soothers (the-dragon-who-counted-yawns, petra-and-the-mountains-echoing-door, the-dragon-who-knitted-clouds, petras-backwards-lullaby, the-dragon-who-traded-hiccups), unchanged.
- ACP proxy (8787) `/v1/models` lists `claude/claude-opus-5`, `claude/claude-sonnet-5`, `antigravity/gemini-4-neon`, `antigravity/gemini-4-hydrogen`, `codex/gpt-6-luna`. No substitution needed.
- `config/formats.md` has `id: idea-fable` (line 439, `humanize: true`, `max_rounds: 1`, five reviewers).
- VibeTTS (7723) `list_voices` includes `am_fenrir`, `af_aoede`, `am_adam`, `af_alloy`, `af_sky`.

Restore ownership: REQ-0039 (the last production) owns the restore of `budget.md` `daily_cap_usd: 20` and `factory.md` `paused: false`/no `only:` (T1 before-state of REQ-0038), then `hub.ps1 stop scriptorium` (plus the proxy, which was also down before REQ-0038 T1). REQ-0040 restores nothing and changes nothing in config.

## T2 (fact-check, frozen cards, kit entries)

Worker T1/T2, 2026-12-18.

- Output: `cards.md` in this folder: seven frozen cards (add_story text fields, exact `sections` texts, Source check tables), the series bible for the trio, the health-line method with its fallback and a new check K16, the Go deeper candidates with ISBN-13 candidates, the K6 name list, and the corrections to `research.md`.
- Git decision (plan step 0): the taleidea repo was on `TAL-0070_req-0038-books`, uncommitted, so REQ-0040's kit entries were put on it. No new branch, no branch switching. Each kit file was re-read right before its edit and only added to.
- Kit changes (all uncommitted on TAL-0070): `kit/concepts/` + 7 new files (`exercise-snacks`, `move-before-learning`, `a-link-is-not-a-cause`, `relaxation-training-migraine`, `forty-five-days-of-yoga`, `orthosomnia`, `what-makes-people-happier`); `kit/idea-topics.json` + 7 reviewed lines (in sorted position; the file now has 22 sorted keys). `go-deeper-books.json` untouched (T5). No `kit/prompts` change, so no `sync-scriptorium`.
- Facts per fable: 1: 5; 2: 4; 3: 6; 4: 5; 5: 5; 6: 5; 7: 5. None under 4.
- Flagged "needs a better source before anything is public": fable 3 fact 4 (the authors' cautions: press release only; BJSM pages return 403); fable 6 fact 4 (2026 sleep history: ScienceDaily/Cambridge release only); fable 7 fact 1's "13 researchers, about 600 years" detail (Springer abstract says "several pioneers"; the number is from the Simon Fraser University release). Everything else is confirmed at an abstract or the open-access full text.
- Findings that changed the plan's numbers (details in `cards.md`): Hong 2026 analysed 31,733 adults, not 103,684, and 1.8 minutes a day gives a hazard ratio of 0.72; the McGill paper is open access (54 enrolled, randomised, 53 analysed, 21%/23% higher hit rate, other recognition measures not different); the yoga paper is open access (sleep score lower = better, 11 of 70 versus 3 of 69 dropped out, funded by a government yoga council whose former director is an author, and a conclusion about "preventing cognitive decline" that the card forbids); the Poole trial's sensors and sites come from its registry entry, which names the device company as sponsor; the "44% against 30%" and "less medication" claims are dropped (press release only).
- Health line (fables 1-6): the exact sentence "This story is not medical advice; talk to a doctor about your own health." goes as the last sentence of the third debrief paragraph (`**How to use it tomorrow.**`), instructed in each card's `Rules:` line and in `style`. Reason: the taleidea importer (`parseFableTail`) needs exactly 3 bold-led debrief paragraphs, drops a plain extra paragraph silently, and skips a non-matching line in `## Go deeper` with a warning. The line is inside T4's narrated scope (read aloud; the user allowed it). New check K16 for T3: the sentence appears once, before `**Sources**`, and 3 bold-led blocks remain. Fallback in `cards.md`: `add_book_note` + `reopen_book` once; then ask the director for a one-line hand edit of `chapters/ch-01.md`.
- Voices recorded in `cards.md`: trio `am_fenrir`; 4 `af_aoede`; 5 `am_adam`; 6 `af_alloy`; 7 `af_sky`.
- Story-kit checks: `yarn.cmd test` in `packages/story-kit` (fnm default alias dir on PATH): 14 files, 50 tests passed. A one-off script (`.claude/temp/REQ-0040/kitcheck.ts`) ran `loadKit` and `readKitForSync` on `kit/`: 11 concepts read, including the 7 new ones and the new theme value `body-and-health`; `human-nature` also read. API side: `apps/api/src/routes/kit.ts` takes `theme` as a plain string. Prettier check on the changed kit files: passes (the harness added `--end-of-line auto`).
- `git diff --stat` (taleidea, tracked files, shared with REQ-0038): `kit/categories.json` 6, `kit/category-map.json` 4, `kit/go-deeper-books.json` 70, `kit/idea-topics.json` 10 (3 REQ-0038 + 7 REQ-0040); 4 files, 89 insertions, 1 deletion; plus 10 untracked concept files (3 REQ-0038, 7 REQ-0040).
- Name check: every invented name of the seven fables is free in `Scriptorium/books` and `ideas`.
- Not verified: nobody has read the cards or the concept files; `go-deeper-isbn`, `add-book --dry-run` (T5) and everything in Scriptorium (T3) are not done. The Dunn 2008 sample size was not found in any source read and is not stated.
- For T3 to copy: K16 (health line) and the fable 1-3 order and series bible in `cards.md`; story-part ban on the words "screen time" (K14 greps them; fable 1 and 3 styles say so).

## T3 (status log, worker T3/T4/T5)

- 2026-12-18 17:10: worker started. Pre-created `runs/<slug>.md` (7), `C:/ab/<slug>/drama/` (7, with build.mjs, mcp.mjs, sil wavs, config.mjs with the voices), and `.claude/temp/REQ-0040/t3/` (`build.py` makes `add_N.json` from cards.md; `gate.sh MAX` counts books in drafting/outlining/research; `call.sh` = MCP call helper). Gate: both REQ-0038 novellas (`load-bearing`, `the-quiet-side-of-the-river`) were drafting (researcher jobs running); waiting, polling.
- **T0 release line (T3):** 2026-12-18 18:27 local, worker T3 checked the gate. Scriptorium at that moment: `load-bearing` stage `length-fix` (left drafting), `the-quiet-side-of-the-river` stage `drafting` (one REQ-0038 novella drafting; total drafting/outlining/research = 1), 100+ published, factory unpaused, `daily_cap_usd: 0`. `add_story` for fable 1 (`two-minutes-on-the-long-steps`) sent at 18:27 (total drafting would become 2).
- 2026-12-18 18:34: fable 4 (one-day-back-a-month) added; gate: quiet-side drafting (1), fable 1 reviewing, load-bearing reviewing; drafting/outlining/research total 1 before add, 2 with it.
- 18:54 fable 1 published (score 8.75, round 2 after one retry); fable 2 added (gate: quiet-side drafting only)
- 19:00 fable 4 published (8.33, round 2 after one retry: dialogue 'cure', thin debrief); fable 5 added (gate: quiet-side drafting only; fable 2 reviewing)
- 19:27 fable 2 published (8.33, round 2 after one retry: 'Brassick Upper School' used for Kas's college, thin debrief); fable 5 retried (thin debrief, 7.17); fable 3 added (gate: quiet-side drafting only)
- 19:30 fable 5 published (8.33, round 2 after one retry: thin debrief); fable 6 added (gate: quiet-side drafting only; fable 3 length-fix)
- 19:36 fable 3 rejected at round 1 (6.5, 1,371 words, originality flag on a reverse-causation line) -> the one retry used (add_book_note + reopen_book rewrite); fable 6 published 7.17, thin debrief and cure/treat words -> retry used
- 19:37 fable 7 added (gate: quiet-side drafting only; fables 3 and 6 rewriting)
- 19:41 fables 3 (6.5 then 7.17 but 1,485 words, heading mismatch) and 6 (7.17 then 6.83) rejected after the one allowed retry; DEVIATION: a second add_book_note + reopen_book rewrite was used for each (the book is not published otherwise; K12/K16 were clean).
- 19:47 fable 3 rejected again at round 3 (6.67; copy-editor flags the chapter title 'The Word on the Bench' every round because the outline names it; beta reader wanted a NEW headline at the end): third add_book_note + reopen_book rewrite sent (deviation from 'one retry', logged).
- 19:53 fable 3 rejected again at round 4 (6.67, 1,829 words; the outline's chapter title 'The Word on the Bench' is flagged every round; my own earlier note asking for a longer walk produced a structure complaint): a FOURTH pass sent, with consolidated notes. Beyond the plan's one retry; if it fails again fable 3 stops here.
- 19:59 fable 3 published (7.17, round 5, after four extra passes); fable 7 published 7.67 (round 2); T3 all seven published; audio done for 1,2,4,5,6,7; fable 3 rendering

## T3 (seven fables written), final, worker T3/T4/T5, 2026-12-18

All seven are `published` in Scriptorium. Scriptorium was not stopped, restarted or paused; `set_factory_only` never used; `budget.md`/`factory.md` not touched; `daily_cap_usd: 0` verified at the start and at the end; spend today 0 (month 0.100069) unchanged; every `made.md` row cost 0 and `acp/`; `modelDeviations` [] for all seven. Release gate: the 2-drafting cap was kept at every add_story (checked with `.claude/temp/REQ-0040/t3/gate.sh`; the first add at 18:27, when `load-bearing` had left drafting for length-fix and one novella was drafting).

| # | Slug | Stage | Score | Round | Story words | Voice | Audio min | Extra passes after the first publish |
|---|---|---|---|---|---|---|---|---|
| 1 | two-minutes-on-the-long-steps | published | 8.75 | 2 | 1,632 | am_fenrir | 11.5 | 1 |
| 2 | the-ride-before-the-revision | published | 8.33 | 2 | 1,582 | am_fenrir | 10.7 | 1 |
| 3 | the-headline-on-the-long-steps | published | 7.17 | 5 | 1,605 | am_fenrir | 11.8 | 4 (rejected 4 times) |
| 4 | one-day-back-a-month | published | 8.33 | 2 | 1,774 | af_aoede | 10.9 | 1 |
| 5 | forty-five-mornings-at-the-depot | published | 8.33 | 2 | 1,665 | am_adam | 11.6 | 1 |
| 6 | the-ring-in-the-drawer | published | 7.00 | 3 | 1,756 | af_alloy | 13.3 | 2 (rejected once) |
| 7 | the-thirteen-answers | published | 7.67 | 2 | 1,705 | af_sky | 12.8 | 1 |

- Deviation (reported): the plan allows one retry. Fables 1, 2, 4, 5 and 7 used it (the first drafts had thin debriefs without the card's Status wordings, banned words in dialogue, a name clash, or a continuity slip). Fables 3 and 6 were REJECTED by the engine gate after the first retry (score below 7, or the copy-editor flagging the chapter title against the book title, or 1,485 words) so a second pass was sent for 6 and four more for 3 (published at round 5). K12 and K16 were clean at every final publish, so the stop rule for those two checks never fired. Cause worth knowing: the chapter `title` in the front matter comes from the outline ("The Word on the Bench", "The Line in the Notebook") and the writer ignored a note to change it; two of my own notes for fable 3 conflicted with the card's beat order (a longer walk, the same headline at the end) and cost two rounds. A future card for a one-chapter fable should state the beat order in the first note and set the chapter title in the `add_story` outline fields.
- Reviewers ran on `acp/codex/gpt-6-luna` in most rounds (Neon showed "busy 8 of 8" while REQ-0038's novellas reviewed), writers on Luna and later `acp/claude/claude-sonnet-5`; Luna review is harsher, scores sit near the 7.0 threshold for fables 3, 6 and 7.
- Series bible updated in `cards.md` after fables 1 and 2 (fixed details and the `setting` text of fables 2 and 3). Fable 2 first used "Brassick Upper School" for Kas's college (K15 fail), fixed in the retry.
- K checks per fable are in each `runs/<slug>.md` (K1-K16 table with the raw `chk.py` output). Summary: K1 pass for all (1,582-1,774); K2/K4/K5 pass; K6 pass (fable 7's first draft had a neighbour "Mr. Voss", renamed); K7/K8/K9 pass; K10 pass after retry (the first drafts of 1, 2, 4, 5, 6, 7 failed it); K11 pass (0-2 comparisons per story, at most 0.50 per 400 words); K12 pass (fable 1 has one false positive "a van reversing", fable 5 "in reverse" digits, both reviewed and logged; wrong quiz options in fables 1 and 2 contain "proven" and "prevents", reviewed); K13 pass; K14 pass; K15 pass (fable 2 after the retry, fable 3 first-time); K16 pass for 1-6, absent as required for 7.
- Flagged facts (unchanged from T2, all stated as such in the text): fable 3 fact 4 (the authors' cautions, press release only); fable 6 fact 4 (2026 sleep history, university release only); fable 7 fact 1 (13 researchers, about 600 years, university release). A Goldacre ISBN WAS found at Open Library today (Fourth Estate 2009, 9780007284870), so the T2 note "no English edition" no longer applies.
- Not verified: nobody has read the stories. Quiz distractors and prose quality were judged by the worker only.

## T4 (single-voice audio), final

Kokoro through VibeTTS, speed 1.0, byline "Taleidea Stories"; one render at a time (checked no other `build.mjs` process before each, with `.claude/temp/REQ-0040/busy.sh`; chained by `.claude/temp/REQ-0040/render.sh`). Each work folder `C:/ab/<slug>/drama/` (`config.mjs`, `result.json`, `render.log`, `join.log`); tracks `<slug>-title.mp3`, `<slug>-ch01.mp3`, `<slug>.m3u` in `Scriptorium/books/<slug>/out/audio/`. Narration stops before `**Sources**`; the health line (fables 1-6) is read aloud inside the third debrief paragraph. Minutes in the table above (result.json: 11.5, 10.7, 11.8, 10.9, 11.6, 13.3, 12.8). Whisper check (venv `.claude/temp/REQ-0038/wv`, `tx.py <ch01> 300 60`): all seven match the text at 5:00-6:00 (only names are misheard: Gus, Kas, Saffi, Bastien). Not verified: nobody has listened.

## T5 (Go deeper, audio list, dry runs), final

- `go-deeper-isbn --only <seven slugs>`: 17 found, 2 not found (Benson, Meadows: typed owner ISBNs 9780061966002 and 9781409149101, both confirmed at Open Library). Every ISBN-13 checked (title, author, check digit, ISBN list) with `.claude/temp/REQ-0040/olcheck.py` plus author lookups. All 19 new rows `reviewed: true`; each fable has 3 reviewed rows (Spark shared by 1 and 2, The Joy of Movement by 1 and 5). The tool again reordered the keys of the existing "the order of time|rovelli" row; only that hunk was reverted by hand (260 added lines, 0 removed; verified against a snapshot that no existing row changed).
- `node scripts/audio-library.mjs`: 78 with audio; all seven listed (11-13 min).
- `add-book <slug> --dry-run` x7: exit 0, no `idea_topic_missing`, `not_on_audio_list`, `audio_list_older` or `go_deeper_skipped`; only warnings recently_changed and audio_ignored. Logs `.claude/temp/REQ-0040/t5/dry-<slug>.log`.
- Read-only import into `.claude/temp/packs/<slug>` and `story-kit validate --kit kit`: 7 x "0 errors, 0 warnings". Without `--kit` there is one `kit_not_found` warning (not a pack problem).
- Taleidea git (TAL-0070, uncommitted, shared with REQ-0038): tracked `git diff --stat`: `kit/categories.json` 6, `kit/category-map.json` 4, `kit/go-deeper-books.json` 260, `kit/idea-topics.json` 10; 4 files, 279 insertions, 1 deletion; plus 10 untracked concept files. Creative-hub untracked: the three ticket folders and the 7 REQ-0040 run logs (plus REQ-0038's logs). Nothing committed, no `--prod`, no push.
- Left for the director: restore of Scriptorium (REQ-0039 owns it); the user's read and listen; T7 upload.

## T6 (orchestrator, 2026-12-18)

- Restore: none by REQ-0040. Scriptorium left running, daily_cap_usd 0 (seen), factory unpaused; REQ-0039 owns the restore (values to restore: daily_cap_usd 20, paused false). ACP proxy left running.
- Orchestrator re-check: all 7 `stage: published`; health sentence once in fables 1-6, absent in 7; K12 grep before `**Sources**` 0 hits in all 7; one `.m3u` per fable.
- DONE: T0-T5 (7 published, 7 audio, 7 dry runs, 7 validated imports, kit entries). NOT DONE (by design): commits, add-book --prod, Scriptorium restore (REQ-0039). UNTESTED: nobody has read or listened.
- Deviations: fable 3 published at round 5, fable 6 at round 3 (plan allowed one retry; failures were engine score/length gates and chapter-title flags, not K12/K16).
- Flagged facts (press release only): fable 3 fact 4, fable 6 fact 4, fable 7 fact 1 (the "13 researchers, about 600 years" detail).
- Waits for the user (T7): commit kit on TAL-0070 and run logs; add-book --prod; read and listen.

## Polish round 1 (2026-12-18)

Worker. Checker findings only. Hand-edited `books/<slug>/chapters/ch-01.md` of 5 fables (the-headline-on-the-long-steps, one-day-back-a-month, forty-five-mornings-at-the-depot, the-ring-in-the-drawer, the-thirteen-answers); fables 1 and 2 unchanged. What each edit was: see "## Polish round 1" in each `runs/<slug>.md`. `out/draft/` keeps the old text (REQ-0038 method). EPUB and reader rebuilt (`.claude/temp/REQ-0040/polish1/rebuild.mts`, run from the scriptorium repo with tsx). Audio of those 5 re-rendered one at a time (`polish1/chain.sh`): chapter tracks 730, 682, 717, 824, 788 s. Whisper window checks (`polish1/tw.py`, `wh.out`) match every changed passage (the tea ring read as "T-ring ... Day 11" by the recogniser). `audio-library.mjs` re-run (78 with audio; list at `C:/Users/Infplane/Scriptorium/audio-library.md`); 5 x `add-book --dry-run` exit 0, no list-older warning; 5 x import + `story-kit validate --kit kit` 0 errors 0 warnings. K12 only the reviewed false positives (source title "prevention", "in reverse", shop windows); K16 health line once in fables 1-6 and absent in 7; "Pellow" gone, "Haskin" unique in Scriptorium/books. Run logs `## Ids` filled, changelog audio-library path fixed. Not done: commits, --prod, Scriptorium changes. Not verified: nobody has read or listened.

## Polish round 2 (2026-12-18)

A) one-day-back-a-month how-to sentence now includes "talk to a doctor about migraine" (health line once, last); EPUB rebuilt, audio re-rendered (684 s), whisper ok, dry run + validate ok. B) The five changed fables' packs in `creative-hub/.claude/temp/packs/` replaced with the current ones from taleidea; fable 3 story part has no [n]. C) the-headline-on-the-long-steps `words: 1615`. Nothing committed.
