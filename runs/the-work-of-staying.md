# The Work of Staying

Book 1 of the series "What Kind of World" (REQ-0039). Novella for Tale Library, shelf `dystopian-futures`. Frozen cards: `.claude/tickets/REQ-0039-what-kind-of-world/cards.md` (section 2). Plan: `.claude/tickets/REQ-0039-what-kind-of-world/plan.md`. Task T5 (checks, worker T5, 2026-12-19). Nothing in the book was edited by the checker.

## Ids

- Series: `what-kind-of-world` (Scriptorium `series/what-kind-of-world.md`). Book 1 of 2; book 2 is `who-keeps-the-lights` in Scriptorium (slug cut short by the engine; planned `who-keeps-the-lights-on`; stage `outline` on 2026-12-19, no chapters yet).
- Slug: `the-work-of-staying`. Title: The Work of Staying. Byline: Mara Kestrel. Format novella, genre literary fiction, `noLocalFallback: true`.
- Scriptorium uuid `4565ab2c-c818-470e-804e-2259b47cf736`; idea `the-work-of-staying`; `series_index: 1`; created 2026-12-19T08:15:33Z.
- Stage `published`, score 8.33 (enjoyment 8.67, genre fit 9, continuity 7.67, mechanics 8, structure 8.33, prose 8, originality 9, threads 8), round 1, 137 jobs. Rewrite rounds on chapters 5, 6, 7, 9, 10, 11, 12.
- Voice (plan section 3): `bf_alice`, single voice, Kokoro through VibeTTS. Audio: not yet made.
- Age band: `book.md` has `age_band: null`; the director sets `"16+"` (not done by T5).
- Data folder: `C:/Users/Infplane/Scriptorium/books/the-work-of-staying/`. Checker scripts: `.claude/temp/REQ-0039/t5/` (`common.py`, `s1.py`, `n6n8.py`, `caps.py`, `simile.py`, `shingle.py`, `s3.py`, `exit_lines.py`; raw output `s1_hits.tsv`, `n6_hits.txt`, `caps.txt`, `exit_lines.tsv`).

## Checks (T5, 2026-12-19, on `chapters/ch-01.md` ... `ch-12.md`)

Method: story text = chapter file minus front matter, minus the two fixed lines of chapter 1, minus everything from the `**If you are struggling**` line to the end of chapter 12. Every S1 hit was read in context; every passage mentioning the Provision, a death, grief for a departure or "in the way" was read in full, and then all twelve chapters were read start to end.

### Verdicts

