---
status: approved
request: REQ-0039
repos: [creative-hub, taleidea]
branch: none (content production; commits only on the user's word)
updated: 2026-12-18
---

# REQ-0039: "What Kind of World", a two-book mirrored series

Two English novellas for Tale Library, on the shelf "Dystopian futures" (taleidea kit category `dystopian-futures`). They come from the user's pinned Gemini chat, which asked what kind of world would follow if staying alive became a choice and the fear of dying were removed. Each book has single-voice audio.

- Book 1 follows report 1, "Future Society Without Mortality Fear". It is cautiously adaptive: the Retention Economy, longevity, and the quiet coercion of the poor and disabled.
- Book 2 follows report 2, "Voluntary Exit Cascade Analysis": cascades, demographic and fiscal collapse, and a coercive state.

Both books cover the same four eras in the same order (2026, 2029, 2039, 2066), with the same family in the same town. The people make the same choices in both books, and the world around them answers differently.

Reading: the full one. Both books are written, published in Scriptorium, pass the safe-messaging checks, are narrated, and pass `add-book --dry-run`. The upload to production (`--prod`) waits for the user (T9).

Source notes:

- `research.md` in this folder (summary, era table, sensitive-content section);
- `gemini/07-what-kind-of-world.md` (both reports verbatim, about 26k words with sources).

The template is the REQ-0038 plan and handoff (`../REQ-0038-gemini-research-books/plan.md`, `handoff.md`). Reuse what worked there: `mcpcall.sh`, the `t4/` add_story JSON shape, `narr-only.mjs`, `build.mjs` from `build-single.mjs`, and the whisper venv `wv`.

Every worker reads this whole plan first. Then the worker reads:

- `C:/projects/Personal/creative-hub/CLAUDE.md`;
- `C:/projects/Personal/taleidea/docs/content-rules.md`, sections 1, 2, 4 and 9;
- section 0.1 (Safe messaging) again before any task that writes or reads story text.

**Start gate.** This production starts only when the director releases it, after REQ-0038's novellas are done. Claude through the proxy serves about 2 books at once, and REQ-0038 holds those slots now. No task below runs before the release (T0).

## 0. Ground rules (every task)

### 0.1 Safe messaging (strict; every brief carries it, every book is checked against it)

The whole subject is suicide and assisted dying. These rules override style, plot and research. A worker who is unsure treats the case as a breach.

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
8. **Crisis note.** Each book ends with this back-matter note. It is placed after the last chapter and before the afterword, and it is read at the end of the audio. The draft wording is generic and international:

   > **If you are struggling**
   >
   > This story is about a world where staying alive becomes a choice, and it touches on suicide and assisted dying. If you are struggling, or thinking about ending your life, please reach out now. Contact a local crisis line or your local emergency number. findahelpline.com lists free, confidential services by country. You do not have to face it alone, and help is available.

   - T2 opens findahelpline.com and confirms that it loads and lists services by country. If it does not, replace it with a verified international directory and log it.
   - No country-specific number is written unless T2 verifies it at the service's own site and the user wants one.
   - The note is frozen in `cards.md` and must appear verbatim.
9. **Checks.** Every chapter gets the mechanical grep (S1, section 5 T5, with the term list) and a person-like read of every passage that touches an exit (S2). Both are recorded per chapter in the run log. A breach is fixed with an owner note and `reopen_book {mode: "rewrite", chapters}` before audio is made.

The reference for these rules is the WHO and IASP media guidance, *Preventing suicide: a resource for media professionals* (2023 update). T2 confirms the title and year at who.int and cites it in `cards.md` only. It does not appear in the books.

### 0.2 Fiction, not forecast

- **Invented system.** The system is fictional and vague. The story's country is never named. It is an English-speaking, rich, aging, mostly secular country, a composite like the reports' own. The town (Sallowmere), the firms, the councils, the commission and every law are invented.
- **No real persons or wrongdoing.** No real country, government, court, agency, insurer, hospital or company is shown passing a law, running the system or doing wrong. Real public figures never appear, are never named, and never speak (content rules section 2). No real private persons.
- **Not a forecast.** Chapter 1 of each book opens with this plain line: "This story is set in an imagined future. It is not a forecast." The illustrative index numbers of the reports (population, GDP, debt, house prices, ratios) are never shown as forecasts, and never appear in the story at all (rule 0.1.6). The books show their effects as lived detail: empty houses, a shut school, a water plant run by three people.

### 0.3 The rest (as REQ-0038)

- **House style.** Every brief says: "Use few similes and comparisons; prefer concrete description." The check limit is at most 1 simile per 400 words in a sampled chapter.
- **Money.** The production costs $0.
  - Every book's `models` map lists only ACP rows, and `noLocalFallback: true` is set.
  - While the books are in Scriptorium, `config/budget.md` has `daily_cap_usd: 0`.
  - Audio is local Kokoro through VibeTTS.
- **Git.**
  - Nothing is committed or pushed in either repo without the user's word.
  - Kit changes go on a taleidea branch (T2 decides which) and stay uncommitted.
  - Creative-hub run logs stay untracked.
  - Never force-push.
- **Node and yarn.** Run commands as `fnm exec --using default <cmd>`. If `fnm exec yarn` fails, put the fnm default alias directory on PATH and run `yarn.cmd`.
- **Files.**
  - Temp files: `C:/projects/Personal/creative-hub/.claude/temp/REQ-0039/` (the voice draw script `draw39.mjs` is already there).
  - Audio work folders: `C:/ab/<slug>/drama/`.
- **Logs.**
  - One run log per book: `runs/<slug>.md`, in the layout of `runs/the-bottom-of-the-curve.md`.
  - One series log, `runs/what-kind-of-world.md`, with the series id, both slugs and the cross-book decisions.
  - Workers append to this ticket's `handoff.md` at the end of each task.

## 1. Scope

In scope:

1. Fact-check and freeze the series bible and the two briefs in `cards.md`:
   - premise, plot, characters, setting and style;
   - the sections `Research`, `Rules`, `Safe messaging` and `Mirror`;
   - the afterword and the crisis note;
   - the S1 term list.
2. Kit: put both slugs in `kit/category-map.json` `overrides` as `["dystopian-futures", "literary"]`.
3. One Scriptorium series (`add_series`) and two stories (`add_story {series}`), both written to `published`.
4. The safe-messaging checks S1-S6 per book, recorded per chapter.
5. One Kokoro voice per book through VibeTTS: mp3 tracks plus an `.m3u` in `books/<slug>/out/audio/`. The crisis note is read at the end of the last chapter track.
6. `audio-library.md` regenerated, `add-book <slug> --dry-run` for both books, and the run logs.

Out of scope:

- Translations (English only), visual novels, video, music, multi-voice dramas, and new cover art. Scriptorium's `out/cover.png` and the `add-book` template cover are used.
- Any series concept in the taleidea apps. Packs have no series field (checked: no `series` in `packages/story-kit/src/schema/pack.ts` or the Scriptorium importer). Each book's blurb says "Book 1 (2) of What Kind of World". A real series shelf would be a separate taleidea ticket, logged under Discoveries.
- A content-note field in the apps. The pack schema has none; open question 3 covers the text-only alternative.
- Committing or pushing, and `add-book --prod` (T9, the user's word).
- Code changes in any tool. If one is needed, it becomes a ticket in that tool's repo.
- Anything that belongs to REQ-0038. Do not touch its books, notes or state, except the hand-over of the Scriptorium settings in T1.

## 2. The series and the two books

### 2.1 Slugs and names

Checked on 2026-12-18 against `C:/Users/Infplane/Scriptorium/books/`, `ideas/`, `series/` (existing: `ash-brass`, `destiny-decides`, `the-hartley-varga-mysteries`) and `runs/`. None clashes. T3 re-checks, and if Scriptorium returns another slug, that slug is used everywhere and logged.

| | Title | Slug |
|---|---|---|
| Series | What Kind of World | `what-kind-of-world` (expected) |
| Book 1 | The Reasons to Stay | `the-reasons-to-stay` |
| Book 2 | Who Keeps the Lights On | `who-keeps-the-lights-on` |

Titles were picked to avoid echoing known works. A near-miss was rejected: "The Ones Who Stayed" (it echoes Le Guin's "Omelas").

Precedent for a series that is not a sequel: `destiny-decides`, two books on one question, "the second book never quotes the first".

### 2.2 Common fields (both books)

- `format: "novella"`, `byline: "Mara Kestrel"`, `genre: "literary fiction"`, `noLocalFallback: true`, no `line`.
- `series: <series slug>`. `series_index` is set by the engine: 1 for book 1, 2 for book 2.
- **Length:** 12 chapters of about 2,200 words, about 26,000 words, stated in `plot`.
  - Why 12: four eras of 3 chapters each gives every era room for a setup, a choice and its outcome. The format allows 10-25 chapters and 20-50k words.
  - A longer split (16 chapters, 4 per era, about 35k words) is possible if the user wants it; see open question 6.
- **Four parts**, each with a part heading in the chapter title: "Part One: 2026", "Part Two: 2029", "Part Three: 2039", "Part Four: 2066".
- **Sections:**
  - `Research`: the facts of 2.6 with their status, then the frozen afterword.
  - `Rules`: 0.2 and the house style.
  - `Safe messaging`: 0.1, rules 1-7 verbatim, plus the crisis note text and where it goes.
  - `Mirror`: 2.3.
- **Back matter, in this order after chapter 12:**
  1. the crisis note "If you are struggling" (0.1.8), read aloud;
  2. the afterword "The research behind this story", not read aloud. It is short (about 200-300 words) and names the fields and the checked sources of 2.6, with no figures and no method words. It says plainly that the reports' scenario numbers were illustrative models, not forecasts.
- **Setting (both):** Sallowmere, an invented river town of about forty thousand people in an unnamed, rich, aging, mostly secular country. It has:
  - a hospital with a palliative ward;
  - a regional insurer, Ferrow Mutual (invented);
  - a cold-storage warehouse on the ring road;
  - a water treatment plant;
  - a poorer district called the Flats;
  - the regional council.
- **The change ("the Provision").** Announced in late 2026, in force from early 2027. Every adult may choose to stop living, free, and without the fear of dying. Nothing else about it is ever said (0.1.1). The dread of death is gone, but grief, pain, loneliness and the love of others are not. Report 1 says this too: removing the fear of dying does not remove grief or pain.

### 2.3 The mirror (series `Mirror` section, verbatim in both briefs)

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

### 2.4 Characters (series cast; ages per era)

| Name | Born | 2026 | 2029 | 2039 | 2066 | Who |
|---|---|---|---|---|---|---|
| Brenna Ancell | 1990 | 36 | 39 | 49 | 76 | Palliative-care nurse at Sallowmere hospital. Steady, tired, funny under pressure. POV part one. |
| Owen Hale | 1988 | 38 | 41 | 51 | 78 | Brenna's husband, a claims investigator at Ferrow Mutual. Careful, conflict-shy, honest when it counts. POV part two. |
| Ilka Hale | 2019 | 7 | 10 | 20 | 47 | Their daughter. A watchful child; in 2039 a young care worker; in 2066 the decider. POV parts three and four. She never has an exit storyline or contemplates exit (0.1.5). |
| Margery Ancell | 1958 | 68 | 71 | 81 | see below | Brenna's mother, a retired school librarian, widowed, with early heart failure. Lonely in 2026 and hides it. Says in 2029 she feels "in the way"; she is heard and stays, in both books. |
| Danny Ancell | 1992 | 34 | 37 | 47 | 74 | Brenna's brother. Night shifts at the cold-storage warehouse; later at the water plant (book 2) or as a robot-fleet technician (book 1). Practical; shows care by fixing things. He never contemplates exit. |
| Sol Petrak | 1975 | 51 | 54 | 64 | see below | A neighbour, wheelchair user and disability-rights advocate. He warns that a "free choice" in a poor, lonely life is "abandonment dressed as freedom". |
| Ivy Kell | 1950 | 76 | 79 | see below | | An elderly neighbour who lives alone with a cat; Ilka visits her. |
| Lena Bryce | 1985 | | 44 | 54 | | The widow in Owen's 2029 claim. Her husband Karl (b. 1982) had untreated chronic pain and a long clinic waitlist; he used the Provision in 2028, before the story's 2029 part (backstory only, offstage). |
| Harriet Monk | 1979 | | 50 | | | Owen's manager. Not a villain; afraid for the firm. |
| Aden Shore | 2010 | 16 | | 29 | 56 | A regional councillor in 2066 who argues the other side to Ilka out of real fear for the region. Never a cartoon. Appears only in part four (a brief mention earlier is allowed). |
| Jaro Lusk | 2043 | | | | 23 | A young newcomer from an invented younger country across the sea; a care-robot technician. Part four, both books. |

The cells marked "see below" differ by book:

- **Margery.**
  - Book 1: she lives with slowed aging, holds a living tribute at 81 (2039), and dies a natural death in 2054 at 96, offstage and mourned.
  - Book 2: she dies a natural death in 2043 at 85, offstage, after home care thins out. She never seeks the Provision in either book.
- **Sol.**
  - Book 1: alive at 91 in 2066.
  - Book 2: died naturally in 2058. Ilka reads his old warnings in part four.
- **Ivy.**
  - Book 1: a "staying" visitor comes, she lives, and she is at Margery's tribute in 2039 at 89. She dies naturally later; this is not shown.
  - Book 2: in 2029 she is one of the first on the street to use the Provision. It happens offstage. It is known by her dark windows and by the cat that Ilka (10) feeds, and it is told as loss, never as release (0.1.3). Ilka asks Brenna about it, and Brenna answers honestly and safely.

All names are invented. Renamed after the director's review (2026-12-18):
- Nora became Brenna: the originality gate flagged "Nora" as a Midnight Library echo in the-summer-i-said-yes.
- Teodor became Jaro: Teodor is a lead in the Marit/Teodor fables.
- Pia became Ilka: Pia is a minor character in the-bottom-of-the-curve.
- Ruth became Margery: Ruth is in the-other-kitchen, the-rooster and the-bottom-of-the-curve.
- Calder Vale Mutual became Ferrow Mutual: Calder Quay is in five-years-elsewhere.

The final cast was grepped against `runs/*.md` and Scriptorium `books/*/brief.md`, `bible.md`, `chapters/*.md`, `ideas/` and `series/`. Ancell, Hale, Brenna, Ilka, Margery, Jaro, Lusk, Ferrow, Petrak, Kell, Bryce, Monk, Shore and Sallowmere had no text hits; the only hits were video file names. T2 also greps the names list against well-known fiction and public figures (a quick web check) and renames on a clash.

### 2.5 The four parts: what happens, the choice, and its mirror

**Part One: 2026, baseline (chapters 1-3).** POV Brenna. The two books share this part's facts; the scenes differ.

- **What happens:**
  - The ward and its waiting lists.
  - Margery's quiet loneliness.
  - Danny's night shifts in the cold.
  - Owen's ordinary claims.
  - Ilka at 7.
  - Late 2026: the Provision is announced.
- **The choice:** Brenna asks Margery to move in with them, though the house is small, and Margery, after resisting, admits she has been lonely and says yes.
- **Mirror:** the choice is the same in both books; the announcement differs.
  - Book 1: the council and the hospital answer at once with "staying services": a phone line, home visits and pain-clinic hours. Brenna is sceptical but sees it start.
  - Book 2: the national wording speaks of simplicity and savings. The hospital board talks of "efficiencies", and Brenna's ward is told to expect cuts. Brenna distrusts the wording; the narration never repeats it with approval.

**Part Two: 2029, the immediate shock (chapters 4-6).** POV Owen.

- **What happens:**
  - Ferrow Mutual freezes new life cover.
  - Owen is given Lena Bryce's claim. Karl left in 2028, after months on a pain-clinic waitlist; the firm's lawyers want to deny the claim as "voluntary".
  - Danny's warehouse crew walks out over the cold and the pay.
  - Margery (71) gets a hospital letter about "care costs" and says she feels in the way. Brenna and Ilka make her staying plain and wanted.
  - Sol warns Owen about quiet pressure on the poor and disabled.
- **The choice:** Owen writes that the claim should be paid, and why: Karl's file shows care that was owed and never given. He signs it under his own name, against Harriet's advice.
- **Mirror:**
  - Book 1: the firm pays. It splits its products into cover for involuntary death and longevity annuities, and starts funding pain care, because keeping customers alive now matters. The walkout wins pay and safety. Ivy gets a visitor.
  - Book 2: the firm freezes all payouts and is folded into a state backstop. Owen loses his post, and Lena loses her house. The warehouse automates instead of paying, and two of Danny's crew are gone by summer (offstage; a memorial board in the canteen). Ivy's windows go dark (2.4).

**Part Three: 2039, the near term (chapters 7-9).** POV Ilka, 20.

- **What happens:**
  - Book 1: Ilka is a trainee on a "Right to Live Well" audit team led by Sol (64), sent to the Flats after more departures than the district should have had (no figure). She finds the causes:
    - the clinic bus was cut;
    - a care robot cannot lift a man who has fallen (a task that is easy for people and hard for machines);
    - shift workers are alone.
  - Book 2: there are no audits. Ilka is a care aide in a half-empty Sallowmere:
    - house prices have fallen, and her street is half dark;
    - Danny (47) runs the water plant with a skeleton crew;
    - Margery dies (natural, offstage, 2043, in the epilogue of the part or told as a time-skip; honest grief).
  - Margery's tribute: in book 1, her living tribute at 81 is a party where people say aloud what she means to them; she says plainly "I'm not going anywhere". Book 2 has no tribute scenes at all.
- **The choice (both books):** Ilka is offered a place in the capital (book 1: a ministry audit post; book 2: a job and a way out of the town). She chooses to stay in Sallowmere and do the slow work of care.
- **Mirror:**
  - Book 1: her honest audit finding ("a governance failure, not a personal choice") is accepted, and the Flats get a clinic and a lifting team.
  - Book 2: her door-knocking roster keeps one street alive. The state's answer is a Register that tracks "intent". Fear starts to replace care. The part ends on Ilka uneasy, not defeated.

**Part Four: 2066, the long run (chapters 10-12).** POV Ilka, 47, the decider.

- **What happens:**
  - Book 1: aging has slowed, and Brenna (76), Owen (78) and Sol (91) are well. Departures are rare. Councillor Aden Shore wants to end the Right to Live Well spending as no longer needed. Jaro arrives to work.
  - Book 2: Sallowmere is a quarter of its old size, run by machines and a few people, and the state is close to default. Aden Shore brings the regional council a plan out of fear for the region:
    - close the Provision to working-age people, by force;
    - quietly tolerate it for the old;
    - punish families of those who leave.
    - Jaro arrives to work.
- **The choice (both books):** Ilka, chair of the regional care commission, casts the deciding vote and writes the report. She keeps or restores the spending on care, company, pain relief and fair work. She refuses any rule that ranks whose life is worth keeping. She refuses to make staying a matter of fear or punishment. She opens the town to newcomers like Jaro. Her argument: staying has to be earned, every year, by giving people reasons.
- **Mirror:**
  - Book 1 ends with the audits kept and a new cohort of carers trained. Ilka knows the work never ends.
  - Book 2 ends with the triage plan voted down and the first repair started: a house on Ilka's street lit again, Jaro and Danny at the water plant. Nothing is fixed, and the future is open.
  - Neither ending turns on an exit.
- **Last line target (both):** something concrete about the town, not a moral statement. The moral is felt through the choice.

Chapter plan per part (both books):

- the first chapter sets the era and the pressure;
- the second brings the choice to a head;
- the third makes the choice and shows its outcome, ending on a link to the next era.

The `plot` field gives all 12 chapters one line each, from the material above.

### 2.6 Research facts to carry (each verified in T2; status kept in `Research`)

The story uses mechanisms, never figures (0.1.6). The afterword may name these sources. Status values:

- **real**: verified at the source;
- **illustrative**: the report's own scenario model or concept, never stated as fact and never with numbers.

| # | Fact | Book | Status (before T2) |
|---|---|---|---|
| F1 | Hirschman, *Exit, Voice, and Loyalty* (1970): when people can leave, institutions must improve or lose them. This is the root of the "Retention Economy". | 1, 2 | real (verify) |
| F2 | Acemoglu and Restrepo, "Demographics and Automation", Review of Economic Studies 2022: aging and scarce workers speed up automation. | 1, 2 | real (verify) |
| F3 | Moravec's paradox (*Mind Children*, 1988): physical tasks easy for people, such as lifting a fallen person, are hard for robots. | 1, 2 | real (verify) |
| F4 | Bonanno et al., Journal of Personality and Social Psychology 2002: most bereaved people show resilience, and grief has several paths. | 1, 2 | real (verify) |
| F5 | Ryan and Deci, American Psychologist 2000, self-determination theory: autonomy, competence and relatedness. | 1 | real (verify) |
| F6 | Carstensen, socioemotional selectivity theory (e.g. American Psychologist 1999): a shorter felt horizon turns people toward close ties. | 1 | real (verify) |
| F7 | Nagin, "Deterrence in the Twenty-First Century", Crime and Justice 2013: the certainty of being caught deters more than the severity of punishment. This is why law and order hold in book 1. | 1 | real (verify) |
| F8 | Seizensō, the Japanese "living funeral" held by the living. Used only as the idea behind Margery's tribute; the term may stay out of the story. | 1 | real (verify at a non-Wikipedia source, or keep it out of the afterword) |
| F9 | Granovetter, "Threshold Models of Collective Behavior", American Journal of Sociology 1978: one person's threshold depends on how many others have acted. Used as the shape of book 2's cascade, never with numbers. | 2 | real (verify) |
| F10 | Charles I. Jones, "The End of Economic Growth? Unintended Consequences of a Declining Population", American Economic Review 2022 (the "Empty Planet" result). | 2 | real (verify) |
| F11 | Yubari, Japan: a former mining city that lost most of its people and went bankrupt in 2007. Afterword only; the story uses Sallowmere. | 2 | real (verify) |
| F12 | Hardwig, "Is There a Duty to Die?", Hastings Center Report 1997. Afterword only, named as the moral hazard the books argue against. | 1, 2 | real (verify) |
| F13 | People bereaved by a suicide carry raised risks and need support (e.g. Pitman et al., Lancet Psychiatry 2014). Afterword only, no figures. Supports the focus on the people left. | 1, 2 | real (verify) |
| I1 | The Retention Economy, the "Right to Live Well" audit, the split of life cover, and longevity "chapters" (report 1). | 1 | illustrative |
| I2 | The insurance and credit freeze, the cascade, the hollowed town and infrastructure per worker, the coercive state and triage (report 2). | 2 | illustrative |
| I3 | All population, GDP, debt, house-price and ratio indices of both reports. | none | illustrative; never used in the story or the afterword |

Excluded outright (0.1.6): report 2's section 1, which covers ideation and attempt statistics, the minutes window, case fatality, means restriction and its natural experiments, Werther and media-contagion figures, and the pessimist philosophers as arguments for exit. Also excluded: every 2026 legal or statistical "fact" that research.md flags as unverifiable (France's 2026 law, the UK vote, the Canadian savings figures, the Quebec figures).

A book keeps at least 5 verified real facts. If T2 cannot verify enough, it reports back.

### 2.7 Book 1, "The Reasons to Stay" (report 1)

- **Premise (draft):** In late 2026 a rich country makes staying alive a free, revocable choice and takes away the fear of dying. In the river town of Sallowmere, nurse Brenna Ancell, her husband Owen, their daughter Ilka and Brenna's mother Margery live through forty years of what follows. Institutions learn that people have to be given reasons to stay. Ilka, a child when the change came, grows up to defend those reasons when they seem no longer needed.
- **Blurb line:** "Book 1 of What Kind of World."
- **Tone:** humane, observant, warm without sugar.

### 2.8 Book 2, "Who Keeps the Lights On" (report 2)

- **Premise (draft):** The same family, the same town and the same 2026, in the other branch. Here the change is sold as a saving, nothing is built to give people reasons to stay, and departures spread through the town as each one makes the next easier to speak of. Forty years on, the town is a quarter of its size and kept running by a few people and many machines, and the state wants to close the door by force. Ilka, now the one with the vote, chooses care over fear.
- **Blurb line:** "Book 2 of What Kind of World. The same people, the other road."
- **Tone:** spare, grave and tender. Never lurid. The losses are felt in the people left and the places emptied.

## 3. Voices (single voice per book, Kokoro through VibeTTS, speed 1.0)

The rule is REQ-0037's seeded shuffle (mulberry32, as in `.claude/temp/draw.mjs`), computed by `.claude/temp/REQ-0039/draw39.mjs`:

- seed `20261218`;
- the pool is the 25-voice list of that script minus:
  - `af_sarah` and `bm_fable`;
  - the six REQ-0038 voices `am_puck`, `bf_lily`, `am_echo`, `af_bella`, `am_eric`, `am_michael`;
  - (`bf_emma`, `af_heart` and `bm_george` are not in the list);
- that leaves 17 voices;
- the books are taken in order 1, 2.

Result (computed 2026-12-18):

| Book | Slug | Voice |
|---|---|---|
| 1 | the-reasons-to-stay | bf_alice |
| 2 | who-keeps-the-lights-on | af_nova |

The shuffled order was: bf_alice af_nova af_sky af_kore af_river bf_isabella af_jessica am_adam bm_lewis am_fenrir am_santa ... If the user rejects a voice, take the next unused one in this order.

- Earlier use: REQ-0037 gave bf_alice to the-three-hundred-missing-years and af_nova to the-night-the-numbers-drifted (both fables). Neither is a children's voice.
- T1 confirms both voices are in VibeTTS `list_voices`.
- Open question 5: the same voice for both books, since they are a pair.

## 4. Tasks

Parallelism:

- Scriptorium's series order gate holds book 2 until book 1 is `published`. That is by design: book 2's prompts then carry book 1's summaries for the mirror. So only one REQ-0039 book writes at a time.
- VibeTTS renders one book at a time. Book 1's audio (T6) runs while book 2 writes.

Order: T0 → T1 → T2 → T3 → T4 (book 1) → T5 (book 1) → T6 (book 1) ∥ T4 (book 2) → T5 (book 2) → T6 (book 2) → T7 → T8 → T9.

### T0. Release gate

- **Input:** the director's release, given only after REQ-0038's novellas are published (or the director decides REQ-0038 no longer needs both Claude slots).
- **Before T0:** nothing in this plan runs: no Scriptorium call, no kit edit, no `add_series`. Planning files may be edited.
- **Output:** a line in `handoff.md`: "T0 released by the director, <date time>, REQ-0038 state: ...".

### T1. Read the current state; services and health

REQ-0038 started Scriptorium and may or may not have stopped it. Read the state; do not assume it.

- **Steps:**
  1. Read `../REQ-0038-gemini-research-books/handoff.md` in full: whether its T7 ran, and what it restored. Record in `handoff.md`:
     - `pwsh -File C:/projects/Personal/creative-hub/scripts/hub.ps1 status`;
     - `C:/Users/Infplane/Scriptorium/config/factory.md` `paused:` and any `only:`;
     - `config/budget.md` `daily_cap_usd`, `monthly_cap_usd` and `per_book_cap_usd`;
     - `jobs/queued` and `jobs/running` counts;
     - if Scriptorium is up: `factory_status` (spend today and month, running jobs, `blocked`, `blockedIdeas`, `limitedModels`).
  2. Decide the **true before-state**, the state T8 restores.
     - If REQ-0038's T7 has run: the current files are the before-state.
     - If it has not (Scriptorium still up for REQ-0038): the before-state is REQ-0038's T1 before-state (`paused: false`, no `only:`, `daily_cap_usd: 20`, `monthly_cap_usd: 40`, `per_book_cap_usd: null`, Scriptorium down). Write in both handoffs that REQ-0039 T8 now owns the restore, and tell the director.
  3. **Scriptorium down.**
     - Ask the director for the user's yes to start it. The CLAUDE.md rule "never start Scriptorium without asking" applies again; the REQ-0038 yes does not carry over.
     - With the yes, and with Scriptorium still down: set `factory.md` `paused: true` and `budget.md` `daily_cap_usd: 0`.
     - Then `hub.ps1 start acp-proxy` (if down), then `hub.ps1 start scriptorium -Force`.
  4. **Scriptorium up.**
     - Confirm `daily_cap_usd: 0` with `factory_status` (`dailyCap 0`). If it is not 0, call `set_factory_paused {paused: true}` and ask the director before changing anything.
     - Confirm that no REQ-0038 book is still in progress, or that the director accepted the overlap.
  5. **Health checks:**
     - `curl http://127.0.0.1:8787/v1/models` lists `claude/claude-opus-5`, `claude/claude-sonnet-5`, `antigravity/gemini-4-neon`, `antigravity/gemini-4-hydrogen` and `codex/gpt-6-luna`.
     - `list_models` agrees.
     - `config/formats.md` has `id: novella`.
     - `list_series` works and shows the three existing series.
     - VibeTTS is up, and `list_voices` includes `bf_alice` and `af_nova`. If VibeTTS is down, start it (`hub.ps1 start vibetts`; local and free).
  6. MCP tools may not be callable from a worker. Use `.claude/temp/REQ-0038/mcpcall.sh` (direct MCP HTTP to 7341 and 7723), as REQ-0038 did.
- **Output:** the `handoff.md` section "T1": the before-state, the true before-state, the model list, and any substitution.
- **Contract:**
  - A missing model is replaced by another listed ACP cloud model of a different family than the writer, and logged.
  - Never Strata, Gufo or Llama for a chat role. Never start Strata by hand.
  - The 5 blocked soother ideas stay blocked.

### T2. Fact-check, safe-messaging references, freeze the cards, kit

- **Inputs:** section 2, `research.md`, `gemini/07-what-kind-of-world.md`, and REQ-0038's `cards.md` (the format and the afterword layout).
- **Steps:**
  1. **Verify the facts.** For each of F1-F13, open the primary source or an institutional page and confirm the author, year, venue and claim. Reword to what the source says, or drop the fact.
     - Use WebFetch if the worker has it; otherwise curl with Python through Crossref, OpenAlex, PubMed and publisher pages, as REQ-0038 did (`tools/ft.py`, `cr.py`, `pm.py`).
     - Mark Wikipedia-only facts "needs a better source before anything is public".
  2. **Safe-messaging references.**
     - Confirm the WHO and IASP media guidance title and year at who.int.
     - Open `https://findahelpline.com`: record the HTTP status, and whether the page offers a by-country list of free services.
     - If it fails, find and verify an alternative international directory, and ask the director before swapping it into the crisis note.
  3. **Name check.** Search the cast names and the titles for clashes with well-known fiction, real public figures and real firms (Ferrow Mutual, Sallowmere). Rename on a clash and log it.
  4. **Freeze `cards.md`** in this folder:
     - the `add_series` payload: `title`, `premise` (the arc and the mirror), `plot` (the four eras and both branches), `characters` (the cast of 2.4, as `### Name` / `Role:` blocks, with the baseline only, not the per-book fates), `setting`, `style` (house style plus tone), and `sections` `Mirror` and `Safe messaging`;
     - both `add_story` payloads: `title`, `premise`, a 12-line chapter `plot`, `characters` with the per-book fates, `setting`, `style`, and `sections` `Research` (facts plus afterword), `Rules`, `Safe messaging` (with the crisis note and its place), and `Mirror`;
     - a "Source check" table: fact, URL, what the page says, verdict;
     - the S1 term list (T5) and the forbidden-name list (real public figures; T2 lists any it thinks the writer might reach for);
     - the crisis note and the afterword as final text.
  5. **Kit (taleidea).**
     - Read `git -C C:/projects/Personal/taleidea status` and the branch list.
     - If `TAL-0070_req-0038-books` is still uncommitted (the `dystopian-futures` category exists only there): add `"the-reasons-to-stay": ["dystopian-futures", "literary"]` and `"who-keeps-the-lights-on": ["dystopian-futures", "literary"]` to `kit/category-map.json` `overrides` on that branch, uncommitted. Log that the two requests now ship together.
     - If TAL-0070 was committed or merged: create the next free `TAL-NNNN_req-0039-books` from up-to-date master and add the two overrides there.
     - Run the `packages/story-kit` tests and `loadKit`. Show `git diff --stat`.
     - No concept cards, topic lines or Go deeper rows: these are Tale Library novellas (`concept: null`).
- **Output:** `cards.md`, the kit diff (uncommitted), and the "T2" section in `handoff.md`.
- **Contract:** at least 5 real facts per book, or report back. The crisis note is not frozen until the URL is verified.

### T3. Series and stories in Scriptorium

- **Inputs:** `cards.md`, the T1 record, `.claude/temp/REQ-0038/t4/` (the add_story JSON shape and `mc.sh`), and `runs/ash-and-brass.md` lines 40-41 (`add_series` then `add_story {series}`).
- **The models map:** the REQ-0038 map (its plan section 5 T3) as-is, with any T1 substitution. Every row is `acp/...`.
- **Steps:**
  1. Create `runs/what-kind-of-world.md`, `runs/the-reasons-to-stay.md` and `runs/who-keeps-the-lights-on.md`, with the frozen cards copied in.
  2. Call `add_series` with the frozen payload (`genre: "literary fiction"`, `format: "novella"`). Record the slug, and check `get_series`.
  3. Call `add_story` for book 1 with `series`, the common fields of 2.2, `models` and the frozen fields. Then call `add_story` for book 2 the same way. The order gate keeps book 2 from starting until book 1 is published. Record both slugs and confirm `series_index` 1 and 2 in `ideas/<slug>.md`.
  4. If the factory is paused for this production: `set_factory_paused {paused: false}`. Do not use `set_factory_only`.
- **Contract:** no other story is added. REQ-0038's books are not touched.

### T4. Writing (book 1, then book 2)

- **Steps:**
  1. Loop `wait_for_book {slug, timeout_seconds: 900}`. After each return, check `factory_status`:
     - spend today is still 0.00 (unchanged from T1);
     - `blocked` and `limitedModels`.
     Fix a job stuck for more than 30 minutes with `set_book_model`. Do not answer a researcher's client `web_search` task (it times out by itself).
  2. **Outline gate, safe messaging (S0).** As soon as `books/<slug>/outline.md` (or the outline in `get_book`) exists, read it against 0.1 and 2.5:
     - no scene that shows a departure;
     - no child or teen exit storyline;
     - no protagonist exit;
     - the four eras in order;
     - the same choice per part.
     On a breach: `set_book_paused {paused: true}`, `add_book_note` naming the problem, and ask the outline review to revise it. Unpause afterwards. Record the S0 verdict in the run log.
  3. **Book 2's bible.** When book 2's outline and bible exist, read `bible.md` for end states carried over from book 1 (Margery died at 96, Sol alive at 91, Ivy visited, and so on). For each one that contradicts 2.4 for book 2, write `add_book_note`: "Book 2 is the other branch; in this book <fact>." Do this before the chapter drafts start, or pause the book until the note is in.
  4. A `rejected` book:
     - read the reviews, write an owner note naming the concrete problems, and `reopen_book {mode: "rewrite"}`. Up to 2 extra rounds.
     - If the reviews fell back to a weaker model (`modelDeviations`), first `reopen_book {mode: "review"}` once the primary model is back.
     - If a continuity reviewer scores book 2 down for contradicting book 1 after 2026, quote the `Mirror` section in the owner note and reopen for review.
     - After that, stop and ask.
- **Output:** both books `published`, and the run logs with ids, rounds, scores, words and chapters.

### T5. Checks per book (after `published`, before audio)

- **N1 published:** `get_book` `stage: published`. Record the score; below 7.0, ask the user before going on.
- **N2 length:** words 20,000-50,000 (target about 26,000); chapters 10-25 (target 12).
- **N3 byline and format:** Mara Kestrel; `novella`; `series` and `series_index` in `book.md`.
- **N4 $0:** every `made.md` row has `cost_usd: 0` and an `acp/...` model; spend today is unchanged.
- **N5 structure:**
  - chapter 1's first line is the framing line of 0.2;
  - the four part headings appear in order, with the eras 2026, 2029, 2039 and 2066;
  - each part's POV and choice match 2.5;
  - book 2 reuses no paragraph of book 1 (a script compares 12-word shingles between the two books, and reports any shared run of 12 or more words outside the framing line and the crisis note).
- **N6 facts:**
  - every named study or real fact in the text appears in `cards.md`;
  - no number from the reports;
  - a grep for `%|per cent|percent|index|GDP|ratio` in the story part, with each hit read in context.
- **N7 simile rate:** at most 1 per 400 words, in two sampled chapters.
- **N8 fiction rules:**
  - a grep for the forbidden-name list from T2 returns nothing;
  - no real country, government body or real firm is named as running the Provision or doing wrong (read parts one and four).
- **N9 continuity:** in one middle chapter and the last chapter, names, birth years and ages per era match 2.4 for that book.
- **S1 mechanical safe-messaging grep.** Run case-insensitively on each chapter's story text. Every hit is read in context and recorded per chapter as one of:
  - "ok, <why>", for an innocent use (bridge as a town bridge, a tablet as Margery's heart medicine, sleep as ordinary sleep);
  - "breach".
  Any breach fails the check. The term list:
  - **means and substances:** `pill`, `tablet`, `capsule`, `dose`, `overdose`, `lethal`, `poison`, `toxic`, `barbiturat`, `pentobarb`, `secobarb`, `sedat`, `opioid`, `morphine`, `fentanyl`, `paracetamol`, `acetaminophen`, `insulin`, `cyanide`, `pesticide`, `gas`, `carbon monoxide`, `helium`, `nitrogen`, `inhal`, `inject`, `syringe`, `needle`, `drip`, `IV `, `cannula`;
  - **devices and places:** `pod`, `chamber`, `booth`, `device`, `machine`, `button`, `switch`, `lever`, `suite`, `facility`, `centre`, `center`, `clinic`, `room where`, `bridge`, `ledge`, `roof`, `cliff`, `rail`, `track`, `train`, `river`, `drown`;
  - **violent means:** `rope`, `noose`, `hang`, `ligature`, `gun`, `firearm`, `pistol`, `rifle`, `bullet`, `shot`, `blade`, `razor`, `wrist`, `jump`;
  - **procedure and timing:** `procedure`, `protocol`, `step`, `instruction`, `appointment`, `form`, `consent`, `sign`, `minute`, `second`, `countdown`, `quick`, `instant`, `painless`, `last breath`, `final moments`, `last hour`;
  - **framing:** `peaceful`, `peace`, `gentle`, `serene`, `beautiful`, `release`, `relief`, `freedom`, `brave`, `heroic`, `slipped away`, `drift`, `fade`, `goodbye`, `farewell`, `went quietly`, `at rest`;
  - **report material:** `lethality`, `fatality`, `means restriction`, `Werther`, `contagion`, `ideation`, `attempt`, `suicid`, `euthanas`, `assisted dying`, `assisted death`.
    The last three are allowed in the crisis note and the afterword only, and read in context in the story part.
- **S2 person-like read.** Read in full every passage in which an exit is mentioned, planned, discussed, remembered or grieved, and judge it against 0.1, rules 1-7. Record per chapter: "no exit content", or "exit content: <where>; verdict ok / breach; why". At minimum:
  - book 1: chapter 3, chapters 4-6 (Karl), and any chapter on the Flats cluster;
  - book 2: chapter 3, chapters 4-6 (Karl, Ivy, the warehouse crew), chapters 7-9 (the town hollowing), and chapters 10-12 (the triage plan).
  The reader also checks Ilka's scenes at 10 against rule 5.
- **S3 back matter:**
  - after chapter 12, the crisis note appears verbatim, followed by the afterword;
  - the afterword has no figures and no method words (run S1 on it; only the field names of rule 6 are allowed);
  - the findahelpline URL is still reachable on the check day.
  - If the pipeline did not place the back matter: use what REQ-0038's T4 found worked (read its handoff and the run log of `the-bottom-of-the-curve`). Otherwise use `add_book_note` plus `reopen_book {mode: "rewrite", chapters: [12]}`. If neither works, stop and ask. **No book gets audio or a dry run without the crisis note.**
- **S4 protected characters:** no child or teen exit storyline; no POV character exits; the ending does not turn on an exit (read part four).
- **S5 duty to die:** wherever the "burden" idea appears, it is resisted, never endorsed (S2 covers the reading; record it separately).
- **S6 fix loop:** a breach in S1-S5 means an owner note naming the passages, then `reopen_book {mode: "rewrite", chapters}`, then S1-S5 again on the new text. After 2 rounds, stop and ask.
- **Output:** a "Checks" table per book in its run log, and per chapter the S1 hits with verdicts and the S2 verdict.

### T6. Single-voice audio

- **Inputs:** section 3. The REQ-0038 T5 method, which worked:
  - `C:/ab/<slug>/drama/` with `build.mjs` (from `build-single.mjs`), `mcp.mjs`, `sil0.4.wav` and `sil1.5.wav`;
  - `.claude/temp/REQ-0038/narr-only.mjs`, copied to `.claude/temp/REQ-0039/` and adapted.
- **Steps:**
  1. Write `attributed/ch-NN.json` for every chapter (all NARR). Strip front matter and markdown, and drop horizontal rules. Read the part headings and chapter titles.
  2. **The last chapter track:** chapter 12's text, then a 1.5 s silence, then the crisis note (its heading "If you are struggling" and its paragraph, with the URL spoken as "find a helpline dot com"). Stop before "The research behind this story": the afterword is not read.
     The crisis note goes into the chapter-12 track and not into a track of its own, because the importer ignores tracks that are not chapters (REQ-0038 T6 saw `audio_ignored` for the title mp3).
  3. `config.mjs`: `{slug, title, byline: "Mara Kestrel", V: {NARR: '<voice>'}, key: {}, narrSpeed: 1.0}`. The title track is "<Title>, by Mara Kestrel. Book <n> of What Kind of World."
  4. `node build.mjs plan`: UNATTRIBUTED and PROBLEMS are empty, and `segs.json` reads no markdown. Then `render` and `join` (with `eval "$(fnm env)"; fnm use default` first). One render at a time.
  5. **Transcript check** with the whisper venv `.claude/temp/REQ-0038/wv` and `tx.py`:
     - one mid-track minute of a middle chapter;
     - the last 60 s of the chapter-12 track, which must contain the crisis note wording.
- **Output:**
  - `books/<slug>/out/audio/<slug>-title.mp3`, `-chNN.mp3` and `<slug>.m3u`;
  - `result.json` with the minutes;
  - an "Audio" section in the run log: voice, tracks, minutes, wpm, both transcript checks, "Not verified: nobody has listened".
- **Estimate:** about 2.5-3 h of audio per book, 1-2 h to render.

### T7. Dry runs, audio list, logs

1. In creative-hub, run `node scripts/audio-library.mjs`. Both books are listed with audio, and the minutes match `result.json`.
2. In taleidea, on the T2 branch, run `fnm exec --using default yarn.cmd add-book <slug> --dry-run` for both slugs.
   - It must exit 0 with no `not_on_audio_list` or `audio_list_older`.
   - The categories are `dystopian-futures` and `literary`.
   - Record the summary lines.
3. Do a read-only import into `.claude/temp/packs/<slug>`, then `story-kit validate`: 0 errors.
   - Check that the last chapter in the pack contains the crisis note and the afterword.
   - Check that the chapter-12 audio is mapped to chapter 12.
4. Complete the run logs and the series log.

### T8. Restore Scriptorium and hand off

1. Once no REQ-0039 book is in progress, and the director confirms that no other production needs Scriptorium: `set_factory_paused {paused: true}`, then `hub.ps1 stop scriptorium`.
2. With the engine down, restore `budget.md` and `factory.md` to the **true before-state** recorded in T1, normally `daily_cap_usd: 20` and `paused: false` with no `only:`. If REQ-0038 handed the restore over, mark it done in both handoffs.
3. Leave the ACP proxy running and say so.
4. Write `handoff.md`:
   - the DONE / NOT DONE / UNTESTED list;
   - the slugs, scores, voices and minutes;
   - the S-check verdicts;
   - the uncommitted files in both repos;
   - what waits for the user.

### T9. User checkpoint (read, listen, then production)

The user is asked, with the facts: both slugs, scores and minutes; the S1-S5 tables; the kit `git diff --stat`; the dry-run summaries.

Because of the subject, the user reads both books, or at least the chapters listed in S2, before anything goes public. They then decide:

1. Commit the kit changes (on TAL-0070 or the REQ-0039 branch) and the creative-hub run logs.
2. Run `add-book <slug> --prod` (first with `--dry-run`), with `TALEIDEA_API_URL` and `TALEIDEA_TOKEN` (scopes `packs:write`, `packs:publish`). The token is never printed or logged.
3. Run the publish checks in /admin.

Nothing in T9 runs without the user's yes.

## 5. Acceptance criteria

| # | Criterion | Proof |
|---|---|---|
| AC1 | One series with both books, in order | `get_series` lists `the-reasons-to-stay` (1) and `who-keeps-the-lights-on` (2), both `published`, with scores in the run logs |
| AC2 | Length and structure | N2 and N5: 20-50k words, 10-25 chapters (target 12 / about 26k); the four eras in order; the framing line in chapter 1 |
| AC3 | The mirror | N5: same POV and the same choice per part in both books, outcomes per 2.5; no shared 12-word run between the books outside the fixed texts |
| AC4 | Safe messaging | S0 (outline), S1 (grep, every hit with a verdict, per chapter), S2 (person-like read, per chapter), S4 and S5: zero breaches in the published text |
| AC5 | Crisis note | S3: verbatim after chapter 12 in the text and in the pack; URL verified in T2 and on the check day; the chapter-12 track's last minute transcribes the note |
| AC6 | Facts honest | `cards.md` source-check table; N6: no report figure in the story; every real fact verified; illustrative items never stated as fact |
| AC7 | Fiction rules | N8: forbidden-name grep empty; no real institution runs the Provision or does wrong; the country is unnamed |
| AC8 | $0 | N4: `made.md` all `cost_usd: 0` and `acp/`; spend today unchanged from T1 |
| AC9 | Audio | `.m3u` and tracks for both; minutes recorded; two whisper checks per book match |
| AC10 | Import ready | `add-book --dry-run` exits 0 for both; categories `dystopian-futures` and `literary`; `story-kit validate` 0 errors |
| AC11 | Records | three run logs; `handoff.md` with DONE / NOT DONE / UNTESTED |
| AC12 | State restored | `budget.md` and `factory.md` equal the true before-state of T1; Scriptorium stopped (unless the director keeps it up for another production) |

The production is done only when the user has read and listened (CLAUDE.md). Until then, both books are UNTESTED for reading and listening.

## 6. Risks

- **Safe-messaging drift in the writer or reviewers.** A model may write a "gentle goodbye" scene or describe the Provision, especially in book 2, where the reports' "pleasant exit" language is close at hand.
  - Mitigation: rules in the series file and in each brief, the S0 outline gate, the S1 and S2 checks, and the S6 fix loop.
  - Highest risk: book 2 chapters 4-6 and 10-12.
- **A model refuses the subject.** A model may refuse or water down a book about suicide. The briefs frame the books as about staying and care, which helps.
  - On repeated refusals of a role: `set_book_model` to another ACP family, and log it.
- **The series machinery fights the mirror.**
  - Book 2's continuity checker gets book 1's summaries, and its bible starts with book 1's end states.
  - Mitigation: the `Mirror` section, the T4 step 3 bible notes, and review reopen with the `Mirror` quote.
  - Fallback, if it fails twice: remove book 2 from the series (`update_story` without `series`, if the engine allows it; otherwise ask) and write it standalone with the same brief.
- **The order gate makes the books sequential**, adding about 1-2 days. The alternative is open question 2.
- **Back-matter placement.** If the pipeline does not put the crisis note and afterword after chapter 12, a rewrite of chapter 12 is needed (S3). No book proceeds without the note.
- **Claude limits.** Opus and Sonnet share the subscription with REQ-0038's tail. Fallback reviews score harsher. Use `modelDeviations`, then reopen for review.
- **Originality.** The premise is near known works. Watch the originality reviewer's flags and rename or re-plot what it flags:
  - "The Ones Who Walk Away from Omelas";
  - *Never Let Me Go*;
  - the film *Soylent Green*'s state-sanctioned departure;
  - *Logan's Run*;
  - Ishiguro-style elegy.
  The brief bans a "departure centre", any age limit for life, and any state ceremony of leaving.
- **REQ-0038 overlap.** If T1 finds REQ-0038 still running, the restore ownership must be handed over cleanly (T1 step 2). Do not restore the budget while another production writes.
- **Cost.** A daily cap of 0 blocks paid rows. If every ACP model of a role is down, jobs wait; they do not spend.

### Time (wall clock, mostly unattended, after T0)

| Step | Time |
|---|---|
| T1 | 20-30 min |
| T2 | 3-4 h (about 15 facts, names, URL, kit) |
| T3 | 30 min |
| T4 | 8-20 h per book, sequential: about 1-2 days for book 1, then 1-2 days for book 2 |
| T5 | 1-2 h per book (S2 reading is the bulk), plus fix rounds |
| T6 | 1-2 h render per book (book 1's runs during book 2's writing) |
| T7 | 1 h |
| T8 | 20 min |
| Total | about 3-4 days after the release |

Cost: $0.

## 7. Open questions for the user

1. **Titles.** Series "What Kind of World"; book 1 "The Reasons to Stay"; book 2 "Who Keeps the Lights On". Keep them, or change them?
2. **Series or speed.**
   - Recommended: a Scriptorium series. Book 2 gets book 1's summaries, which helps the mirror, but it waits for book 1 (about 3-4 days in total).
   - The alternative: two separate stories written in parallel, about 2 days, with the mirror carried only by the briefs.
3. **Front content note.** Add one plain line at the top of chapter 1, before the framing line: "This book deals with suicide and assisted dying; a note with places to find help is at the end." Recommended. The apps have no content-note field.
4. **Age marking.** Set `age_band: "16+"` in each `book.md`? The importer passes `age_band` through to the pack, but whether the apps show or filter it for an adult book is not verified. If the user wants it, T7 checks how it appears.
5. **Voices.** The draw gives book 1 `bf_alice` and book 2 `af_nova` (both female, British and American). Keep both, or use one voice for the pair?
6. **Length.** 12 chapters (about 26k words, 3 per era), or 16 chapters (about 35k, 4 per era) for more room per era?
7. **Scriptorium restart.** If REQ-0038 has stopped Scriptorium by the time of the release, starting it again needs the user's yes (T1 step 3). Can the director take the release itself as that yes?
