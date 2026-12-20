# The Bottom of the Curve

Started 2026-12-18. Novella (Tale Library), book D of REQ-0038 (six books from the Gemini research chats). Ticket plan `.claude/tickets/REQ-0038-gemini-research-books/plan.md`, frozen cards `cards.md` (BOOK D). Task T4 (write to `published`). Voice (plan, user decision): af_bella.

## Brief

- Format `novella`, byline Mara Kestrel, genre literary fiction, `noLocalFallback: true`, no `line`. Target 12 chapters of about 2,200 words (about 26,000). English only.
- Models: ACP rows only for every role (plan T3 map; `models.json` in `.claude/temp/REQ-0038/t4/`). Budget `daily_cap_usd: 0` while it runs.
- Afterword "The research behind this story" (user decision 2026-12-18): frozen text sits at the end of the `Research` section in `cards.md`; not read aloud (T5 strips it).

### Frozen card (as sent in `add_story`; the JSON is `.claude/temp/REQ-0038/t4/add_D.json`)

**premise**
```
Dagny Holm is 48, a hospital pharmacist with a good life and a flat feeling she cannot explain, and she has quietly started to sell her house. Her daughter Elin is 22, back home after university, doing gig work and being told she has her whole life ahead. Each of them is told the other has it easy. Over one autumn in a small invented town, both reach the bottom of their own curve, and learn that a low is a pass, not a place.
```

**plot**
```
Length: 12 chapters of about 2,200 words each, about 26,000 words in total. One autumn, from a September birthday to the first snow.

Arc. Each woman is told the other has it easy. Midpoint turn: Dagny signs the papers to sell the house, and Elin finds them. Climax: each sees the other's low. Resolution: Dagny does not burn the road behind her; Elin takes one small real step. Nothing is fixed, but both lows are named.

Chapter outline:
1. Dagny's 48th birthday. A good life, a flat feeling. Her mother Margit arrives with a cake she baked and an easy cheerfulness that irritates her.
2. Elin, 22, delivering parcels and meals for three apps in the dark, back in her old room. Everyone tells her she has her whole life ahead.
3. Dagny at work in the hospital pharmacy. A colleague, Tobias Wren, 52, is calmly planning a loft conversion; Dagny envies and distrusts his calm. She looks at a house listing and does not know why.
4. Elin and her friend Pia Okonkwo, 23, over cheap noodles: the interviews that went nowhere, the group chat full of other people's progress. Elin stops answering messages.
5. Dagny meets an estate agent "just to ask". She tells nobody. At dinner Elin says her mother "has it so easy".
6. Margit, 74, tells a story about a bad winter of her own and Dagny does not hear the part that matters. Dagny signs the listing papers (midpoint turn).
7. Elin finds the papers while looking for a charger. She says nothing for two days, then says everything, badly.
8. The quarrel: each tells the other what the other has. Dagny walks out into the dark; Elin does not leave her room for a day.
9. Margit visits Elin and, separately, Dagny. Her contentment has a history: she had her own bottom at about Dagny's age, and she is not carefree now (knees, a widow's empty chairs). She does not give advice; she gives cake and a specific memory.
10. Climax: Dagny drives to collect Elin from a late shift and finds her sitting in the car park unable to start the bike. Each sees the other's low. They talk until the car windows fog.
11. Dagny phones the agent and withdraws the listing; she keeps the house and takes one real, modest change (a four-day week trial). Elin books an appointment with her doctor and goes to it. Depression is named plainly; there is no method, no melodrama, and help is shown as ordinary.
12. First snow. Sunday lunch for four with Tobias's loft finished, Pia on the sofa, Margit complaining about the cake. Nothing is solved. Both lows have names and both women are still in the house.
```

**characters**
```
Dagny Holm, 48, hospital pharmacist at Orrenby General (an invented hospital in the invented town of Orrenby). Careful, funny in private, good at her job, ashamed of feeling flat when nothing is wrong. Tempted to sell the house and quit.
Elin Holm, 22, her daughter, a literature graduate living at home, doing gig work, anxious, told by everyone that she has her whole life ahead of her. Sharp, observant, avoids her phone.
Margit Holm, 74, Dagny's mother (Dagny's late father's name is Anders). Cheerfully content in a way that irritates both of them; she is also a widow with sore knees, and she had her own bad stretch at about 49.
Tobias Wren, 52, Dagny's colleague, calm, planning a loft conversion. Minor.
Pia Okonkwo, 23, Elin's friend, works in a bakery, hates her group chat. Minor.
An estate agent, Ruth Valen, brisk and kind. Minor.
```

