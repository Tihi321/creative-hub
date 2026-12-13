# Audiobooks, English, 2026-11

Goal: English audiobooks, Kokoro voices through VibeTTS (port 7723), $0, for published prose books in `C:/Users/Infplane/Scriptorium/books/`. Updated after every book. Generated from `.claude/temp/audiobooks/results.json` (work folder: scripts prep.mjs, assemble.mjs, mklog.mjs).

## Decisions

- Output folder: `books/<slug>/out/audio/` (`<slug>-chNN.mp3` plus `<slug>.m3u`). Why: Scriptorium's rebuild never clears `out/` as a whole. Code check in scriptorium/src: books.ts writes only article.html/md, cover.png/html, `<slug>.epub`, `-gamebook.epub/pdf`; `writeReaderDir` removes only `out/reader` and `out/draft`; pipeline.ts removes only `out/cover.png`. No code lists or empties `out/`.
- Text: chapters `ch-NN.md` in order; front matter, markdown marks, HTML comments, [n] citation marks, SCENE/ON SCREEN lines (picture books) removed. Read: "<Title>. By <byline>." (byline from book.md, else the author name the book shows), then "Chapter N. Title." (Blink N for blinks) per chapter, then text. Single-chapter books (picture books, bedtime story, article) get no chapter heading.
- Pauses: 1.5 s silence (ffmpeg anullsrc) after the book title, after each chapter heading and at the end of each chapter. Paragraphs: the engine itself leaves about 0.6-0.9 s between paragraphs and about 0.4 s between sentences (measured with silencedetect), so no extra paragraph silence was added.
- Speed: 1.0 for stories; 0.9 for kids' books, blinks and the article. Output MP3 re-encoded 44.1 kHz mono 64 kbps.
- Duration check: expected = words / (185 wpm x speed); flag outside 60-160% of expected (body audio only).
- I cannot listen. Only file existence, ffprobe durations and the duration ratio were checked.
- Voice never uses bf_emma, af_heart or bm_george.

## Book list

| slug | format | words (chapters) | status |
|---|---|---|---|
| circuit-breaker | novella | 35303 (10) | DONE |
| circuit-breaker-2 | visual-novel | 22957 (10) | SKIPPED: format visual-novel is an adaptation script |
| echoes-in-the-deep | novella | 36335 (10) | DONE |
| echoes-in-the-deep-2 | visual-novel | 25043 (10) | SKIPPED: format visual-novel is an adaptation script |
| fifty-minutes-of-common-sense | linked-collection | 45379 (15) | DONE |
| france-s-atomic-clock-on-air-the-als162-signal-t | article | 1243 (1) | DONE |
| rust-and-ruin | novella | 33345 (11) | DONE |
| the-automaton-who-confessed | novella | 32392 (15) | DONE |
| the-bell-and-the-bicycle | kids-picture-book | 588 (1) | DONE |
| the-clock-on-the-hill | idea-fable | 2315 (1) | SKIPPED: sources being replaced (director) |
| the-clockless-god | novella | 50770 (18) | DONE |
| the-clockless-god-2 | choice-visual-novel | 25778 (16) | SKIPPED: not prose (see Notes) |
| the-clockless-god-3 | visual-novel | 20739 (9) | SKIPPED: format visual-novel is an adaptation script |
| the-clockwork-compass | novella | 47453 (13) | DONE |
| the-cold-furnace | novella | 29241 (19) | DONE |
| the-echo-between-stars | choice-visual-novel | 21583 (12) | SKIPPED: not prose (see Notes) |
| the-egg-that-wasnt | kids-choice-visual-story | 4359 (10) | SKIPPED: not prose (see Notes) |
| the-glass-horizon | choice-visual-novel | 23909 (9) | SKIPPED: not prose (see Notes) |
| the-gravity-garden | choice-visual-novel | 22555 (11) | SKIPPED: not prose (see Notes) |
| the-hour-that-happens-twice | novella | 51403 (18) | DONE |
| the-iron-root | novella | 52570 (14) | DONE |
| the-light-at-worlds-end | novella | 32417 (11) | DONE |
| the-lighthouse-that-kept-lists | short-story | 5782 (4) | DONE |
| the-lighthouse-that-kept-lists-2 | short-film | 1031 (2) | SKIPPED: format short-film is an adaptation script |
| the-lighthouse-that-kept-lists-vn | visual-novel | 13691 (6) | SKIPPED: format visual-novel is an adaptation script |
| the-local-patch | short-story | 7721 (5) | DONE |
| the-local-patch-2 | visual-novel | 11335 (5) | SKIPPED: format visual-novel is an adaptation script |
| the-local-patch-3 | short-film | 1052 (2) | SKIPPED: format short-film is an adaptation script |
| the-one-way-street-why-time-only-runs | science-blink | 3558 (9) | DONE |
| the-perfect-alibi | novella | 31380 (20) | DONE |
| the-plain-title-page | idea-fable | 2176 (1) | SKIPPED: sources being replaced (director) |
| the-poisoned-well-of-harrowdale | novella | 35252 (18) | DONE |
| the-rooster | novella | 26396 (14) | DONE |
| the-salt-line | novella | 34454 (11) | DONE |
| the-salt-line-2 | visual-novel | 23018 (9) | SKIPPED: format visual-novel is an adaptation script |
| the-saltwater-spy | novella | 41573 (10) | DONE |
| the-sand-courier | novella | 34999 (11) | DONE |
| the-second-window | idea-fable | 2277 (1) | SKIPPED: sources being replaced (director) |
| the-silence-above-the-snowline | novella | 34527 (10) | DONE |
| the-silent-signal | novella | 25435 (10) | DONE |
| the-silent-signal-2 | visual-novel | 21284 (10) | SKIPPED: format visual-novel is an adaptation script |
| the-silent-summit | novella | 32068 (10) | DONE |
| the-silent-summit-2 | visual-novel | 21048 (8) | SKIPPED: format visual-novel is an adaptation script |
| the-snail-and-the-salad | kids-picture-book | 618 (1) | DONE |
| the-soother-in-the-mountains | kids-choice-visual-story | 5753 (10) | SKIPPED: not prose (see Notes) |
| the-soother-stone | kids-choice-visual-story | 5122 (7) | SKIPPED: not prose (see Notes) |
| the-soother-that-fell-into-dragon-land | kids-choice-visual-story | 5793 (7) | SKIPPED: not prose (see Notes) |
| the-soothers-long-way-home | kids-choice-visual-story | 5522 (8) | SKIPPED: not prose (see Notes) |
| the-storm-chaser-s-secret | novella | 33305 (10) | DONE |
| the-tide-table | short-story | 7622 (5) | DONE |
| the-trap-room-at-the-lanterna | mystery-puzzle-visual-novel | 6236 (4) | SKIPPED: not prose (see Notes) |
| the-umbrella-conductor | bedtime-story | 1755 (1) | DONE |
| the-winter-garden-clock | mystery-puzzle-visual-novel | 6294 (4) | SKIPPED: not prose (see Notes) |
| what-fate-decides-luck-will-and-the-life | idea-blink | 3738 (8) | DONE |
| where-the-soother-went | kids-choice-visual-story | 3355 (9) | SKIPPED: not prose (see Notes) |
| windward-drift | novella | 35771 (10) | DONE |

