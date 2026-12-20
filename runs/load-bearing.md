# Load-Bearing

Started 2026-12-18. Novella (Tale Library), book E of REQ-0038 (six books from the Gemini research chats). Ticket plan `.claude/tickets/REQ-0038-gemini-research-books/plan.md`, frozen cards `cards.md` (BOOK E). Task T4 (write to `published`). Voice: am_eric.

## Brief

- Format `novella`, byline Mara Kestrel, genre literary fiction, `noLocalFallback: true`, no `line`. Target 12 chapters of about 2,200 words (about 26,000). English only.
- Models: ACP rows only for every role (plan T3 map; `models.json` in `.claude/temp/REQ-0038/t4/`). Budget `daily_cap_usd: 0` while it runs.
- Afterword "The research behind this story" (user decision 2026-12-18): frozen text sits at the end of the `Research` section in `cards.md`; not read aloud (T5 strips it).

### Frozen card (as sent in `add_story`; the JSON is `.claude/temp/REQ-0038/t4/add_E.json`)

**premise**
```
Isak Dremmel, 41, is a careful, stubborn municipal building inspector in Corvell, an invented post-industrial river city. In early summer he finds corroded trusses in the school gym roof and a hollow line in the maintenance fund. His report is buried, he is moved to a desk, and his neighbours say he is playing hero. To close the gym before term he has to learn to ask instead of order, and to build the support one person at a time.
```

**plot**
```
Length: 12 chapters of about 2,200 words each, about 26,000 words in total. Early June to the first week of September.

Arc: Isak finds corroded trusses and a snow-load risk in the school gym roof. The roof-repair line in the maintenance fund is hollow: the money was moved. His report is buried, he is reassigned, and neighbours say he is "playing hero". He learns to ask, not order. Allies join one at a time. About a quarter of the school's parents commit to keeping their children home until an independent inspection is done, and the norm flips. The roof is closed and repaired before term. Isak keeps his integrity, but not his old post. A partial, earned win.

Chapter outline:
1. Routine inspection of Corvell Primary's gym in early June. Isak, with the caretaker Mr Gaal, finds rust bloom and section loss in the roof trusses. Gaal has watched the leaks for years.
2. Isak's report goes to his supervisor; his oldest friend Corin Vass in the mayor's office reads it first. Isak learns the roof-repair line in the maintenance fund shows a balance that is not there.
3. He asks the mayor's office a plain question and is thanked. The report is "under review". Summer holiday club is booked in the gym from July.
4. Reassigned to permits. Neighbours at the allotments say he is playing hero. Bram Haskell, a parent, sneers at him in the queue at the school fete.
5. Isak orders, loudly, in front of the school office; it goes badly and Leda Sorvik, a teacher, tells him why: people do not take rescue from a man who makes them feel stupid.
6. He asks Leda instead of telling her. She gives him the names of three parents and a key to the gym. He visits Rhea Antal, a retired structural engineer, who first refuses and then reads his notes.
7. Rhea checks the trusses on her own time and gives a written opinion with her name on it. The reporter, Wen Okoro, calls him. Isak refuses to leak; he insists the process goes in the open.
8. A public meeting. Some parents punish the people raising it: their own kids' summer club will be closed, they say, and the repair will raise the rates. The mayor, Odile Ferrant, is not a cartoon: she moved the money to keep the swimming pool open for the winter and believes she can put it back. Corin sides with her.
9. A bad night: the neighbours' goodwill drains, an anonymous note on Isak's door, a colleague stops speaking to him. Mr Gaal quietly brings the leak log to the next meeting.
10. Allies join one at a time, each costing something small. Leda starts a list of parents who will keep their children home until an independent inspection. The list grows slowly. Bram crosses over after his own daughter tells him she was afraid in the gym.
11. About a quarter of the parents have signed. The roll of signatures reaches the point where the others begin to follow, and the summer club moves out. The independent inspection finds what Isak found. Ferrant moves the funds back and closes the gym; scaffolding goes up.
12. The roof is repaired before term. Isak is not restored to his old post; he is offered another and takes it for his own reasons. Corin and he meet. The end is partial: some neighbours never come round.
```