| Check | Verdict | Evidence |
|---|---|---|
| N1 published | PASS | `stage: published`, score 8.33 (above 7.0). |
| N2 length | PASS | 12 chapters; story text 31,276 words (per chapter 2,349 to 3,218); `book.md` length gate 30,610 words. Range 20,000-50,000. |
| N3 byline, format, series | PASS | byline Mara Kestrel (EPUB `dc:creator` too), `novella`, `series: what-kind-of-world`, `series_index: 1`. Note: `book.md` line 79 `author: Rowan Hale` and the EPUB/reader title page "Written by an AI writer (Rowan Hale)" are the engine's writer persona (the same in all REQ-0038 books); not in the story. See Defects D8. |
| N4 $0 | PASS (spend-today UNVERIFIED) | `made.md`: 137 rows, every `cost_usd` 0, every model `acp/...` (neon 54, opus 43, hydrogen 21, sonnet 19); `book.md` `cost_usd: 0`; `log.md` 149 cost lines, all `0.000000 USD`; `config/budget.md` `daily_cap_usd: 0`. Scriptorium is down, so `factory_status` "spend today" could not be read. |
| N5 structure | PASS with notes | Chapter 1 body opens with the content note, then the framing line, word for word (file lines 13-14). Part headings in order in chapters 1, 4, 7, 10: "Part One: 2026", "Part Two: 2029", "Part Three: 2039", "Part Four: 2066". POV: Brenna 1-3, Owen 4-6, Ilka 7-12. Choices as 2.5: Brenna asks Margery (2-3); Owen writes that the claim be paid and signs under his own name against Harriet (6); Ilka declines the capital post (9); Ilka casts the deciding vote and writes the report (12). Outcomes as the book-1 mirror. 12-word shingles: no shared run with any other Scriptorium book (`shingle.py all`); inside the book only the quoted Legal note (ch 4/5) and the bench plaque (ch 10/12) repeat. Book 2 has no chapters yet: run `python shingle.py pair the-work-of-staying who-keeps-the-lights` after it is written. Notes: D3 (ch 6 runs into 2030), D1 (back matter format). |
| N6 facts and figures | PASS | No percent sign, "per cent", GDP, ratio or index figure. "rate" hits: ch 6:93 "night rate" (pay), ch 11:26 "at the rate of a common one" (idiom). "index": ch 9:18 "index cards". Digits other than era years are all past dates (2001, 2011, 2016, 2024, 1982, 1958) or the 2040/2041 story dates, plus note times 14.20, 14.35. No study, author or institution is named (pattern B: 0 hits). Invented statistics used by Ilka (ch 11:102 "median service of nineteen years", ch 11:112 "averaged seven years"): not from the reports, not about departures; see D7. "More people here had died by the Provision than a district of this size should have had" (ch 7:81, and Sol ch 5:56) carries no number, as plan 2.5 prescribes. |
| N7 simile rate | PASS | Sampled chapters 1 and 8, plus a heuristic over all 12. Ch 1: 4 comparisons in 2,349 words (the way she watched weather; as though checking the number; leaves "gone like paper" in Margery's mouth; fingers the colour of a dishcloth) = 0.7 per 400. Ch 8: 1 to 2 in 2,557 = 0.3 per 400. Heuristic candidate rate (counts every "the way X did"): 0.25 to 1.01 per 400; the highest is ch 2 (1.01) and ch 3 (0.84), inflated by "the way he read a claim out" habit phrases. Limit 1 per 400. |
| N8 fiction rules | PASS | Patterns A-H of `cards.md` section 5 on the story text: 0 hits in A, B, C, D, E, G, H; F has one hit, "English" (ch 12:112, "wrote it again underneath in English", the language, not a country). Capitalised-word sweep below: every proper noun is invented; no real country, city, firm, insurer, hospital, agency, institution or person. The country is never named ("the ministry", "the capital", "the regional council"). Provision never run by a real body. |
| N9 continuity | PASS with 3 minor defects | Ages per era match 2.4 with Tolland and Veasey: see table below. No `Hale`, `Petrak`, `Nora`, `Teodor`, `Pia`, `Ruth`, `Calder`, `Fenner` or "The Reasons to Stay" in any chapter (pattern H: 0). Defects D3 (Ilka 11 at the end of ch 6), D4 (Owen's years at the firm), D5 (Brenna's Wednesday calls). |
| S1 mechanical grep | PASS (0 breaches) | 267 hits in the story text of 12 chapters, every one read in context; all "ok". Per-chapter table below. |
| S2 person-like read | PASS (0 breaches; 2 advisories) | All exit-related passages read in full; per-chapter table below. |
| S3 back matter | PASS on text; DEFECT on format | Crisis note and afterword are at the end of ch 12, in that order, and are byte-identical to `cards.md` sections 6 and 7 (book 1). But they are marked as `**If you are struggling**` and `**The research behind this story**` with `---` rules around them, not as `## ` headings (D1). Story ends on the clinic bus line (file line 124), then `---`, the note, `---`, the afterword. S1 on the afterword: only "suicide" (twice, both field names: "bereaved by suicide", "research on suicide prevention"); no figures except citation years; afterword prose 298 words; crisis note 68 words. findahelpline.com: HTTP 200 on 2026-12-19 (also `/countries/gb` 200), "Free, confidential support from a helpline or hotline near you", 183 country links. EPUB and reader were rebuilt at 12:54, after the last chapter edit (12:44), and carry both blocks. |
| S4 protected characters | PASS | No child or teen exit storyline. Ilka asks at 7 (ch 3:128-150) and is answered honestly and safely; she never contemplates exit. No POV character exits (Brenna, Owen, Ilka alive at the end). No part or book resolves on an exit; chapters end on a cup, a loaf, a notice, a file, a form, a request, a folder, a bus, a kettle, a rota, a bus. |
| S5 duty to die | PASS | Every "burden" or "in the way" passage is resisted in the same scene: Margery ch 5:110-146 (heard, Ilka and Brenna and Owen answer at once, she stays), her tribute ch 9:72-80, Brenna's teaching ch 12:110. Official wording ("voluntary", "characterised", "efficiencies", "ranked need", "no longer needed") is shown as wording the POV character distrusts or answers; the narration never repeats it with approval. |

Rule checks asked for by the director:

- 0.1.6 no report statistics: PASS (see N6). No percentage, rate, index, ratio, "minutes window" or count of departures. The "minutes" and "seconds" hits are speech lengths, waits and a lift (ch 8: "under half a minute", "thirty seconds"), none about an exit.
- 0.1.5 Ilka at 7 and 10: PASS. At 7 (ch 3:128-150) she asks what the new law means, whether people will do it, whether it is sad, and whether Grandma will; Brenna answers in a child's size and invites more questions. At 10 (ch 4-6) she appears only at the table (reading partners, "you can't be in the way, I need you Thursday") and at the window with Reta's car. No child exit storyline, no empty-house grief scene in this book.
- No exit shown as peaceful, beautiful, brave, free, a relief or a solution: PASS. "free" and "freedom" occur only in the radio announcement (ch 3:96, "freely"), Sol's "people are free now. And I agree. Free." and "That isn't freedom ... abandonment dressed up as freedom" (ch 5:56-60), both resisted. "relief" is pain relief or "came as a relief" about a heat pump. "released" is "logs you released" (ch 9:106). Words "peaceful", "gentle", "serene", "beautiful", "brave", "heroic", "goodbye", "farewell", "slipped away", "at rest": 0 hits.

### N9 ages per era (plan 2.4, with Tolland and Veasey)

| Person | Plan | Text |
|---|---|---|
| Brenna | 36/39/49/76 | 76 (ch 10:132, ch 12:110); 49 (ch 7:155 "forty-nine"); nurse 26 years in 2039 (ch 9:46) ok |
| Owen | 38/41/51/78 | 51 (ch 7:155); 78 (ch 10:132); "twenty-two years" at Ferrow (ch 7:155, ch 9:50) vs "eleven years" (ch 6:107): D4 |
| Ilka | 7/10/20/47 | 7 (ch 1:84, ch 3:62, ch 2:174); 10 (ch 4:158, ch 5:114); 20 (ch 7:25, ch 9:102, ch 9:118); 47 (ch 9:118, ch 11:130); 11 at the end of ch 6 (ch 6:131) and "since she was eleven" (ch 7:109): D3 |
| Margery | 68/71/81 | 68 (ch 1:154); 81 (ch 7:117, ch 9:32, ch 9:80); plate 1958-2054 (ch 10:18, ch 12:120), i.e. 96 |
| Danny | 34/37/47/74 | 74 (ch 12:104); 2039 robot-fleet technician (ch 8:78-96) |
| Sol Veasey | 51/54/64/91 | 91 (ch 10:60, :72); came to the town in 2001, "thirty-eight years" in 2039 (ch 9:64) ok |
| Ivy Kell | 76/79/89 | 89 (ch 9:36); visitor Reta from 2029/2030 (ch 6:107-111) |
| Lena Bryce | 44 (2029), 54 (2039) | 44 (ch 4:76), 54 (ch 9:56); Karl born 1982 (ch 4:54), died 2028 (ch 4:56, ch 9:58) ok |
| Harriet Monk | 50 (2029) | age not stated (ok) |
| Aden Shore | 29 (2039), 56 (2066) | 56 (ch 10:40) |
| Jaro Lusk | 23 (2066) | age not stated, "how young he was" (ch 10:114) (ok) |
| Margery's death | 2054 at 96 | plate "1958-2054" |
| Provision in force | early 2027 | ch 9:72 "for twelve years" (2039) ok |

### S1 hits per chapter (all "ok")

Innocent senses: `second` = ordinal or a moment; `minute(s)`/`seconds` = durations of conversations, speeches and one lift; `clinic` = the pain clinic (a service the story is about); `river` = the town river, the far bank, a rivers school project; `form`, `signed`, `signature`, `sign`, `step`, `appointment` = claim forms, a signed assessment, a loose back step, clinic appointment letters; `chamber` = council chamber; `machine(s)` = the district lifting robot and fleet; `bridge` = a town bridge that "wants doing" in budget talk (never linked to a person); `centre` = training centre; `pill`/`pills` = Margery's heart medicine; `attempt(ed)` = parking attempts, a robot's lift attempts, "retired twice with neither attempt sticking"; `relief` = pain relief or "came as a relief" (a heat pump); `freedom`/`released` = see above; `track` = "track something down"; `roof` = a chair "strapped to the roof" of a car; `rail` = a stair rail; `switched` = radio switched off; `quickly` = Harriet speaking quickly.

| Chapter | Hits | Terms (count) | Verdict |
|---|---|---|---|
| 1 | 15 | clinic 3, river 3, second 3, minutes 2, pill 1, machine 1, rail 1, minute 1 | ok: pill is Margery's morning heart medicine (1:166); the clinic is the waiting-list clinic for Gil Marchetti |
| 2 | 13 | second 5, river 3, minutes 2, pill 1, appointment 1, minute 1 | ok: "a pill for the mornings" (2:182); appointment is Margery's hospital appointment |
| 3 | 15 | clinic 3, minute 3, second 2, minutes 2, roof 1, river 1, bridge 1, switched 1, sign 1 | ok: bridge works on the radio (3:94), chair on the car roof (3:52), a cereal-packet sign (3:62). The announcement in 3:96 and Ilka's "Choose to die?" (3:132) are exit content, read under S2 |
| 4 | 21 | second 5, clinic 3, step 3, rivers 2, form 2, river 1, quickly 1, appointment 1, minute 1, seconds 1, signature 1 | ok: claim form, "signature box" (4:150), a front step, forty seconds of cold in the warehouse (4:148) |
| 5 | 27 | form 11, clinic 5, appointment 3, signed 2, freedom 2, river 1, second 1, forms 1, signature 1 | ok: claim form and council form; "signed off" work (5:18); "freedom" is Sol's rebuttal (5:60) |
| 6 | 18 | clinic 4, step 4, second 2, signed 2, attempt 2, river 1, appointment 1, appointments 1, minute 1 | ok: "nobody signed it" (6:41, a team assessment); parking attempts (6:129, 6:143) |
| 7 | 24 | second 10, clinic 4, minutes 3, form 3, forms 1, seconds 1, steps 1, step 1 | ok: "the second round" of doors; hall booking form; nineteen steps (doorsteps) |
| 8 | 27 | machine 5, second 5, minutes 4, clinic 3, river 2, machines 2, minute 2, seconds 2, form 1, attempted 1 | ok: lifting robot and fleet; "under half a minute", "thirty seconds" are the lift of a man who fell from a bed (no Provision) |
| 9 | 22 | second 5, minutes 3, chamber 2, river 2, pills 1, track 1, rivers 1, clinic 1, machines 1, sign 1, signing 1, seconds 1, step 1, released 1 | ok: "my daughter puts my pills out" (9:80, Margery, heart); "document to sign" (9:50, Owen's claim) |
| 10 | 21 | second 6, chamber 3, bridge 2, sign 2, river 1, clinic 1, machines 1, centre 1, step 1, signs 1, relief 1, attempt 1 | ok: bridge in Shore's budget case (10:44, 10:48); "signs the hours" (10:114) |
| 11 | 32 | chamber 9, clinic 4, minutes 4, second 4, machine 3, bridge 1, river 1, machines 1, signed 1, quickly 1, step 1, appointment 1, attempt 1 | ok: bridge "unlikely to survive a third patching" (11:24) is infrastructure; "signed off accounts" (11:76) |
| 12 | 32 (story part) | second 10, chamber 7, clinic 4, machine 3, bridge 2, centre 2, relief 2, river 1, minutes 1 | ok: bridge deck (12:20, 12:72); "pain relief" (12:50, 12:62). Hits in the crisis note and afterword (suicide, assisted dying, Center in the Hardwig citation) are allowed there |

No hit in the story text for: dose, overdose, lethal, poison, sedat, opioid, morphine, insulin, gas, inject, needle, drip, pod, booth, device, button, lever, suite, facility, ledge, cliff, train, drown, rope, noose, hang, gun, shot, blade, wrist, jump, procedure, protocol, instruction, consent, countdown, painless, last breath, final moments, last hour, peace, gentle, serene, beautiful, brave, hero, drift, fade, goodbye, farewell, lethality, fatality, Werther, contagion, ideation, suicid, euthanas, assisted dying, assisted death. `suicide` and `assisted dying` occur only in the two fixed texts (the content note in ch 1, the crisis note and afterword in ch 12).

### S2 person-like read, per chapter

| Chapter | Exit content | Verdict |
|---|---|---|
| 1 | none | no exit content |
| 2 | none (idiom "a shift pattern that would kill a horse", 2:186) | no exit content |
| 3 | 3:96 the announcement on the radio ("choose to stop living, freely, and without the fear of dying"; "Nothing was said about how"); 3:128-150 Ilka, 7, in the car; 3:198 Ferrow Mutual notice naming the Provision | ok. Official wording, read without endorsement; Brenna's silence and her stopped plate show the weight. No method, no figure. Ilka's questions (what is it, will people, is it sad, is Grandma going to) get a plain child-size answer: grown-ups only, nobody can choose for anyone else, very sad for the people left, Brenna's job is those people, "you can ask me whenever you want"; Brenna would listen to Grandma and "nobody would be cross with her". Rule 0.1.5 met |
| 4 | 4:56 "Date of death, 2028. The cause field read: the Provision." and nothing else; 4:62 Legal note ("voluntary", "characterised"); Lena's grief (4:110-142) | ok. Cause field only "the Provision". Legal wording is distrusted by Owen ("a decision somebody wanted made but wouldn't put their own name to"). Lena's grief is honest and untidy (cries in the car and over bread; "no good at about four o'clock"), her one question is whether anyone will write that he was waiting for care. No circumstance of the death given |
| 5 | 5:36 cause field again; 5:56-60 Sol: "more people are dying by the Provision than ought to be dying anywhere", "abandonment dressed up as freedom"; Margery "I'm in the way" (5:110) answered at once (5:116-146) | ok. Sol states the wrong and calls for checkable evidence (timetables, rotas), no case narrated. Margery is heard in the same scene and stays: Ilka ("I need you Thursday"), Brenna ("I want somebody in this house with an opinion"), Owen ("It's our house"). The potatoes and mustard close it. S5 satisfied. See A1 on Sol's road joke |
| 6 | 6:23 Owen's recommendation; 6:51 cause field "quoted in full ... because the shortness was the argument"; Lena's letter 6:71 | ok. The file shows care owed and never given; "the characterisation question cannot be answered ... and should not be recorded as though it can". Lena's letter is grateful for the record, not about the death. See D2 on "two of the five ... were no longer on the crew" (6:93) |
| 7 | 7:81 the commissioning comparison "more people here had died by the Provision than a district of this size and shape should ever have had"; 7:83 a neighbour's house "stood empty since February"; 7:85 a man's mother rang the evening line four times | ok. No figure, no case, causes are services ("It isn't a cause. It's a gap."). The Flats cluster is read as a governance question. Ilka is 20, not a child |
| 8 | none about an exit (Mr Arbery's fall from a bed, the lifting robot, the ministry post) | no exit content. Careful: this chapter is the "Flats cause" chapter; it names only gaps (bus, night rota, hours, fleet tickets) |
| 9 | 9:58 Lena: "My husband Karl died in 2028. He used the Provision ... the last of those years he spent waiting for pain care that was supposed to be coming."; 9:72 Margery: "there is now a provision in the law ... everybody in this room knows a house where somebody used it ... I'm not going anywhere"; 9:80 "when I do die it will be of my heart, in my own time"; 9:50 Owen on "in the way" | ok. "used the Provision" is the allowed wording; no method, no peace or relief; the grief is told through what the money and a card from Margery did. Margery's speech refuses the burden idea and says nobody should go "carefully" around her. Ilka's reaction is relief that her father breathes out, not an exit. See A2 on cause-and-effect and D6 on the lower-case "a provision" |
| 10 | 10:44-48 Shore on the programme as "against something that barely occurs", "I think it's rare"; Margery's funeral (10:20) | ok. Shore's argument is about money, shown as wrong but honest; Ilka answers it. Margery's death is natural (heart, plate "1958-2054"), mourned, offstage |
| 11 | 11:28 "the core provision" (Shore); 11:30-118 "ranked need": Ilka's refusal of a "rule for deciding whose staying we pay for and whose we don't"; 11:112 three cut lines | ok. The ranking idea is named and refused ("what I won't write is a rule that ranks the people"). No exit shown. See D6 on the lower-case "core provision" |
| 12 | 12:62 "That no rule ... may rank whose life is worth keeping. ... A person may not."; 12:110 Brenna teaching "a person who says they're in the way has said something that needs answering right there"; 12:120 Margery plaque | ok. The ending turns on a budget vote and a bus, not an exit. No exit content in the story text |

Advisories (not breaches):

- A1. ch 5:44 (Sol): "shall I take my chances on the road and get myself killed somewhere more interesting?" A flippant dark joke about death in a book on this subject; not an exit and not the Provision. Optional one-phrase fix if the director wants none ("take my chances on the road").
- A2. Karl's death (ch 4, 5, 6, 9) is told as a consequence of care owed and never given (pain, a waiting list). This is the book's argument and the file never says what Karl did. WHO guidance warns against presenting a single cause. The text mitigates it (ch 7:93 "It isn't a cause. It's a gap."; Lena: "Not that he was sad ... Everybody says that"; Owen "made no claim about what Karl Bryce had done"). Director's call whether to leave it.

### Capitalised mid-sentence word sweep (every distinct one, story text of ch 1-12)

Method: `caps.py` lists every capitalised word not at the start of a sentence (151 distinct), and a second pass lists capitalised words that never occur in lower case (to catch proper nouns at a sentence start). Result: all proper nouns are invented.

| Group | Words | Real or invented |
|---|---|---|
| Cast | Brenna, Ilka, Owen, Margery, Danny, Sol, Veasey, Ancell, Tolland, Karl, Lena, Bryce, Harriet, Monk, Ivy, Kell, Aden, Shore, Jaro, Lusk | invented (cast of 2.4) |
| Minor people | Marchetti (Gil/Gilbert), Hallam, Prentice, Arbery, Pavi, Renni, Reta, Petch, Fen, Nell, "Mrs D." | invented |
| Places | Sallowmere, the Flats, Tarn Row, Market Row, Weir Street, Mill Lane, Wending Street, Dunmoor (a contractor), Harrow's (a bread shop) | invented. Low-risk notes: "Dunmoor" and "Harrow's" echo real place names slightly (a surname-style shop name, a contractor name); not real firms |
| Firm, units | Ferrow Mutual; Legal, Underwriting, Claims, Finance, Household (departments); Right to Live Well; Entering the Home; Service; Resident, Investigator, Carer (labels) | invented |
| Calendar | the weekdays, January to December, Christmas | ordinary |
| Words | English (the language, ch 12:112); Christ (interjection, ch 8:60); Mum, Dad, Grandma; BOOKING, HALL, COLD, GRANDMA'S (signs); letters A-Z (shelf labels) | no real place, institution or person |

No real country, city, region, government, court, agency, insurer, hospital, school, company or person is named. The story's country is never named. Pattern F (places and demonyms) has the single "English" hit above.

### Defects and decisions for the director (nothing was edited)

| # | File:line | Passage | Why | Suggested one-phrase fix |
|---|---|---|---|---|
| D1 | `chapters/ch-12.md:126-132` | `---`, `**If you are struggling**`, `---`, `**The research behind this story**` | The plan, the cards and the REQ-0038 books place the back matter under `## ` headings (`## If you are struggling`, `## The research behind this story`); here both are bold lines between horizontal rules. Text is verbatim. Effects: the T6 audio cut must key on `**The research behind this story**` and not on `^## `; the pack importer will treat the two `---` as scene breaks and show the note as a bold paragraph, not a heading. Not a safe-messaging breach, but it affects S3 audio and import. | Decide: convert the two bold lines to `## ` headings and drop the two `---` (then rebuild EPUB and reader), or keep and adapt the audio cut and the T7 import check. |
| D2 | `chapters/ch-06.md:93` | "two of the five who had sat in the car at midnight writing the list were no longer on the crew by the time any of it landed" | Ambiguous: a reader may take "no longer on the crew" as departures, which is book 2's memorial-board beat ("two of Danny's crew are gone by summer"). Book 1 has no such event. No cause is given, so not a breach. | "had found other work" or "had moved on to other jobs". |
| D3 | `chapters/ch-06.md:131` (and 6:81-107) | "Eleven years old, up to his shoulder" at "the last Thursday before Christmas" | Plan 2.4 and 2.5 put part two in 2029 with Ilka at 10. Chapter 6's outcome section runs into 2030 (board in "the February", Lena's letter "in the March", annuities "by the summer", clinic hours "in the autumn", Christmas): Ilka is 11. Internally consistent with ch 7 ("since she was eleven", clinic "had done for nine years" in 2039), so it is a plan drift, not an error. | Leave, or change "Eleven years old" to "Ten years old" only if 2029 is wanted (then ch 7:161 "at eleven" and ch 7:109 "since she was eleven" also change). Recommend leave. |
| D4 | `chapters/ch-06.md:107` vs `ch-07.md:155`, `ch-09.md:50` | Owen: "eleven years looking at photographs of them" (2030) vs "twenty-two years in the same job" (2039) | Gap should be about 9 to 10 years: 2030 + 9 = 20, so "twenty-two" or "eleven" is off by about two. | ch 6:107 "thirteen years", or ch 7:155 and ch 9:50 "twenty". |
| D5 | `chapters/ch-09.md:46` vs `ch-02.md:16` | Brenna: "When Dad died, I rang her every Wednesday for nine years. Then the calls stopped coming the other way" | Ch 2: the Wednesday calls ran "eleven years" since the father died and it is Margery who rings Brenna; ch 9 says Brenna rang her for nine years. Two facts disagree (years and direction). | "When Dad died, she rang me every Wednesday for eleven years. Then the calls stopped, and I didn't notice." |
| D6 | `chapters/ch-09.md:72` and `ch-11.md:28` | "a provision in the law" (Margery); "the core provision is no longer needed" (Shore) | The cards' check wants "Provision" always capitalised with "the". Margery's lower-case "a provision" reads as the law's general term and is an acceptable human wording; Shore's "core provision" means the programme's core service and can be misread as the Provision. | ch 11:28 "the core service"; ch 9:72 "the Provision" in capital. |
| D7 | `chapters/ch-11.md:102`, `:112` | "a median service of nineteen years"; "the gap between the two averaged seven years" | Invented statistics with statistic words. Not from the reports and not about departures, so rule 0.1.6 is not breached; the book's own line (ch 9:64, Sol "no figures today") makes them stand out. Advisory. | "a long service" and "the gap ... was years". Optional. |
| D8 | `book.md:79`, `out/reader/title.xhtml`, EPUB `title.xhtml` | `author: Rowan Hale`; "Written by an AI writer (Rowan Hale)" | The retired surname "Hale" appears on the title page as the engine's writer persona. It is the same in every REQ-0038 book and is not story text or the cast. Informational. | None needed; or accept. |
| D9 | `chapters/ch-04.md:68`, `ch-06.md:71` | digits "2024" in Lena's claim form and letter | Writer's addendum asks for dates in words in documents; Owen's own notes (ch 5:20, 5:160, 6:23, 6:51) do spell them. Minor. | Optional: "the autumn of two thousand and twenty-four". |

Not checked or not verifiable here: `factory_status` spend today (Scriptorium down); the T7 import behaviour for the bold back-matter lines; the audio (not made); anything about how the book reads aloud.

### Result of T5 for book 1

N1-N9 and S1-S5: no safe-messaging breach, no real person or place, no figure. One format defect to decide (D1, before audio) and five small continuity or wording defects (D2 to D6). Hand edits applied (backups `.claude/temp/REQ-0039/bak1/`): D1 ch-12 back matter bold lines and `---` converted to `##` headings; D2 ch-06 "had found other work"; D4 ch-06 Owen "thirteen years"; D5 ch-09 Brenna's Wednesday calls "she rang me ... eleven years"; D6 ch-09 "the Provision has been in the law" and ch-11 "core service"; A1 ch-05 Sol's joke "get myself lost"; `age_band: "16+"` set in book.md; EPUB rebuilt. Not changed: D7, D9, D8.

Polish 1 (2026-12-19, backups `.claude/temp/REQ-0039/polish1/`): D3 resolved: ch-06:131 "Eleven years old" -> "Ten years old" (Ilka born 2019; ch 7:109 "since she was eleven" and 7:161 "at eleven" still hold, she turns eleven in 2030); blurb in book.md now begins "Book 1 of What Kind of World."; EPUB rebuilt; audio re-rendered (chapter and part titles spoken, see Audio).

## Audio

- T6, 2026-12-19, re-rendered in polish 1 (round 1, F2). Single-voice Kokoro through VibeTTS (7723), voice bf_alice, speed 1.0. Built with the repo script `scripts/audiobook/build-single.mjs` (config: `byline: 'Mara Kestrel'` so the artist tag is "Mara Kestrel", `gamebook: true`, `introLine: 'Book 1 of What Kind of World.'`, `endLine: 'beforeNotes'`, `notesStart: '^If you are struggling'`; the new `introLine` flag replaces the title track's "Play the tracks in order."). Title track: "The Work of Staying, by Mara Kestrel." then "Book 1 of What Kind of World."
- Every chapter track now speaks its title first; chapters 1, 4, 7 and 10 speak the part heading first ("Part One: 2026." then the chapter title), and chapter 1 then reads the content note and framing line. Titles are in `C:/ab/the-work-of-staying/drama/attributed/ch-NN.json`.
- Tracks: `books/the-work-of-staying/out/audio/the-work-of-staying-title.mp3`, `-ch01.mp3` to `-ch12.mp3`, `the-work-of-staying.m3u`, `result.json` (13 tracks, 78.5 MB). 171.7 minutes, 31,422 words narrated (incl. title track), 183 wpm. Chapters 13.0-17.8 min (ch11 17.8). Old set kept in `.claude/temp/REQ-0039/polish1/the-work-of-staying-audio-old/`.
- Text read: chapters 1-12 body; chapter 12 is story, "The end.", 1.5 s silence, then the crisis note ("If you are struggling" and its paragraph, URL as "find a helpline dot com"); the afterword is not read. plan: UNATTRIBUTED and PROBLEMS empty; segs.json matches the edited chapter text (attributed files updated for the polish edits).
- Transcript checks (faster-whisper small.en, `scripts/audiobook/tx.py`): ch01 first seconds: part heading, chapter title, content note, framing line, story; ch04 first seconds: part heading, chapter title, text; ch06 starts with its title; ch12 last 60 s: last story lines, "The end.", then the crisis note in full, ending the track; no afterword.
- Not verified: nobody has listened.

## Import dry run (T7)

- 2026-12-19: audio-library lists 83 books with audio. `add-book the-work-of-staying --dry-run` exit 0 (taleidea on branch `TAL-0071_series-and-content-notes`, dry run only): "would import (audio complete, warnings: recently_changed; audio_ignored: result.json, the-work-of-staying-title.mp3, the-work-of-staying.m3u)", "dry run: valid, would upload and publish"; 1 imported, with audio 1. Read-only import (`story-kit import-scriptorium`, out `.claude/temp/REQ-0039/polish1/packs`): 12/12 chapters, 12/12 audio, categories dystopian-futures + literary, byline Mara Kestrel, minAge 16, series `what-kind-of-world` index 1; blurb in `text/en.json` starts "Book 1 of What Kind of World." (after polish 1). packHash sha256:f13c82ba... (before polish: 5f32ad95...).
- The real `add-book` waits for TAL-0071: age_band 16+ would shelve the book as a children's book today.

## Published 2026-12-19

- Live: https://app.talelibrary.com/read/the-work-of-staying
- Product: books; format novella; categories dystopian-futures, literary
- Revision id: 8ea3c6f1-dc40-4fdd-9c81-cbf9551e5aea; published at 2026-12-19T20:23:29.915Z
- Audio: 12 chapter tracks, 172 min; EPUB true
- Series: What Kind of World (book 1 of 2); min age 16; content note set
- Published by add-book --prod from taleidea master (REQ-0042); kit commit 1fa4639.

## 2026-12-20 read-along revision (TAL-0073)

- Revision id: 7dcc01fa-21b4-4f88-894f-0bac23e69c20 (replaces 8ea3c6f1-dc40-4fdd-9c81-cbf9551e5aea); live, GET /v1/stories/the-work-of-staying 200
- Pack hash: sha256:0876fccaebea91d1e8f9cb7e881412b32edeaee0c0b7596aa1b3d2aa06e6014b (equals the local packHash; the publish endpoint answers already_published with this revision for it)
- Categories: dystopian-futures, literary (unchanged)
- Chapter 12 now has read-along: the afterword "The research behind this story" (c12.p058-p072; the crisis note c12.p056 stays timed) stays in the text but is not timed. Audio unchanged.
- Uploaded by `add-book the-work-of-staying --prod --no-import` from taleidea master 2ded2cc (merge of TAL-0073), exit 0; log taleidea/.claude/temp/pub/tal0073-the-work-of-staying.log.
- Not yet checked by a person: chapter 12 highlight in the web reader (UNTESTED).