## Voice map

| slug | voice | speed |
|---|---|---|
| the-bell-and-the-bicycle | af_sky | 0.9 |
| the-snail-and-the-salad | am_puck | 0.9 |
| the-umbrella-conductor | bf_lily | 0.9 |
| the-one-way-street-why-time-only-runs | af_alloy | 0.9 |
| what-fate-decides-luck-will-and-the-life | bm_daniel | 0.9 |
| france-s-atomic-clock-on-air-the-als162-signal-t | af_jessica | 0.9 |
| the-lighthouse-that-kept-lists | bf_alice | 1 |
| the-local-patch | am_liam | 1 |
| the-tide-table | bf_isabella | 1 |
| fifty-minutes-of-common-sense | bm_lewis | 1 |
| the-rooster | bf_isabella | 1 |
| circuit-breaker | af_nova | 1 |
| echoes-in-the-deep | am_fenrir | 1 |
| rust-and-ruin | af_river | 1 |
| the-automaton-who-confessed | bm_daniel | 1 |
| the-clockless-god | bm_fable | 1 |
| the-hour-that-happens-twice | bm_fable | 1 |
| the-clockwork-compass | af_aoede | 1 |
| the-cold-furnace | am_adam | 1 |
| the-iron-root | af_bella | 1 |
| the-light-at-worlds-end | am_michael | 1 |
| the-perfect-alibi | am_echo | 1 |
| the-poisoned-well-of-harrowdale | am_eric | 1 |
| the-salt-line | af_nicole | 1 |
| the-saltwater-spy | af_kore | 1 |
| the-sand-courier | af_sky | 1 |
| the-silence-above-the-snowline | am_onyx | 1 |
| the-silent-signal | am_adam | 1 |
| the-silent-summit | af_nicole | 1 |
| the-storm-chaser-s-secret | af_jessica | 1 |
| windward-drift | am_puck | 1 |

Shared voices: the-clockless-god and the-hour-that-happens-twice share bm_fable (same detective, Dec Hartley). Other voice repeats are deliberate (31 books, 24 voices left after the three pilots). The six soother books are skipped (see Notes), so their single voice was not needed (reserved: bf_lily is used by the umbrella bedtime story).

## Results