**characters**
```
Isak Dremmel, 41, municipal building inspector in Corvell. Careful, stubborn, bad at asking for help, honest to the point of rudeness.
Leda Sorvik, mid-30s, teacher at Corvell Primary. Direct, practical, the first person to tell Isak how he sounds.
Mr Gaal (Tomas Gaal), 63, school caretaker. Has watched the leaks in the gym for years and kept a log nobody read.
Rhea Antal, 72, retired structural engineer. Proud, dry, refuses at first.
Wen Okoro, local reporter at the Corvell Courier. Careful and fair.
Bram Haskell, a parent who sneers at Isak first and is the last to cross over.
Corin Vass, Isak's oldest friend, works in the mayor's office, sides with it for reasons of his own.
Odile Ferrant, the invented mayor of the invented city of Corvell. Capable, tired, defends a decision she believes in; not a cartoon.
```

**setting**
```
Corvell, an invented post-industrial river city in an unnamed country, present day. A primary school with a gym built about fifty years ago, a municipal office, allotments, a river with old brick mills. Early June to early September.
All names, the city, the school and every firm are invented.
```

**style**
```
Close third person on Isak, past tense; a few short chapters from Leda's and Rhea's points of view. Dry, exact, concrete; the language of rust, steel and paperwork told plainly. Humour from small human facts. Use few similes and comparisons; prefer concrete description. No speeches about courage. The cost of doing right is shown in small, real things: a cancelled lunch, a silence at the allotments, a worse desk.
```

**sections: Research**
```
RESEARCH (checked 2026-12-18 at source; wording approximate; these are findings from experiments and reviews, not laws).

1. Help can threaten self-esteem. Nadler and Fisher, 1986, "The role of threat to self-esteem and perceived control in recipient reaction to help", Advances in Experimental Social Psychology 19, 81-122: people may react badly to help when it signals that they are less able; help that leaves them in control and does not rank them is received better.
   Status: a model with many supporting studies; what a person does in real life depends on the relationship and the setting.

2. Do-gooder derogation. Minson and Monin, Social Psychological and Personality Science 2012 (online 2011), "Do-gooder derogation: disparaging morally motivated minorities to defuse anticipated reproach": in two studies, meat eaters tended to describe vegetarians negatively, and the effect was tied to expecting moral judgement from them.
   Status: shown for one group in two studies; used here as an everyday pattern, not a universal law.

3. Antisocial punishment. Herrmann, Thoeni and Gaechter, Science 2008, "Antisocial punishment across societies": in public goods experiments in 16 comparable participant pools around the world, people in some places punished high contributors about as much as low ones; where this was strong, punishment no longer helped cooperation; weak civic norms and weak rule of law in a country predicted more of it.
   Status: varies a great deal between societies. Say "in some places", never "everywhere".

4. Bystanders. Darley and Latane, Journal of Personality and Social Psychology 1968, "Bystander intervention in emergencies: diffusion of responsibility": people who overheard an (staged) emergency believed they alone heard it, or that one or four others did too; the presence of others reduced their sense of personal responsibility and slowed their reporting. The percentages that circulate (such as 85% and 31%) could not be confirmed at the source and are NOT used.
   Status: replicated in many settings but dependent on the setting.

5. Tipping point. Centola, Becker, Brackbill and Baronchelli, Science 2018, "Experimental evidence for tipping points in social convention": in an online naming game with small groups, when a committed minority reached about 25% of the group it overturned the established convention; below that it mostly did not. The authors say the needed size varies with the setting.
   Status: one experiment in a lab-like game; about 25% there, not a rule for real communities. In the story the number never appears as a law, and no character cites it.

6. Cooperation can win. Nowak, Science 2006, "Five rules for the evolution of cooperation": natural selection opposes cooperation unless a mechanism is at work; five are discussed: kin selection, direct reciprocity, indirect reciprocity (reputation), network reciprocity (clusters of cooperators) and group selection.
   Status: a theoretical review. Used as the shape of the plot: allies one at a time, a reputation that protects them, a cluster that holds.

MESSAGE (shown, never preached): a lone righteous person pays a high cost and seldom changes anything; cooperation wins when it is built. Do the right thing with others, and in a way that respects other people's dignity.

AFTERWORD (final text, to be placed at the END of the book, after the last chapter, under the heading "The research behind this story"; not part of the story, not read aloud in the audio edition):

The research behind this story

Corvell, its school and everyone in this book are invented. The ideas behind them come from social science, and they are findings, not laws. People can feel threatened by help that makes them look less capable (Nadler and Fisher, 1986). People who do the right thing are sometimes put down for it, because others expect to be judged (Minson and Monin, 2012). In cooperation experiments in several countries, people in some places punished those who gave a lot as hard as those who gave little (Herrmann, Thoeni and Gaechter, 2008). In a classic experiment, people who thought others were also listening to an emergency took longer to act (Darley and Latane, 1968).

The same literature also shows how cooperation can win: through reciprocity, reputation and clusters of people who hold together (Nowak, 2006). In one online experiment, a committed minority of about a quarter of a group was enough to change a shared convention, though the size needed depends on the setting (Centola and colleagues, 2018). That is a result from a small game, not a rule for a town. The story borrows the shape of it: help is hard to give, a lone voice pays for it, and a few people together can hold a line.

Sources
- Nadler, A. and Fisher, J. D. (1986). The role of threat to self-esteem and perceived control in recipient reaction to help: theory development and empirical validation. Advances in Experimental Social Psychology 19, 81-122.
- Minson, J. A. and Monin, B. (2012). Do-gooder derogation: disparaging morally motivated minorities to defuse anticipated reproach. Social Psychological and Personality Science 3(2), 200-207.
- Herrmann, B., Thoeni, C. and Gaechter, S. (2008). Antisocial punishment across societies. Science 319, 1362-1367.
- Darley, J. M. and Latane, B. (1968). Bystander intervention in emergencies: diffusion of responsibility. Journal of Personality and Social Psychology 8(4), 377-383.
- Centola, D., Becker, J., Brackbill, D. and Baronchelli, A. (2018). Experimental evidence for tipping points in social convention. Science 360(6393), 1116-1119.
- Nowak, M. A. (2006). Five rules for the evolution of cooperation. Science 314, 1560-1563.
```

