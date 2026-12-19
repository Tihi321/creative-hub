# REQ-0038 handoff


## T1 (start services, health)

Before-state (2026-12-18, before any edit):
- hub.ps1 status: only vibetts up (port 7723); scriptorium, acp-proxy, strata and all others down.
- factory.md: `paused: false`, no `only:` line.
- budget.md: `daily_cap_usd: 20`, `monthly_cap_usd: 40`, `per_book_cap_usd: null`.
- jobs/queued: 0, jobs/running: 0.

Edits with Scriptorium down: factory.md `paused: true`; budget.md `daily_cap_usd: 0`.
Restore in T7: paused false (no only), daily_cap_usd 20.

Services (started by T1): acp-proxy up on 8787 (electron pid 38076); scriptorium up on 7341 (pid 32100, started with -Force); vibetts already up on 7723 (pid 34248). Strata not started.
Health (the MCP tools were not callable from the T1 worker; checked by direct MCP HTTP calls to 7341 and 7723, helper .claude/temp/REQ-0038/mcpcall.sh, usable by later workers):
- Proxy /v1/models lists claude/claude-opus-5, claude/claude-sonnet-5, antigravity/gemini-4-neon, antigravity/gemini-4-hydrogen, codex/gpt-6-luna (all present, enabled in Scriptorium list_models). Also present: gemini-4-carbon, claude-fable-5, gpt-5.6-luna. No substitution needed.
- factory_status: paused true, only null, running [], spend today 0, month 0.100069, dailyCap 0, monthlyCap 40, booksByStage published 95 / rejected 1, openStories 0, limitedModels [], quotaWarnings [], providers acp/deepseek/openrouter none down.
- blockedIdeas: the 5 soothers (the-dragon-who-counted-yawns, petra-and-the-mountains-echoing-door, the-dragon-who-knitted-clouds, petras-backwards-lullaby, the-dragon-who-traded-hiccups).
- config/formats.md: id: idea-fable (line 439) and id: novella (line 86) present.
- VibeTTS list_voices includes am_puck, bf_lily, am_echo, af_bella, am_eric, am_michael.
- Factory still paused (T3 unpauses).
Note: list_models also shows enabled non-ACP rows (deepseek, openrouter :free); daily_cap_usd 0 blocks paid ones.

## T2 (fables and kit)

Worker T2-fables, 2026-12-18. Frozen cards for A, B, C are in `cards.md` (heading "# REQ-0038 frozen cards"); the novellas D-F are in `cards-novellas.md` (another worker).

- Fact check: WebFetch/WebSearch were not available to this worker, so sources were read with curl and Python through the NCBI E-utilities API, Crossref, arXiv API, HBR page, Open Library and the Wikipedia API. Scripts in `.claude/temp/REQ-0038/` (pm.py, cr.py, pg.py, wp.py).
- A: 5 facts, all confirmed at PubMed abstracts; wording trimmed to the abstracts (Whinnery: "healthy volunteers, about 12 s, memorable dreams", no pilots/tunnel/floating; Ehrsson: no camera detail; Blanke: angular gyrus).
- B: 4 facts. Gourville confirmed at the HBR page (9x only; the 3x+3x split dropped); Rozenblit-Keil and Mueller confirmed; Kahneman WYSIATI Wikipedia-only (flagged). Dropped: Amabile 1983 (abstract not reachable), Rogers 2.5% / 13.5%. (Superseded 2026-12-19: B has 5 confirmed facts, Amabile 1983 kept via Berg 2020; see cards.md lines 22, 178 and 268.)
- C: 5 facts. Kunda, Mercier-Sperber, Kahan, Sharma confirmed; Shackel naming Wikipedia-only (paper confirmed at Crossref). The 27% and 98% sycophancy figures not used.
- Go deeper: no ISBNs written; Kahneman (9780374533557) and Gilovich (9780029117064) are existing reviewed rows to reuse; Open Library candidates for the rest are in `cards.md`. `go-deeper-books.json` untouched (T6).
- Taleidea (branch `TAL-0070_req-0038-books`, created from up-to-date origin/master, nothing committed): `kit/concepts/near-death-time.md`, `ask-the-thirsty.md`, `moving-the-goalposts.md`; three lines in `kit/idea-topics.json` (reviewed true: five-years-elsewhere ideas-science, the-potters-new-cup ideas-business, the-bridge-and-the-oracle ideas-thinking); category `alternate-history` ("What if: alternate history", child of `fiction`, sort 12) in `kit/categories.json`; override `"the-quiet-side-of-the-river": ["alternate-history", "literary"]` in `kit/category-map.json`.
- Category decision: option 2 done as data only. The Browse shelf, the genre list and the book page build their genres from the category tree the API serves (`genresOf`, `findNode`), so a new child of `fiction` appears by itself; there is no per-category code (only the optional one-line genre blurb in `apps/web/src/strings.ts`, which `from-the-news` does not have either). The importer checks override ids against `categories.json`. After the user commits and runs `sync-kit` the category exists on the server (T8).
- Verification: `yarn.cmd test` in `packages/story-kit` (fnm default alias dir on PATH): 14 files, 50 tests passed; `readKitForSync` and `loadKit` on `kit/` read the 3 new concepts, the new category and 15 reviewed idea topics; prettier check passes on the changed files.
- Not verified: `go-deeper-isbn` and `add-book --dry-run` (T6); nobody has read the cards.