| slug | format | voice | speed | chapters | duration | size | path | problems |
|---|---|---|---|---|---|---|---|---|
| the-bell-and-the-bicycle | kids-picture-book | af_sky | 0.9 | 1/1 | 1.8 min | 0.8 MB | books/the-bell-and-the-bicycle/out/audio/ | none |
| the-snail-and-the-salad | kids-picture-book | am_puck | 0.9 | 1/1 | 1.5 min | 0.7 MB | books/the-snail-and-the-salad/out/audio/ | none |
| the-umbrella-conductor | bedtime-story | bf_lily | 0.9 | 1/1 | 10.4 min | 4.7 MB | books/the-umbrella-conductor/out/audio/ | none |
| the-one-way-street-why-time-only-runs | science-blink | af_alloy | 0.9 | 9/9 | 23.5 min | 10.8 MB | books/the-one-way-street-why-time-only-runs/out/audio/ | none |
| what-fate-decides-luck-will-and-the-life | idea-blink | bm_daniel | 0.9 | 8/8 | 22.5 min | 10.3 MB | books/what-fate-decides-luck-will-and-the-life/out/audio/ | none |
| france-s-atomic-clock-on-air-the-als162-signal-t | article | af_jessica | 0.9 | 1/1 | 8.2 min | 3.8 MB | books/france-s-atomic-clock-on-air-the-als162-signal-t/out/audio/ | none |
| the-lighthouse-that-kept-lists | short-story | bf_alice | 1 | 4/4 | 34.6 min | 15.8 MB | books/the-lighthouse-that-kept-lists/out/audio/ | none |
| the-local-patch | short-story | am_liam | 1 | 5/5 | 40.3 min | 18.5 MB | books/the-local-patch/out/audio/ | none |
| the-tide-table | short-story | bf_isabella | 1 | 5/5 | 38 min | 17.4 MB | books/the-tide-table/out/audio/ | none |
| fifty-minutes-of-common-sense | linked-collection | bm_lewis | 1 | 15/15 | 259.8 min | 118.9 MB | books/fifty-minutes-of-common-sense/out/audio/ | none |
| the-rooster | novella | bf_isabella | 1 | 14/14 | 133.6 min | 61.2 MB | books/the-rooster/out/audio/ | none |
| circuit-breaker | novella | af_nova | 1 | 10/10 | 176.6 min | 80.8 MB | books/circuit-breaker/out/audio/ | none |
| echoes-in-the-deep | novella | am_fenrir | 1 | 10/10 | 187.1 min | 85.7 MB | books/echoes-in-the-deep/out/audio/ | none |
| rust-and-ruin | novella | af_river | 1 | 11/11 | 150 min | 68.7 MB | books/rust-and-ruin/out/audio/ | none |
| the-automaton-who-confessed | novella | bm_daniel | 1 | 15/15 | 164.1 min | 75.1 MB | books/the-automaton-who-confessed/out/audio/ | none |
| the-clockless-god | novella | bm_fable | 1 | 18/18 | 283.9 min | 130 MB | books/the-clockless-god/out/audio/ | none |
| the-hour-that-happens-twice | novella | bm_fable | 1 | 18/18 | 294.9 min | 135 MB | books/the-hour-that-happens-twice/out/audio/ | none |
| the-clockwork-compass | novella | af_aoede | 1 | 13/13 | 217.5 min | 99.6 MB | books/the-clockwork-compass/out/audio/ | none |
| the-cold-furnace | novella | am_adam | 1 | 19/19 | 151.8 min | 69.5 MB | books/the-cold-furnace/out/audio/ | none |
| the-iron-root | novella | af_bella | 1 | 14/14 | 262.2 min | 120 MB | books/the-iron-root/out/audio/ | none |
| the-light-at-worlds-end | novella | am_michael | 1 | 11/11 | 176.4 min | 80.8 MB | books/the-light-at-worlds-end/out/audio/ | ch02, ch04, ch10, ch11 re-rendered after the cancelled export; ch10 had a stale .part file |
| the-perfect-alibi | novella | am_echo | 1 | 20/20 | 168.3 min | 77.1 MB | books/the-perfect-alibi/out/audio/ | none |
| the-poisoned-well-of-harrowdale | novella | am_eric | 1 | 18/18 | 171.7 min | 78.6 MB | books/the-poisoned-well-of-harrowdale/out/audio/ | none |
| the-salt-line | novella | af_nicole | 1 | 11/11 | 257.5 min | 117.9 MB | books/the-salt-line/out/audio/ | af_nicole reads slowly (about 126 wpm, ratio 1.4-1.5 of the 185 wpm norm), under the 1.6 flag |
| the-saltwater-spy | novella | af_kore | 1 | 10/10 | 211.3 min | 96.7 MB | books/the-saltwater-spy/out/audio/ | none |
| the-sand-courier | novella | af_sky | 1 | 11/11 | 170.2 min | 77.9 MB | books/the-sand-courier/out/audio/ | voice map had af_sarah, which is reserved for Orvane, Again; used af_sky instead |
| the-silence-above-the-snowline | novella | am_onyx | 1 | 10/10 | 182.2 min | 83.4 MB | books/the-silence-above-the-snowline/out/audio/ | none |
| the-silent-signal | novella | am_adam | 1 | 10/10 | 124.6 min | 57.1 MB | books/the-silent-signal/out/audio/ | none |
| the-silent-summit | novella | af_nicole | 1 | 10/10 | 239.9 min | 109.8 MB | books/the-silent-summit/out/audio/ | af_nicole reads slowly (about 126-135 wpm), under the 1.6 flag |
| the-storm-chaser-s-secret | novella | af_jessica | 1 | 10/10 | 155.9 min | 71.4 MB | books/the-storm-chaser-s-secret/out/audio/ | none |
| windward-drift | novella | am_puck | 1 | 10/10 | 171 min | 78.3 MB | books/windward-drift/out/audio/ | none |

Totals so far: 31 books, 323 chapter files, 74.86 h, 2056 MB.

## Notes