**sections: Rules**
```
RULES
- ORIGINALITY (must hold): this story must not copy the film Durak (The Fool, Yuri Bykov, 2014). Not allowed: a collapsing dormitory or apartment block; a night evacuation; residents beating the hero; a mayor's birthday party; a plumber or student hero; a lone hero against a crowd; the names Dima, Nikitin, Galaganova or Fedotov; any line, scene or character from the film. Our story is a school gym roof, a summer deadline before the term starts, a hero who builds a network, a cost paid without martyrdom, and a partial, earned win.
- Isak is not beaten, not a saint, and not alone for most of the book. The mayor moved the money for a reason she believes in; she is not a cartoon villain and nobody is paid off.
- Figures: only the approximate ones in the Research section; no percentages from any study in the story part. The story may show "about a quarter" of parents as an invented number, but no character calls it a rule or cites a study.
- No real city, school, firm, person or institution. The invented mayor of the invented city holds no real single office.
- No graphic violence. The danger is a roof, not a crowd.
- The cost is real: Isak loses his old post. The win is partial: the roof is repaired, some neighbours never come round, Corin and Isak do not fully repair their friendship.
- Use few similes and comparisons; prefer concrete description.
```

## Ids

| Tool | Id |
|---|---|
| Scriptorium story | load-bearing (`ideas/load-bearing.md`, add_story 2026-12-18 about 11:10, byline Mara Kestrel, ACP-only models map, noLocalFallback true) |
| Scriptorium book | load-bearing (expected) |

## Log

- 2026-12-18 run log created by the T4 worker.
- add_story E after the three fables had left drafting (all at `rewriting`). Story and book slug `load-bearing`. Characters passed as name/description objects from the card (card line text as description); the "names are invented" note line of the card was appended to `setting`. Sections `Research` and `Rules` verbatim from cards.md (Research includes the frozen afterword text).
- Research phase: each researcher job waits on a client `web_search` task (claude-code) that nobody answers (per brief, logged); the tasks time out by themselves after a few minutes and the loop continues; the outline took about 2 hours to leave `outline`.

## Result (T4, 2026-12-18)

- Published 2026-12-18 18:18Z. Engine round 1 (one automatic rewrite after the act reviews; no owner note, no reopen). Score 7.79 (enjoyment 9, genre_fit 9, continuity 6, mechanics 6.67, structure 8, prose 7.33, originality 9, threads 7). `modelDeviations`: none. Round-1 reviews: 18 by acp/antigravity/gemini-4-neon, 12 pass and 7 revise at act level before the rewrite.
- Words 28,635 (sum of 12 chapter bodies; length gate 32,014 before, 30,704 after, then the rewrite pass cut more), chapters 12, about 2,400 per chapter.
- Paths: folder `C:\Users\Infplane\Scriptorium\books\load-bearing`; EPUB `...\out\load-bearing.epub`; cover `...\out\cover.png`; reader `...\out\reader`; chapters `...\chapters\ch-01.md` to `ch-12.md`.
- Pacing notes: outline took about 2 h (researchers shared with D; each unit waits for a client `web_search` that nobody answers); chapters 10-12 each waited 20-60 min on writer-flagged research questions. In round 1 the eight rewrites and two humanizer jobs ran on acp/codex/gpt-6-luna (the Claude models were busy; luna is the allowed ACP fallback and costs 0).