## T2 (novellas)

Worker: T2 fact-check for novellas D, E, F only. Output: `cards-novellas.md` (this folder), to be merged into `cards.md` by the orchestrator. Did not touch plan.md, events.jsonl, cards.md or taleidea.

- Tooling: no WebFetch/WebSearch in this worker; sources were opened with curl and Python (PubMed, Crossref, OpenAlex, nato.int, European Parliament fact sheets, European Commission, MORH, WHO Europe, and the open-access manuscript of Centola 2018). science.org, consilium.europa.eu, unhcr.org, iea.org, imf.org and eur-lex gave no text; no search engine answered. Scratch files and the fetch helper are in `.claude/temp/REQ-0038/` (`tools/ft.py`, downloaded pages).
- D: 6 of 6 facts confirmed. Dropped: "600+ replications / 145 countries", ages 47.2 / 48.2, the US despair percentages 2.5 to 6.6 and 3.2 to 9.3 (the PLOS One paper reports different numbers: 3.0 to 6.6 and 5.6 to 9.3), ape age 31.9. No cause of the youth decline is stated as fact.
- E: 6 of 6 confirmed. Centola's 25% confirmed in the accepted manuscript (journal page blocked). Darley-Latane 85% / 31% NOT confirmable (paper text closed) and dropped; Nadler and Fisher is confirmed as a bibliographic record plus a secondary description only, and the year is 1986 (not 1982).
- F: report 06 turned out to be about Germany's economy, not Croatia or Serbia; 8 frozen general facts from institutional pages (NATO x3, Croatian Ministry of Defence, EU Parliament x3 fact sheets merged into 3 facts, EC forecast, WHO Europe). All Germany, Bloomberg, Serbia trade/NIS, Ukraine and real-force figures dropped. Serbia's "2007 neutrality resolution" is Wikipedia-only and not used.
- F refined: Mira Lovric (pharmacist, Tihovac, invented Croatian bank), sister Danica and brother-in-law Stevan Ilic (baker, Mirovo, invented Serbian bank), mother Ana (79) on the Serbian bank needing heart tablets, son Luka (17), husband Davor (reservist), ferryman Brano Baric; river Lijena invented; chapter 1 line "This story is set in an imagined timeline, not in the world as it is."
- N8 lists (patterns A, B, C) are in `cards-novellas.md`; they compile and flag sample real names and offices and none of the invented names.
- Afterword ("The research behind this story") text is frozen inside each `Research` section; it must go at the end after the last chapter and is not read aloud.

## T3 (three fables written)