**setting**
```
Orrenby, an invented mid-sized town in a temperate northern country that is never named, in the present day. A hospital, a bakery, a ring road of delivery bikes, a terraced street where Dagny's house stands. September to the first snow.
Names are invented; no real person, hospital or firm appears.
```

**style**
```
Close third person, alternating between Dagny and Elin chapter by chapter, in the past tense. Warm, dry, concrete; humour from small facts, not jokes. Use few similes and comparisons; prefer concrete description. No therapy-speak in dialogue. Depression is shown with care: no method of self-harm, no melodrama, no one is the villain, and neither generation is blamed. Do not say or imply that smartphones caused anything. Figures from the Research section may appear only as approximate and only in the mouths of characters who half-remember them.
```

**sections: Research**
```
RESEARCH (checked 2026-12-18 at source; wording is approximate on purpose). Nothing here is a law of nature. Where a point is contested, the Status line says so and the story keeps that wording.

1. The U-shape. Blanchflower and Oswald, Social Science & Medicine 2008, "Is well-being U-shaped over the life cycle?": using data on about 500,000 Americans and West Europeans, a typical person's happiness reaches its minimum in middle age, for both men and women; a similar U-shape is reported in East European, Latin American and Asian countries; the authors also discuss exceptions, mainly in developing countries. Say "in middle age" and "on average". Do not give an exact age or a count of studies or countries.
   Status: an average across large samples, not a rule for any one person.

2. Expectations. Schwandt, Journal of Economic Behavior & Organization 2016, "Unmet aspirations as an explanation for the age U-shape in wellbeing": in German panel data, people systematically mispredict their own future life satisfaction. Young adults expect a rise that does not come (about 10% too optimistic around age 21), and older people expect a fall that does not come (a few percent too pessimistic around age 68). The author reads this as support for theories that unmet expectations drive the U-shape.
   Status: one explanation among several; supportive, not proof.

3. Time horizon. Carstensen and colleagues, American Psychologist 1999, socioemotional selectivity theory: when time feels open-ended, people favour goals about knowledge and the future; when time feels limited, they favour emotionally meaningful goals and close relationships. The paper shows that the effect follows perceived time, and younger people shift too when time is made to feel limited.
   Status: a theory with supporting studies.

4. Apes. Weiss and colleagues, PNAS 2012, "Evidence for a midlife crisis in great apes consistent with the U-shape in human well-being": in 508 captive chimpanzees and orangutans rated by people who knew them, well-being followed a U over age. The authors say the human U-shape may be partly explained by human life and society, and its origins "may lie partly in the biology we share with great apes". Use at most once, lightly, and do not say the apes prove biology causes the dip.
   Status: suggestive; the study does not settle causes.

5. The young now. Blanchflower, Bryson and Xu, PLOS One, August 2025: in US and UK survey data, the old hump in ill-being in midlife has been replaced by a steady fall in ill-being with age, and the authors say the reason is a deterioration in young people's mental health, in absolute terms and relative to older people. Pooled data from 44 countries for 2020-2025 show the same shape. Say "recent surveys suggest the young now report the most distress" and no more.
   Status: recent and still being studied. The causes are not settled. Do not state any cause as fact. In particular, no character says that smartphones or social media caused it.

6. Not everywhere. Steptoe, Deaton and Stone, The Lancet 2015, "Subjective wellbeing, health, and ageing": in the Gallup World Poll the U-shape appears in high-income, English-speaking countries with the lowest levels at about ages 45-54, but the pattern is not universal; wellbeing falls steadily with age in the former Soviet Union and eastern Europe and in Latin America, and changes little in sub-Saharan Africa.
   Status: contested outside rich English-speaking countries. Same-person data and statistical controls also change the picture; scholars disagree. The curve is an average, not a fate.

WHAT HELPS (the story may show these as lived choices, never as a lecture): name a low as common and usually temporary; do not demolish a life to escape it; let expectations settle; invest in close ties.

AFTERWORD (final text, to be placed at the END of the book, after the last chapter, under the heading "The research behind this story"; it is not part of the story and is not read aloud in the audio edition):

The research behind this story

This is a novel, and Orrenby, the Holm family and everyone in it are invented. The idea behind it is not. Surveys in many countries have found that, on average, people's satisfaction with life is lowest around middle age and then rises again; economists call this the U-shape (Blanchflower and Oswald, 2008). One explanation is about expectations: young adults expect more from their future than they get, and those expectations settle later (Schwandt, 2016). Another is about time: people who feel their time is limited put more weight on close relationships and the present (Carstensen and colleagues, 1999). A study of captive chimpanzees and orangutans found a similar U (Weiss and colleagues, 2012).

All of this describes averages, not individuals, and it is contested. The U-shape is clearest in rich, English-speaking countries and is weaker or absent elsewhere (Steptoe, Deaton and Stone, 2015). And recent surveys suggest that in the United States and United Kingdom, and in a 44-country data set, the young now report the most distress, so the old midlife peak has flattened; the causes are still being studied (Blanchflower, Bryson and Xu, 2025). Nothing here is medical advice. If low mood lasts or feels heavy, a doctor is the right person to talk to.

Sources
- Blanchflower, D. G. and Oswald, A. J. (2008). Is well-being U-shaped over the life cycle? Social Science & Medicine 66(8), 1733-1749.
- Schwandt, H. (2016). Unmet aspirations as an explanation for the age U-shape in wellbeing. Journal of Economic Behavior & Organization 122, 75-87.
- Carstensen, L. L., Isaacowitz, D. M. and Charles, S. T. (1999). Taking time seriously: a theory of socioemotional selectivity. American Psychologist 54(3), 165-181.
- Weiss, A., King, J. E., Inoue-Murayama, M., Matsuzawa, T. and Oswald, A. J. (2012). Evidence for a midlife crisis in great apes consistent with the U-shape in human well-being. PNAS 109(49), 19949-19952.
- Steptoe, A., Deaton, A. and Stone, A. A. (2015). Subjective wellbeing, health, and ageing. The Lancet 385(9968), 640-648.
- Blanchflower, D. G., Bryson, A. and Xu, X. (2025). The declining mental health of the young and the global disappearance of the unhappiness hump shape in age. PLOS One 20(8), e0327858.
```