- Skipped: the 13 script-format books. choice-visual-novel (the-clockless-god-2, the-echo-between-stars, the-glass-horizon, the-gravity-garden), kids-choice-visual-story (the six soother books) and mystery-puzzle-visual-novel (the-trap-room-at-the-lanterna, the-winter-garden-clock). I read ch-02 of the-glass-horizon, the-trap-room-at-the-lanterna and the-soother-stone. All three are screenplays: every chapter is made of SCENE:, AMBIENCE:, ON SCREEN:, SFX:, CG:, INSERT: lines and speaker-labelled dialogue (ILA: ..., Narration: ...). They are not readable prose, and I found no 'turn to chapter' choice lines in the chapters I read. Reading them aloud would read the labels, or, with labels stripped, give unattributed dialogue. Director decision needed: either skip, or write a narrated prose version first.
- Picture books (the-bell-and-the-bicycle, the-snail-and-the-salad) are scripted too, but after dropping the SCENE and ON SCREEN lines what is left is clean narration, so they were done.
- Title line: the byline read is the book's own byline (book.md), else the hub default pen name Mara Kestrel; a writer agent name is never read (coordinator correction). Books first rendered with an agent name and fixed afterwards (title segment re-rendered, book rebuilt from the same segments): the-bell-and-the-bicycle, the-snail-and-the-salad, the-umbrella-conductor, the-one-way-street-why-time-only-runs, what-fate-decides-luck-will-and-the-life, france-s-atomic-clock-on-air-the-als162-signal-t, the-lighthouse-that-kept-lists, the-local-patch, the-tide-table, fifty-minutes-of-common-sense.
- HUB-47 pilots re-narrated (coordinator request): the-second-window (bf_emma, 587 s), the-plain-title-page (af_heart, 601 s), the-clock-on-the-hill (bm_george, 718 s). One MP3 each in books/<slug>/out/audio/<slug>.mp3 plus a one-line .m3u; title 1.5 s pause, 2 s pause before the debrief, debrief at 0.87. Details in runs/<slug>.md. join.sh in .claude/temp/HUB-47-pilots had a path bug (list entries wav/... resolved relative to wav/); I ran a corrected copy join2.sh, join.sh itself is unchanged. Not verified: nobody has listened.
- orvane-again (coordinator request): one MP3 books/orvane-again/out/audio/orvane-again.mp3 (+ .m3u), 855 s, voice af_sarah (Marit and Teodor series voice; first take in am_santa was replaced at the coordinator's request), story 1.0, debrief 0.87, 1.5 s / 2 s pauses. Story 173 wpm, debrief 135 wpm. Section in runs/orvane-again.md. Not verified: nobody has listened.
- Skipped, same reason as the other soother books (screenplay: SCENE/AMBIENCE/ON SCREEN/SFX lines and speaker-labelled dialogue like PETRA (happy): ...): the-dragon-song-soother, dragons-dont-do-bedtime, the-soothed-mountain, the-littlest-dragons-lullaby (kids-visual-story; I read ch-02 of the-dragon-song-soother) and embers-borrowed-moon (kids-choice-visual-story, same script format).
- RESUME (for another session): work folder C:/projects/Personal/creative-hub/.claude/temp/audiobooks (junction C:/ab). Per book: node prep.mjs <slug...> writes <slug>/chNN-body.txt + plan.json and prints the batch items for title and chapter headings (inline text, mcp__vibetts__synthesize_batch, outputs C:/ab/<slug>/title.mp3 and chNN-head.mp3); then one mcp__vibetts__synthesize_to_file per chapter (path C:/ab/<slug>/chNN-body.txt, output C:/ab/<slug>/chNN-body.mp3, voice and speed from the voice map, overwrite true). The call times out on the tool side after about a minute while the export continues: wait with wf.sh <file> (use timeout 170000; repeat the wf call for chapters over 4000 words) before the next call, because a second call while one runs answers Another export is running. Finally node assemble.mjs <slug> then node record.mjs <that json>, then node mklog.mjs. Books not in the Results table are not done. The Bash tool backgrounds any command running more than 180 s.
- the-iron-tide-2 (exception to the no-screenplay rule, user's explicit request via coordinator): multi-voice audio drama, one MP3 per chapter in books/the-iron-tide-2/out/audio/ (the-iron-tide-2-chNN.mp3 = track NN, the-iron-tide-2-title.mp3, the-iron-tide-2.m3u), 16 files, 125 min in all. Cast to voice: narrator bm_lewis, Mara af_nova, Idris am_onyx, Sable af_river, Director Okonkwo bf_isabella, Renn am_fenrir, Pell af_sky (youngest-sounding available), Arike (minor, 2 lines in ch11) af_bella. Dropped: frontmatter, AMBIENCE, ON SCREEN, SFX, CG, INSERT, END CG, --- rules. SCENE lines read by the narrator as place and hour ("Lower Inspection Catwalk. Hour eleven."; ch09 has one "Twenty minutes."). Dialogue labels and parentheticals dropped. Choices read at the end of ch1-7 from outline.md (yaml choices block, not a "- Choices:" line): "If you choose to <text>, play track N. If you choose to <text>, play track M." Ch8-15 end with "The end." Pauses: 0.4 s between segments, 1.5 s around SCENE changes and before the choice or end line; speed 1.0; consecutive narrator paragraphs rendered as one segment. Lines rendered by calling VibeTTS's MCP endpoint (synthesize_batch) from a script, one batch at a time; work files in .claude/temp/audiobooks/iron/. Unattributed lines: none. Not verified: nobody has listened; the 12-year-old Pell is only a lighter adult-sounding voice. Per-chapter minutes: title 0.2, ch1 9, ch2 9.1, ch3 9.2, ch4 8.9, ch5 6.7, ch6 8.8, ch7 7.9, ch8 8.6, ch9 8.9, ch10 8.9, ch11 7.6, ch12 7.7, ch13 8.2, ch14 8, ch15 7.6.

## Soother kids' choice books as audio dramas (2026-11-27)

Same method as the-iron-tide-2: a script parses each chapter into segments, VibeTTS synthesize_batch (MCP, one batch at a time) renders them, ffmpeg joins them (64 kbps mono MP3). Work folders: `C:/ab/<slug>/drama/` (build.mjs, config.mjs, mcp.mjs, segs.json, render.log, result.json); iron folder untouched. Dropped: frontmatter, AMBIENCE, ON SCREEN, SFX, INSERT, CG, END CG, `---`, and the in-chapter CHOICES: block (tallows ch04). SCENE read by the narrator as place, then time; dialogue labels and tones dropped. Choices read from the outline.md yaml `choices:` blocks: "If you choose to <text>, play track N." (every option in one line); chapters without choices end with "The end." Track = chapter number; title track "<Title>, by Mara Kestrel. When a chapter ends with a choice, play the track it names." Pauses 0.4 s between segments, 1.5 s around SCENE lines and before the choice or end line. Narrator speed 0.95, cast 1.0. Unattributed lines: none in all three books. Not verified: nobody has listened.

### tallows-teething-troubles (8 chapters, 27.6 min)
Voices: narrator bf_isabella (0.95), Tallow af_sky, Pip am_puck, Grandmother Cinder bf_alice, Bolt am_liam, Fennel af_aoede, Mim af_jessica, Petra bf_lily. Durations (s): title 6, ch1 213, ch2 211, ch3 207, ch4 218, ch5 203, ch6 179, ch7 212, ch8 205. Choices checked against the files: ch1 -> 2/3, ch2 -> 4/5, ch3 -> 5/6, ch4 -> 5/6 (matches the CHOICES block in the chapter), ch5 -> 7/8; ch6-8 end. Problems: ch06-08 SCENE lines have no time part ("The Ridge Top at Bedtime"), read whole as place and time. Petra (the book's 10-year-old) has only 9 lines.

### the-cushion-cave (9 chapters, 29.3 min)
Voices: narrator bm_lewis (0.95), Vesper af_sky, Bramble am_fenrir, Clink am_liam, Tiny Ash (hatchling) bf_lily, Grandmother Quill bf_isabella. Durations (s): title 6, ch1 201, ch2 183, ch3 217, ch4 178, ch5 225, ch6 167, ch7 196, ch8 219, ch9 167. Choices checked: ch1 -> 2/3, ch2 -> 4/5/6, ch3 -> 4/5/6, ch4 -> 7/9, ch5 -> 8/9, ch6 -> 8/7; ch7-9 end. Problems: none.

### the-soother-bazaar (10 chapters, 29.3 min)
Voices: narrator bm_lewis (0.95), Petra af_sky, Bim (baby) bf_lily, Marn (goat, "Meh") am_fenrir, Tully bm_daniel. Durations (s): title 7, ch1 167, ch2 159, ch3 181, ch4 192, ch5 171, ch6 189, ch7 167, ch8 165, ch9 166, ch10 195. Choices checked: ch1 -> 2/3, ch2 -> 4, ch3 -> 4, ch4 -> 5/6, ch5 -> 7/8, ch6 -> 8/7, ch7 -> 8, ch8 -> 9/10; ch9-10 end. Problems: none. Bim's lines are babble ("Ba-ba-ba!", "WAAAAH!") read by a light female voice.

## Five more audio dramas (2026-11-28)

Same pipeline and rules as the three soother books above (work folders `C:/ab/<slug>/drama/`). Changes: three books are kids-visual-story with no choices in outline.md (the-cloud-herders-ladder, the-dragon-who-collects-goodnights, the-last-lullaby-of-dragon-land): their title track says "Play the tracks in order." instead of the choice sentence, chapters have no tail, and only the last chapter ends with "The end." Narrator bm_lewis at 0.95 in all five; cast at 1.0. Recurring characters keep one voice: Petra af_sky in all four books where she is a speaker (matches the-soother-bazaar; the-tallows-teething-troubles Petra, 9 lines, is bf_lily), Grandmother/Nan Opal bf_alice, Quill / Grandmother Quill bf_isabella (as in the-cushion-cave), Bramble am_fenrir (as in the-cushion-cave), cloud-sheep (Toot, Moss) am_puck. Unattributed lines: none. Not verified: nobody has listened.

- mossbells-spare-wing (choice, 10 ch, 25.6 min): Mossbell bf_lily, Juniper af_kore, Grandmother Quill bf_isabella, Toot am_puck. Seconds: title 7, ch1 178, ch2 151, ch3 163, ch4 152, ch5 141, ch6 140, ch7 167, ch8 138, ch9 155, ch10 141. Choices: 1 -> 2/3, 2 -> 4/5, 3 -> 6/5, 4,5,6 -> 7, 7 -> 8/9/10; 8-10 end.
- the-cloud-herders-ladder (no choices, 6 ch, 21.5 min): Petra af_sky, Fen am_puck, Grumble am_fenrir, Nan Opal bf_alice. Seconds: title 5, 218, 206, 197, 204, 227, 231.
- the-dragon-who-collects-goodnights (no choices, 6 ch, 19.0 min): Petra af_sky, Quill bf_isabella, Bramble am_fenrir, Moss am_puck. Seconds: title 5, 174, 206, 198, 178, 190, 191.
- the-last-lullaby-of-dragon-land (no choices, 5 ch, 19.8 min): Petra af_sky, Quillo am_liam, Grandmother Opal bf_alice, The Tumblers (group) bf_lily. Seconds: title 6, 203, 239, 274, 230, 238.
- upside-down-petra (choice, 8 ch, 26.4 min): Petra af_sky, Pebble am_puck, Granny Mossback bf_isabella, Upside Stars af_aoede, Grumbly Stars am_liam, Dragon under the stone am_fenrir; the joint labels PETRA AND PEBBLE (3) and ALL THREE (1) are read in Petra's voice. Seconds: title 7, 210, 193, 203, 214, 184, 206, 177, 190. Choices: 1 -> 2/3, 2 -> 4/5/6, 3 -> 7/8; 4-8 end. Problem: ch08 SCENE "The Bottom of the Downward Tree" has no time part, read whole.

## Redone soother books, 2026-11-28

Same pipeline and rules as the soother books above (work folders `C:/ab/<slug>/drama/`, narrator bm_lewis at 0.95, cast 1.0). Unattributed lines: none. Problems: none. Not verified: nobody has listened.
- the-ridge-of-lost-things (choice, 8 ch, 34.6 min): Pippin am_echo, Grandmother Slate bf_emma, Mirabel af_bella, Petra af_sky, Gruff am_fenrir, Tootle am_michael, Fen am_puck (same as Fen in the-cloud-herders-ladder), Nib (baby) bf_lily, Petra's Mum af_heart. Seconds: title 7, 271, 265, 264, 250, 279, 270, 248, 220. Choices: 1 -> 2/3/4, 2 -> 5/3, 3 -> 4/6, 4 -> 5/6, 5 -> 6/7, 6 -> 7/8; 7-8 end.
- the-whistle-ring-roost (choice, 10 ch, 36.1 min): Gust am_liam, Dame Belfry af_nova, Pop am_puck, Pip af_kore, Old Thermal bf_isabella, Petra af_sky, The Tall Owl am_onyx, Pudding (chick) bf_lily. Seconds: title 7, 233, 261, 241, 207, 203, 207, 208, 215, 198, 186. Choices: 1 -> 2/3, 2 -> 4/5/6, 3 -> 4/5, 4 -> 7/6, 5 -> 7/8, 6 -> 9/10, 7 -> 9/8; 8-10 end.

## Taleidea library batch: 22 audio dramas (2026-11-28 to 2026-12-01)

Prose pipeline (no screenplay): attribute.mjs sends each chapter to Sonnet through the ACP proxy and writes attributed/ch-NN.json (speaker per segment, verbatim check); build.mjs plan/render/join renders through VibeTTS (Kokoro) and joins with ffmpeg. Work folders C:/ab/<slug>/drama/ (scratch). Narrator bm_lewis at 0.95 in all 22; one Kokoro voice per character; title track "<Title>, by <byline>". Byline Mara Kestrel, except the 8 idea and theory fables (Taleidea Stories). Speaker check: 10 consecutive dialogue segments in one chapter per book, read by the worker (Bruno ch01 segments 1-30 read by the director). Not verified: nobody has listened. Fable audio also reads the What just happened / Quiz / Answers / Go deeper sections (as in the-ten-minute-call).

- the-saltglass-heir: 13 tracks, 4 h 2 min (reference book for the pipeline).
- bruno-and-the-very-quiet-snow: 2 tracks, 4 min. Cast NARR bm_lewis, Bruno am_puck, Mima af_sky, Pip bf_lily, Badger am_santa. Speaker check ch01 segments 1-30: correct.
- nell-and-the-lost-property-office: 9 tracks, 1 h 21 min. Nell af_nova, Grandad am_michael, Okafor bf_emma, 12 more.
- the-caravan-on-cinder-lane: 2 tracks, 16 min. Teodor am_adam, Yara af_river.
- three-minutes-at-the-staff-meeting: 2 tracks, 14 min. Marit af_heart, Joss am_michael, Priya af_nova, Imani bf_isabella, 3 more.
- the-ten-minute-call: 2 tracks, 14 min. Lowenna af_heart, Gwen bf_emma, Denzil am_michael.
- who-says-the-first-number: 2 tracks, 13 min. Ansel am_liam, Dalia bf_isabella, Petra af_nicole.
- the-clockmakers-last-appointment | 2 tracks (title + 1 ch) | 12.6 min | cast: NARR=bm_lewis (27), ILSE=bf_emma (19), MIRA=af_heart (18) | speaker-check: ch01 voices non-NARR lines 10-19 of 37: Ilse/Mira alternate correctly, all 10 right
- the-night-the-numbers-drifted | 2 tracks (title + 1 ch) | 15.9 min | cast: NARR=bm_lewis (37), RUBEN=am_liam (35), TAMSIN=bf_isabella (30) | speaker-check: ch01 non-NARR segments 5-14 of 65 (checked lines 5-14): Tamsin/Ruben alternate, all 10 attributed correctly
- the-three-hundred-missing-years | 2 tracks (title + 1 ch) | 14.4 min | cast: NARR=bm_lewis (41), BERTRAM=bm_george (22), MARGARET=bf_alice (12), EDWIN=am_michael (7), DOTTIE=af_sky (6) | speaker-check: ch01 non-NARR segments 12-21 of 47: Margaret/Dottie/Edwin/Bertram all plausible and consistent with the text
- the-country-that-wasnt-there | 2 tracks (title + 1 ch) | 14.7 min | cast: NARR=bm_lewis (55), PIP=af_kore (37), OTTO=am_puck (18), GRAN=bf_emma (10), AINO=af_nova (2), TEACHER=bf_lily (2), CELLO=am_echo (1) | speaker-check: ch01 non-NARR segments 25-34 of 70: Pip/Otto/grandmother exchanges all correct (grandmother answers Pip's heat remark; Aino has only 2 lines)
- the-hedge-kings-debt | 13 tracks (title + 12 ch) | 198.7 min | cast: NARR=bm_lewis (551), AGNES=bf_emma (365), TOM=am_liam (267), HEDGEKING=am_onyx (130), MARY=af_heart (49), HOLLIS=bm_george (34), WAT=am_puck (27), LIZZIE=af_nova (15), TALLY=bm_fable (13), DOORKEEPER=am_santa (11), SAL=af_bella (9), JEM=am_fenrir (4), NED=am_eric (4), VILLAGER=am_michael (2), JOAN=af_sky (1) | speaker-check: ch07 non-NARR segments 40-49 of 130 (Tom Fennick/Hedge-King bargain scene): all 10 plausible and consistent; Tom repeating the terms (44-45) correctly Tom
- the-weather-archive | 11 tracks (title + 10 ch) | 207.6 min | cast: NARR=bm_lewis (596), SAMI=am_liam (332), DARA=bf_alice (202), HESTER=bf_emma (157), CHAIR=bm_fable (47), NIA=af_nova (31), ABIADE=am_fenrir (22), ORI=af_sky (18), PELL=bm_george (15), CLERK=af_jessica (13), ENGINEER=am_michael (11), DIRECTOR=am_onyx (10), CRESSET=am_eric (8), LEGAL=bf_isabella (7), MAN=am_echo (4), CHANDLER=af_bella (3), ADA=af_river (3), LIAISON=am_santa (1) | speaker-check: ch02 non-NARR segments 60-69 (Hester Lind / Sami Okonkwo): all 10 correct. Note ch06 needed CHUNK=1200 after FALLBACKs from dropped words
- murder-at-the-marmalade-fair | 13 tracks (title + 12 ch) | 243.3 min | cast: NARR=bm_lewis (608), DOROTHY=bf_emma (433), PHYLLIS=bf_isabella (144), CORA=bf_alice (109), STUART=am_liam (71), MARION=af_heart (66), KIRRIN=af_nicole (58), BRYN=am_fenrir (48), ALAN=bm_george (43), IVO=am_adam (35), GERALD=bm_fable (26), HETTY=bf_lily (22), DENNIS=am_michael (20), ROSALIND=af_river (18), PARAMEDIC=am_echo (8), VERITY=af_sarah (5), TREASURER=am_eric (5), DONNA=af_nova (3), CUST1=am_puck (2), CASEMAN=am_onyx (2), NOEL=am_santa (2), VICAR=bm_daniel (2), WOMAN=af_sky (2), GATEWOMAN=af_aoede (1), CUST2=af_kore (1) | speaker-check: ch07 non-NARR segments 20-29 (Dorothy, Alan Prew, Marion): 2 lines (25-26) were wrongly tagged Clerk but are Alan Prew; fixed by mapping Clerk to ALAN, ch07 re-rendered and re-joined; the other 8 correct
- the-other-kitchen | 14 tracks (title + 13 ch) | 193.3 min | cast: NARR=bm_lewis (496), DANIEL=am_adam (334), RUTH=bf_alice (237), ZARA=af_nova (110), TESS=bf_emma (56), MO=am_fenrir (40), ODILE=bf_isabella (35), ANTON=bm_george (13), SYLVIE=af_jessica (9), REPORTER=af_sarah (7), FISHMAN=am_onyx (6), FATHER=bm_fable (6), PETER=am_eric (6), HESKETH=bm_daniel (5), PIETRO=am_michael (4), BOY=am_puck (3), DAUGHTER=af_sky (3), MARION=af_heart (2), WOMAN=af_bella (1), KOFI=am_liam (1), ANNE=af_river (1) | speaker-check: ch01 non-NARR segments 30-39 (Daniel / Ruth / Zara phone call): all 10 correct
- the-unscheduled-review | 17 tracks (title + 16 ch) | 234.0 min | cast: NARR=bm_lewis (552), ADA=af_nicole (301), WITNESS=am_echo (165), CRANE=bm_george (157), WREN=bm_fable (92), GATCH=am_onyx (56), DUNSTABLE=am_fenrir (55), HESPER=bf_isabella (36), MARLA=bf_alice (30), VESPER=af_alloy (16), TEAGUE=am_michael (16), COG=am_puck (16), MABBS=am_eric (14), FOURTH=bf_emma (8), RECORDS=af_jessica (5), BRAYNE=am_liam (4), CONSTABLE=am_adam (3), STAFFING=af_sky (3), PORTER=am_santa (2), OVERSEER=bm_daniel (2), COMPANION=af_bella (1) | speaker-check: ch02 non-NARR segments 20-29 (Ada tagged Narrator, Crane): speakers are Ada (first-person) and Crane; initially 'Narrator' (ch02) and 'Cataloguer' (ch05) were mapped wrongly to the Witness / a separate voice, remapped both to ADA and re-rendered ch02+ch05 and re-joined; now correct
- second-shift-on-halden-station | 11 tracks (title + 10 ch) | 184.8 min | cast: NARR=bm_lewis (530), JO=af_nicole (355), CLERK=am_echo (209), NADIA=bf_isabella (171), DEVRIM=am_puck (125), VEHN=bm_george (7), STORES=am_liam (5), COMPANY=am_onyx (5), OPS=af_sky (4) | speaker-check: ch03 non-NARR segments 40-49 (Clerk / Jo Amundsen): all 10 correct
- the-woman-who-kept-the-time | 18 tracks (title + 17 ch) | 240.6 min | cast: NARR=bm_lewis (766), INES=af_heart (432), DECLAN=am_liam (355), ERMELINDA=bf_emma (107), PICHON=bm_george (78), RUI=bm_fable (62), OLGA=bf_isabella (50), NUNO=am_onyx (36), CALDEIRA=bm_daniel (29), FATIMA=af_jessica (28), OLINDA=af_sky (18), SOUSA=am_adam (18), ZE=am_michael (16), PHONE=am_santa (11), CONDUCTOR=am_fenrir (7), KEEPER=am_echo (7), CARRIS=am_eric (3), PROSECUTOR=af_kore (2), BEHIND=am_puck (1), ANORAK=am_echo (1), BOY=am_puck (1) | speaker-check: ch06 non-NARR segments 20-29 (Pichon / Declan Hartley / Inspector Sousa): all 10 correct
- the-last-train-to-kessling-pier | 11 tracks (title + 10 ch) | 193.6 min | cast: NARR=bm_lewis (521), MAUD=bf_alice (398), IVY=af_sky (170), SAM=am_puck (63), BRYONY=af_nicole (58), NELL=bf_emma (47), ADEYEMI=bm_george (46), TOMAS=am_michael (30), GERALD=am_onyx (6), KIERAN=am_liam (1), LOOKOUT=am_echo (1), BATE=bm_fable (1) | speaker-check: ch05 non-NARR segments 40-49 (Maud Okafor / Sam Ketteridge): all 10 correct
- encore-at-the-blue-anchor | 14 tracks (title + 13 ch) | 196.0 min | cast: NARR=bm_lewis (526), TEDDY=af_heart (332), KIT=am_adam (133), BEV=bf_emma (110), JONAH=bm_george (64), FREDDIE=am_puck (54), RHIAN=bf_alice (39), DANNI=af_nova (24), AZIZ=bm_fable (23), JACQUI=af_jessica (17), SAM=am_michael (14), DOMINIC=am_onyx (10), ANDREW=am_fenrir (9), PHIL=am_eric (6), PRIYA=af_bella (5), NEWTA=af_nicole (2), MILA=af_sky (2), BOY=am_echo (1), VOICE=bm_daniel (1), RIA=bf_isabella (1), SUNITA=af_river (1), OWEN=am_liam (1), MAN=am_santa (1) | speaker-check: ch04 non-NARR segments 20-29 (Teddy / Bev / Danni / Freddie): all 10 correct
- a-ticket-to-montreal | 11 tracks (title + 10 ch) | 211.4 min | cast: NARR=bm_lewis (362), SANJA=bf_isabella (288), PETRA=af_nova (124), LIDIJA=af_heart (65), FISHSON=am_puck (27), MARC=am_adam (17), FRANCES=bf_emma (9), RADOVIC=am_echo (8), ANTE=bm_fable (7), MATEO=am_liam (7), NADJA=af_jessica (6), MATHIEU=am_michael (6), GRACE=bf_alice (5), SOPHIE=af_kore (4), MARKO=am_eric (3), BEHIND=af_sky (3), KEYWOMAN=af_sarah (2), STRANGER=am_santa (1), AGENT=am_onyx (1), MARCMOTHER=af_river (1), NOVAK=am_fenrir (1), SEVEN=am_puck (1), OLDERBOY=am_santa (1), ANA=af_nicole (1), RENEE=af_aoede (1), TFATHER=bm_daniel (1), MAN60=bm_george (1), BRANKA=af_bella (1) | speaker-check: ch03 non-NARR segments 30-39 (Sanja Kovac teaching the class: Novak boy, Marko, seven-year-old, Radovic boy): all 10 correct
- the-summer-i-said-yes | 12 tracks (title + 11 ch) | 204.1 min | cast: NARR=bm_lewis (484), MIRNA=af_heart (365), IVA=af_nova (110), MARTA=bf_emma (107), LUKA=am_liam (106), ILIC=bf_lily (77), TOMAS=bm_george (68), MOTHER=bf_alice (35), TOMAZ=am_michael (11), DULCE=af_jessica (7), JASNA=af_sky (3), TEACHER=bf_isabella (2), COUSIN=am_puck (1), SUIT=am_onyx (1), STRAGGLER=am_echo (1), CONCEICAO=af_river (1), DESK=af_bella (1), DOCTOR=am_eric (1) | speaker-check: ch04 non-NARR segments 40-49 (Marta Vidal / Mirna / mother): found the mother's lines in ch04 (7) and ch06 (14) wrongly tagged Mrs Ilic (the shopkeeper); relabelled them Mother in attributed ch-04/ch-06, re-rendered ch04+ch06 and re-joined; ch04 now correct

Fixes after the speaker check: marmalade ch07 (Clerk lines were Alan Prew), unscheduled-review ch02 and ch05 (the first-person narrator Ada was tagged Narrator and Cataloguer), summer-i-said-yes ch04 and ch06 (the mother was tagged Mrs Ilic); each re-rendered and re-joined. Only one chapter per book was checked, so other misattributions may remain in the long books. build.mjs maps one name to one voice per book, so a name shared by two people needs the attributed JSON edited by hand. attribute.mjs writes all-narrator FALLBACK files on dropped words, cut streams or limits; none were left at the end (2026-12-01 21:10).

## Single-voice redo of the 22 Taleidea books (REQ-0037, 2026-12)

The English audio of 22 Taleidea books was re-rendered with one randomly drawn Kokoro voice per book (VibeTTS local, $0). Soother and kids visual stories and the-iron-tide-2 keep several voices; the 35 books that were already single-voice are untouched. The attributed segments were reused.

Per book: voice, speed, tracks, old -> new minutes.

- nell-and-the-lost-property-office: bf_lily, speed 0.9, 9 tracks, 80.6 -> 85.3 min
- bruno-and-the-very-quiet-snow: af_bella, speed 0.9, 2 tracks, 4.0 -> 3.8 min
- the-caravan-on-cinder-lane: af_sarah, speed 1.0, 2 tracks, 15.6 -> 14.1 min
- the-clockmakers-last-appointment: am_liam, speed 1.0, 2 tracks, 12.6 -> 11.1 min
- the-country-that-wasnt-there: af_nicole, speed 1.0, 2 tracks, 14.7 -> 19.6 min
- the-night-the-numbers-drifted: af_nova, speed 1.0, 2 tracks, 15.9 -> 15.5 min
- the-ten-minute-call: bm_fable, speed 1.0, 2 tracks, 13.6 -> 13.2 min
- the-three-hundred-missing-years: bf_alice, speed 1.0, 2 tracks, 14.4 -> 13.7 min
- three-minutes-at-the-staff-meeting: af_sarah, speed 1.0, 2 tracks, 13.8 -> 12.4 min
- who-says-the-first-number: af_kore, speed 1.0, 2 tracks, 13.4 -> 12.6 min
- the-hedge-kings-debt: af_aoede, speed 1.0, 13 tracks, 198.7 -> 178.7 min
- the-weather-archive: af_alloy, speed 1.0, 11 tracks, 207.6 -> 213.4 min
- the-other-kitchen: am_fenrir, speed 1.0, 14 tracks, 193.3 -> 174.8 min
- second-shift-on-halden-station: af_sky, speed 1.0, 11 tracks, 184.8 -> 166.6 min
- the-last-train-to-kessling-pier: am_eric, speed 1.0, 11 tracks, 193.6 -> 164.6 min
- encore-at-the-blue-anchor: bm_daniel, speed 1.0, 14 tracks, 196.0 -> 179.9 min
- the-summer-i-said-yes: bf_isabella, speed 1.0, 12 tracks, 204.1 -> 187.4 min
- a-ticket-to-montreal: am_puck, speed 1.0, 11 tracks, 211.4 -> 195.1 min
- the-unscheduled-review: am_santa, speed 1.0, 17 tracks, 234.0 -> 227.3 min
- the-woman-who-kept-the-time: am_echo, speed 1.0, 18 tracks, 240.6 -> 239.9 min
- the-saltglass-heir: am_michael, speed 1.0, 13 tracks, 241.9 -> 249.9 min
- murder-at-the-marmalade-fair: af_river, speed 1.0, 13 tracks, 243.3 -> 217.6 min

- Backups of the multi-voice audio and result.json: C:/ab/<slug>/drama/multivoice-backup/ (one per book; do not delete).
- the-country-that-wasnt-there: af_nicole reads slowly (117 wpm against 145-209 for the others), hence 14.7 -> 19.6 min. No duplicated passages. The user chose to keep it.
- the-last-train-to-kessling-pier track 9 is 25% shorter than before. All segment files exist and the pace is even, and a local whisper transcript on 2026-12-13 found no missing passage (97.9% of words matched): it is a faster voice, not lost text.
- Most books are 3-15% shorter (the old drama read the narrator at 0.95). Nell and Bruno run at 0.9. the-weather-archive and the-saltglass-heir are slightly longer, unexplained.
- The user decided the pace is fine as long as each book has one voice; no re-renders for pace.
- Transcript check 2026-12-13 (faster-whisper small.en): Kessling track 9 and Marmalade track 10 contain the whole text. The other tracks were not transcribed.
- Not verified: nobody has listened.