Worker T3, 2026-12-18. All three fables are `published` in Scriptorium; factory left UNPAUSED (novellas follow); Scriptorium not stopped; budget `daily_cap_usd` still 0; spend today 0.00 (month 0.100069).
- Slugs equal the planned ones. Scripts and JSON in `.claude/temp/REQ-0038/t3/` (build.py, chk.py, call.sh, add_A/B/C.json, run1/ chapter copies).
- five-years-elsewhere: score 8.00, story 1783 words, 1 retry (K3/K10: causal "which is why", "healthy brains" for an epilepsy patient, missing Status wording).
- the-potters-new-cup: score 8.75, 1911 words, 1 retry (K11 1.04/400 words, K3 over-claim in Answer 3, Status wording missing).
- the-bridge-and-the-oracle: score 8.67, 1786 words, 1 retry (K3 wrong citation [1] for a [5] claim). K12 grep clean. Flag: the debrief names AI assistants twice (Answer 1 as well as "The idea"); the card allows one sentence. No second retry (rule).
- K1-K12 all pass otherwise; made.md all cost 0 and acp/; modelDeviations empty; no `fable back matter:` lines.
- Open from T2: B fact 4 (WYSIATI) and C fact 4 (Shackel naming) rest on Wikipedia: needs a better source before anything is public.
- Run logs: `runs/five-years-elsewhere.md`, `runs/the-potters-new-cup.md`, `runs/the-bridge-and-the-oracle.md`.
- Not verified: nobody has read the stories. Audio (T5), Go deeper rows (T6) not done.

## T5 (fables)

Worker T5-fables, 2026-12-18. Single-voice Kokoro audio through VibeTTS (7723), speed 1.0, byline "Taleidea Stories". One render at a time; each fable rendered in about 2-3 min.
- five-years-elsewhere: am_puck, 12.1 min, 2238 words, 185 wpm. the-potters-new-cup: bf_lily, 12.0 min, 2353 words, 196 wpm. the-bridge-and-the-oracle: am_echo, 11.4 min, 2103 words, 184 wpm. (The plan estimated 12-16 min.)
- Tracks per book: `<slug>-title.mp3`, `<slug>-ch01.mp3`, `<slug>.m3u` in `Scriptorium/books/<slug>/out/audio/`. Fables have one chapter, so the audio list has two tracks.
- Narration scope: title, story, "What just happened" with the debrief; stops before **Sources**. `clean()` plus a fix that removes the space left before punctuation after a `[n]` mark is removed.
- Method deviations: `narr-only.mjs` did not exist and was written (`.claude/temp/REQ-0038/narr-only.mjs <slug> '^\*\*Sources\*\*'`). `build.mjs` was copied from `build-single.mjs` with `config.mjs`, and two fable edits: the title track has only "<Title>, by Taleidea Stories." (no "Play the tracks in order"), and no closing "The end." Consecutive single-voice lines merge into one segment, as in the saltglass reference.
- Transcript check: `tx.py` needed numpy and faster-whisper, which no Python on the machine had; a venv was made at `.claude/temp/REQ-0038/wv` (faster-whisper, numpy; model small.en from the cached taleidea align-models). All three matched the text.
- Not verified: nobody has listened. Work folders `C:/ab/<slug>/drama/`.

## T6 (fables)

Worker T6-fables, 2026-12-18. Fables only; novellas and Scriptorium state untouched. Taleidea branch `TAL-0070_req-0038-books` (verified), nothing committed. Scratch in `.claude/temp/REQ-0038/t6/`.
- `go-deeper-isbn --dry-run`, then real run: 6 found, 1 not found (The Scout Mindset). The tool also reordered the keys of the existing "the order of time|rovelli" row; that hunk was reverted by hand, so only the 7 new rows differ (70 added lines, 0 removed). Each ISBN-13 checked against its Open Library edition JSON (title, author id, check digit). Galef typed as `source: owner` 9780735217553 (Portfolio 2021, OL32024679M, author Julia Galef). All 7 new rows `reviewed: true`; Kahneman 9780374533557 and Gilovich 9780029117064 reused. Each fable has 3 reviewed rows.
  - five-years-elsewhere: Hallucinations 9780307402189; Being You 9780571337729; The Spiritual Doorway in the Brain 9780525951889.
  - the-potters-new-cup: The Mom Test 9781492180746; The Knowledge Illusion 9780399184352 (T2 card guessed ...369; the found and checked one is ...352); Thinking, Fast and Slow (reused).
  - the-bridge-and-the-oracle: The Scout Mindset 9780735217553; The Enigma of Reason 9780241957851 (Penguin 2018); How We Know What Isn't So (reused).