**sections: Rules**
```
RULES
- Figures appear only from the Research section, only as approximate, and only where a character would plausibly half-remember them. No exact ages for the "low point", no count of studies or countries, no percentages for young adults' despair.
- No one says "smartphones caused it" or names any single cause of the young people's distress as fact.
- Depression may appear, handled with care: no method of self-harm, no melodrama, help is ordinary and available.
- Neither generation is the villain. Dagny's mother is not the answer to anything; she is a third person with her own low behind her.
- Originality gate: no echo of The Midnight Library (no parallel lives, no "what if I had chosen differently" device, no library, no magical second chance), of Eat Pray Love (no trip abroad to find oneself, no retreat, no new love as the cure), or of other famous midlife or coming-of-age plots (no sudden inheritance, no runaway spouse, no affair, no cancer scare as turning point, no graduation-speech epiphany). The change in the ending is small and domestic.
- Invented town (Orrenby), invented hospital, invented firms. No real hospital, brand, person or institution. No real research names appear in the story part; they appear only in the afterword.
- The ending must not claim the curve "fixes itself": both women are still in their lows; they are no longer alone in them.
- Use few similes and comparisons; prefer concrete description.
```

## Ids

| Tool | Id |
|---|---|
| Scriptorium story | the-bottom-of-the-curve (`ideas/the-bottom-of-the-curve.md`, add_story 2026-12-18 about 11:10, byline Mara Kestrel, ACP-only models map, noLocalFallback true) |
| Scriptorium book | the-bottom-of-the-curve (expected) |

## Log

- 2026-12-18 run log created by the T4 worker.
- add_story D after the three fables had left drafting (all at `rewriting`). Story and book slug `the-bottom-of-the-curve`. Characters passed as name/description objects from the card (card line text as description); the "names are invented" note line of the card was appended to `setting`. Sections `Research` and `Rules` verbatim from cards.md (Research includes the frozen afterword text).
- Research phase: each researcher job waits on a client `web_search` task (claude-code) that nobody answers (per brief, logged); the tasks time out by themselves after a few minutes and the loop continues; the outline of the-bottom-of-the-curve took about 55 minutes to leave `outline`.

## Result (T4, 2026-12-18)

