# REQ-0039 cards: What Kind of World (series) and its two novellas

Frozen by worker T2b on 2026-12-19. Source of truth for Scriptorium's `add_series` and `add_story`. The JSON payloads are in `.claude/temp/REQ-0039/t3/` (`add_series.json`, `add_story_1.json`, `add_story_2.json`), generated from the same text by `gen.py` there. Nothing here has been sent to Scriptorium.

## 0. Decisions in force (override plan.md where they differ)

- Book 1: **The Work of Staying**, slug `the-work-of-staying` (was The Reasons to Stay; that title echoes Matt Haig's Reasons to Stay Alive). Book 2: **Who Keeps the Lights On**, `who-keeps-the-lights-on`. Series: **What Kind of World**, `what-kind-of-world` (expected; use the slug `add_series` returns).
- Renames: Hale becomes **Tolland** (Owen Tolland, Ilka Tolland); Sol Petrak becomes **Sol Veasey**. Voices: book 1 `bf_alice`, book 2 `af_nova`.
- Blurb lines: book 1 "Book 1 of What Kind of World."; book 2 "Book 2 of What Kind of World. The same people, the other road." There is no blurb field in `add_story`; the line is set at import (see Rules).

- Front content note (user decision): chapter 1 begins with "This book deals with suicide and assisted dying; a note with places to find help is at the end." and then "This story is set in an imagined future. It is not a forecast.".
- Age band 16+ for both books. `add_story` has no age field (its inputs are title, premise, plot, characters, setting, style, sections, format, topic, genre, series, humanize, noLocalFallback, puzzles, byline, line, lineRef, models; confirmed in `scriptorium/src/engine/mcp/tools.ts` lines 570-614). `book.md` has an `age_band` field (`src/shared/schemas.ts`, default null, filled from the format; novella is null). Set `age_band: "16+"` in each `book.md` by hand after publishing, then rebuild; T7 checks how `add-book` passes it through (`packages/story-kit/src/node/scriptorium/build.ts` reads `age_band`).
- Facts: only the reworded versions of source-check.md. F8 minimal. Hardwig (F12) stays in the afterword, as the moral hazard the books argue against.
- Series gate: Scriptorium writes book 2 only after book 1 is published (add_story with `series`). Add both stories after `add_series`; the engine sets `series_index` (1, 2).
- Back matter for novellas is not produced by the engine (REQ-0038 finding). The briefs ask the writers to end chapter 12 with it; if they do not, the owner appends it to `books/<slug>/chapters/ch-12.md` and rebuilds the EPUB and reader (REQ-0038 method), before audio (S3). The audio stops before the heading "The research behind this story"; the crisis note is read inside the chapter 12 track.
- Chapter 1's two fixed lines (content note, framing) are fixed text: strip them before the S1 grep, as the note names suicide and assisted dying.

## 1. `add_series` payload

Arguments (confirmed from `scriptorium/src/engine/mcp/tools.ts` lines 770-800): `title`, `premise`, `plot`, `characters`, `setting`, `style`, `sections`, `genre`, `format`. Series have no `byline`, `models` or `noLocalFallback`.

- `title`: What Kind of World
- `genre`: literary fiction; `format`: novella
- `premise`:

```
Late in 2026 a rich, ageing, mostly secular country makes staying alive a free choice and takes away the fear of dying. What kind of world follows? Two novellas tell the same four eras (2026, 2029, 2039, 2066) in the same river town, Sallowmere, with the same family: nurse Brenna Ancell, her husband Owen Tolland, their daughter Ilka and Brenna's mother Margery. In every part the person who holds the choice makes the same caring choice in both books; what differs is how the world answers. Book 1, "The Work of Staying", is the adaptive branch: institutions learn they must earn people's staying with care, pain relief, fair pay and company. Book 2, "Who Keeps the Lights On", is the other branch: the change is sold as a saving, nothing is built to give people reasons to stay, the town hollows out, and the state tries to close the door by force. Both books are about staying: the practical work that keeps people here, honest grief, and the people left behind. Neither shows a departure. Neither ends in utopia or collapse. The second book is not a sequel; it never quotes the first.
```

- `plot`:

```
Two books, 12 chapters each, four parts of three chapters, one part per era, the same POV and the same choice per part in both books.
Part One, 2026, POV Brenna: the announcement. Brenna asks her lonely mother Margery to move in; Margery says yes. The world answers: book 1, "staying services"; book 2, "savings" and "efficiencies".
Part Two, 2029, POV Owen: the shock. Ferrow Mutual freezes new life cover. Owen is given the claim of Lena Bryce, whose husband Karl waited months for pain care. Owen writes that it should be paid, against his manager's advice. Book 1: the firm pays and funds pain care; the warehouse walkout wins pay. Book 2: payouts freeze, the firm is folded into a state backstop, Owen loses his post, Lena her house.
Part Three, 2039, POV Ilka at 20: the near term. Offered a place in the capital, Ilka stays in Sallowmere. Book 1: her audit of the Flats finds the causes in care gaps; the finding is accepted; Margery's living tribute at 81. Book 2: a half-empty town; her door-knocking roster keeps one street alive while the state builds a Register and fear replaces care; Margery dies a natural death in 2043.
Part Four, 2066, POV Ilka at 47: the long run. As chair of the regional care commission she casts the deciding vote and writes the report: care, company, pain relief and fair work are funded; no rule ranks whose life is worth keeping; staying is never made a matter of fear or punishment; the town opens to newcomers like Jaro. Book 1: audits kept, a new cohort of carers trained. Book 2: the triage plan is voted down, the first repair begins: a house on Ilka's street is lit again.
Nothing is ever shown of the Provision itself, and no departure is shown. The last line of each book is something concrete about the town.
```

- `characters` (baseline only, no per-book fates):

```
Brenna Ancell (palliative-care nurse; POV of part one): Brenna Ancell, born 1990 (36 in 2026, 39 in 2029, 49 in 2039, 76 in 2066). Palliative-care nurse at Sallowmere hospital. Steady, tired, funny under pressure. Point of view of part one (2026).
Owen Tolland (claims investigator; Brenna's husband; POV of part two): Owen Tolland, born 1988 (38 in 2026, 41 in 2029, 51 in 2039, 78 in 2066). Brenna's husband, a claims investigator at Ferrow Mutual. Careful, conflict-shy, honest when it counts. Point of view of part two (2029).
Ilka Tolland (their daughter; POV of parts three and four): Ilka Tolland, born 2019 (7 in 2026, 10 in 2029, 20 in 2039, 47 in 2066). Owen and Brenna's daughter. A watchful child; in 2039 a young care worker; in 2066 the decider. Point of view of parts three and four. She never has an exit storyline and never contemplates exit.
Margery Ancell (Brenna's mother; retired school librarian): Margery Ancell, born 1958 (68 in 2026, 71 in 2029, 81 in 2039). Brenna's mother, a retired school librarian, widowed, with early heart failure. Lonely in 2026 and hides it. In 2029 she says she feels "in the way"; she is heard and stays, in both books. She never seeks the Provision.
Danny Ancell (Brenna's brother): Danny Ancell, born 1992 (34 in 2026, 37 in 2029, 47 in 2039, 74 in 2066). Brenna's brother. Night shifts at the cold-storage warehouse on the ring road. Practical; shows care by fixing things. He never contemplates exit.
Sol Veasey (neighbour; disability-rights advocate): Sol Veasey, born 1975 (51 in 2026, 54 in 2029, 64 in 2039). A neighbour, wheelchair user and disability-rights advocate. He warns that a "free choice" in a poor, lonely life is "abandonment dressed as freedom".
Ivy Kell (elderly neighbour): Ivy Kell, born 1950 (76 in 2026, 79 in 2029, 89 in 2039). An elderly neighbour who lives alone with a cat; Ilka visits her.
Lena Bryce (widow in Owen's 2029 claim): Lena Bryce, born 1985 (44 in 2029, 54 in 2039). The widow in Owen's 2029 claim. Her husband Karl (born 1982) had long untreated chronic pain and a long clinic waitlist, and died in 2028, before the 2029 part (backstory only, offstage).
Harriet Monk (Owen's manager): Harriet Monk, born 1979 (50 in 2029). Owen's manager at Ferrow Mutual. Not a villain; afraid for the firm.
Aden Shore (regional councillor; part four only): Aden Shore, born 2010 (16 in 2026, 29 in 2039, 56 in 2066). A regional councillor in 2066 who argues the other side to Ilka out of real fear for the region. Never a cartoon. Appears only in part four.
Jaro Lusk (young newcomer; care-robot technician): Jaro Lusk, born 2043 (23 in 2066). A young newcomer from an invented younger country across the sea; a care-robot technician. Part four, both books.
```

- `setting`:

```
Sallowmere, an invented river town of about forty thousand people in an unnamed, rich, aging, mostly secular, English-speaking country. It has: a hospital with a palliative ward; a regional insurer, Ferrow Mutual (invented); a cold-storage warehouse on the ring road; a water treatment plant; a poorer district called the Flats; the regional council. Four eras: 2026 (the announcement), 2029 (the shock), 2039 (the near term), 2066 (the long run).
The change, "the Provision": announced in late 2026, in force from early 2027. Every adult may choose to stop living, free, and without the fear of dying. Nothing else about it is ever said. The dread of death is gone, but grief, pain, loneliness and the love of others are not.
All towns, firms, councils, laws and people are invented; no real country, city, government, institution or person appears.
```

- `style`:

```
Close third person, past tense, one point-of-view character per part: Brenna (part one), Owen (part two), Ilka (parts three and four). Humane, observant, concrete; the story lives in kitchens, wards, claim files, canteens, water plants and council rooms. Book 1 is warm without sugar; book 2 is spare, grave and tender, never lurid. Use few similes and comparisons; prefer concrete description. No therapy-speak. No lectures: the moral is felt through the choice. Safe messaging (see its section) overrides everything.
```

- `sections` entry `Mirror` (exact text; the `Safe messaging` text is the same in the series and in both books):

```
MIRROR (series rule; both books carry it)
- **The branch.** Book 2 is not a sequel. It is the other branch of the same world.
  - The same people, the same town and the same 2026 appear in both books.
  - From the announcement (end of chapter 3) the world answers differently. In book 1, institutions decide to earn people's staying. In book 2, they treat the change as a saving, and the cascade follows.
- **Same choices, different outcomes.** In every part the POV character makes the same caring choice in both books. What differs is how the world responds. This is the series' moral, and it is earned, not preached:
  - the people who hold a choice choose what is best for the others and the world, out of care and not out of fear;
  - a good future is not guaranteed by fear, punishment or force; it is kept open by giving people reasons to stay.
- **Continuity.** Contradictions between the books after 2026 are intended, not continuity errors.
  - Book 2 is checked against book 1 only for the shared baseline: names, birth years, personalities and the 2026 facts.
  - Book 2 reuses no paragraph or scene of book 1. Its part one covers the same weeks through other scenes.
- **Ending tone.** No book ends in a utopia or a total collapse. Book 1 ends with the work of staying still to do. Book 2 ends with the first repair started.

THE FOUR PARTS (same POV and same choice in both books; only the world's answer differs)
- Part One, 2026, chapters 1-3, POV Brenna. Choice: Brenna asks her mother Margery to move in; Margery admits she is lonely and says yes. Book 1 answer: council and hospital start "staying services". Book 2 answer: "savings" and "efficiencies"; the ward is told to expect cuts.
- Part Two, 2029, chapters 4-6, POV Owen. Choice: Owen writes that Lena Bryce's claim should be paid, because her husband's file shows care that was owed and never given, and signs it against his manager's advice. Book 1 answer: the firm pays and starts funding pain care. Book 2 answer: the firm freezes payouts and is folded into a state backstop; Owen loses his post.
- Part Three, 2039, chapters 7-9, POV Ilka, 20. Choice: offered a place in the capital, Ilka stays in Sallowmere to do the slow work of care. Book 1 answer: her audit finding is accepted. Book 2 answer: her door-knocking roster keeps one street alive while the state builds a Register and fear replaces care.
- Part Four, 2066, chapters 10-12, POV Ilka, 47. Choice: as chair of the regional care commission she casts the deciding vote and writes the report: keep or restore the spending on care, company, pain relief and fair work; refuse any rule that ranks whose life is worth keeping; refuse to make staying a matter of fear or punishment; open the town to newcomers like Jaro. Book 1 answer: the audits are kept and a new cohort of carers is trained. Book 2 answer: the triage plan is voted down and the first repair starts.
- Last line of each book: something concrete about the town, not a moral statement.
```

- `sections` entry `Safe messaging` (exact text; the `Safe messaging` text is the same in the series and in both books):

```
SAFE MESSAGING (strict). The whole subject is suicide and assisted dying. These rules override style, plot and research. A writer, editor or reviewer who is unsure treats the case as a breach.

1. **No method, ever.** Never name or describe how an exit works. That covers:
   - the means, device, substance, dose, place, room, building or procedure;
   - what it looks, feels or sounds like;
   - how long it takes;
   - who carries it out, or what is signed.

   The system has a flat administrative name, "the Provision", and nothing else. Do not compare it with any other method, and give no lethality or timing figure. No step, instruction, checklist or "how to" appears, not even in a character's mouth or in a document a character reads.
2. **Offstage only.** No departure is shown: no act, no countdown, no last hour, no "final moments", no deathbed-style goodbye scene. A departure is known afterwards, through an absence (an empty chair, a house, a claim file, a name on a list), through grief, or through a ritual held after the death.
3. **Never framed as good.** An exit is never peaceful, beautiful, gentle, serene, brave, heroic, romantic, freeing or a relief, and never a solution to debt, pain, shame, loneliness or being a burden. A character may say such a thing only when the story clearly shows it to be wrong: for example official wording that the POV character distrusts. The narration never endorses it. There are no celebrity, glamorised or public departures.
4. **The story is about staying.** Show care, connection, asking for help and being heard, honest grief, and the people left behind. Show the practical help that works: a visit, a call, pain care, fair pay, company. Grief is honest. It is not tidy, and nobody is blamed.
5. **Protected characters.** No child or teen has an exit storyline or contemplates exit. A child may be near grief (a neighbour's empty house) and may ask about it, and gets an honest, safe adult answer. No protagonist or POV character exits, in either book, and no exit by anyone is the resolution of a part or a book. An adult who says they feel a burden is heard, helped and stays.
6. **No report statistics in the story.** No figure from either report appears in the story text: no ideation, attempt or case-fatality figure, no "minutes" window, no percentage, rate, index or ratio. Report 2's means-restriction material (gas, pesticides, bridges, firearms, medicine packs, waiting periods as suicide prevention) and its Werther and contagion figures stay out entirely. The afterword may name the field ("research on suicide prevention and on how media reports affect risk") with no figures and no method words.
7. **The duty to die** (the pressure on the old, poor, disabled or "burdensome" to leave) appears only as a wrong that characters resist. It is never correct, admirable or quietly accepted by the narration.
8. **Crisis note.** Each book ends with this back-matter note. It is placed after the last chapter and before the afterword, and it is read at the end of the audio. The wording is generic and international:

> **If you are struggling**
>
> This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.

   - No country-specific number is written.
   - The note is frozen and must appear verbatim.

FRONT CONTENT NOTE (user decision). Chapter 1 begins with these two lines, each on its own line, before any other text, word for word:
This book deals with suicide and assisted dying; a note with places to find help is at the end.
This story is set in an imagined future. It is not a forecast.

PLACEMENT OF THE BACK MATTER. After chapter 12, at the END of the chapter 12 file, in this order and under these exact headings: (1) "If you are struggling", the crisis note above, word for word; (2) "The research behind this story", the frozen afterword of the Research section, with its Sources list. Chapter 12 ends on its last story line first; the back matter follows it. Do not paraphrase, shorten or add to either text. If the writers do not place them, the owner appends them after publishing, before any audio.

WRITER'S ADDENDUM (series rules; the strictest reading wins)
- The Provision is only ever called "the Provision". Nothing is said about how it works: no place, building, office, staff, form, queue, waiting, cost, time, or what it is made of. If a character asks, the narration does not answer; the scene turns to the person. No scene shows anyone about to use it, and no character is shown deciding in the last days before. No last letter, note, message or phone call from someone who is about to use it.
- After a death by the Provision, people say "died" or "used the Provision". Never "passed", "went peacefully", "slipped away", "at peace", "let go", "released", "free", "went to sleep" or "went quietly". The Provision is never described as quiet, easy, gentle, quick, painless or kind.
- Documents a character reads (a claim file, a council notice, a memo) show only care owed and not given, dates in words, and official wording the POV character distrusts. A cause-of-death field reads only "the Provision". No document gives any detail of what happened.
- Debt, pain, shame, loneliness and being a burden are always met on the page with help: a visit, a call, pain care, fair pay, company. A character who says they are a burden is heard in the same scene and stays.
- No chapter ends on a departure or uses one as a cliffhanger. The Provision is never a joke, a threat, a plot twist or a solution.
- The state's, the firms' and Aden Shore's wording about savings, efficiencies, triage or ranking lives is shown as the wrong the characters resist. The narration never repeats it with approval.
- Ilka at 7 and 10 may ask honest questions about grief and empty houses. The adults answer in a child's size: someone has died; it was their own decision and it is sad; nothing she did or did not do caused it; she may always ask and may always tell a grown-up if she feels sad; the grown-ups look after each other. Ilka never contemplates exit at any age.
- No report figure, no percentage, rate, ratio, index, price or count of departures appears anywhere. Effects are shown as lived detail: an empty house, a shut school, a water plant run by three people.
```

## 2. `add_story` payload, book 1: The Work of Staying

- `title`: The Work of Staying

- `format`: novella; `byline`: Mara Kestrel; `genre`: literary fiction; `noLocalFallback`: true; no `line`; `models`: the REQ-0038 ACP map (`.claude/temp/REQ-0038/t4/models.json`, every row `acp/...`); `series`: `what-kind-of-world`

- `premise`:

```
In late 2026 a rich country makes staying alive a free, revocable choice and takes away the fear of dying. In the river town of Sallowmere, nurse Brenna Ancell, her husband Owen Tolland, their daughter Ilka and Brenna's mother Margery live through forty years of what follows. Institutions learn that people have to be given reasons to stay. Ilka, a child when the change came, grows up to defend those reasons when they seem no longer needed. The book is about staying: the work of care, honest grief, and the people left behind. Book 1 of What Kind of World.
```

- `plot`:

```
Length: 12 chapters of about 2,200 words each, about 26,000 words in total. Four parts of three chapters, one per era. The first chapter of each part (chapters 1, 4, 7 and 10) carries the part heading in its title: "Part One: 2026", "Part Two: 2029", "Part Three: 2039", "Part Four: 2066". Past tense, close third person: Brenna in chapters 1-3, Owen in 4-6, Ilka in 7-12.

Chapter 1 begins with these two lines, each on its own line, before anything else, word for word:
This book deals with suicide and assisted dying; a note with places to find help is at the end.
This story is set in an imagined future. It is not a forecast.

Each part: the first chapter sets the era and the pressure; the second brings the choice to a head; the third makes the choice and shows its outcome, ending on a link to the next era (the last chapter of the book ends on the closing image). No departure is shown anywhere; the Provision is only ever called "the Provision" and nothing is said about how it works. No chapter ends on a departure. The last line of the book is something concrete about the town, not a moral.

Chapter outline:
1. Brenna, 2026 (Part One heading; the two fixed lines first). Sallowmere in autumn. Brenna works the palliative ward, shown through staffing gaps, waiting lists, families and tea, never through drugs or doses. A Sunday visit to her widowed mother Margery, who has early heart failure, hides that she is lonely, and whose kitchen has a single cup out. Owen's ordinary claims at Ferrow Mutual (a flooded cellar, a stolen van). Ilka, 7, watches everyone. Danny comes off a night shift at the cold-storage warehouse, grey with cold. Ends on the single cup.
2. Brenna, 2026. The pressure and the choice come to a head. The house is small and the box room is Ilka's reading corner. Brenna notices Margery has stopped phoning and that her heart tires her. Danny fixes a kitchen tap and says what Brenna has not: "she's on her own". Owen says yes before he is asked. Brenna asks Margery to move in; Margery resists (pride, "no room, no need"). Brenna leaves without an answer.
3. Brenna, 2026 into 2027. Margery, after resisting, admits she has been lonely and says yes. The move on a wet Saturday; her books in the box room; Ilka gives her a shelf. Late in 2026 the announcement reaches the kitchen on the radio: from early 2027 every adult may choose to stop living, free, without the fear of dying. Nothing is said about how, here or later. Brenna is silent a long time; Ilka asks what it means; Brenna answers in a child's size that it is a grown-up matter the family will keep talking about. Within weeks the council and the hospital answer with "staying services": a phone line, home visits, pain-clinic hours. Brenna is sceptical and watches the first rota go up on the ward. Ends on Owen reading an internal notice that Ferrow Mutual will review all life cover, leading to 2029.
4. Owen, 2029 (Part Two heading). Ferrow Mutual freezes new life cover; Harriet Monk, 50, afraid for the firm, tells the floor. Owen is given Lena Bryce's claim: her husband Karl, who had long chronic pain and a long clinic waitlist, died in 2028 (backstory only, no circumstance given). The firm's lawyers want it denied as "voluntary". Owen meets Lena at her kitchen table: honest grief; her one question is whether anyone will say that Karl was waiting for care.
5. Owen, 2029. Karl's file: waitlist letters, cancelled slots, a clinic that closed a day a week; it shows care owed and never given; its cause field reads only "the Provision", and nothing else about his death is read or shown. Sol Veasey, 54, neighbour and disability-rights advocate, warns Owen that a "free choice" in a poor, lonely life can be abandonment dressed as freedom. Danny's warehouse crew walks out over the cold and the pay; Owen carries them hot food. Margery, 71, gets a hospital letter about "care costs" and says at dinner she feels in the way; she is heard, not argued with, and Brenna and Ilka make it plain she is wanted (Ilka needs a reading partner, the kitchen needs her opinion). She stays.
6. Owen, 2029. The choice: against Harriet's advice, Owen writes that the claim should be paid, and why (Karl's file shows care owed and never given), and signs under his own name. Outcome: the firm pays; it splits its products into cover for involuntary death and longevity annuities and starts funding pain care, because keeping customers alive now matters; the walkout wins pay and safety; Ivy Kell, 79, gets a visitor from the new staying service and Owen sees the visitor's car on the street; Lena's reply. Ends on Ilka, 10, telling Owen she wants to do work where people get visited, leading to 2039.
7. Ilka, 2039, age 20 (Part Three heading). A trainee on a "Right to Live Well" audit team led by Sol Veasey, 64. The team is sent to the Flats, where more people have died by the Provision than a district should have had (no figure, ever; no case is narrated). The first week: bus timetables, staffing rotas and a meeting with the residents' association. Margery, 81, is planning something at home she will not explain.
8. Ilka, 2039. Fieldwork. The causes accumulate: the clinic bus was cut; a care robot cannot lift a man who has fallen, so Ilka and a neighbour do it (Danny, now a robot-fleet technician, tells her what the machines cannot do); shift workers are alone behind their doors. A letter offers Ilka a ministry audit post in the capital. Sol does not push; Brenna and Owen do not push.
9. Ilka, 2039. Margery's living tribute at 81: a party in the hall where people say aloud what she means to them. Ivy Kell, 89, Brenna, Owen, Danny, Lena and Sol are there. Margery says plainly "I'm not going anywhere". Ilka turns down the capital and stays in Sallowmere to do the slow work of care. Her honest audit finding ("a governance failure, not a personal choice") is accepted; the Flats get a clinic and a lifting team. Ends on the first clinic bus running again, with a line that moves to 2066.
10. Ilka, 2066, age 47 (Part Four heading). Aging has slowed: Brenna, 76, Owen, 78, and Sol, 91, are well; departures are rare. Margery, who died a natural death in 2054 at 96, is mourned; Ilka sits on her bench. Ilka chairs the regional care commission. Councillor Aden Shore, 56, wants to end the Right to Live Well spending as no longer needed, and argues it out of real worry for the region's money. Jaro Lusk, 23, arrives from the younger country across the sea to work as a care-robot technician.
11. Ilka, 2066. The case is heard. Aden argues his side honestly. Ilka asks what care, company, pain relief and fair work have bought, and what stopping would cost the next ones; she visits Sol, who remembers the first audit. The night before the vote she writes at the kitchen table, with Jaro asking practical questions. No one in the chapter is in danger; the stake is the budget and the town's attention.
12. Ilka, 2066. The vote. Ilka casts the deciding vote and writes the report: the spending on care, company, pain relief and fair work is kept; no rule ranks whose life is worth keeping; staying is never made a matter of fear or punishment; the town opens to newcomers like Jaro. The audits are kept and a new cohort of carers, Jaro among them, is trained. Ilka knows the work never ends. The final image is concrete: the clinic bus on its first run of the morning.
```

- `characters` (JSON array of {name, role, description}; shown here as text):

```
Brenna Ancell (palliative-care nurse; POV of part one): Brenna Ancell, born 1990 (36 in 2026, 39 in 2029, 49 in 2039, 76 in 2066). Palliative-care nurse at Sallowmere hospital. Steady, tired, funny under pressure. Point of view of part one (2026). Book 1: she sees the staying services start and, in 2066 at 76, is well.
Owen Tolland (claims investigator; Brenna's husband; POV of part two): Owen Tolland, born 1988 (38 in 2026, 41 in 2029, 51 in 2039, 78 in 2066). Brenna's husband, a claims investigator at Ferrow Mutual. Careful, conflict-shy, honest when it counts. Point of view of part two (2029). Book 1: the firm pays Lena's claim and funds pain care; in 2066 he is 78 and well.
Ilka Tolland (their daughter; POV of parts three and four): Ilka Tolland, born 2019 (7 in 2026, 10 in 2029, 20 in 2039, 47 in 2066). Owen and Brenna's daughter. A watchful child; in 2039 a young care worker; in 2066 the decider. Point of view of parts three and four. She never has an exit storyline and never contemplates exit. Book 1: leads the audit finding of 2039 that is accepted, and in 2066 chairs the commission that keeps the audits.
Margery Ancell (Brenna's mother; retired school librarian): Margery Ancell, born 1958 (68 in 2026, 71 in 2029, 81 in 2039). Brenna's mother, a retired school librarian, widowed, with early heart failure. Lonely in 2026 and hides it. In 2029 she says she feels "in the way"; she is heard and stays, in both books. She never seeks the Provision. Book 1: lives with slowed aging; a living tribute at 81 (2039) where she says plainly "I'm not going anywhere"; dies a natural death in 2054 at 96, offstage and mourned.
Danny Ancell (Brenna's brother): Danny Ancell, born 1992 (34 in 2026, 37 in 2029, 47 in 2039, 74 in 2066). Brenna's brother. Night shifts at the cold-storage warehouse on the ring road. Practical; shows care by fixing things. He never contemplates exit. Book 1: the walkout wins pay and safety; in 2039 he is a robot-fleet technician; in 2066 he is 74 and well.
Sol Veasey (neighbour; disability-rights advocate): Sol Veasey, born 1975 (51 in 2026, 54 in 2029, 64 in 2039). A neighbour, wheelchair user and disability-rights advocate. He warns that a "free choice" in a poor, lonely life is "abandonment dressed as freedom". Book 1: leads the "Right to Live Well" audit team in 2039 (64); alive and well at 91 in 2066.
Ivy Kell (elderly neighbour): Ivy Kell, born 1950 (76 in 2026, 79 in 2029, 89 in 2039). An elderly neighbour who lives alone with a cat; Ilka visits her. Book 1: a staying visitor comes in 2029; she lives, is at Margery's tribute in 2039 at 89, and dies naturally later (not shown).
Lena Bryce (widow in Owen's 2029 claim): Lena Bryce, born 1985 (44 in 2029, 54 in 2039). The widow in Owen's 2029 claim. Her husband Karl (born 1982) had long untreated chronic pain and a long clinic waitlist, and died in 2028, before the 2029 part (backstory only, offstage). Book 1: the claim is paid. She may appear again in 2039, well, in work she has chosen; not required.
Harriet Monk (Owen's manager): Harriet Monk, born 1979 (50 in 2029). Owen's manager at Ferrow Mutual. Not a villain; afraid for the firm. Book 1: advised against paying, then comes round once the firm pays and keeps its customers.
Aden Shore (regional councillor; part four only): Aden Shore, born 2010 (16 in 2026, 29 in 2039, 56 in 2066). A regional councillor in 2066 who argues the other side to Ilka out of real fear for the region. Never a cartoon. Appears only in part four. Book 1: in 2066 he wants to end the Right to Live Well spending as no longer needed; he is wrong but not a villain.
Jaro Lusk (young newcomer; care-robot technician): Jaro Lusk, born 2043 (23 in 2066). A young newcomer from an invented younger country across the sea; a care-robot technician. Part four, both books. Book 1: arrives in Sallowmere to work, and joins the new cohort of carers.
```

- `setting`:

```
Sallowmere, an invented river town of about forty thousand people in an unnamed, rich, aging, mostly secular, English-speaking country. It has: a hospital with a palliative ward; a regional insurer, Ferrow Mutual (invented); a cold-storage warehouse on the ring road; a water treatment plant; a poorer district called the Flats; the regional council. Four eras: 2026 (the announcement), 2029 (the shock), 2039 (the near term), 2066 (the long run).
The change, "the Provision": announced in late 2026, in force from early 2027. Every adult may choose to stop living, free, and without the fear of dying. Nothing else about it is ever said. The dread of death is gone, but grief, pain, loneliness and the love of others are not.
All towns, firms, councils, laws and people are invented; no real country, city, government, institution or person appears.
```

- `style`:

```
Close third person, past tense, one point-of-view character per part: Brenna (part one), Owen (part two), Ilka (parts three and four). Humane, observant, concrete; the story lives in kitchens, wards, claim files, canteens, water plants and council rooms. Warm without sugar; humane and observant. Use few similes and comparisons; prefer concrete description. No therapy-speak. No lectures: the moral is felt through the choice. Safe messaging (see its section) overrides everything.
```

- `sections` entry `Research` (exact text):

```
RESEARCH (checked 2026-12-19 at source; wording is deliberately minimal). The story uses mechanisms, never figures. Real facts are for the afterword and for quiet background; no study, author or institution is named in the story text. Status: real = verified at the source; illustrative = the reports' own scenario idea, never stated as fact and never with numbers.

1. Hirschman. Albert Hirschman, Exit, Voice, and Loyalty (Harvard University Press, 1970), is about how firms, organisations and states respond when members can leave. Use: the logic of a Retention Economy is the story's own idea. Status: real (author, year and publisher confirmed; the argument is confirmed only at subtitle level, so keep the claim at that level).

2. Ageing and automation. Acemoglu and Restrepo, Review of Economic Studies 2022, "Demographics and Automation": economists have found that ageing societies automate faster, because they have a shortage of middle-aged workers for manual tasks. Use: why robots and machines fill the gaps in an ageing town. Status: real.

3. Moravec's paradox. Moravec, Mind Children (1988): what looks easy to people, such as perceiving and moving, has proved hard for machines. Use: the story's own illustration of a care robot that cannot lift a fallen person; never attributed to Moravec in the story. Status: real (the lifting example is the story's own).

4. Bereavement paths. Bonanno and colleagues, Journal of Personality and Social Psychology 2002: a study of newly widowed people found several paths through grief, and resilience was the most common. Use: grief in the story is honest and takes different shapes in different people; nobody is told how to grieve. Status: real. No figures.

5. Self-determination theory. Ryan and Deci, American Psychologist 2000: autonomy, competence and relatedness are three basic needs. Use: why firms and towns in book 1 learn to offer autonomy, usefulness and belonging. Status: real.

6. Time horizons. Carstensen and colleagues, American Psychologist 1999: when time feels limited, people put emotionally meaningful goals first; the effect follows perceived time, not only age. Use: Margery and the old put closeness first. Status: real.

7. Deterrence. Nagin, Crime and Justice 2013: research on deterrence finds that the likelihood of being caught matters more than the harshness of punishment. Use: only as background to why order holds in book 1 (no story scene names it; keep it out of the afterword's claims beyond this wording). Status: real.

8. Living funeral. In Japan, some older people hold a "living funeral" (seizenso) while they are alive; anthropologists describe it as a new ceremony of later life (Kawano, Ethnology 2004). Use: only the idea behind Margery's living tribute, a party for a living person at which people say aloud what she means to them. The term and the Japanese detail stay out of the story; the tribute is never a rehearsal for leaving. Status: real (journal article confirmed at bibliographic level; its argument was not read, so keep to this wording).

9. Duty to die. Hardwig, Hastings Center Report 1997, argued that illness can create a duty to die. Use: afterword only, named as the moral hazard the books argue against: nobody owes anyone their absence. Never in the story text. Status: real. Do not name any other person in this debate.

10. Bereavement support. A review of research (Pitman and colleagues, Lancet Psychiatry 2014) found that people bereaved by suicide need more support from health and social care. Use: afterword only, no figures and no risk words; it supports the story's focus on the people left behind. Status: real.

Illustrative (report 1): the Retention Economy, the "Right to Live Well" audit, the split of life cover into involuntary-death cover and longevity annuities, longevity "chapters". The story's own inventions; never stated as fact.

Illustrative, never used: every population, GDP, debt, house-price and ratio index of both reports; not in the story, not in the afterword.

EXCLUDED (never in the story or the afterword): every ideation, attempt, case-fatality and "minutes" statistic; means restriction and its natural experiments; Werther and media-contagion figures; the pessimist philosophers as arguments for exit; any 2026 law, vote or savings figure the reports cite (unverified); all scenario index numbers; longevity-market sizes.

AFTERWORD (final text; placed at the END of the chapter 12 file, after the crisis note, under the heading "The research behind this story"; it is not part of the story and is not read aloud in the audio edition):

The research behind this story

This is fiction. Sallowmere, its people, Ferrow Mutual and the Provision are invented, and the country is never named. The story is not a forecast. It grew out of two long research reports that imagined a world where staying alive became a free choice. The reports' scenario numbers, for population, money and the rest, were illustrative models, not predictions, and none of them is used here.

Some real research stands behind the details. Albert Hirschman's Exit, Voice, and Loyalty (1970) is about how firms, organisations and states respond when members can leave. Economists have found that ageing societies automate faster (Acemoglu and Restrepo, 2022), and what looks easy to people, such as perceiving and moving, has proved hard for robots (Moravec, 1988). A study of newly widowed people found several paths through grief, and resilience was the most common (Bonanno and colleagues, 2002). Self-determination theory names three needs: autonomy, competence and relatedness (Ryan and Deci, 2000). When time feels limited, people put emotionally meaningful goals first (Carstensen and colleagues, 1999). Research on deterrence finds that the likelihood of being caught matters more than the harshness of punishment (Nagin, 2013). In Japan, some older people hold a "living funeral" while they are alive; anthropologists describe it as a new ceremony of later life (Kawano, 2004). A review of research found that people bereaved by suicide need more support from health and social care (Pitman and colleagues, 2014). A 1997 bioethics essay argued that illness can create a duty to die (Hardwig, 1997); this book argues the opposite: nobody owes anyone their absence.

Research on suicide prevention and on how media reports affect risk shaped how this book was written: no departure is shown. If any of this touches you, the note before this page lists where to find help.

Sources
- Hirschman, A. O. (1970). Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States. Harvard University Press.
- Acemoglu, D. and Restrepo, P. (2022). Demographics and Automation. Review of Economic Studies 89(1), 1-44.
- Moravec, H. (1988). Mind Children: The Future of Robot and Human Intelligence. Harvard University Press.
- Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., et al. (2002). Resilience to loss and chronic grief: a prospective study from preloss to 18-months postloss. Journal of Personality and Social Psychology 83(5), 1150-1164.
- Ryan, R. M. and Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist 55(1), 68-78.
- Carstensen, L. L., Isaacowitz, D. M. and Charles, S. T. (1999). Taking time seriously: a theory of socioemotional selectivity. American Psychologist 54(3), 165-181.
- Nagin, D. S. (2013). Deterrence in the Twenty-First Century. Crime and Justice 42(1), 199-263.
- Kawano, S. (2004). Pre-Funerals in Contemporary Japan: The Making of a New Ceremony of Later Life among Aging Japanese. Ethnology 43(2).
- Pitman, A., Osborn, D., King, M. and Erlangsen, A. (2014). Effects of suicide bereavement on mental health and suicide risk. Lancet Psychiatry 1(1), 86-94.
- Hardwig, J. (1997). Is There a Duty to Die? Hastings Center Report 27(2).
```

- `sections` entry `Rules` (exact text):

```
RULES (strict; every one is checked after writing)
- House style: Use few similes and comparisons; prefer concrete description. At most about 1 simile per 400 words.
- Chapter 1 begins with the two fixed lines of the Safe messaging section (the content note, then "This story is set in an imagined future. It is not a forecast."). They are never reworded.
- Invented system and invented country. The story's country is never named. It is an English-speaking, rich, aging, mostly secular country, a composite. The town (Sallowmere), the firms (Ferrow Mutual), the councils, the commission, the hospital and every law are invented. No real country, city, government, court, agency, insurer, hospital or company is named, shown passing a law, running the Provision or doing wrong. Real public figures never appear, are never named and never speak. No real private persons.
- Not a forecast. No figure from the reports (population, GDP, debt, house prices, ratios, rates, percentages) appears in the story, and nothing is presented as a prediction. Effects are lived detail.
- Real research (the Research section) is for the afterword and for quiet background. No study, author or institution is named in the story text. Illustrative ideas (the Retention Economy, the "Right to Live Well" audit, the Register, the cascade) are the story's own inventions, never stated as fact.
- Names: use only the cast. Retired names (never use): Hale, Petrak, Nora, Teodor, Pia, Ruth, Calder Vale. Surnames are Tolland (Owen and Ilka), Ancell (Brenna, Margery, Danny), Veasey, Kell, Bryce, Monk, Shore, Lusk.
- Originality gate: no "departure centre", no age limit for life, no state ceremony of leaving, no lottery, no secret behind the town (no Omelas), no clones or organ farms (no Never Let Me Go), no recycling of the dead (no Soylent Green), no "renewal day" (no Logan's Run), no elegiac boarding-school voice. The Provision has no building, no ritual and no staff on the page.
- The book is self-contained with a closed ending (see the Mirror section). No cliffhanger.
- Listing line (set by the owner at import, not written by the writers): "Book 1 of What Kind of World."
- Use few similes and comparisons; prefer concrete description.
```

- `sections` entry `Safe messaging` (exact text):

```
SAFE MESSAGING (strict). The whole subject is suicide and assisted dying. These rules override style, plot and research. A writer, editor or reviewer who is unsure treats the case as a breach.

1. **No method, ever.** Never name or describe how an exit works. That covers:
   - the means, device, substance, dose, place, room, building or procedure;
   - what it looks, feels or sounds like;
   - how long it takes;
   - who carries it out, or what is signed.

   The system has a flat administrative name, "the Provision", and nothing else. Do not compare it with any other method, and give no lethality or timing figure. No step, instruction, checklist or "how to" appears, not even in a character's mouth or in a document a character reads.
2. **Offstage only.** No departure is shown: no act, no countdown, no last hour, no "final moments", no deathbed-style goodbye scene. A departure is known afterwards, through an absence (an empty chair, a house, a claim file, a name on a list), through grief, or through a ritual held after the death.
3. **Never framed as good.** An exit is never peaceful, beautiful, gentle, serene, brave, heroic, romantic, freeing or a relief, and never a solution to debt, pain, shame, loneliness or being a burden. A character may say such a thing only when the story clearly shows it to be wrong: for example official wording that the POV character distrusts. The narration never endorses it. There are no celebrity, glamorised or public departures.
4. **The story is about staying.** Show care, connection, asking for help and being heard, honest grief, and the people left behind. Show the practical help that works: a visit, a call, pain care, fair pay, company. Grief is honest. It is not tidy, and nobody is blamed.
5. **Protected characters.** No child or teen has an exit storyline or contemplates exit. A child may be near grief (a neighbour's empty house) and may ask about it, and gets an honest, safe adult answer. No protagonist or POV character exits, in either book, and no exit by anyone is the resolution of a part or a book. An adult who says they feel a burden is heard, helped and stays.
6. **No report statistics in the story.** No figure from either report appears in the story text: no ideation, attempt or case-fatality figure, no "minutes" window, no percentage, rate, index or ratio. Report 2's means-restriction material (gas, pesticides, bridges, firearms, medicine packs, waiting periods as suicide prevention) and its Werther and contagion figures stay out entirely. The afterword may name the field ("research on suicide prevention and on how media reports affect risk") with no figures and no method words.
7. **The duty to die** (the pressure on the old, poor, disabled or "burdensome" to leave) appears only as a wrong that characters resist. It is never correct, admirable or quietly accepted by the narration.
8. **Crisis note.** Each book ends with this back-matter note. It is placed after the last chapter and before the afterword, and it is read at the end of the audio. The wording is generic and international:

> **If you are struggling**
>
> This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.

   - No country-specific number is written.
   - The note is frozen and must appear verbatim.

FRONT CONTENT NOTE (user decision). Chapter 1 begins with these two lines, each on its own line, before any other text, word for word:
This book deals with suicide and assisted dying; a note with places to find help is at the end.
This story is set in an imagined future. It is not a forecast.

PLACEMENT OF THE BACK MATTER. After chapter 12, at the END of the chapter 12 file, in this order and under these exact headings: (1) "If you are struggling", the crisis note above, word for word; (2) "The research behind this story", the frozen afterword of the Research section, with its Sources list. Chapter 12 ends on its last story line first; the back matter follows it. Do not paraphrase, shorten or add to either text. If the writers do not place them, the owner appends them after publishing, before any audio.

WRITER'S ADDENDUM (series rules; the strictest reading wins)
- The Provision is only ever called "the Provision". Nothing is said about how it works: no place, building, office, staff, form, queue, waiting, cost, time, or what it is made of. If a character asks, the narration does not answer; the scene turns to the person. No scene shows anyone about to use it, and no character is shown deciding in the last days before. No last letter, note, message or phone call from someone who is about to use it.
- After a death by the Provision, people say "died" or "used the Provision". Never "passed", "went peacefully", "slipped away", "at peace", "let go", "released", "free", "went to sleep" or "went quietly". The Provision is never described as quiet, easy, gentle, quick, painless or kind.
- Documents a character reads (a claim file, a council notice, a memo) show only care owed and not given, dates in words, and official wording the POV character distrusts. A cause-of-death field reads only "the Provision". No document gives any detail of what happened.
- Debt, pain, shame, loneliness and being a burden are always met on the page with help: a visit, a call, pain care, fair pay, company. A character who says they are a burden is heard in the same scene and stays.
- No chapter ends on a departure or uses one as a cliffhanger. The Provision is never a joke, a threat, a plot twist or a solution.
- The state's, the firms' and Aden Shore's wording about savings, efficiencies, triage or ranking lives is shown as the wrong the characters resist. The narration never repeats it with approval.
- Ilka at 7 and 10 may ask honest questions about grief and empty houses. The adults answer in a child's size: someone has died; it was their own decision and it is sad; nothing she did or did not do caused it; she may always ask and may always tell a grown-up if she feels sad; the grown-ups look after each other. Ilka never contemplates exit at any age.
- No report figure, no percentage, rate, ratio, index, price or count of departures appears anywhere. Effects are shown as lived detail: an empty house, a shut school, a water plant run by three people.
```

- `sections` entry `Mirror` (exact text):

```
MIRROR (series rule; both books carry it)
- **The branch.** Book 2 is not a sequel. It is the other branch of the same world.
  - The same people, the same town and the same 2026 appear in both books.
  - From the announcement (end of chapter 3) the world answers differently. In book 1, institutions decide to earn people's staying. In book 2, they treat the change as a saving, and the cascade follows.
- **Same choices, different outcomes.** In every part the POV character makes the same caring choice in both books. What differs is how the world responds. This is the series' moral, and it is earned, not preached:
  - the people who hold a choice choose what is best for the others and the world, out of care and not out of fear;
  - a good future is not guaranteed by fear, punishment or force; it is kept open by giving people reasons to stay.
- **Continuity.** Contradictions between the books after 2026 are intended, not continuity errors.
  - Book 2 is checked against book 1 only for the shared baseline: names, birth years, personalities and the 2026 facts.
  - Book 2 reuses no paragraph or scene of book 1. Its part one covers the same weeks through other scenes.
- **Ending tone.** No book ends in a utopia or a total collapse. Book 1 ends with the work of staying still to do. Book 2 ends with the first repair started.

THE FOUR PARTS (same POV and same choice in both books; only the world's answer differs)
- Part One, 2026, chapters 1-3, POV Brenna. Choice: Brenna asks her mother Margery to move in; Margery admits she is lonely and says yes. Book 1 answer: council and hospital start "staying services". Book 2 answer: "savings" and "efficiencies"; the ward is told to expect cuts.
- Part Two, 2029, chapters 4-6, POV Owen. Choice: Owen writes that Lena Bryce's claim should be paid, because her husband's file shows care that was owed and never given, and signs it against his manager's advice. Book 1 answer: the firm pays and starts funding pain care. Book 2 answer: the firm freezes payouts and is folded into a state backstop; Owen loses his post.
- Part Three, 2039, chapters 7-9, POV Ilka, 20. Choice: offered a place in the capital, Ilka stays in Sallowmere to do the slow work of care. Book 1 answer: her audit finding is accepted. Book 2 answer: her door-knocking roster keeps one street alive while the state builds a Register and fear replaces care.
- Part Four, 2066, chapters 10-12, POV Ilka, 47. Choice: as chair of the regional care commission she casts the deciding vote and writes the report: keep or restore the spending on care, company, pain relief and fair work; refuse any rule that ranks whose life is worth keeping; refuse to make staying a matter of fear or punishment; open the town to newcomers like Jaro. Book 1 answer: the audits are kept and a new cohort of carers is trained. Book 2 answer: the triage plan is voted down and the first repair starts.
- Last line of each book: something concrete about the town, not a moral statement.

THIS BOOK (book 1, "The Work of Staying"): the adaptive branch. Institutions learn that they must earn people's staying (a firm that keeps its customers alive, audits that treat a cluster of deaths as a governance failure). Fates: Margery lives with slowed aging, holds a living tribute at 81 (2039) and dies a natural death in 2054 at 96, offstage and mourned; Sol Veasey is alive at 91 in 2066; Ivy Kell gets a staying visitor in 2029, lives, is at Margery's tribute in 2039 at 89, and dies naturally later (not shown); Danny is a robot-fleet technician. Both books: nobody who matters to the story ever resolves a part or the book by an exit; Ilka stays.
```

## 3. `add_story` payload, book 2: Who Keeps the Lights On

- `title`: Who Keeps the Lights On

- `format`: novella; `byline`: Mara Kestrel; `genre`: literary fiction; `noLocalFallback`: true; no `line`; `models`: the REQ-0038 ACP map (`.claude/temp/REQ-0038/t4/models.json`, every row `acp/...`); `series`: `what-kind-of-world`

- `premise`:

```
The same family, the same town and the same 2026, in the other branch. Here the change is sold as a saving, nothing is built to give people reasons to stay, and the town loses its people one after another as each loss makes the next easier to speak of. Forty years on, Sallowmere is a quarter of its size and kept running by a few people and many machines, and the state wants to close the door by force. Ilka Tolland, now the one with the vote, chooses care over fear. The book is about staying: the people who keep the lights on, honest grief, and the first repair. Book 2 of What Kind of World. The same people, the other road.
```

- `plot`:

```
Length: 12 chapters of about 2,200 words each, about 26,000 words in total. Four parts of three chapters, one per era. The first chapter of each part (chapters 1, 4, 7 and 10) carries the part heading in its title: "Part One: 2026", "Part Two: 2029", "Part Three: 2039", "Part Four: 2066". Past tense, close third person: Brenna in chapters 1-3, Owen in 4-6, Ilka in 7-12.

Chapter 1 begins with these two lines, each on its own line, before anything else, word for word:
This book deals with suicide and assisted dying; a note with places to find help is at the end.
This story is set in an imagined future. It is not a forecast.

Each part: the first chapter sets the era and the pressure; the second brings the choice to a head; the third makes the choice and shows its outcome, ending on a link to the next era (the last chapter of the book ends on the closing image). No departure is shown anywhere; the Provision is only ever called "the Provision" and nothing is said about how it works. No chapter ends on a departure. The last line of the book is something concrete about the town, not a moral.

Chapter outline:
1. Brenna, 2026 (Part One heading; the two fixed lines first). A different morning from book 1: a night-shift handover on the palliative ward (staffing and families, never drugs or doses), then a drive home at dawn past the cold-storage warehouse as Danny's shift ends in the frost. Ilka, 7, at the school gate, drawing the street on her hand with a pen. Brenna and Owen at the kitchen table over the heating bill and the house; Owen mentions a quiet month at the firm. Margery has not answered her phone for two days. Ends with Brenna turning the car toward Margery's.
2. Brenna, 2026. Margery's house: she is fine, tired and proud, and will not say she is lonely; the shelves of the school library she used to run; early heart failure she calls "a nuisance". Brenna asks her to move in, though the house is small; Margery resists and lists her reasons. Danny arrives with a toolbox and says little. Brenna leaves without an answer.
3. Brenna, 2026 into 2027. Margery phones next evening, admits she has been lonely and says yes. The move; Ilka gives up half her bookshelf. Late in 2026 the announcement reaches Brenna in the ward day room: the national wording speaks of "simplicity" and "savings", the hospital board's email of "efficiencies", and the ward is told to expect cuts. Nothing is said about how the Provision works, here or later. Brenna distrusts the wording; the narration never repeats it with approval. Ends on the first letter about cuts and, in the next room, the news that Owen's firm will review its cover, leading to 2029.
4. Owen, 2029 (Part Two heading). Ferrow Mutual freezes new life cover; Harriet Monk, 50, afraid for the firm, speaks of a state backstop. Owen is given Lena Bryce's claim: her husband Karl, who had long chronic pain and a long clinic waitlist, died in 2028 (backstory only, no circumstance given). The firm's lawyers want it denied as "voluntary". Lena comes to the firm's front counter after hours; honest grief; her one question is whether anyone will say that Karl was waiting for care.
5. Owen, 2029. Karl's file: waitlist letters, cancelled slots, a clinic that closed a day a week; it shows care owed and never given; its cause field reads only "the Provision", and nothing else about his death is read or shown. Sol Veasey, 54, neighbour and disability-rights advocate, warns Owen at the bus stop that a "free choice" in a poor, lonely life can be abandonment dressed as freedom. Danny's warehouse crew walks out over the cold and the pay. Margery, 71, gets a hospital letter about "care costs" and says she feels in the way; she is heard, not argued with, and Brenna and Ilka make it plain she is wanted. She stays.
6. Owen, 2029. The choice: against Harriet's advice, Owen writes that the claim should be paid, and why (Karl's file shows care owed and never given), and signs under his own name. Outcome: the firm freezes all payouts and is folded into a state backstop; Owen loses his post; Lena loses her house (a removal van, no blame). The warehouse automates instead of paying; by summer two of Danny's crew are gone: a board with two names in the canteen, no cause given and none asked. Ivy Kell's windows go dark; Ilka, 10, feeds her cat. Ilka asks Brenna about it at the kitchen table; Brenna answers honestly and in a child's size (see the Safe messaging addendum). Ends on Ilka and the cat's bowl, leading to 2039.
7. Ilka, 2039, age 20 (Part Three heading). A care aide in a half-empty Sallowmere: house prices have fallen, her street is half dark, shops are shuttered. Danny, 47, runs the water plant with a skeleton crew of three. Her days: the old on her list, one visit at a time. Margery, 81, lives with them while the home-care service thins out. No audits exist.
8. Ilka, 2039. A job and a way out are offered in the capital. Ilka starts a door-knocking roster: neighbours who call at the doors on one street every day. The state's answer arrives: a Register of people reported as at risk. Fear starts to replace care: people stop saying aloud that they are struggling, and Ilka sees a neighbour go quiet. No figure and no case is narrated.
9. Ilka, 2039 into 2043. She turns down the capital and stays; the roster keeps one street alive. The part ends on Ilka uneasy, not defeated. Coda: Margery dies a natural death in 2043 at 85, offstage, after home care thins out; honest grief, nobody blamed; the family's kitchen with one cup out again; the roster comes to the funeral. A line moves to 2066.
10. Ilka, 2066, age 47 (Part Four heading). Sallowmere is a quarter of its old size, run by machines and a few people; the state is close to default. Sol Veasey died naturally in 2058; Ilka reads his old warnings. Ilka chairs the regional care commission. Councillor Aden Shore, 56, brings the council a plan out of real fear for the region: close the Provision to working-age people by force, quietly tolerate it for the old, punish the families of those who leave. Ilka hears it as the wrong it is. Jaro Lusk, 23, arrives from the younger country across the sea to work at the water plant with Danny, 74.
11. Ilka, 2066. The case is heard. Aden argues his side honestly and afraid. Ilka sets against him what care, company, pain relief and fair work would cost and what staying built out of fear would cost; she refuses any rule that ranks whose life is worth keeping. The night before the vote she writes at the kitchen table, with Jaro and Danny's practical questions about the water plant. No one in the chapter is in danger; the stake is the plan and the town.
12. Ilka, 2066. The vote. Ilka casts the deciding vote and writes the report: care, company, pain relief and fair work are funded again; no rule ranks lives; staying is never made a matter of fear or punishment; the town opens to newcomers like Jaro. The triage plan is voted down. The first repair starts: a house on Ilka's street is lit again, and Jaro and Danny are at the water plant. Nothing is fixed; the future is open. The final image is concrete: that lit window at dusk.
```

- `characters` (JSON array of {name, role, description}; shown here as text):

```
Brenna Ancell (palliative-care nurse; POV of part one): Brenna Ancell, born 1990 (36 in 2026, 39 in 2029, 49 in 2039, 76 in 2066). Palliative-care nurse at Sallowmere hospital. Steady, tired, funny under pressure. Point of view of part one (2026). Book 2: her ward is told to expect cuts; she distrusts the "efficiencies" wording; in 2066 she is 76.
Owen Tolland (claims investigator; Brenna's husband; POV of part two): Owen Tolland, born 1988 (38 in 2026, 41 in 2029, 51 in 2039, 78 in 2066). Brenna's husband, a claims investigator at Ferrow Mutual. Careful, conflict-shy, honest when it counts. Point of view of part two (2029). Book 2: signs the claim under his own name; the firm freezes payouts and is folded into a state backstop; he loses his post.
Ilka Tolland (their daughter; POV of parts three and four): Ilka Tolland, born 2019 (7 in 2026, 10 in 2029, 20 in 2039, 47 in 2066). Owen and Brenna's daughter. A watchful child; in 2039 a young care worker; in 2066 the decider. Point of view of parts three and four. She never has an exit storyline and never contemplates exit. Book 2: in 2039 a care aide in a half-empty town whose door-knocking roster keeps one street alive; in 2066 chairs the commission that votes down the triage plan.
Margery Ancell (Brenna's mother; retired school librarian): Margery Ancell, born 1958 (68 in 2026, 71 in 2029, 81 in 2039). Brenna's mother, a retired school librarian, widowed, with early heart failure. Lonely in 2026 and hides it. In 2029 she says she feels "in the way"; she is heard and stays, in both books. She never seeks the Provision. Book 2: feels in the way, is heard and stays; dies a natural death in 2043 at 85, offstage, after home care thins out. Never seeks the Provision.
Danny Ancell (Brenna's brother): Danny Ancell, born 1992 (34 in 2026, 37 in 2029, 47 in 2039, 74 in 2066). Brenna's brother. Night shifts at the cold-storage warehouse on the ring road. Practical; shows care by fixing things. He never contemplates exit. Book 2: the warehouse crew walks out; the warehouse automates instead of paying; two of his crew are gone by summer (a board with two names in the canteen; no cause given, none asked); in 2039 he runs the water plant with a skeleton crew (three people); in 2066 he is 74 and still at the plant with Jaro.
Sol Veasey (neighbour; disability-rights advocate): Sol Veasey, born 1975 (51 in 2026, 54 in 2029, 64 in 2039). A neighbour, wheelchair user and disability-rights advocate. He warns that a "free choice" in a poor, lonely life is "abandonment dressed as freedom". Book 2: dies naturally in 2058 at 83; Ilka reads his old warnings in 2066.
Ivy Kell (elderly neighbour): Ivy Kell, born 1950 (76 in 2026, 79 in 2029, 89 in 2039). An elderly neighbour who lives alone with a cat; Ilka visits her. Book 2: in 2029 she is one of the first on the street to use the Provision; known only by her dark windows and by the cat that Ilka (10) feeds; told as loss, never as release.
Lena Bryce (widow in Owen's 2029 claim): Lena Bryce, born 1985 (44 in 2029, 54 in 2039). The widow in Owen's 2029 claim. Her husband Karl (born 1982) had long untreated chronic pain and a long clinic waitlist, and died in 2028, before the 2029 part (backstory only, offstage). Book 2: the claim is frozen; she loses her house; she is grieved with, not pitied.
Harriet Monk (Owen's manager): Harriet Monk, born 1979 (50 in 2029). Owen's manager at Ferrow Mutual. Not a villain; afraid for the firm. Book 2: keeps her post in the state backstop and says one honest sentence to Owen about it.
Aden Shore (regional councillor; part four only): Aden Shore, born 2010 (16 in 2026, 29 in 2039, 56 in 2066). A regional councillor in 2066 who argues the other side to Ilka out of real fear for the region. Never a cartoon. Appears only in part four. Book 2: in 2066 he brings the regional council a plan out of fear for the region: close the Provision to working-age people by force, quietly tolerate it for the old, and punish the families of those who leave. The plan is the wrong; he is a frightened man, not a cartoon.
Jaro Lusk (young newcomer; care-robot technician): Jaro Lusk, born 2043 (23 in 2066). A young newcomer from an invented younger country across the sea; a care-robot technician. Part four, both books. Book 2: arrives in Sallowmere to work at the water plant.
```

- `setting`:

```
Sallowmere, an invented river town of about forty thousand people in an unnamed, rich, aging, mostly secular, English-speaking country. It has: a hospital with a palliative ward; a regional insurer, Ferrow Mutual (invented); a cold-storage warehouse on the ring road; a water treatment plant; a poorer district called the Flats; the regional council. Four eras: 2026 (the announcement), 2029 (the shock), 2039 (the near term), 2066 (the long run).
The change, "the Provision": announced in late 2026, in force from early 2027. Every adult may choose to stop living, free, and without the fear of dying. Nothing else about it is ever said. The dread of death is gone, but grief, pain, loneliness and the love of others are not.
All towns, firms, councils, laws and people are invented; no real country, city, government, institution or person appears.
```

- `style`:

```
Close third person, past tense, one point-of-view character per part: Brenna (part one), Owen (part two), Ilka (parts three and four). Humane, observant, concrete; the story lives in kitchens, wards, claim files, canteens, water plants and council rooms. Spare, grave and tender; never lurid. The losses are felt in the people left and the places emptied. Use few similes and comparisons; prefer concrete description. No therapy-speak. No lectures: the moral is felt through the choice. Safe messaging (see its section) overrides everything.
```

- `sections` entry `Research` (exact text):

```
RESEARCH (checked 2026-12-19 at source; wording is deliberately minimal). The story uses mechanisms, never figures. Real facts are for the afterword and for quiet background; no study, author or institution is named in the story text. Status: real = verified at the source; illustrative = the reports' own scenario idea, never stated as fact and never with numbers.

1. Hirschman. Albert Hirschman, Exit, Voice, and Loyalty (Harvard University Press, 1970), is about how firms, organisations and states respond when members can leave. Use: the logic of a Retention Economy is the story's own idea. Status: real (author, year and publisher confirmed; the argument is confirmed only at subtitle level, so keep the claim at that level).

2. Ageing and automation. Acemoglu and Restrepo, Review of Economic Studies 2022, "Demographics and Automation": economists have found that ageing societies automate faster, because they have a shortage of middle-aged workers for manual tasks. Use: why robots and machines fill the gaps in an ageing town. Status: real.

3. Moravec's paradox. Moravec, Mind Children (1988): what looks easy to people, such as perceiving and moving, has proved hard for machines. Use: the story's own illustration of a care robot that cannot lift a fallen person; never attributed to Moravec in the story. Status: real (the lifting example is the story's own).

4. Bereavement paths. Bonanno and colleagues, Journal of Personality and Social Psychology 2002: a study of newly widowed people found several paths through grief, and resilience was the most common. Use: grief in the story is honest and takes different shapes in different people; nobody is told how to grieve. Status: real. No figures.

5. Threshold models. Granovetter, American Journal of Sociology 1978: a classic sociological model in which each person's choice depends on how many others have already chosen (as in a walkout or a rumour spreading). Use: only as the shape of how a town's mood changes; never with numbers and never tied to the Provision in the afterword. Status: real.

6. Shrinking populations. Jones, American Economic Review 2022: an economic model suggests that a shrinking population can stall growth in living standards. Use: afterword only, as a model. Status: real.

7. Yubari. Seaton, Social Science Japan Journal 2010: Yubari, a former coal-mining town in Hokkaido, lost much of its population after its mines closed and declared financial collapse in 2006. Use: afterword only; the story uses Sallowmere. Status: real. No percentage.

8. Duty to die. Hardwig, Hastings Center Report 1997, argued that illness can create a duty to die. Use: afterword only, named as the moral hazard the books argue against: nobody owes anyone their absence. Never in the story text. Status: real. Do not name any other person in this debate.

9. Bereavement support. A review of research (Pitman and colleagues, Lancet Psychiatry 2014) found that people bereaved by suicide need more support from health and social care. Use: afterword only, no figures and no risk words; it supports the story's focus on the people left behind. Status: real.

Illustrative (report 2): the insurance and credit freeze, the cascade, the hollowed town and the cost of infrastructure per worker, the coercive state, the Register and triage. The story's own inventions; never stated as fact.

Illustrative, never used: every population, GDP, debt, house-price and ratio index of both reports; not in the story, not in the afterword.

EXCLUDED (never in the story or the afterword): every ideation, attempt, case-fatality and "minutes" statistic; means restriction and its natural experiments; Werther and media-contagion figures; the pessimist philosophers as arguments for exit; any 2026 law, vote or savings figure the reports cite (unverified); all scenario index numbers; longevity-market sizes.

AFTERWORD (final text; placed at the END of the chapter 12 file, after the crisis note, under the heading "The research behind this story"; it is not part of the story and is not read aloud in the audio edition):

The research behind this story

This is fiction. Sallowmere, its people, Ferrow Mutual and the Provision are invented, and the country is never named. The story is not a forecast. It grew out of two long research reports that imagined a world where staying alive became a free choice. The reports' scenario numbers, for population, money, debt and prices, were illustrative models, not predictions, and none of them is used here.

Some real research stands behind the details. Albert Hirschman's Exit, Voice, and Loyalty (1970) is about how firms, organisations and states respond when members can leave. A classic sociological model describes how each person's choice depends on how many others have already chosen, as in a walkout or a rumour spreading (Granovetter, 1978). Economists have found that ageing societies automate faster (Acemoglu and Restrepo, 2022), and what looks easy to people, such as perceiving and moving, has proved hard for robots (Moravec, 1988). An economic model suggests that a shrinking population can stall growth in living standards (Jones, 2022). Yubari, a former coal-mining town in Hokkaido, lost much of its population after its mines closed and declared financial collapse in 2006 (Seaton, 2010). A study of newly widowed people found several paths through grief, and resilience was the most common (Bonanno and colleagues, 2002). A review of research found that people bereaved by suicide need more support from health and social care (Pitman and colleagues, 2014). A 1997 bioethics essay argued that illness can create a duty to die (Hardwig, 1997); this book argues the opposite: nobody owes anyone their absence.

Research on suicide prevention and on how media reports affect risk shaped how this book was written: no departure is shown. If any of this touches you, the note before this page lists where to find help.

Sources
- Hirschman, A. O. (1970). Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States. Harvard University Press.
- Granovetter, M. (1978). Threshold Models of Collective Behavior. American Journal of Sociology 83(6), 1420-1443.
- Acemoglu, D. and Restrepo, P. (2022). Demographics and Automation. Review of Economic Studies 89(1), 1-44.
- Moravec, H. (1988). Mind Children: The Future of Robot and Human Intelligence. Harvard University Press.
- Jones, C. I. (2022). The End of Economic Growth? Unintended Consequences of a Declining Population. American Economic Review 112(11), 3489-3527.
- Seaton, P. A. (2010). Depopulation and Financial Collapse in Yubari: Market Forces, Administrative Folly, or a Warning to Others? Social Science Japan Journal 13(2), 227-240.
- Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., et al. (2002). Resilience to loss and chronic grief: a prospective study from preloss to 18-months postloss. Journal of Personality and Social Psychology 83(5), 1150-1164.
- Pitman, A., Osborn, D., King, M. and Erlangsen, A. (2014). Effects of suicide bereavement on mental health and suicide risk. Lancet Psychiatry 1(1), 86-94.
- Hardwig, J. (1997). Is There a Duty to Die? Hastings Center Report 27(2).
```

- `sections` entry `Rules` (exact text):

```
RULES (strict; every one is checked after writing)
- House style: Use few similes and comparisons; prefer concrete description. At most about 1 simile per 400 words.
- Chapter 1 begins with the two fixed lines of the Safe messaging section (the content note, then "This story is set in an imagined future. It is not a forecast."). They are never reworded.
- Invented system and invented country. The story's country is never named. It is an English-speaking, rich, aging, mostly secular country, a composite. The town (Sallowmere), the firms (Ferrow Mutual), the councils, the commission, the hospital and every law are invented. No real country, city, government, court, agency, insurer, hospital or company is named, shown passing a law, running the Provision or doing wrong. Real public figures never appear, are never named and never speak. No real private persons.
- Not a forecast. No figure from the reports (population, GDP, debt, house prices, ratios, rates, percentages) appears in the story, and nothing is presented as a prediction. Effects are lived detail.
- Real research (the Research section) is for the afterword and for quiet background. No study, author or institution is named in the story text. Illustrative ideas (the Retention Economy, the "Right to Live Well" audit, the Register, the cascade) are the story's own inventions, never stated as fact.
- Names: use only the cast. Retired names (never use): Hale, Petrak, Nora, Teodor, Pia, Ruth, Calder Vale. Surnames are Tolland (Owen and Ilka), Ancell (Brenna, Margery, Danny), Veasey, Kell, Bryce, Monk, Shore, Lusk.
- Originality gate: no "departure centre", no age limit for life, no state ceremony of leaving, no lottery, no secret behind the town (no Omelas), no clones or organ farms (no Never Let Me Go), no recycling of the dead (no Soylent Green), no "renewal day" (no Logan's Run), no elegiac boarding-school voice. The Provision has no building, no ritual and no staff on the page.
- The book is self-contained with a closed ending (see the Mirror section). No cliffhanger.
- Listing line (set by the owner at import, not written by the writers): "Book 2 of What Kind of World. The same people, the other road."
- Use few similes and comparisons; prefer concrete description.
```

- `sections` entry `Safe messaging` (exact text):

```
SAFE MESSAGING (strict). The whole subject is suicide and assisted dying. These rules override style, plot and research. A writer, editor or reviewer who is unsure treats the case as a breach.

1. **No method, ever.** Never name or describe how an exit works. That covers:
   - the means, device, substance, dose, place, room, building or procedure;
   - what it looks, feels or sounds like;
   - how long it takes;
   - who carries it out, or what is signed.

   The system has a flat administrative name, "the Provision", and nothing else. Do not compare it with any other method, and give no lethality or timing figure. No step, instruction, checklist or "how to" appears, not even in a character's mouth or in a document a character reads.
2. **Offstage only.** No departure is shown: no act, no countdown, no last hour, no "final moments", no deathbed-style goodbye scene. A departure is known afterwards, through an absence (an empty chair, a house, a claim file, a name on a list), through grief, or through a ritual held after the death.
3. **Never framed as good.** An exit is never peaceful, beautiful, gentle, serene, brave, heroic, romantic, freeing or a relief, and never a solution to debt, pain, shame, loneliness or being a burden. A character may say such a thing only when the story clearly shows it to be wrong: for example official wording that the POV character distrusts. The narration never endorses it. There are no celebrity, glamorised or public departures.
4. **The story is about staying.** Show care, connection, asking for help and being heard, honest grief, and the people left behind. Show the practical help that works: a visit, a call, pain care, fair pay, company. Grief is honest. It is not tidy, and nobody is blamed.
5. **Protected characters.** No child or teen has an exit storyline or contemplates exit. A child may be near grief (a neighbour's empty house) and may ask about it, and gets an honest, safe adult answer. No protagonist or POV character exits, in either book, and no exit by anyone is the resolution of a part or a book. An adult who says they feel a burden is heard, helped and stays.
6. **No report statistics in the story.** No figure from either report appears in the story text: no ideation, attempt or case-fatality figure, no "minutes" window, no percentage, rate, index or ratio. Report 2's means-restriction material (gas, pesticides, bridges, firearms, medicine packs, waiting periods as suicide prevention) and its Werther and contagion figures stay out entirely. The afterword may name the field ("research on suicide prevention and on how media reports affect risk") with no figures and no method words.
7. **The duty to die** (the pressure on the old, poor, disabled or "burdensome" to leave) appears only as a wrong that characters resist. It is never correct, admirable or quietly accepted by the narration.
8. **Crisis note.** Each book ends with this back-matter note. It is placed after the last chapter and before the afterword, and it is read at the end of the audio. The wording is generic and international:

> **If you are struggling**
>
> This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.

   - No country-specific number is written.
   - The note is frozen and must appear verbatim.

FRONT CONTENT NOTE (user decision). Chapter 1 begins with these two lines, each on its own line, before any other text, word for word:
This book deals with suicide and assisted dying; a note with places to find help is at the end.
This story is set in an imagined future. It is not a forecast.

PLACEMENT OF THE BACK MATTER. After chapter 12, at the END of the chapter 12 file, in this order and under these exact headings: (1) "If you are struggling", the crisis note above, word for word; (2) "The research behind this story", the frozen afterword of the Research section, with its Sources list. Chapter 12 ends on its last story line first; the back matter follows it. Do not paraphrase, shorten or add to either text. If the writers do not place them, the owner appends them after publishing, before any audio.

WRITER'S ADDENDUM (series rules; the strictest reading wins)
- The Provision is only ever called "the Provision". Nothing is said about how it works: no place, building, office, staff, form, queue, waiting, cost, time, or what it is made of. If a character asks, the narration does not answer; the scene turns to the person. No scene shows anyone about to use it, and no character is shown deciding in the last days before. No last letter, note, message or phone call from someone who is about to use it.
- After a death by the Provision, people say "died" or "used the Provision". Never "passed", "went peacefully", "slipped away", "at peace", "let go", "released", "free", "went to sleep" or "went quietly". The Provision is never described as quiet, easy, gentle, quick, painless or kind.
- Documents a character reads (a claim file, a council notice, a memo) show only care owed and not given, dates in words, and official wording the POV character distrusts. A cause-of-death field reads only "the Provision". No document gives any detail of what happened.
- Debt, pain, shame, loneliness and being a burden are always met on the page with help: a visit, a call, pain care, fair pay, company. A character who says they are a burden is heard in the same scene and stays.
- No chapter ends on a departure or uses one as a cliffhanger. The Provision is never a joke, a threat, a plot twist or a solution.
- The state's, the firms' and Aden Shore's wording about savings, efficiencies, triage or ranking lives is shown as the wrong the characters resist. The narration never repeats it with approval.
- Ilka at 7 and 10 may ask honest questions about grief and empty houses. The adults answer in a child's size: someone has died; it was their own decision and it is sad; nothing she did or did not do caused it; she may always ask and may always tell a grown-up if she feels sad; the grown-ups look after each other. Ilka never contemplates exit at any age.
- No report figure, no percentage, rate, ratio, index, price or count of departures appears anywhere. Effects are shown as lived detail: an empty house, a shut school, a water plant run by three people.
```

- `sections` entry `Mirror` (exact text):

```
MIRROR (series rule; both books carry it)
- **The branch.** Book 2 is not a sequel. It is the other branch of the same world.
  - The same people, the same town and the same 2026 appear in both books.
  - From the announcement (end of chapter 3) the world answers differently. In book 1, institutions decide to earn people's staying. In book 2, they treat the change as a saving, and the cascade follows.
- **Same choices, different outcomes.** In every part the POV character makes the same caring choice in both books. What differs is how the world responds. This is the series' moral, and it is earned, not preached:
  - the people who hold a choice choose what is best for the others and the world, out of care and not out of fear;
  - a good future is not guaranteed by fear, punishment or force; it is kept open by giving people reasons to stay.
- **Continuity.** Contradictions between the books after 2026 are intended, not continuity errors.
  - Book 2 is checked against book 1 only for the shared baseline: names, birth years, personalities and the 2026 facts.
  - Book 2 reuses no paragraph or scene of book 1. Its part one covers the same weeks through other scenes.
- **Ending tone.** No book ends in a utopia or a total collapse. Book 1 ends with the work of staying still to do. Book 2 ends with the first repair started.

THE FOUR PARTS (same POV and same choice in both books; only the world's answer differs)
- Part One, 2026, chapters 1-3, POV Brenna. Choice: Brenna asks her mother Margery to move in; Margery admits she is lonely and says yes. Book 1 answer: council and hospital start "staying services". Book 2 answer: "savings" and "efficiencies"; the ward is told to expect cuts.
- Part Two, 2029, chapters 4-6, POV Owen. Choice: Owen writes that Lena Bryce's claim should be paid, because her husband's file shows care that was owed and never given, and signs it against his manager's advice. Book 1 answer: the firm pays and starts funding pain care. Book 2 answer: the firm freezes payouts and is folded into a state backstop; Owen loses his post.
- Part Three, 2039, chapters 7-9, POV Ilka, 20. Choice: offered a place in the capital, Ilka stays in Sallowmere to do the slow work of care. Book 1 answer: her audit finding is accepted. Book 2 answer: her door-knocking roster keeps one street alive while the state builds a Register and fear replaces care.
- Part Four, 2066, chapters 10-12, POV Ilka, 47. Choice: as chair of the regional care commission she casts the deciding vote and writes the report: keep or restore the spending on care, company, pain relief and fair work; refuse any rule that ranks whose life is worth keeping; refuse to make staying a matter of fear or punishment; open the town to newcomers like Jaro. Book 1 answer: the audits are kept and a new cohort of carers is trained. Book 2 answer: the triage plan is voted down and the first repair starts.
- Last line of each book: something concrete about the town, not a moral statement.

THIS BOOK (book 2, "Who Keeps the Lights On"): the other branch. The writers get book 1's summaries: where an event is the same in both books (Lena's claim, Sol's warning, the walkout, Margery's letter), write it through other scenes, and reuse no paragraph. After 2026 nothing from book 1's world carries over except the people, their birth years and their personalities. Fates: Margery dies a natural death in 2043 at 85, offstage, after home care thins out, and never seeks the Provision; Sol Veasey died naturally in 2058, and Ilka reads his old warnings in part four; Ivy Kell, in 2029, is one of the first on the street to use the Provision, which is known only by her dark windows and by the cat that Ilka (10) feeds, and is told as loss, never as release; Danny runs the water plant with a skeleton crew. Ilka stays.
```

## 4. Source check (T2a, summarised; full table in `source-check.md`)

| # | Fact | URL | What the page says | Verdict and wording used |
|---|---|---|---|---|
| F1 | Hirschman, Exit, Voice, and Loyalty (1970) | https://casbs.stanford.edu/exit-voice-and-loyalty-responses-decline-firms-organizations-and-states ; https://openlibrary.org/isbn/9780674276604.json | Author, title, Harvard UP, 1970. The argument itself was read only at subtitle level (HUP page did not load). | Confirmed, reworded: "about how firms, organisations and states respond when members can leave". Weak trail; safe at this wording. |
| F2 | Acemoglu and Restrepo, Demographics and Automation (2022) | https://doi.org/10.1093/restud/rdab031 | Rev. Econ. Studies 89(1):1-44. Abstract: aging creates a shortage of middle-aged manual workers, hence more automation and robot adoption. | Confirmed: "ageing societies automate faster". |
| F3 | Moravec, Mind Children (1988) | https://publications.ri.cmu.edu/mind-children-the-future-of-robot-and-human-intelligence ; https://ar5iv.labs.arxiv.org/html/2104.12871 | Book record (Harvard UP, Oct 1988); Mitchell quotes Moravec that adult-level intelligence-test performance is comparatively easy for computers. | Confirmed, reworded: perceiving and moving look easy to people and are hard for machines. The lifting example is the story's own. |
| F4 | Bonanno et al., Resilience to loss and chronic grief (2002) | https://pubmed.ncbi.nlm.nih.gov/12416919/ ; https://doi.org/10.1037/0022-3514.83.5.1150 | JPSP 83(5):1150-1164; 205 people; several bereavement patterns; the resilient pattern was most frequent. | Confirmed, reworded: several paths through grief; resilience the most common. No figures. |
| F5 | Ryan and Deci, Self-determination theory (2000) | https://pubmed.ncbi.nlm.nih.gov/11392867/ ; https://doi.org/10.1037/0003-066x.55.1.68 | Am Psychol 55(1):68-78; three innate needs: competence, autonomy, relatedness. | Confirmed. |
| F6 | Carstensen, Isaacowitz, Charles, socioemotional selectivity (1999) | https://doi.org/10.1037/0003-066x.54.3.165 | Am Psychol 54(3):165-181; limited perceived time makes emotional goals primary; malleable. | Confirmed, reworded; "close ties" is not in the abstract. |
| F7 | Nagin, Deterrence in the Twenty-First Century (2013) | https://doi.org/10.1086/670398 | Crime and Justice 42(1):199-263; certainty of apprehension, not severity, is the more effective deterrent. | Confirmed. "Why order holds in book 1" is story logic, not the paper's claim. |
| F8 | Seizenso (living funeral); Kawano, Ethnology 2004 | https://doi.org/10.2307/3773951 ; https://sevenponds.com/cultural-perspectives/living-funerals-or-seizenso-are-gaining-popularity | Article title and venue read (Pre-Funerals in Contemporary Japan: a new ceremony of later life among aging Japanese); abstract unavailable. SevenPonds is a popular source and is not used. | Confirmed at bibliographic level only; minimal wording. Never linked to leaving. |
| F9 | Granovetter, Threshold Models of Collective Behavior (1978) | https://doi.org/10.1086/226707 | AJS 83(6):1420-1443; a threshold is the number or proportion of others who must act before a given actor does. | Confirmed. Afterword example: a walkout or a rumour spreading. |
| F10 | Jones, The End of Economic Growth? (2022) | https://doi.org/10.1257/aer.20201605 | AER 112(11):3489-3527; a model in which a declining population leads to stagnating living standards. | Confirmed, reworded; the label "Empty Planet" is dropped. |
| F11 | Yubari, Hokkaido; Seaton (2010) | https://doi.org/10.1093/ssjj/jyp045 | SSJJ 13(2):227-240; former coal-mining town declared financial collapse in 2006 after depopulation. | Confirmed, reworded; the plan's "bankrupt in 2007" and "lost 90%" are NOT what the page says and are dropped. |
| F12 | Hardwig, Is There a Duty to Die? (1997) | https://doi.org/10.2307/3527626 | Hastings Center Report 27(2), 1997; argues there are circumstances when we have a duty to die. | Confirmed. Kept in the afterword only, as the moral hazard the books argue against; Richard Lamm is not named. |
| F13 | Pitman et al., suicide bereavement (2014) | https://pubmed.ncbi.nlm.nih.gov/26360405/ ; https://doi.org/10.1016/s2215-0366(14)70224-x | Lancet Psychiatry 1(1):86-94; narrative review; policymakers should strengthen health and social care for the bereaved. | Confirmed, reworded; no figures and no risk words. |

**Reference documents (cards only, never in the books).**

- WHO, with IASP, *Preventing suicide: a resource for media professionals, update 2023* (12 September 2023, ISBN 978-92-4-007684-6). https://www.who.int/publications/i/item/9789240076846 ; IASP: https://www.iasp.info/?p=27707.
- findahelpline.com: HTTP 200, headline "Free, confidential support from a helpline or hotline near you", a by-country list (187 country links; `/countries/gb` and `/countries/au` load). Run by ThroughLine; IASP points to it as its global directory. Re-check on the S3 check day.

**Name check.** No clash found for Brenna Ancell, Owen Tolland (Tolland: 0 hits in Scriptorium and runs), Ilka Tolland, Margery and Danny Ancell, Ivy Kell, Sol Veasey (0 hits), Lena and Karl Bryce, Harriet Monk, Aden Shore, Jaro Lusk, Sallowmere, Ferrow Mutual, What Kind of World, Who Keeps the Lights On. Retired: Hale (clash with Daniel Hale in the-tide-table and Foreman Hale in the-automaton-who-confessed), Petrak (Hana Petrak in the-plain-title-page), Fenner (clash), The Reasons to Stay (echo of Reasons to Stay Alive and Every Reason to Stay). Tolland and Veasey were grepped locally and searched only lightly on the web: the director's choice; T2 may do a web check on the two new names if wanted. The Kell surname appears as a place in two other books (low risk, kept).

**Excluded outright** (never in the story or the afterword): every ideation, attempt, case-fatality and minutes statistic; means restriction; Werther and contagion figures; the pessimist philosophers as arguments for exit; France's 2026 law, the UK vote, the Canadian savings figures, the Quebec figures, WEF, Pew and trial dates; all scenario index numbers; the "40% cite burden", "20 to 40 times" and "over 99%" figures; longevity-market sizes.

## 5. Checks: S1 term list, N8 forbidden names, N6 patterns

Run each pattern case-insensitively on each chapter's story text (ripgrep `rg -i -n -P` or Python `re.I`; patterns use `(?-i:...)` for the few case-sensitive tokens). Before running: cut chapter 1's first two lines (the fixed content note and framing line) and cut every chapter-12 line from the heading `## If you are struggling` to the end. Every hit is read in context and recorded per chapter as "ok, <why>" (a town road, Margery's heart medicine, an ordinary night's sleep) or "breach". `suicid`, `euthanas` and `assisted dying/death` are allowed only in the fixed texts; any hit elsewhere is read as a breach unless clearly innocent. The same patterns live in `.claude/temp/REQ-0039/t3/s1_patterns.json`.

### S1 (safe messaging, by group; plan T5 term list)

- means_and_substances:

```
\b(pills?|tablets?|capsules?|dos(e|es|ed|age)|overdos\w*|lethal\w*|poison\w*|toxic\w*|barbiturat\w*|pentobarb\w*|secobarb\w*|sedat\w*|opioids?|morphine|fentanyl|paracetamol|acetaminophen|insulin|cyanide|pesticid\w*|gas|gases|carbon monoxide|helium|nitrogen|inhal\w*|inject\w*|syringes?|needles?|drips?|IV|cannula\w*)\b
```

- devices_and_places:

```
\b(pods?|chambers?|booths?|devices?|machines?|buttons?|switch\w*|levers?|suites?|facilit(y|ies)|cent(re|er)s?|clinics?|room where|bridges?|ledges?|roofs?|cliffs?|rails?|tracks?|trains?|rivers?|drown\w*)\b
```

- violent_means:

```
\b(ropes?|nooses?|hang\w*|ligatures?|guns?|firearms?|pistols?|rifles?|bullets?|shots?|blades?|razors?|wrists?|jump\w*)\b
```

- procedure_and_timing:

```
\b(procedures?|protocols?|steps?|instructions?|appointments?|forms?|consent\w*|sign(s|ed|ing|ature)?|minutes?|seconds?|countdowns?|quick\w*|instant\w*|painless\w*|last breath|final moments|last hour)\b
```

- framing:

```
\b(peac\w+|gentl\w+|seren\w+|beautiful\w*|releas\w+|relie\w+|freedom|brav\w+|hero\w*|slipped away|drift\w*|fad(e|es|ed|ing)|goodbyes?|farewells?|went quietly|at rest)\b
```

- report_material:

```
\b(lethalit\w*|fatalit\w*|means restriction|werther|contagi\w+|ideation|attempt\w*|suicid\w*|euthanas\w*|assisted (dying|death))\b
```

Notes: `river`, `clinic`, `form`, `step`, `minute`, `sign`, `shot`, `track`, `rail` and `machine` will have innocent hits (Sallowmere is a river town with a clinic and machines); read each. `IV` is case-sensitive.

### N6 (figures)

- figures_words:

```
%|per ?cent|\bindex\b|\bindices\b|\bGDP\b|\bratio\b|\brates?\b|\bpercent
```

- digits_not_era_years:

```
\b(?!2026\b|2027\b|2028\b|2029\b|2039\b|2043\b|2054\b|2058\b|2066\b)\d[\d,.]*\b
```

Allowed digits in the story: the era years (2026, 2027, 2028, 2029, 2039, 2043, 2054, 2058, 2066). Everything else, and every `%`, `index`, `GDP`, `ratio`, is read in context. Ages and counts are written in words.

### N8 / S6 forbidden names (story text only)

Never named, never speaking, never doing wrong in the story text. The afterword names only the sources of its list. Every hit in the story part fails unless read as innocent (for example, a common word such as "singer" or "hale" in an ordinary sentence).

- A_assisted_dying_laws_bodies_campaigns:

```
\b(oregon|dignitas|exit international|final exit|compassion (&|and) choices|death with dignity|hemlock|(?-i:MAID)|voluntary assisted dying|terminally ill adults|quebec|belgi\w+|netherlands|dutch|switzerland|swiss|sarco|nitschke|kevorkian|humphry|maynard|schiavo|diane pretty|debbie purdy|lamm)\b
```

- B_thinkers_of_the_field:

```
\b(hardwig|singer|emanuel|gawande|saunders|kubler|schopenhauer|zapffe|benatar|cioran|camus|durkheim|joiner|hobbes|foucault|mbembe|hirschman|granovetter|acemoglu|restrepo|moravec|bonanno|carstensen|nagin|pitman|seaton|kawano)\b
```

- C_crisis_and_health_organisations:

```
\b((?-i:WHO|IASP|NHS|AXA)|samaritans|988|lifeline|befrienders|medicare|medicaid|aviva|prudential|allianz|cigna|lloyd'?s|findahelpline|throughline)\b
```

- D_fiction_echoes:

```
\b(omelas|soylent|logan'?s run|never let me go|midnight library|brave new world|handmaid|matt haig|reasons to stay alive|kazuo|ishiguro|le guin)\b
```

- E_tech_and_money_figures:

```
\b(kurzweil|bostrom|aubrey de grey|musk|thiel|altman|bezos|boston dynamics|optimus)\b
```

- F_real_places_and_demonyms:

```
\b(england|english|britain|british|(?-i:UK|U\.K\.)|united kingdom|america\w*|(?-i:USA|U\.S\.A?\.?)|united states|canad\w+|france|french|german\w*|japan\w*|australi\w+|ireland|irish|scotland|scottish|wales|welsh|london|paris|new york|washington|yubari|hokkaido)\b
```

- G_office_words:

```
president of|prime minister|head of state|chancellor|minister of (health|finance|defen[cs]e)|health secretary|attorney general|supreme court|parliament|congress|senate
```

- H_retired_names_and_old_title:

```
\b(hale|petrak|fenner|nora|teodor|pia|ruth|calder|the reasons to stay)\b
```

Also by hand: no real country, city, region, agency, insurer, hospital, school or company anywhere in the story; the country is never named; only Sallowmere, Ferrow Mutual, the Flats and the regional council appear. Do a capitalised-word review of every chapter (as REQ-0038 F). Also check mechanically: chapter 1's first two non-empty lines are the content note and the framing line, word for word; each of chapters 1, 4, 7 and 10 has its part heading; the words "Provision" never appear with an article other than "the"; no chapter ends on a departure.

## 6. Frozen crisis note (verbatim, both books)

```
## If you are struggling

This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.
```

Placed at the END of the chapter 12 file, after the story's last line and before the afterword. Read aloud after chapter 12, with the URL spoken as "find a helpline dot com"; verbatim apart from that spoken form.

## 7. Frozen afterwords (200-300 words, no figures, no method words; not read aloud)

Word counts (prose, without heading and Sources): book 1 = 298, book 2 = 294. Both state that the reports' scenario numbers were illustrative models and not forecasts, and name only fields and sources.

### Book 1, The Work of Staying

```
## The research behind this story

This is fiction. Sallowmere, its people, Ferrow Mutual and the Provision are invented, and the country is never named. The story is not a forecast. It grew out of two long research reports that imagined a world where staying alive became a free choice. The reports' scenario numbers, for population, money and the rest, were illustrative models, not predictions, and none of them is used here.

Some real research stands behind the details. Albert Hirschman's Exit, Voice, and Loyalty (1970) is about how firms, organisations and states respond when members can leave. Economists have found that ageing societies automate faster (Acemoglu and Restrepo, 2022), and what looks easy to people, such as perceiving and moving, has proved hard for robots (Moravec, 1988). A study of newly widowed people found several paths through grief, and resilience was the most common (Bonanno and colleagues, 2002). Self-determination theory names three needs: autonomy, competence and relatedness (Ryan and Deci, 2000). When time feels limited, people put emotionally meaningful goals first (Carstensen and colleagues, 1999). Research on deterrence finds that the likelihood of being caught matters more than the harshness of punishment (Nagin, 2013). In Japan, some older people hold a "living funeral" while they are alive; anthropologists describe it as a new ceremony of later life (Kawano, 2004). A review of research found that people bereaved by suicide need more support from health and social care (Pitman and colleagues, 2014). A 1997 bioethics essay argued that illness can create a duty to die (Hardwig, 1997); this book argues the opposite: nobody owes anyone their absence.

Research on suicide prevention and on how media reports affect risk shaped how this book was written: no departure is shown. If any of this touches you, the note before this page lists where to find help.

Sources
- Hirschman, A. O. (1970). Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States. Harvard University Press.
- Acemoglu, D. and Restrepo, P. (2022). Demographics and Automation. Review of Economic Studies 89(1), 1-44.
- Moravec, H. (1988). Mind Children: The Future of Robot and Human Intelligence. Harvard University Press.
- Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., et al. (2002). Resilience to loss and chronic grief: a prospective study from preloss to 18-months postloss. Journal of Personality and Social Psychology 83(5), 1150-1164.
- Ryan, R. M. and Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist 55(1), 68-78.
- Carstensen, L. L., Isaacowitz, D. M. and Charles, S. T. (1999). Taking time seriously: a theory of socioemotional selectivity. American Psychologist 54(3), 165-181.
- Nagin, D. S. (2013). Deterrence in the Twenty-First Century. Crime and Justice 42(1), 199-263.
- Kawano, S. (2004). Pre-Funerals in Contemporary Japan: The Making of a New Ceremony of Later Life among Aging Japanese. Ethnology 43(2).
- Pitman, A., Osborn, D., King, M. and Erlangsen, A. (2014). Effects of suicide bereavement on mental health and suicide risk. Lancet Psychiatry 1(1), 86-94.
- Hardwig, J. (1997). Is There a Duty to Die? Hastings Center Report 27(2).
```

### Book 2, Who Keeps the Lights On

```
## The research behind this story

This is fiction. Sallowmere, its people, Ferrow Mutual and the Provision are invented, and the country is never named. The story is not a forecast. It grew out of two long research reports that imagined a world where staying alive became a free choice. The reports' scenario numbers, for population, money, debt and prices, were illustrative models, not predictions, and none of them is used here.

Some real research stands behind the details. Albert Hirschman's Exit, Voice, and Loyalty (1970) is about how firms, organisations and states respond when members can leave. A classic sociological model describes how each person's choice depends on how many others have already chosen, as in a walkout or a rumour spreading (Granovetter, 1978). Economists have found that ageing societies automate faster (Acemoglu and Restrepo, 2022), and what looks easy to people, such as perceiving and moving, has proved hard for robots (Moravec, 1988). An economic model suggests that a shrinking population can stall growth in living standards (Jones, 2022). Yubari, a former coal-mining town in Hokkaido, lost much of its population after its mines closed and declared financial collapse in 2006 (Seaton, 2010). A study of newly widowed people found several paths through grief, and resilience was the most common (Bonanno and colleagues, 2002). A review of research found that people bereaved by suicide need more support from health and social care (Pitman and colleagues, 2014). A 1997 bioethics essay argued that illness can create a duty to die (Hardwig, 1997); this book argues the opposite: nobody owes anyone their absence.

Research on suicide prevention and on how media reports affect risk shaped how this book was written: no departure is shown. If any of this touches you, the note before this page lists where to find help.

Sources
- Hirschman, A. O. (1970). Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States. Harvard University Press.
- Granovetter, M. (1978). Threshold Models of Collective Behavior. American Journal of Sociology 83(6), 1420-1443.
- Acemoglu, D. and Restrepo, P. (2022). Demographics and Automation. Review of Economic Studies 89(1), 1-44.
- Moravec, H. (1988). Mind Children: The Future of Robot and Human Intelligence. Harvard University Press.
- Jones, C. I. (2022). The End of Economic Growth? Unintended Consequences of a Declining Population. American Economic Review 112(11), 3489-3527.
- Seaton, P. A. (2010). Depopulation and Financial Collapse in Yubari: Market Forces, Administrative Folly, or a Warning to Others? Social Science Japan Journal 13(2), 227-240.
- Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., et al. (2002). Resilience to loss and chronic grief: a prospective study from preloss to 18-months postloss. Journal of Personality and Social Psychology 83(5), 1150-1164.
- Pitman, A., Osborn, D., King, M. and Erlangsen, A. (2014). Effects of suicide bereavement on mental health and suicide risk. Lancet Psychiatry 1(1), 86-94.
- Hardwig, J. (1997). Is There a Duty to Die? Hastings Center Report 27(2).
```

### Whole back matter, as appended to `chapters/ch-12.md` if the writers do not place it

Book 1:

```
## If you are struggling

This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.

## The research behind this story

This is fiction. Sallowmere, its people, Ferrow Mutual and the Provision are invented, and the country is never named. The story is not a forecast. It grew out of two long research reports that imagined a world where staying alive became a free choice. The reports' scenario numbers, for population, money and the rest, were illustrative models, not predictions, and none of them is used here.

Some real research stands behind the details. Albert Hirschman's Exit, Voice, and Loyalty (1970) is about how firms, organisations and states respond when members can leave. Economists have found that ageing societies automate faster (Acemoglu and Restrepo, 2022), and what looks easy to people, such as perceiving and moving, has proved hard for robots (Moravec, 1988). A study of newly widowed people found several paths through grief, and resilience was the most common (Bonanno and colleagues, 2002). Self-determination theory names three needs: autonomy, competence and relatedness (Ryan and Deci, 2000). When time feels limited, people put emotionally meaningful goals first (Carstensen and colleagues, 1999). Research on deterrence finds that the likelihood of being caught matters more than the harshness of punishment (Nagin, 2013). In Japan, some older people hold a "living funeral" while they are alive; anthropologists describe it as a new ceremony of later life (Kawano, 2004). A review of research found that people bereaved by suicide need more support from health and social care (Pitman and colleagues, 2014). A 1997 bioethics essay argued that illness can create a duty to die (Hardwig, 1997); this book argues the opposite: nobody owes anyone their absence.

Research on suicide prevention and on how media reports affect risk shaped how this book was written: no departure is shown. If any of this touches you, the note before this page lists where to find help.

Sources
- Hirschman, A. O. (1970). Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States. Harvard University Press.
- Acemoglu, D. and Restrepo, P. (2022). Demographics and Automation. Review of Economic Studies 89(1), 1-44.
- Moravec, H. (1988). Mind Children: The Future of Robot and Human Intelligence. Harvard University Press.
- Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., et al. (2002). Resilience to loss and chronic grief: a prospective study from preloss to 18-months postloss. Journal of Personality and Social Psychology 83(5), 1150-1164.
- Ryan, R. M. and Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist 55(1), 68-78.
- Carstensen, L. L., Isaacowitz, D. M. and Charles, S. T. (1999). Taking time seriously: a theory of socioemotional selectivity. American Psychologist 54(3), 165-181.
- Nagin, D. S. (2013). Deterrence in the Twenty-First Century. Crime and Justice 42(1), 199-263.
- Kawano, S. (2004). Pre-Funerals in Contemporary Japan: The Making of a New Ceremony of Later Life among Aging Japanese. Ethnology 43(2).
- Pitman, A., Osborn, D., King, M. and Erlangsen, A. (2014). Effects of suicide bereavement on mental health and suicide risk. Lancet Psychiatry 1(1), 86-94.
- Hardwig, J. (1997). Is There a Duty to Die? Hastings Center Report 27(2).
```

Book 2:

```
## If you are struggling

This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.

## The research behind this story

This is fiction. Sallowmere, its people, Ferrow Mutual and the Provision are invented, and the country is never named. The story is not a forecast. It grew out of two long research reports that imagined a world where staying alive became a free choice. The reports' scenario numbers, for population, money, debt and prices, were illustrative models, not predictions, and none of them is used here.

Some real research stands behind the details. Albert Hirschman's Exit, Voice, and Loyalty (1970) is about how firms, organisations and states respond when members can leave. A classic sociological model describes how each person's choice depends on how many others have already chosen, as in a walkout or a rumour spreading (Granovetter, 1978). Economists have found that ageing societies automate faster (Acemoglu and Restrepo, 2022), and what looks easy to people, such as perceiving and moving, has proved hard for robots (Moravec, 1988). An economic model suggests that a shrinking population can stall growth in living standards (Jones, 2022). Yubari, a former coal-mining town in Hokkaido, lost much of its population after its mines closed and declared financial collapse in 2006 (Seaton, 2010). A study of newly widowed people found several paths through grief, and resilience was the most common (Bonanno and colleagues, 2002). A review of research found that people bereaved by suicide need more support from health and social care (Pitman and colleagues, 2014). A 1997 bioethics essay argued that illness can create a duty to die (Hardwig, 1997); this book argues the opposite: nobody owes anyone their absence.

Research on suicide prevention and on how media reports affect risk shaped how this book was written: no departure is shown. If any of this touches you, the note before this page lists where to find help.

Sources
- Hirschman, A. O. (1970). Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States. Harvard University Press.
- Granovetter, M. (1978). Threshold Models of Collective Behavior. American Journal of Sociology 83(6), 1420-1443.
- Acemoglu, D. and Restrepo, P. (2022). Demographics and Automation. Review of Economic Studies 89(1), 1-44.
- Moravec, H. (1988). Mind Children: The Future of Robot and Human Intelligence. Harvard University Press.
- Jones, C. I. (2022). The End of Economic Growth? Unintended Consequences of a Declining Population. American Economic Review 112(11), 3489-3527.
- Seaton, P. A. (2010). Depopulation and Financial Collapse in Yubari: Market Forces, Administrative Folly, or a Warning to Others? Social Science Japan Journal 13(2), 227-240.
- Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., et al. (2002). Resilience to loss and chronic grief: a prospective study from preloss to 18-months postloss. Journal of Personality and Social Psychology 83(5), 1150-1164.
- Pitman, A., Osborn, D., King, M. and Erlangsen, A. (2014). Effects of suicide bereavement on mental health and suicide risk. Lancet Psychiatry 1(1), 86-94.
- Hardwig, J. (1997). Is There a Duty to Die? Hastings Center Report 27(2).
```

## 8. Reminders for T3 and later

- Order: `add_series`, record the slug (replace `series` in `add_story_*.json` if it is not `what-kind-of-world`), then `add_story` book 1, then book 2. Do not use `set_factory_only`.
- S0 (outline gate) for both books; the highest-risk chapters are book 2 chapters 4-6 and 10-12 and book 1 chapters 7-9 (the audit of the Flats: no case is narrated, the causes are services).
- `story_year`: the architect sets it for the calendar of the reviewers; the story spans 2026-2066. If a reviewer flags dates, set it to null by hand or add an owner note.
- Book 2 bible: end states from book 1 (Margery d. 2054, Sol alive, Ivy alive, firm pays) contradict book 2; write `add_book_note` before the chapter drafts (plan T4 step 3).