- audio-library: `node scripts/audio-library.mjs` -> 71 with audio; the three fables listed (12, 12 and 11 min), matching result.json 12.1, 12.0 and 11.4.
- `add-book <slug> --dry-run` x3: exit 0, no idea_topic_missing, not_on_audio_list, audio_list_older or go_deeper_skipped; no local API needed. Warnings only recently_changed and audio_ignored (title mp3 and m3u). Summaries are in each run log under "## Dry run".
- Real read-only import into `.claude/temp/packs/<slug>` plus `story-kit validate`: all three OK, 0 errors, 0 warnings; each pack has the 3 Go deeper books.

### T6 source follow-up
- B fact 4 (WYSIATI): confirmed at an academic secondary source, not at the publisher: Chaiklin, J Nerv Ment Dis 200(9) 2012, DOI 10.1097/nmd.0b013e318266bcd3, a review of Kahneman's book that says WYSIATI is introduced as "What You See Is All There Is". Still no publisher or university page with the chapter text. Suggested: swap Source 4's Wikipedia URL for this DOI in a later edit.
- C fact 4 (Shackel 2005): the journal abstract (Crossref/OpenAlex, DOI 10.1111/j.1467-9973.2005.00370.x) says he "exhibit[s], name[s] and analyse[s]" five manoeuvres including "Motte Bailey Doctrines": the naming is confirmed. The description of the move is not in the abstract (Wikipedia only). Suggested: cite the DOI only, or trim the fact to the naming.
- Published book files and cards.md were not edited.
- Not verified: nobody has read or listened; `--prod` not run.

## User change 2026-12-18: F's shelf and framing (orchestrator)

- Shelf is now "Dystopian futures": taleidea kit on TAL-0070 (uncommitted) `kit/categories.json` id `dystopian-futures`, name "Dystopian futures", parent fiction, sort 12 (replaces `alternate-history`); `kit/category-map.json` override `"the-quiet-side-of-the-river": ["dystopian-futures", "literary"]`. No other kit file named the old id. `packages/story-kit` tests: 14 files, 50 tests passed after the change.
- F is an imagined NEAR FUTURE, not an alternate past. `cards.md` F brief updated: chapter 1 opens with "This story is set in an imagined near future. It is not a forecast."; no year is named; premise, setting, Research intro, afterword, Rules and the N8 mechanical check all say "imagined near future". Other F rules unchanged. plan.md section 4 (Change), T4 N8 and section 8 answer 5 record it.
- F was NOT yet in Scriptorium when this was changed (only D and E were, both drafting); the T4 worker was told to hold F until released.

## Director change 2026-12-18: T7 does not restore Scriptorium (orchestrator)

- REQ-0040 (seven fables) and then REQ-0039 (a series) use Scriptorium right after REQ-0038; the last of them restores it. So T7 does NOT pause or stop Scriptorium and does NOT restore the config: `daily_cap_usd: 0` stays, the factory stays unpaused.
- Values the LAST production must restore (T1 before-state): `C:/Users/Infplane/Scriptorium/config/budget.md` `daily_cap_usd: 20` (monthly_cap_usd 40 and per_book_cap_usd null unchanged); `C:/Users/Infplane/Scriptorium/config/factory.md` `paused: false`, no `only:` line; then Scriptorium may be stopped with `hub.ps1 stop scriptorium` (it was down before T1; the ACP proxy was also down before T1).
- From now on REQ-0040 also edits taleidea kit files on TAL-0070_req-0038-books; REQ-0038 workers re-read a kit file right before each edit and never revert lines they did not write.

## T4 (novellas; worker T4, interim state 2026-12-18 about 17:15)