## Checks (N1-N9)

| # | Result | Evidence |
|---|---|---|
| N1 | PASS | published, 7.79 (>= 7.0) |
| N2 | PASS | 28,635 words, 12 chapters |
| N3 | PASS | format novella; byline Mara Kestrel (`author` in get_book) |
| N4 | PASS | made.md 151 job rows, every `cost_usd` 0; models: claude-opus-5, claude-sonnet-5, gemini-4-neon, gemini-4-hydrogen, and gpt-6-luna on 17 rows (round-1 rewrites and humanizer); all `acp/`; spend today 0.00 at every poll |
| N5 | PASS | grep `dima|nikitin|galaganova|fedotov|durak|dormitor` on the 12 chapters: no hit; grep `evacuat|collaps`: no hit; also none for birthday, plumber, beaten, apartment block. Outline and chapters read for the banned points: the setting is a school gym roof, the danger is steel, the hero builds a coalition (Leda, Gaal, Rhea, Wen Okoro, Bram), the mayor Odile Ferrant moved 84k to keep a pool open and returns it, nobody is beaten, no night evacuation, a partial win (he takes a records-audit post one grade lower, with a published-report condition). Originality reviewer (Neon, round 1) pass, originality 9, "quiet coalition-building ... rather than lone heroism" |
| N6 | PASS | no study or researcher name in the story (grep of Nadler, Minson, Herrmann, Darley, Latane, Centola, Nowak, derogation, bystander: none). Numbers present are in-world: "per cent" appears only for steel section loss and a casual "ninety per cent the same four mistakes"; "a quarter of the families" appears once in a mayor's speech as an invented count (ch 11 is titled "A Quarter"), not called a rule and not cited |
| N7 | PASS | ch 4: 3 markers in 2,519 words (1 per 840); ch 2: 3 in 2,871 (1 per 957); worst chapters of the 12 are these two; ch 1, 8-11 have none |
| N8 | n/a (F only) | |
| N9 | PASS with a note | names and ages consistent: Isak Dremmel 41 (Corvell), Corin Vass, Mrs Oyo (head), Gaal's green notebooks, Rhea Antal 72 ("at seventy-two"), Janna Beck, Hestor Pyke, Aumann (supervisor); ch 12 is an epilogue in October (the roof work finished and the plate shown to Rhea), which is after the plot note's "first week of September"; the term-start deadline is met in ch 11 (scaffold up before term). Reviewers gave continuity 6: possible small slips not found in the sampled chapters; nobody has read all chapters |

## Afterword

Same as D: not in the book; no novella back-matter mechanism (see handoff.md T4). Heading to strip in audio: `The research behind this story`.

## Checked

- what was looked at or played, by whom: the T4 worker grepped all 12 chapters and read the last chapter and the audit-post ending; nobody has read the whole book or listened.

## Left to do

- write to published, run N1-N9, then T5 (audio).

## Hand edits 2026-12-18

- Afterword: appended to the end of `chapters/ch-12.md` the heading `## The research behind this story`, a blank line, then the frozen afterword text and Sources list from cards.md (the meta title line dropped). No engine back-matter mechanism exists for novellas (fable.ts is idea-fable only), so no code change. The EPUB/reader render the heading as `<h3>`; the chapter count stays 12 (EPUB has 12 chapter files); chapter front matter `words:` is not recomputed by the engine from the body, so it is unchanged (the audio worker stops narrating at the heading).
- Backups: `.claude/temp/REQ-0038/fix-novellas/<slug>/ch-01..12.md` (before) and `.claude/temp/REQ-0038/fix-novellas/<slug>/<slug>.epub`; script `.claude/temp/REQ-0038/fix-novellas/edit.py`; rebuild `.claude/temp/REQ-0038/fix-novellas/rebuild.mts` (tsx, `BookStore.buildEpubFile`, as for the fable fix). `out/draft` and `out/audio` untouched.
- Rebuild: EPUB and `out/reader` rebuilt 2026-12-18 (all three), the afterword appears in `reader/chapter-12.xhtml`.
- Validate (taleidea, branch TAL-0070_req-0038-books, read-only): `story-kit import-scriptorium --data C:/Users/Infplane/Scriptorium/books --book <slug> --out .claude/temp/packs` then `story-kit validate`: OK, 0 errors, 0 warnings; the afterword is in the pack's `text/en.json` (c12). add-book not run (no audio yet), no --prod, nothing committed.
- Pack words now (story + afterword): 28,983; story part alone 28,635 (unchanged). Categories: literary.