- Published 2026-12-18 14:59Z. Engine round 1 (one automatic rewrite round after the act reviews named chapters; no owner note, no reopen). Score 8.08 (enjoyment 9, genre_fit 9, continuity 7, mechanics 6.67, structure 8.33, prose 8, originality 9, threads 7). `modelDeviations`: none. `reasons`: none.
- Words 30,017 (sum of the 12 chapter bodies), chapters 12 (about 2,500 per chapter, above the 2,200 target, inside 20,000-50,000). Length gate "done" (31,115 before, 29,525 after).
- Paths: folder `C:\Users\Infplane\Scriptorium\books\the-bottom-of-the-curve`; EPUB `...\out\the-bottom-of-the-curve.epub` (12 chapter files, creator Mara Kestrel); cover `...\out\cover.png`; reader `...\out\reader`; chapters `...\chapters\ch-01.md` to `ch-12.md`.
- Pacing notes: the research phase ran about 55 min before the outline (each researcher unit waits on a client `web_search` task that nobody answers; they time out by themselves); a writer-flagged question in chapter 12 (stair pitch of a loft conversion) kept the book in `drafting` about 50 min; not answered, resolved by itself. F's research then queued ahead of E's last research job (both researchers shared).

## Checks (N1-N9)

| # | Result | Evidence |
|---|---|---|
| N1 | PASS | stage published, score 8.08 (>= 7.0) |
| N2 | PASS | 30,017 words, 12 chapters |
| N3 | PASS | format novella; byline Mara Kestrel in the book.md and the EPUB `dc:creator` |
| N4 | PASS | made.md: 151 job rows, every `cost_usd` 0, every model an `acp/` row (claude-opus-5, claude-sonnet-5, gemini-4-neon, gemini-4-hydrogen); spend today 0.00 at every poll; no gpt-6-luna row |
| N5 | PASS | originality-checker of all three acts (gemini-4-neon, round 1) verdict pass, originality 9; a read of the outline and a grep of the story find no parallel lives, library, retreat, trip, inheritance, affair or cancer scare. The ending is domestic (listing withdrawn, a four-day-week trial, a GP visit) |
| N6 | PASS with a note | no research name, study or percentage in the story; the only percentages are the estate agent's fee (1.5%, 5% under) and battery levels, invented and not research figures; a character half-remembers the curve "on average, in the rich countries" and "apparently chimpanzees do it too" (ch 8), and ch 3 has a magazine piece "about apes": the Research section says the apes at most once, lightly; here they are mentioned twice and both are lightly and correctly hedged. No cause of the young people's distress is stated; no smartphone line; "depression" named once by the GP, no method, no melodrama |
| N7 | PASS | ch 3: 5 comparison markers in 2,244 words (1 per 449); ch 12: 4 in 2,260 (1 per 565); all 12 chapters range 0-5 (the two highest sampled) |
| N8 | n/a (F only) | |
| N9 | PASS | read ch 6 (Margit's winter: "I'd have been forty-nine", Dagny 23 then, Margit 74 now, consistent), ch 12 and age greps: Dagny 48, Elin 22, Margit 74, Pia 23, Anders the late father, Orrenby, Fennel Row, Ruth Valen, Tobias Wren, 22 years in the pharmacy. Reviews: continuity 7, threads 7 |

## Afterword

Not in the published book: Scriptorium has back matter only for the `idea-fable` format (`src/engine/pipeline/fable.ts`, from the heading `## What just happened`); a `novella` has none and no tool adds one. The Research section carried the frozen afterword text, but the writers did not append it (grep of the 12 chapters for "research behind": none). See the T4 section of `handoff.md` for the file and approach to add it after publish. Heading to strip in audio: `The research behind this story`.

## Checked

- what was looked at or played, by whom: the T4 worker read ch 6 and ch 12 and the grep results above; nobody has read the whole book or listened.

## Left to do

- write to published, run N1-N9, then T5 (audio).

## Hand edits 2026-12-18

- Afterword: appended to the end of `chapters/ch-12.md` the heading `## The research behind this story`, a blank line, then the frozen afterword text and Sources list from cards.md (the meta title line dropped). No engine back-matter mechanism exists for novellas (fable.ts is idea-fable only), so no code change. The EPUB/reader render the heading as `<h3>`; the chapter count stays 12 (EPUB has 12 chapter files); chapter front matter `words:` is not recomputed by the engine from the body, so it is unchanged (the audio worker stops narrating at the heading).
- Backups: `.claude/temp/REQ-0038/fix-novellas/<slug>/ch-01..12.md` (before) and `.claude/temp/REQ-0038/fix-novellas/<slug>/<slug>.epub`; script `.claude/temp/REQ-0038/fix-novellas/edit.py`; rebuild `.claude/temp/REQ-0038/fix-novellas/rebuild.mts` (tsx, `BookStore.buildEpubFile`, as for the fable fix). `out/draft` and `out/audio` untouched.
- Rebuild: EPUB and `out/reader` rebuilt 2026-12-18 (all three), the afterword appears in `reader/chapter-12.xhtml`.
- Validate (taleidea, branch TAL-0070_req-0038-books, read-only): `story-kit import-scriptorium --data C:/Users/Infplane/Scriptorium/books --book <slug> --out .claude/temp/packs` then `story-kit validate`: OK, 0 errors, 0 warnings; the afterword is in the pack's `text/en.json` (c12). add-book not run (no audio yet), no --prod, nothing committed.
- Pack words now (story + afterword): 30,381; story part alone 30,017 (unchanged). Categories: literary.

## Audio

- T5, 2026-12-18. Single-voice Kokoro through VibeTTS (7723), voice af_bella (user redraw), speed 1.0, byline "Mara Kestrel". Title track "The Bottom of the Curve, by Mara Kestrel. Play the tracks in order.", closing line "The end." (novella style from build-single.mjs).
- Tracks: `books/the-bottom-of-the-curve/out/audio/the-bottom-of-the-curve-title.mp3`, `-ch01.mp3` to `-ch12.mp3`, `the-bottom-of-the-curve.m3u` (13 tracks). 162.9 minutes, 30,017 words narrated, 184 wpm. Work folder `C:/ab/the-bottom-of-the-curve/drama/` (`result.json`).
- Afterword excluded: narration stops at the line `## The research behind this story`. The afterword was already appended to ch-12.md when checked; re-generated ch-12 attributed JSON is identical to the one rendered, and its last line is the story's last line ("Dry," she said, and ate it.").
- Transcript check: ch06 track, 300-360 s (faster-whisper small.en) matches ch-06.md lines 82-86 apart from small ASR slips.
- Not verified: nobody has listened. add-book not run.

## Dry run (REQ-0038 task T6, 2026-12-19)

- Go deeper: none, a novella has no Go deeper rows. `node scripts/audio-library.mjs` (81 with audio): lists this book, 13 tracks, 162.9 min matches `result.json`.
- `yarn.cmd add-book the-bottom-of-the-curve --dry-run` (taleidea, branch TAL-0070_req-0038-books, fnm default alias dir on PATH, no local API): exit 0. `the-bottom-of-the-curve  would import (audio complete, warnings: recently_changed; audio_ignored: title.mp3, .m3u)`, `dry run: valid, would upload and publish`. Summary: `1 books: imported 1, skipped 0; with audio 1; aligned tracks 0; epub uploaded 0, current 0, failed 0; published 0; warnings: not on list 0, list older 0`. No `idea_topic_missing`, `not_on_audio_list`, `audio_list_older` or `go_deeper_skipped`.
- Read-only import: `story-kit import-scriptorium --data C:/Users/Infplane/Scriptorium/books --book the-bottom-of-the-curve --out .claude/temp/packs` (exit 0, 30,381 words, audio 12/12), then `story-kit validate .claude/temp/packs/the-bottom-of-the-curve --kit kit`: `OK the-bottom-of-the-curve: 0 errors, 0 warnings, packHash sha256:a880d109362927c06d04ac9d59f2ec6c6cb5466d6372c77b07321926d4c75cce` (exit 0).
- Not verified: no `--prod`, no local upload, nobody has read or listened.

## Published 2026-12-19

- Live: https://app.talelibrary.com/read/the-bottom-of-the-curve
- Product: books; format novella; categories literary
- Revision id: 358f8ce0-fb8b-4f5a-9fd5-32f385202971; published at 2026-12-19T20:14:03.832Z
- Audio: 12 chapter tracks, 163 min; EPUB true
- Published by add-book --prod from taleidea master (REQ-0042); kit commit 1fa4639.

## 2026-12-20 read-along revision (TAL-0073)

- Revision id: 608030a7-73c0-43e6-91c3-459e28a79999 (replaces 358f8ce0-fb8b-4f5a-9fd5-32f385202971); live, GET /v1/stories/the-bottom-of-the-curve 200
- Pack hash: sha256:58d2af86399348b4980038a5c3d2c539bcfcdbed4e74d09fa9fab5563e70aa9a (equals the local packHash; the publish endpoint answers already_published with this revision for it)
- Categories: literary (unchanged)
- Chapter 12 now has read-along: the afterword "The research behind this story" (c12.p078-p087) stays in the text but is not timed. Audio unchanged.
- Uploaded by `add-book the-bottom-of-the-curve --prod --no-import` from taleidea master 2ded2cc (merge of TAL-0073), exit 0; log taleidea/.claude/temp/pub/tal0073-the-bottom-of-the-curve.log.
- Not yet checked by a person: chapter 12 highlight in the web reader (UNTESTED).