Tools: `.claude/temp/REQ-0038/t4/` holds `mc.sh` (MCP call with parsed result), `st.sh` (status of the six books and factory), `w.sh <slug>` (wait_for_book, no stop on client task), `add_D.json`, `add_E.json`, `add_F.json` (the add_story arguments generated from cards.md by `build_json.py`; F was regenerated after the near-future change), `models.json`.
- D `the-bottom-of-the-curve`: PUBLISHED 2026-12-18 14:59Z, score 8.08, 30,017 words, 12 chapters, engine round 1, no deviations. Checks N1-N9 done: run log `runs/the-bottom-of-the-curve.md`. Audio voice af_bella.
- E `load-bearing`: add_story about 11:10; drafting (11 of 12 chapters, 29k words) at 17:15; waiting on writer-flagged research jobs (client web_search timeouts, not answered).
- F `the-quiet-side-of-the-river`: add_story about 14:55 with the near-future brief (cards.md as updated); drafting (4 of 12 chapters). Chapter 1 opens with "This story is set in an imagined near future. It is not a forecast."
- Spend today 0.00 at every poll; no blocked/limited models except one transient "Neon busy (8 of 8)".
- To resume: run `bash .claude/temp/REQ-0038/t4/st.sh` from that folder; `w.sh <slug>` to wait; then the N1-N9 checks as in D's run log; owner note + `reopen_book` if rejected.
- Afterword: Scriptorium has back matter only for the idea-fable format (src/engine/pipeline/fable.ts, from the line `## What just happened`); a novella has none. D's chapters have no afterword (the Research section's text was not copied by the writer). Approach to add it after publish without code change: append `\n## The research behind this story\n\n<afterword text from cards.md, without the heading line>` (with the Sources list) to the END of `books/<slug>/chapters/ch-12.md` (the file body, after the story), then rebuild the EPUB and reader with `BookStore.buildEpubFile` as done for the-clock-on-the-hill (`.claude/temp/HUB-45-fix/rebuild.mts`, tsx, engine not required). Heading T5 must strip with everything after it: `## The research behind this story`. NOT DONE: not applied, per the orchestrator's rule (no code change; report only).

## Fable back-matter fix

Worker, 2026-12-18. Per user decisions: (1) the-bridge-and-the-oracle names AI assistants in one sentence only (removed from quiz Answer 1; "The idea" keeps it); (2) Wikipedia sources replaced: B Source 4 -> Chaiklin review DOI 10.1097/nmd.0b013e318266bcd3, C Source 4 -> Shackel DOI only (Wikipedia link dropped; quiz Answer 2 rephrased so [4] covers the naming only). Both DOIs resolve (Crossref, doi.org 302) and support the wording (B: WYSIATI quote in the review; C: abstract names "Motte and Bailey Doctrines", description not in abstract).
- Hand-edited only `books/<slug>/chapters/ch-01.md`; EPUB and reader rebuilt with BookStore.buildEpubFile (`.claude/temp/REQ-0038/fix-bc/rebuild.mts`). `out/draft/` still has the old text. Backups in `.claude/temp/REQ-0038/fix-bc/`.
- Audio not re-rendered (changes are outside the read-aloud text). cards.md B/C Sources and Source-check rows updated.
- Dry-run x2 ok, import + validate OK (0 errors, 0 warnings). Nothing committed, no --prod. Details in the two run logs, "## Back matter fix 2026-12-18".

## T4 update 2026-12-18 about 20:30
- E `load-bearing` PUBLISHED 18:18Z, score 7.79, 28,635 words, 12 chapters; N1-N9 done (run log `runs/load-bearing.md`). D and E have NO audio yet (T5 not mine).
- F `the-quiet-side-of-the-river`: round 1 REJECTED 6.96 (continuity 5.67, mechanics 6, prose 6). 15 of 18 round-1 reviews came from acp/codex/gpt-6-luna because Antigravity (Neon and Hydrogen) hit its usage limit until 21:05 local; findings checked against the text and are real (medicine arithmetic ch 10 and 12, ch 3 vs 4 wording, ch 6 week/day count, dialysis days, repeated medicine accounting in ch 12). Owner note added (`.claude/temp/REQ-0038/t4/noteF.txt`) and `reopen_book rewrite` chapters 3,4,5,6,8,9,10,12 done about 20:30 (extra round 1 of 2 allowed). Deviation: did not first run `reopen_book review` because the cited contradictions are verifiable in the text; reviews of the rewrite should run on Neon after 21:05.
- 20:50 F round 2 published at exactly 7.0 (15 of 18 reviews again gpt-6-luna; Antigravity limit until 21:05). Contradictions in the medicine arithmetic and dates were still in the text (verified in the reviews), so a second owner note (`.claude/temp/REQ-0038/t4/noteF2.txt`, one pinned medicine ledger and timeline) and `reopen_book rewrite` [1,3,4,5,6,8,9,10,12] were done (engine round 3 = the second and last extra round). Not yet run: a `reopen_book review` once Neon is back.

