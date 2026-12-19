# What Kind of World (series log, REQ-0039)

- Series slug `what-kind-of-world` (Scriptorium add_series 2026-12-19). Two mirrored novellas on the shelf "Dystopian futures" (kit `dystopian-futures` + `literary`), byline Mara Kestrel, English, 16+.
- Book 1 `the-work-of-staying` (The Work of Staying; renamed from "The Reasons to Stay" because of an echo of Haig's "Reasons to Stay Alive"): published 8.33, 31,898 words, voice bf_alice, audio 171.7 min. Run log `runs/the-work-of-staying.md`.
- Book 2 `who-keeps-the-lights` (Who Keeps the Lights On; the engine dropped "-on" from the slug): published 7.75, 30,593 words, voice af_nova, audio 164.0 min. Run log `runs/who-keeps-the-lights.md`.
- Cross-book decisions: surnames Hale -> Tolland, Petrak -> Veasey (name clashes); front content note plus framing line open chapter 1; crisis note then afterword at the end of ch 12 (`##` headings), only the crisis note is read; "The end." precedes the crisis note in the ch-12 track; chapter and part titles are spoken (the title track says "Book N of What Kind of World."); Margery's 2043 death is a coda at the end of book 2 ch 9; Ivy's windows go dark in November 2029 in book 2, as a flashback in ch06.
- Checks: N1-N9 and S1-S6 pass for both books (details in the run logs); 12-word shingles between the books: 0 outside fixed texts. Cost $0, spend today 0.00. Source check: `.claude/tickets/REQ-0039-what-kind-of-world/source-check.md`.
- Dry runs: `add-book --dry-run` exit 0 for both; import + `validate --kit kit` 0 errors 0 warnings (packHash 5f32ad95..., 9ddd2597...). Not verified: nobody has read or listened; no `--prod`.

## Polish 2026-12-19 round 1

- F1 blurbs now carry the series line in both `book.md` files and the pack's `text/en.json`; `add-book --dry-run` exit 0 for both (taleidea on branch `TAL-0071_series-and-content-notes`, dry run only); EPUBs rebuilt.
- F4 book 1 ch-06 "Ten years old". F5 book 2 Ivy Kell's windows moved to November 2029 (ch-06, ch-07:46).
- F2 audio: chapter and part titles spoken, "Play the tracks in order." removed (new `introLine` flag in `scripts/audiobook/build-single.mjs`, default output proven byte-identical on `five-years-elsewhere`), artist tag "Mara Kestrel". Totals: book 1 171.7 min, book 2 164.0 min. After the director's change the rest of the books' chapter bodies were reused, not re-rendered (see handoff).
- F3 records updated: handoff final list and "What waits for the user", run logs. The real `add-book` waits for TAL-0071 (age_band 16+).
- Not verified: nobody has read or listened.