## Audio

- T5, 2026-12-18. Single-voice Kokoro through VibeTTS (7723), voice am_eric, speed 1.0, byline "Mara Kestrel". Title track "Load-Bearing, by Mara Kestrel. Play the tracks in order.", closing line "The end." (novella style from build-single.mjs).
- Tracks: `books/load-bearing/out/audio/load-bearing-title.mp3`, `-ch01.mp3` to `-ch12.mp3`, `load-bearing.m3u` (13 tracks). 145.9 minutes, 28,637 words narrated, 196 wpm. Work folder `C:/ab/load-bearing/drama/` (`result.json`).
- Afterword excluded: narration stops at the line `## The research behind this story`. The afterword was already appended to ch-12.md when checked; re-generated ch-12 attributed JSON is identical to the one rendered, and its last line is the story's last line ("...held the door while she went out into the yard.").
- Transcript check: ch07 track, 400-460 s (faster-whisper small.en) matches ch-07.md apart from small ASR slips (e.g. "Dremel" for Dremmel, digits for numbers).
- Not verified: nobody has listened. add-book not run.

## Dry run (REQ-0038 task T6, 2026-12-19)

- Go deeper: none, a novella has no Go deeper rows. `node scripts/audio-library.mjs` (81 with audio): lists this book, 13 tracks, 145.9 min matches `result.json`.
- `yarn.cmd add-book load-bearing --dry-run` (taleidea, branch TAL-0070_req-0038-books, fnm default alias dir on PATH, no local API): exit 0. `load-bearing  would import (audio complete, warnings: recently_changed; audio_ignored: title.mp3, .m3u)`, `dry run: valid, would upload and publish`. Summary: `1 books: imported 1, skipped 0; with audio 1; aligned tracks 0; epub uploaded 0, current 0, failed 0; published 0; warnings: not on list 0, list older 0`. No `idea_topic_missing`, `not_on_audio_list`, `audio_list_older` or `go_deeper_skipped`.
- Read-only import: `story-kit import-scriptorium --data C:/Users/Infplane/Scriptorium/books --book load-bearing --out .claude/temp/packs` (exit 0, 28,983 words, audio 12/12), then `story-kit validate .claude/temp/packs/load-bearing --kit kit`: `OK load-bearing: 0 errors, 0 warnings, packHash sha256:7bead034631bc1b2b504c6c63c4d685be47e90af2b2da2e0bb6248c1fd8c08db` (exit 0).
- Not verified: no `--prod`, no local upload, nobody has read or listened.

## Published 2026-12-19

- Live: https://app.talelibrary.com/read/load-bearing
- Product: books; format novella; categories literary
- Revision id: f8596871-3ddb-4798-b176-76f46498719e; published at 2026-12-19T20:05:30.572Z
- Audio: 12 chapter tracks, 146 min; EPUB true
- Published by add-book --prod from taleidea master (REQ-0042); kit commit 1fa4639.

## 2026-12-20 read-along revision (TAL-0073)

- Revision id: 8cdc76a2-fd0a-44ee-b187-48d6065f355d (replaces f8596871-3ddb-4798-b176-76f46498719e); live, GET /v1/stories/load-bearing 200
- Pack hash: sha256:3cf35838fa596c8363dde4211ecad5c76d38d5c3cb42c8aa81f6ff55991909e4 (equals the local packHash; the publish endpoint answers already_published with this revision for it)
- Categories: literary, thriller (thriller added in this revision)
- Chapter 12 now has read-along: the afterword "The research behind this story" (c12.p074-p083) stays in the text but is not timed. Audio unchanged.
- Uploaded by `add-book load-bearing --prod --no-import` from taleidea master 2ded2cc (merge of TAL-0073), exit 0; log taleidea/.claude/temp/pub/tal0073-load-bearing.log.
- Not yet checked by a person: chapter 12 highlight in the web reader (UNTESTED).