## T4 final (2026-12-18 about 21:50)
- D `the-bottom-of-the-curve`: published 8.08, 30,017 words, 12 ch. E `load-bearing`: published 7.79, 28,635 words, 12 ch. F `the-quiet-side-of-the-river`: published 7.25 (engine round 3: rejected 6.96, then two owner-note rewrites; both extra rounds used), 32,146 words, 12 ch. Spend today 0.00, nothing blocked, factory idle (no running jobs), config untouched (daily_cap_usd 0, factory not paused by me).
- F N8 FAIL: chapter 1 lost its opening line "This story is set in an imagined near future. It is not a forecast." in the last rewrite (present in `chapters/history/ch-01-r0-humanized.md`). Fix: prepend it to `books/the-quiet-side-of-the-river/chapters/ch-01.md` body and rebuild the EPUB/reader (BookStore.buildEpubFile, as HUB-45 `rebuild.mts`). Also open in F: ch 6 dose arithmetic, ch 9 "your grandmother" slip, ch 4 vs ch 1 stock, ch 3 and ch 11 dates (see `runs/the-quiet-side-of-the-river.md`).
- Afterword for D, E, F: not in the books (the engine has back matter for idea-fable only: src/engine/pipeline/fable.ts). To add without code change: append `## The research behind this story` + the frozen text and Sources list from cards.md to the end of `chapters/ch-12.md`, rebuild EPUB/reader. T5 must stop narrating at the line `## The research behind this story`. Not applied.
- Audio (T5) not started for any of the three by this worker.

## Novella hand edits

Worker, 2026-12-18 (about 21:40). Orchestrator decision: minimal hand edits to the published chapter files instead of another LLM round.
- D, E, F: afterword appended to the end of `chapters/ch-12.md` (`## The research behind this story`, frozen text and Sources from cards.md). T5 must stop narrating at that heading. No code change; EPUB and `out/reader` rebuilt for all three (`.claude/temp/REQ-0038/fix-novellas/rebuild.mts`); backups of every chapter and EPUB in `.claude/temp/REQ-0038/fix-novellas/<slug>/`.
- F: chapter 1 opening line restored; ch 6 tablet arithmetic (21 halves), ch 9 "my grandmother", ch 4 stock wording agrees with ch 1, ch 3 dates, ch 11 timeline fixed with one-phrase edits (before/after in `runs/the-quiet-side-of-the-river.md`, "Hand edits 2026-12-18"). Story part: N8 patterns 0 hits, no 19xx/20xx year. Left open: ch 12 Rukavina "three months", ch 8 "thirtieth of November" weekday.
- Taleidea (TAL-0070, read-only): import-scriptorium + validate OK (0 errors, 0 warnings) for all three; afterword in the pack (c12); F categories dystopian-futures, literary. Pack words now D 30,381, E 28,983, F 32,486 (include the afterword). add-book not run (audio pending), no --prod, nothing committed. (superseded: see the 2026-12-19 polish section, F 32,489 words, 192.6 min)
- F second pass (2026-12-18): ch 12 Rukavina "three months, nine boxes" -> "second half of her three months"; ch 8 "thirtieth of November, eight days after" -> "sixth of December, a week after"; ch 12 "In November" (dog woman at the barrier) -> "In October". EPUB/reader rebuilt, F import + validate OK (0 errors, 0 warnings). Details in runs/the-quiet-side-of-the-river.md. Backups in .claude/temp/REQ-0038/fix-novellas/the-quiet-side-of-the-river/round2/.
- Orchestrator re-ran the full N8 patterns A, B, C on F's story part (ch 1-12, afterword cut) after the second pass: 0 hits each; ch 1 opens with the near-future line.

## T5 (D and E)

Worker T5-novellas, 2026-12-18. Single-voice Kokoro through VibeTTS (7723), speed 1.0, byline "Mara Kestrel", one render at a time (D, then E). Work folders `C:/ab/<slug>/drama/`; `build.mjs` = saltglass `build-single.mjs` unchanged except its config import (`./config.mjs`), so the title track keeps "Play the tracks in order." and the closing "The end.".
- the-bottom-of-the-curve: af_bella, 13 tracks (title + ch01-12), 162.9 min, 30,017 words, 184 wpm. load-bearing: am_eric, 13 tracks, 145.9 min, 28,637 words, 196 wpm.
- Narration scope: `narr-only.mjs <slug> '^## The research behind this story'` cuts each chapter at that heading. The afterword was already appended to ch-12.md of both books by the time of the check; re-running gave a ch-12 attributed JSON identical to the rendered one (segs.json has no "research behind", no markdown/URL leftovers; plan: UNATTRIBUTED and PROBLEMS empty).
- Transcript check (D ch06 at 300 s, E ch07 at 400 s): matches the chapter text.
- Outputs: `Scriptorium/books/<slug>/out/audio/<slug>-title.mp3`, `-chNN.mp3`, `<slug>.m3u`; `C:/ab/<slug>/drama/result.json`. "## Audio" added to both run logs. Nothing committed; add-book not run; the-quiet-side-of-the-river untouched.
- Not verified: nobody has listened.

## Closing for the night, 2026-12-18 (orchestrator)

- DONE: A-C published (8.00 / 8.75 / 8.67), audio 12.1 / 12.0 / 11.4 min, Go deeper reviewed, dry runs and validate pass; back-matter fixes for B and C applied. D 8.08 and E 7.79 published with afterwords, audio D 162.9 min (af_bella), E 145.9 min (am_eric), whisper OK. F 7.25 published with afterword, near-future opening line restored, 8 continuity hand edits, N8 full grep 0.
- F audio: render and join FINISHED before the stop (render.log "rendered 12", 13 tracks + `the-quiet-side-of-the-river.m3u` in `books/the-quiet-side-of-the-river/out/audio/`, result.json total 192.5 min, voice am_michael). NOT done: whisper check and the run-log "## Audio" section. Resume: `C:/projects/Personal/creative-hub/.claude/temp/REQ-0038/wv/Scripts/python.exe C:/projects/Personal/creative-hub/.claude/temp/mismatch/tx.py C:/Users/Infplane/Scriptorium/books/the-quiet-side-of-the-river/out/audio/the-quiet-side-of-the-river-ch06.mp3 300 60`, compare with ch-06.md, then write the Audio section (also check segs.json: first story line is the near-future line, no "research behind"). (superseded: see the 2026-12-19 polish section, F 32,489 words, 192.6 min)
- Factory PAUSED for the night by the director (config/factory.md `paused: true` and `set_factory_paused {paused:true}`; factory_status confirms). `daily_cap_usd` stays 0. Scriptorium, ACP proxy and VibeTTS processes left running.
- Left: F whisper + Audio section; T6 for D-F (no Go deeper for novellas; `node scripts/audio-library.mjs` in creative-hub; `yarn.cmd add-book <slug> --dry-run` and `story-kit import-scriptorium` + `validate` in taleidea on TAL-0070 with the fnm default alias dir on PATH; dry-run lines into the run logs); T7 handoff (DONE/NOT DONE/UNTESTED); then the director's checker.
- The final restore (`daily_cap_usd: 20`, `paused: false`, no `only:`) belongs to REQ-0039's T8, not to this ticket.
- Nothing committed in either repo. No child agent is running.

## T6 and T7 close (2026-12-19, resume worker)

- F audio check: ch06 track, 300-360 s (faster-whisper small.en) matches ch-06.md apart from ASR slips ("Daver" for Davor, "One past eight" for "Ten past eight"; the narrated text says "Ten past eight"). `segs.json`: first story line "This story is set in an imagined near future. It is not a forecast.", 0 hits for "research behind", last line "The end.". Audio section written in `runs/the-quiet-side-of-the-river.md`: am_michael, 13 tracks, 192.5 min, 32,147 words, 167 wpm. (superseded: see the 2026-12-19 polish section, F 32,489 words, 192.6 min)
- T6 for D, E, F (novellas, no Go deeper rows): `node scripts/audio-library.mjs` 81 with audio, D 162.9 / E 145.9 / F 192.5 min match result.json. `yarn.cmd add-book <slug> --dry-run` exit 0 for all three (no idea_topic_missing, not_on_audio_list, audio_list_older, go_deeper_skipped; warnings only recently_changed, audio_ignored). `import-scriptorium` + `validate` into taleidea `.claude/temp/packs/<slug>`: D 30,381 words sha256:a880d109..., E 28,983 words sha256:7bead034..., F 32,489 words sha256:014d9e76... (taleidea pack re-imported 2026-12-19 after the invented-town polish); all 0 errors, 0 warnings. Run logs each have "## Dry run". (superseded: see the 2026-12-19 polish section, F 32,489 words, 192.6 min)
- T7 does not touch Scriptorium config or services. Closing state to restore later (REQ-0039 T8): factory paused true, `daily_cap_usd: 0`; target `paused: false` (no `only:`), `daily_cap_usd: 20`. Scriptorium (7341) and the ACP proxy (8787) were down when this worker ran; VibeTTS up. Nothing committed or pushed in any repo; no `--prod`.

## Polish 2026-12-19 (A-001 invented towns, rounds 1-2)

- Decision A-001: book F names no real town in its story part. Round 1 (run log "Polish 2026-12-19: invented towns"): Osijek, Zagreb, Vinkovci -> Kalnograd or "the capital" in ch 1, 2, 4, 5, 6, 9, 12. Round 2 (run log "Polish 2026-12-19 round 2"): Sombor -> Lastovar (ch 3), Apatin -> Velmar (ch 3, 9, 10), Dalj -> Kestrovo (ch 5), "Croatian bank" -> "far bank" (ch 4).
- Exhaustive review of all capitalised mid-sentence words in ch 1-12: no other real place, firm, school, hospital, bank, river, region or person. The afterword (frozen) names countries and institutions as research.
- Audio re-rendered for ch 3, 4, 5, 9, 10 (round 2); total 192.6 min; segs.json 0 hits for the old names. Taleidea pack re-imported; validate with `--kit kit`: 0 errors, 0 warnings; add-book dry run valid. Backups in `.claude/temp/REQ-0038/fix-novellas/the-quiet-side-of-the-river/round3/` and `round4/`.
- Nothing committed; no --prod.

### Final list (books A-F)

| Book | Status | Result |
| --- | --- | --- |
| A five-years-elsewhere (fable) | DONE: written and published 8.00; audio 12.1 min (am_puck); Go deeper 3 reviewed rows; dry run exit 0; validate OK | UNTESTED: nobody read or listened; `--prod`/upload not run; B-fact/C-fact source swaps applied in the books and packs on 2026-12-18 (see "Fable back-matter fix") and in the kit cards on 2026-12-19 |
| B the-potters-new-cup (fable) | DONE: published 8.75; audio 12.0 min (bf_lily); Go deeper 3 rows; dry run exit 0; validate OK; back-matter fix applied | UNTESTED: as A |
| C the-bridge-and-the-oracle (fable) | DONE: published 8.67; audio 11.4 min (am_echo); Go deeper 3 rows; dry run exit 0; validate OK; back-matter fix applied | UNTESTED: as A |
| D the-bottom-of-the-curve (novella) | DONE: published 8.08 with afterword; audio 162.9 min (af_bella), whisper OK; dry run exit 0; validate OK | UNTESTED: not listened to or read through |
| E load-bearing (novella) | DONE: published 7.79 with afterword; audio 145.9 min (am_eric), whisper OK; dry run exit 0; validate OK | UNTESTED: as D |
| F the-quiet-side-of-the-river (novella) | DONE: published 7.25 with afterword, near-future opening line, hand edits, real towns replaced by invented ones (Kalnograd, Lastovar, Velmar, Kestrovo; A-001); audio 192.6 min (am_michael), ch 1, 2, 3, 4, 5, 6, 9, 10, 12 re-rendered; validate with kit 0 errors 0 warnings; dry run valid | UNTESTED: as D (nobody has read or listened; whisper not re-run on the new names) |

- NOT DONE: `add-book` for real, `--prod`, commits and pushes (not asked); the Scriptorium restore (REQ-0039). The source swaps for B fact 4 (Chaiklin DOI) and C fact 4 (Shackel DOI, naming only) are DONE: applied in the books and packs on 2026-12-18 ("Fable back-matter fix") and in the kit cards on 2026-12-19.
- Scores of D, E and F (8.08, 7.79, 7.25) sit under the 8 bar for E and F; the user decides whether they are acceptable.
