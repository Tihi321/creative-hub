---
status: done
request: REQ-0040
repos: [creative-hub, taleidea]
branch: none for creative-hub (content production; run logs untracked). taleidea kit entries on TAL-0070_req-0038-books (uncommitted, shared with REQ-0038), per the director brief of 2026-12-18.
updated: 2026-12-18
---

# REQ-0040: seven idea fables from the weekly science scans

Seven new English idea fables for Taleidea, each with single-voice audio, at $0. They come from the user's weekly science scans (`C:/Users/Infplane/Downloads/2026-11-30.md`, `2026-12-07.md`, `2026-12-14.md`) and two items those scans set aside. Each fable teaches one finding through an everyday example, with its limits.

The procedure is REQ-0038's fable procedure, which worked (`.claude/tickets/REQ-0038-gemini-research-books/plan.md` sections 0-3 and T1-T8, fable parts; `cards.md`; `handoff.md`). Where this plan says "as REQ-0038", the worker follows that file and its handoff, including what actually happened there: the `narr-only.mjs` script, the whisper venv, the `go-deeper-isbn` run and its hand-reverted hunk, the dry runs, and the K1-K12 checks.

The seven:

| # | Title (working) | Slug | Topic | Evidence |
|---|---|---|---|---|
| 1 | Two Minutes on the Long Steps | `two-minutes-on-the-long-steps` | Move to unlock (trio 1) | moderate to strong (one cluster RCT) |
| 2 | The Ride Before the Revision | `the-ride-before-the-revision` | Move, then learn (trio 2) | moderate (two small human studies + meta-analysis) |
| 3 | The Headline on the Long Steps | `the-headline-on-the-long-steps` | Burst counter (trio 3) | moderate, observational: a link only |
| 4 | One Day Back a Month | `one-day-back-a-month` | Calm 10, migraine biofeedback | strong for sensor biofeedback; moderate for phone-only |
| 5 | Forty-Five Mornings at the Depot | `forty-five-mornings-at-the-depot` | the 45-day yoga programme | moderate (open-label RCT) |
| 6 | The Ring in the Drawer | `the-ring-in-the-drawer` | perfect sleep (orthosomnia) | weak to moderate (case reports + theory + device review) |
| 7 | The Thirteen Answers | `the-thirteen-answers` | what makes people happier | expert opinion; points have moderate support |

Fables 1-3 are the linked trio "Movement snacks": the same family and the same town in each, each fable standing alone (section 2.1).

Reading: the full one. Every fable is written, published in Scriptorium, narrated, and passes `add-book --dry-run`. The upload to production (`--prod`) waits for the user (T7).

Every worker reads this whole plan first, then `research.md` in this folder, then `C:/projects/Personal/creative-hub/CLAUDE.md` and `C:/projects/Personal/taleidea/docs/content-rules.md` (sections 1-3 and 9), then REQ-0038's `plan.md` (sections 0-3, T1-T3, T5, T6) and `handoff.md`.

## 0. Ground rules (every task)

As REQ-0038 section 0, with these changes and additions.

- **Theories are not facts.** Each key fact is checked at a primary or institutional source in T2, or dropped. A contested or limited finding keeps a `Status:` line in its concept card; the story and the debrief keep its wording. A fable keeps at least 4 facts; with fewer, T2 reports back.
- **HEALTH rules** (fables 1-6, and 7 where it touches mood):
  1. No cure, treatment or prevention claim. Banned verbs for a health outcome: cures, treats, prevents, protects against, fixes, boosts, rewires, reverses. A finding is "a study found", "in a 2026 trial", "was linked to"; never "science proves".
  2. Every effect size is stated with its limit: who was studied, how many, for how long, against what control, and the main weakness (for example "about one fewer migraine day a month, on average, in adults who knew they were being trained"). No bare percentage.
  3. An observational link is never a cause. Fable 3 is about exactly this, and every other fable keeps to it.
  4. No medical advice beyond "talk to a doctor" where relevant (migraine, sleep that stays poor, starting vigorous exercise with a heart condition). No medication, dose or supplement advice; no one stops or changes medication in a story; melatonin and kudzu never appear.
  5. No real product, app or device name in the story (no Cerebri, Nordic Brain Tech, Oura, Fitbit, Apple Watch, Garmin, Whoop, Screen Time). Devices are generic ("a sleep ring", "a finger clip and a neck patch").
  6. The scan's "Claims to avoid" lines are rules (copied per fable in section 2).
- **No real persons.** All characters, towns, schools, clinics and firms are invented. The back matter may name researchers and books; the story may not. No real ministry or university in the story (the debrief may name them as sources).
- **House style.** Every `style` field says: "Use few similes and comparisons; prefer concrete description." K11: at most 1 simile per 400 words.
- **Teach through an example.** Each story shows the finding happening to ordinary people in an ordinary week, with a turn where a character meets the limit of the finding, not only the finding. The moral is lived, not preached.
- **Money.** $0. Every `models` map lists only ACP rows, `noLocalFallback: true`, `budget.md` `daily_cap_usd: 0` while the fables are in Scriptorium (T1). Audio is local Kokoro through VibeTTS.
- **Git.**
  - Nothing is committed or pushed in either repo without the user's word. Never force-push.
  - Taleidea kit: decided at T2 step 0. If `TAL-0070_req-0038-books` is still the checked-out, uncommitted branch, add REQ-0040's kit entries on it (the same files are already modified there, so a second branch from master would conflict in `idea-topics.json`, `go-deeper-books.json` and `concepts/`), and say so in the handoff. If TAL-0070 has been committed or merged by then, create `TAL-0071_req-0040-fables` (or the next free TAL number: check `git branch -a`) from up-to-date master, or from TAL-0070 if it is committed but not merged, and record which.
  - Creative-hub run logs stay untracked.
- **Node and yarn.** `fnm exec --using default <cmd>`; if `fnm exec yarn` fails, the fnm default alias directory on PATH and `yarn.cmd` (memory note "Yarn under fnm").
- **Temp files** under `C:/projects/Personal/creative-hub/.claude/temp/REQ-0040/` (the voice draw `draw40.mjs` is already there). Audio work folders `C:/ab/<slug>/drama/`. Reuse REQ-0038's helpers in `.claude/temp/REQ-0038/` (`mcpcall.sh`, `narr-only.mjs`, `epmc.py`, `cr.py`, `t3/build.py`, `t3/chk.py`, `t5run.sh`, the whisper venv `wv/`) by path or copy; do not edit them in place.
- **Logs.** One run log per fable: `runs/<slug>.md` (layout of `runs/five-years-elsewhere.md`). Workers append to this ticket's `handoff.md` at the end of each task.

## 1. Scope

In scope:

1. Fact-check and freeze seven concept cards (`cards.md` in this folder, REQ-0038 card format and Source check table).
2. Taleidea kit entries: 7 concept cards in `kit/concepts/`, 7 `idea-topics.json` lines (reviewed), `go-deeper-books.json` rows with reviewed ISBN-13.
3. Seven Scriptorium idea fables through `add_story`, written to `published`.
4. One Kokoro voice per fable (the trio shares one, recommended; section 3), rendered with VibeTTS: title track, story, "What just happened"; mp3 tracks and an `.m3u` in `books/<slug>/out/audio/`.
5. `audio-library.md` regenerated, `add-book <slug> --dry-run` for each, run logs.

Out of scope:

- Translations (English only). New cover art (the importer builds the template cover). Visual novels, video, music, multi-voice dramas.
- The apps from the scans (Move to unlock, Calm 10, Burst counter and the rest). Products are not built here.
- A Scriptorium series, a `line` or a `lineRef` for the trio (section 2.1).
- A new Taleidea topic. The health fables use the existing topics unless the user picks the option in open question 2.
- Committing, pushing, `add-book --prod`: the user (T7).
- The scan findings not chosen (circadian depression, reading, routine, toddler words, UPF, kudzu, cannabis sleep, UPF at age 3).
- Code changes in any tool. A gap becomes a ticket in that tool's repo.
- REQ-0038's and REQ-0039's books, the blocked dragon soothers: do not touch.

## 2. The seven fables

Slugs were checked on 2026-12-18 against `C:/Users/Infplane/Scriptorium/books/`, `ideas/` and `kit/idea-topics.json`: none clashes. Character and place names were grepped across every `books/*` and `ideas/*.md` file in Scriptorium: none of the names below is used (rejected for clashes: Halloran, Juno, Varga, Odile, Ines, Ashdown, Hester, Corran, Wren, Hollis, Marsh, Maud). If Scriptorium returns a different slug, use it everywhere and log it.

Common fields (all seven), as REQ-0038:

- `format: "idea-fable"`, `byline: "Taleidea Stories"`, `genre: "literary fiction"`, `noLocalFallback: true`, no `line`, no `lineRef`.
- 1,500-2,000 story words, 1 chapter.
- `sections`: `Concept card`, `Key facts`, `Sources`, `Go deeper`. Key facts and Sources share one numbering. `Status:` lines inside `Concept card`.
- The engine writes "What just happened", `**Sources**`, a 3-question quiz, Go deeper and the disclaimer.
- `style` includes the few-similes line and, for 1-6: "This is a health story: no cure or treatment claims; findings are 'a study found', with who was studied and the main limit; no real product names; no medical advice beyond 'talk to a doctor'."

Concept themes in use: `mind-and-brain`, `judgment-and-decisions`, `thinking-and-argument`, `money-and-decisions`. This plan adds `body-and-health` (a theme is a free field in the concept front matter; T2 checks that `loadKit` accepts a new theme value, as it read REQ-0038's).

Existing fable concepts checked for duplicates: none of the seven repeats one. Nearest: `the-ten-minute-call` ("Small habits, built through environment and identity"). Fable 1 differs: its idea is a tested exercise break and why its effect faded, not habit formation; its card says so in `Rules`, and the debrief does not explain it as a habit loop.

### 2.1 The "Movement snacks" trio: how the three are linked

Modelled on the Marit/Teodor fables (`orvane-again`, `the-caravan-on-cinder-lane`, `three-minutes-at-the-staff-meeting`; HUB-47 `concept.md`; REQ-0037 handoff). What was done there, and what this plan copies:

- A recurring **place** and recurring **characters**, written into each `add_story` (premise, characters, setting). No Scriptorium series, no `line`/`lineRef`, no kit field: each fable is a standalone idea fable with its own idea, concept card and topic line.
- **One shared voice** (af_sarah there), recorded in the run log as the series voice.
- A series frame in one sentence, and a fixed role per character: there, Marit learns and Teodor "asks one good question each time".

For the trio:

- **Place:** Brassick, an invented hill town whose lower and upper halves are joined by the Long Steps, a public stone stair of 112 steps with an iron handrail and a bench at the halfway landing. Today.
- **Family:** the Tannicks.
  - Tilda Tannick, 14, at Brassick Upper School; quick, sceptical, lives on her phone.
  - Kasimir "Kas" Tannick, 20, her brother; first-year student at the college in the lower town; works some night shifts at a bakery.
  - Augustin "Gus" Tannick, 71, their grandfather; retired land surveyor; counts things, carries a pencil, lives in the upper town and takes the Long Steps daily.
- **Frame and roles:** in each fable one Tannick learns something about moving for a few minutes; Gus asks the one good question in fables 1 and 2, and in fable 3 Tilda turns his own question back on him.
- **Consistency:** T3 writes the trio in order 1, 2, 3. Before adding fable 2 and fable 3, the worker reads the published fable(s) and copies any fixed detail the earlier story set (the step count, the bench, the bakery's name, the school's name) into the next `setting` text, and logs it. Each fable must stand alone: no reference that needs the earlier story to make sense.
- **Recurring minor character:** Mr Brede Olafsen, PE teacher at Brassick Upper (fable 1; may be mentioned in 3).
- **Voice:** one voice for all three (section 3).
- Optional later: if the user wants the trio grouped in the apps, that is a taleidea feature (a series shelf), filed there, not done here.

### Fable 1. "Two Minutes on the Long Steps" (trio 1: Move to unlock)

- **Slug:** `two-minutes-on-the-long-steps`. **Topic:** `ideas-science`. **Concept id:** `exercise-snacks` ("Exercise snacks", theme `body-and-health`).
- **Idea (one line):** A few two-minute bursts of hard movement in the school day cut teenagers' screen time in a trial, but the effect faded when nobody kept the breaks going.
- **Premise:** Mr Olafsen starts a term-long trial at Brassick Upper: at every break the class does two minutes of fast moves (step-ups on the Long Steps, squats, high knees) before phones come out. Tilda thinks it is a stunt. Her phone's weekly screen-time number, which she checks out of spite, starts to fall: the phone is still there, but the minutes after a burst feel different. The turn comes in the summer holidays: no bell, no teacher, and the number climbs back. Gus, who counts everything, asks the one good question: "What was doing the work: the two minutes, or the bell that made you do them?" Tilda makes her own bell (a note on the charger, a step-up set before she unlocks the phone) and finds it works some days and not others. No miracle, an honest middle.
- **Key facts (verify in T2):**
  1. Li et al. 2026 (*Scand J Med Sci Sports*): cluster RCT, 386 adolescents in 12 classes in China; four 2-minute vigorous bouts a day at school breaks for 4 months.
  2. At month 4, about 52 fewer minutes a day of device-measured screen time and lower smartphone-addiction scores than the control classes.
  3. Some of the gain faded during 2 months without guidance.
  4. Limits: one trial, not replicated; control classes kept their usual routine (no active alternative); addiction scores were self-reported.
  5. WHO 2020 guidelines: adolescents an average of 60 minutes a day of moderate-to-vigorous activity across the week; some activity is better than none.
- **Status lines:** "One trial in one country, not yet repeated; the breaks were supervised at school." "The effect faded without guidance."
- **Rules (card):** no "cures phone addiction"; no claim that the moves alone work at home; phones are not villains; no real app or phone brand; nobody is shamed for screen time; exercise is safe and ordinary (no injury, no medical drama). Do not explain it as a habit loop (that is `the-ten-minute-call`).
- **Sources:** research.md topic 1 (DOI 10.1111/sms.70388; WHO, DOI 10.1136/bjsports-2020-102955).
- **Go deeper candidates:** John J. Ratey, *Spark*; Kelly McGonigal, *The Joy of Movement*; Cal Newport, *Digital Minimalism*.

### Fable 2. "The Ride Before the Revision" (trio 2: Move, then learn)

- **Slug:** `the-ride-before-the-revision`. **Topic:** `ideas-science`. **Concept id:** `move-before-learning` ("Move before you learn", theme `mind-and-brain`).
- **Idea:** Twenty minutes of exercise just before learning was linked to better memory in small studies, even after a sleepless night, but it does not replace sleep.
- **Premise:** Kas covers a night shift at the bakery and has a vocabulary test for his language course the next afternoon. Gus, who once learned survey tables on foot, asks what Kas will do first: coffee, or the old bicycle in the yard? Kas rides 20 minutes along the river, then studies the list; his friend Odran (a classmate) drinks coffee and studies. Kas remembers more of his list than he expected; Odran does fine too. The turn: Kas wants to make all-nighters plus a bike ride his system, and Gus asks the one good question: "In the study, did the riders skip sleep on purpose?" Kas goes to bed that night. The fable's lesson: move before you learn; sleep anyway.
- **Key facts (verify):**
  1. Lotlikar et al. 2026 (*PNAS*): after 30 hours awake, healthy young adults who cycled 20 minutes before learning remembered about 22% more images three days later than a control group, about as much as a group that napped 90 minutes; 54 people (release), allocation not stated.
  2. The researchers: exercise is not a substitute for adequate sleep.
  3. Cardenas et al. 2026 (*Brain Communications*): in 14 people with epilepsy with implanted electrodes, a 20-minute ride was followed by more hippocampal "ripples", brain waves linked to memory; memory itself was not tested.
  4. Roig et al. 2013 meta-analysis: a single bout of cardiovascular exercise had a moderate-to-large effect on long-term memory across studies.
- **Status lines:** "Small lab studies; the 22% comes from people kept awake 30 hours in a lab, not a promise for anyone else." "The ripple study recorded a brain signal and did not test memory."
- **Rules:** no "replaces sleep"; no all-nighter shown as a good plan (Kas's night shift is work, not a choice to cram); no 22% as a personal promise; Odran is not a fool; no real university or bakery chain.
- **Sources:** research.md topic 2.
- **Go deeper candidates:** Benedict Carey, *How We Learn*; Wendy Suzuki, *Healthy Brain, Happy Life*; John J. Ratey, *Spark* (if fable 1 also uses it, keep it once in each; that is allowed).

### Fable 3. "The Headline on the Long Steps" (trio 3: Burst counter)

- **Slug:** `the-headline-on-the-long-steps`. **Topic:** `ideas-thinking` (the idea is reasoning about evidence; open question 2). **Concept id:** `a-link-is-not-a-cause` ("A link is not a cause", theme `thinking-and-argument`).
- **Idea:** A huge study linked a few minutes a day of short, hard bursts in daily life to lower dementia risk; a link like that cannot show cause, and it can still be a fair reason to take the stairs.
- **Premise:** Tilda reads Gus a headline on her phone at the halfway bench: two minutes a day of fast stair-climbing "cuts dementia risk by 28%". Gus, who has climbed the Long Steps fast for fifty years because the bus is always leaving, is delighted, then suspicious: he spent his life measuring land and knows a reading is not a cause. Tilda turns his own question back on him: "Who were these people? Who did they leave out?" They work through it on the bench: people who already feel well climb faster; someone whose memory is slipping may slow down years before a diagnosis; one week on a wrist tracker is not a life. Gus keeps climbing fast, for the honest reasons (it is cheap, it feels good, it is linked to good things, it may help), and stops saying "cuts". He reads the next headline aloud with "linked to".
- **Key facts (verify):**
  1. Hong et al. 2026 (*Br J Sports Med*): about 104,000 UK adults who did no structured exercise wore a wrist tracker for one week and were followed for about 7 years; 280 developed dementia.
  2. About 2 minutes a day of vigorous bursts of daily life (bouts up to a minute, such as fast stairs) was linked to about 28% lower dementia risk; about 4.5 minutes a day to roughly half the risk.
  3. The authors: no conclusions can be drawn about cause and effect; dementia's long early phase may lower activity before diagnosis; bursts are not a replacement for structured exercise.
  4. Stamatakis et al. 2022 (*Nature Medicine*): in about 25,000 non-exercising UK adults, about three 1-2 minute bursts a day were linked to lower death rates over about 7 years; also observational.
  5. WHO 2020: some physical activity is better than none (shared with fable 1).
- **Status lines:** "Observational: a link, not a cause." "Few cases (280), so the percentages are uncertain."
- **Rules:** no causal verb for dementia anywhere (cuts, lowers, prevents, protects); the headline's wrong word is in the story only as the thing Gus corrects; no one with dementia is mocked or used as a scare; no medical advice beyond "if you have a heart condition, ask a doctor before hard bursts" (optional, debrief only).
- **Sources:** research.md topic 3. Note: the BJSM abstract was not reached; T2 tries again, else cites the BMJ press release (EurekAlert) plus the DOI.
- **Go deeper candidates:** Daniel E. Lieberman, *Exercised*; Tim Harford, *How to Make the World Add Up*; David Spiegelhalter, *The Art of Statistics*.

### Fable 4. "One Day Back a Month" (Calm 10)

- **Slug:** `one-day-back-a-month`. **Topic:** `ideas-science`. **Concept id:** `relaxation-training-migraine` ("Training the body to relax", theme `body-and-health`).
- **Idea:** Ten minutes a day of guided relaxation training with body sensors gave adults with migraine, on average, about one migraine day a month back: modest, real, and not a cure.
- **Premise:** Calla Imber, 38, a piano tuner in the invented harbour town of Vellmouth, loses about five days a month to migraine. Her doctor, Dr Linnet, offers a place in a twelve-week home programme: ten minutes a day with a finger clip and a neck patch that show her hand warmth and shoulder tension while she slows her breathing. She keeps a diary. Her sister Bea tries a free breathing app with no sensors and calls it the same thing. Week nine, Calla is angry: she still has migraines. The turn is the diary: four days instead of five, fewer tablets, a concert she tuned for and attended. Dr Linnet is plain: it does not cure migraine, the average hides people it helped a lot and people it did not help, and Bea's app is not what was tested. Calla keeps her ten minutes because the day it gives back is hers.
- **Key facts (verify):**
  1. Poole et al. 2026 (*Cephalalgia*): randomised trial of 279 adults with episodic migraine at four Norwegian hospitals; 10 minutes a day of app-guided biofeedback at home for 12 weeks, with sensors for finger temperature, heart-rate variability and neck muscle tension.
  2. From about 4.7 migraine days a month, the trained group had about 0.9 fewer a month in weeks 9-12 than the waiting-list group (95% CI 0.3 to 1.5).
  3. 44% of the trained group cut their migraine days by at least 30%, against 30% of controls; they also used less acute pain medication.
  4. Limits: participants knew their group, so expectation may explain part; many found the daily routine hard; how long it lasts is unknown; averages hide large and no benefit.
  5. Nestoriuc and Martin 2007: across 55 studies, biofeedback for migraine had a medium effect that held over an average 17 months of follow-up.
- **Status lines:** "Tested with real sensors; a phone app without them is not the same thing." "About one day a month on average, not a cure." "Talk to a doctor about migraine."
- **Rules:** no cure, treat or prevent; Calla never stops or changes medication on her own; "fewer tablets" is shown, not advised; no real product, hospital or country in the story (the town is invented and nowhere named as Norway); Bea is not mocked; the debrief says to see a doctor.
- **Sources:** research.md topic 4.
- **Go deeper candidates:** Robert M. Sapolsky, *Why Zebras Don't Get Ulcers*; Herbert Benson, *The Relaxation Response*; Carolyn Bernstein, *The Migraine Brain*.

### Fable 5. "Forty-Five Mornings at the Depot" (the 45-day yoga programme)

- **Slug:** `forty-five-mornings-at-the-depot`. **Topic:** `ideas-science`. **Concept id:** `forty-five-days-of-yoga` ("A fair test of a yoga routine", theme `body-and-health`).
- **Idea:** In a trial, 45 days of a standard yoga routine improved mood, self-reported sleep and one short-term memory test against a waiting list, but some of the good may have come from company and hope; a fair test helps tell the parts apart.
- **Premise:** At the Pennick Lane bus depot, the night dispatchers get an offer: a 45-day morning yoga course after their shift, about fifty minutes, the same set routine every time, led by Saffi Quayle. Wilf Pardoe, 52, does not believe in it and says he will prove it. He keeps score: a mood line in his notebook, a sleep line, and the number game from his grandson's puzzle book (repeat a string of digits forwards, then backwards) before and after. By day 45 his mood line and sleep line are better and his forward digits are up; his backward digits are not. The turn: his colleague Raff, who did not do the course but came for the tea and talk afterwards, feels better too. Wilf works out what his test cannot separate: the poses, the company, the hope. He keeps going, and invites Raff onto the mat to find out.
- **Key facts (verify):**
  1. Chaturvedi et al. 2026 (*Scientific Reports*): open-label randomised trial in Pune, India; 139 healthy adults randomised, 125 finished; the Common Yoga Protocol (a standard routine of loosening moves, postures, breathing, deep relaxation and meditation) for 45 days, sessions of about 50 minutes, against a waiting list given general activity advice.
  2. The yoga group reported better mood (more positive and less negative feeling) and better sleep than controls.
  3. Forward digit span (repeating numbers in order) improved; backward digit span and a symbol-matching test did not.
  4. Brain scans showed changes in connectivity; the authors say this does not show the brain became more efficient.
  5. Limits: participants knew their group; the control group had no group activity; mood and sleep were self-reported; one site, one instructor; the authors call it preliminary.
- **Status lines:** "Open-label and waitlist-controlled: expectation and company may explain part." "Not a memory booster: one memory test improved, two did not."
- **Rules:** no "boosts memory", "rewires the brain", nothing about dementia; no real ministry or country in the story (the routine is "the standard routine"); no spiritual claims, no mockery of yoga; Saffi does not oversell.
- **Sources:** research.md topic 5. The paper's abstract was not reached: T2 must open it (try `doi.org`, Springer's link, or a PMC copy) before freezing facts 2-4, else word them from the release with "reported in a write-up of the study" and flag them.
- **Go deeper candidates:** William J. Broad, *The Science of Yoga*; Kelly McGonigal, *The Joy of Movement*; Ben Goldacre, *Bad Science* (for fair tests).

### Fable 6. "The Ring in the Drawer" (perfect sleep)

- **Slug:** `the-ring-in-the-drawer`. **Topic:** `ideas-human-nature`. **Concept id:** `orthosomnia` ("Orthosomnia: chasing perfect sleep", theme `mind-and-brain`).
- **Idea:** Trying hard to sleep perfectly, by the score on a tracker, can feed the worry that keeps people awake; trackers guess deep sleep poorly, and people have worried about sleep for as long as there are records.
- **Premise:** Bastien Kroll, 41, writes tram timetables and likes numbers that add up. A sleep ring tells him each morning his "sleep score" and how much deep sleep he got; a bad number ruins his day before it starts, and he lies awake checking whether he is asleep yet. His partner Liesl finds his great-grandmother's household notebook, with recipes for poppy tea and a note "slept badly again, worried about the rent" (period colour, not advice). Dr Agathe Ferrier, his doctor, tells him what the ring can and cannot measure and that the worry itself is part of the problem. He puts the ring in a drawer for two weeks and writes one line a day on how he felt, not how he slept. Sleep is not perfect; the dread is quieter. He keeps the ring for the weekly total and stops reading the deep-sleep line. If poor sleep lasts, he knows there is a talking therapy his doctor can refer him to.
- **Key facts (verify):**
  1. Baron et al. 2017 (*J Clin Sleep Med*) named "orthosomnia": patients whose pursuit of perfect sleep data from a tracker added to their sleep worries; a description from clinic cases, not a count of how common it is.
  2. Harvey 2002: a cognitive model of insomnia in which worry about sleep and its daytime effects raises arousal and makes people overestimate how badly they slept.
  3. Landvatter et al. 2026 (*Chest*), a review of 29 studies: consumer sleep devices were moderately accurate for total sleep time but particularly unreliable for deep and REM sleep.
  4. A 2026 cultural history of sleep (Cambridge and Leiden editors, 56 contributors, about 3,000 years) found that people have always worried about sleep and that worry is what keeps people awake most.
  5. The American Academy of Sleep Medicine (2021) strongly recommends cognitive behavioural therapy for chronic insomnia.
- **Status lines:** "Orthosomnia is a descriptive term from case reports, not a diagnosis, and nobody knows how common it is." "Trackers are not the enemy: they estimate total sleep fairly well."
- **Rules:** trackers do not cause insomnia; putting the ring away cures nothing; no medication, melatonin or supplement; the poppy tea is a historical detail he does not try, and the story says it was risky; no real brand; Dr Ferrier says "talk to a doctor if it lasts" in her own words.
- **Sources:** research.md topic 6.
- **Go deeper candidates:** Colleen E. Carney and Rachel Manber, *Quiet Your Mind and Get to Sleep*; A. Roger Ekirch, *At Day's Close*; Guy Meadows, *The Sleep Book*. (Avoid Matthew Walker, *Why We Sleep*: contested figures.)

### Fable 7. "The Thirteen Answers" (what makes people happier)

- **Slug:** `the-thirteen-answers`. **Topic:** `ideas-human-nature`. **Concept id:** `what-makes-people-happier` ("What makes people happier", theme `human-nature`; T2 may use an existing theme instead).
- **Idea:** When thirteen long-time happiness researchers compared notes, the common answer was other people, then purpose and small daily habits; money matters less than we think once needs are met (how much less is debated), and a happy life is not a constantly happy one.
- **Premise:** Effie Mattock, 11, has a school project: ask thirteen of the oldest people on Saddler Street what made them happiest. Her grandfather Cyril, 68, drives her round; he has been saving to buy a small boat he plans to sail alone. The thirteen answers are ordinary and different (a sister, a choir, a job that mattered, a garden shared over a fence, a bad year got through) and nobody names money first, though two say money troubles made everything worse. One woman says she was never happy all the time and did not need to be. Cyril sees what his boat plan leaves out. The turn is small and his own: he buys a smaller boat and spends the rest on a long table for the street's summer supper. Nobody is lectured; Effie gets a B.
- **Key facts (verify):**
  1. Stenlund, O'Connor and Aknin 2026 (*Journal of Happiness Studies*): thirteen well-being researchers, about 600 years of combined experience, compared what they had learned; relationships came out among the strongest sources of happiness. This is expert reflection, not a new study.
  2. Diener and Seligman 2002: among 222 students, the happiest 10% all had strong social relationships; good relationships seemed necessary but not sufficient, and the very happy still had bad moods.
  3. Dunn, Aknin and Norton 2008 (*Science*): people randomly assigned to spend money on others reported more happiness than those who spent it on themselves.
  4. Killingsworth, Kahneman and Mellers 2023 (*PNAS*): for most people, happiness kept rising with income; a plateau appeared only among the least happy, so money's role is debated.
  5. Sin and Lyubomirsky 2009: across 51 interventions, small practices such as gratitude and kindness raised well-being modestly.
- **Status lines:** "Expert opinion and correlational studies, not proof." "How much money matters after needs are met is debated." Do not use the "40% of happiness is in your control" pie (Brown and Rohrer 2019 found its evidence weak); the card says so as a Misconception.
- **Rules:** no "money doesn't buy happiness" flat; no researcher named in the story; the thirteen neighbours are not the thirteen researchers (no one in the story is a scientist); no grief melodrama (Cyril may be a widower, mentioned once, plainly); no sermon.
- **Sources:** research.md topic 7.
- **Go deeper candidates:** Robert Waldinger and Marc Schulz, *The Good Life*; Elizabeth Dunn and Michael Norton, *Happy Money*; Daniel Gilbert, *Stumbling on Happiness*. (Avoid *The How of Happiness*: it carries the 40% pie.)

## 3. Voices (single voice per fable, Kokoro through VibeTTS, speed 1.0)

The rule is REQ-0037's seeded shuffle (mulberry32, as `.claude/temp/draw.mjs`), computed by `.claude/temp/REQ-0040/draw40.mjs`:

- seed `20261219`;
- the pool is the 25-voice list of that script minus `af_sarah`, `bm_fable` (and `bf_emma`, `af_heart`, `bm_george`, not in the list), the six REQ-0038 voices `am_puck`, `bf_lily`, `am_echo`, `af_bella`, `am_eric`, `am_michael`, and the two REQ-0039 voices `bf_alice`, `af_nova`: 15 voices;
- fables in the order 1-7.

Shuffled order: `am_santa af_aoede am_adam af_alloy af_sky am_fenrir af_kore af_nicole bm_daniel bf_isabella bm_lewis am_liam af_river af_jessica am_onyx`.

| # | Slug | Straight draw (7 voices) | Recommended: trio shares one |
|---|---|---|---|
| 1 | two-minutes-on-the-long-steps | am_santa | am_santa |
| 2 | the-ride-before-the-revision | af_aoede | am_santa |
| 3 | the-headline-on-the-long-steps | am_adam | am_santa |
| 4 | one-day-back-a-month | af_alloy | af_aoede |
| 5 | forty-five-mornings-at-the-depot | af_sky | am_adam |
| 6 | the-ring-in-the-drawer | am_fenrir | af_alloy |
| 7 | the-thirteen-answers | af_kore | af_sky |

Recommended: the trio shares one voice, as the Marit/Teodor fables share af_sarah, and the run logs record it as the "Movement snacks" voice for any later fable in the set.

Notes:

- `am_santa` is Kokoro's Santa character voice (older, jolly). It fits Gus but may sound odd for Tilda's fable. If the user rejects it (open question 1), the trio takes the next unused voice in the order (`am_fenrir`), and the others stay.
- Earlier uses (REQ-0037 novellas, so no fable clash): am_santa the-unscheduled-review, af_aoede the-hedge-kings-debt, af_alloy the-weather-archive, af_sky second-shift-on-halden-station; am_adam was REQ-0037's pool but unused there. None is a children's voice.
- T1 confirms each chosen voice is in VibeTTS `list_voices`.

## 4. Tasks

Parallelism as REQ-0038: at most 2 fables writing at once (Claude through the proxy serves about 2 requests); VibeTTS renders one book at a time; audio runs while other fables write.

Order: T0 → T1 → T2 → T3 (∥ T4 as each fable publishes) → T5 → T6 → T7.

### T0. Release gate

- REQ-0038's novellas are writing in Scriptorium now, and REQ-0039's two books follow. All three requests use Claude Opus and Sonnet through the same proxy.
- The director releases REQ-0040 when Claude capacity allows: at the earliest when REQ-0038's novellas have left drafting, and the director decides whether REQ-0040 goes before or after REQ-0039 (open question 4; default: after REQ-0039's book 1 has left drafting, so no more than 2 books draft at once).
- T2 (fact-check and kit) uses no Scriptorium and no Claude-through-proxy: it may run before the release.
- If Scriptorium has been stopped (REQ-0038 T7 or REQ-0039's own restore), starting it again needs the user's yes (CLAUDE.md: never start Scriptorium without asking).
- **Output:** a "T0" line in `handoff.md`: who released, when, and what else was in Scriptorium at that moment.

### T1. Services and health

As REQ-0038 T1, adapted:

1. If Scriptorium is already running for REQ-0038 or REQ-0039: record `factory_status` (paused, running jobs, spend today), `budget.md` (`daily_cap_usd` must be 0; if not, stop and ask), and `blockedIdeas`. Do not restart anything.
2. If it is down: record the before-state as REQ-0038 T1 step 1; with the engine down set `factory.md` `paused: true` and `budget.md` `daily_cap_usd: 0`; `hub.ps1 start acp-proxy`, then, with the user's yes from T0, `hub.ps1 start scriptorium -Force`.
3. Health: the proxy lists `claude/claude-opus-5`, `claude/claude-sonnet-5`, `antigravity/gemini-4-neon`, `antigravity/gemini-4-hydrogen`, `codex/gpt-6-luna`; `config/formats.md` has `id: idea-fable`; VibeTTS up and `list_voices` includes the section 3 voices.
4. The MCP tools may not be callable from a worker: use `.claude/temp/REQ-0038/mcpcall.sh` (direct MCP HTTP to 7341 and 7723), as REQ-0038 did.
- **Output:** `handoff.md` "T1": the before-state, who owns the restore (REQ-0040 only restores what REQ-0040 changed; if another request is still running, it hands the restore to that request's T7 and says so).

### T2. Fact-check, freeze the cards, kit entries

- **Inputs:** section 2, `research.md`, REQ-0038 `cards.md` (format), `kit/concepts/sunk-cost.md` and REQ-0038's three new concept cards.
- **Steps:**
  0. Git decision (section 0): check the taleidea branch and status; record the choice.
  1. For each key fact, open the source (Europe PMC REST by DOI and Crossref work fastest; PubMed, PNAS, Nature and BMJ pages refuse automated fetches; REQ-0038's `epmc.py` and `cr.py` help). Confirm the claim, year, venue and figure; reword to the source or drop. Priority re-checks: the items under "Not sourced or not opened" in `research.md` (Li CI, McGill n and allocation, the BJSM abstract, the yoga abstract, the medication figure, Dunn 2008's replication record).
  2. Apply the HEALTH rules to every card: each effect size carries who, how many, how long, against what, and the main limit; no banned verb.
  3. Freeze the seven cards in `cards.md` in this folder, in REQ-0038's format: the `add_story` text fields (title, premise, plot, characters, setting, style) and the exact `sections` texts; a Source check table per fable (fact, URL, what the page says, verdict); "needs a better source before anything is public" on any fact resting only on a press release or Wikipedia. For the trio, a short "Series bible" block (place, family, ages, fixed details) that T3 updates after each trio fable publishes.
  4. Taleidea kit (branch per step 0): seven `kit/concepts/<id>.md` in the sunk-cost format; seven lines in `kit/idea-topics.json` with `"reviewed": true` and the topics of section 2 (or of open question 2's answer).
  5. Run `packages/story-kit` tests (`yarn.cmd test`) and confirm `loadKit` reads the new concepts and the new theme value; prettier check on the changed files. Leave everything uncommitted; `git diff --stat`.
- **Output:** `cards.md`, uncommitted kit changes, `handoff.md` "T2".
- **Contract:** `go-deeper-books.json` rows are added in T5 (after the fables exist). No `sync-scriptorium` unless `kit/prompts` changed.

### T3. Write the seven fables in Scriptorium

- **Inputs:** `cards.md`; REQ-0038 T3 (the models map, the call shape, the wait loop, the one-retry rule) and HUB-45 plan sections 2.2-2.4 (K1-K9).
- **Models map:** REQ-0038 plan T3, unchanged (Opus writes and outlines, Sonnet humanizes, Neon reviews, Hydrogen and Luna fall back; ACP only). If a model is missing at T1, substitute another ACP cloud model of a different family than the writer and log it; never Strata, Gufo or Llama for a chat role.
- **Order and pairing (2 at a time):** fable 1 with fable 4; then 2 with 5; then 3 with 6; then 7. The trio goes strictly 1 → 2 → 3, each added only after the previous trio fable is `published` and its fixed details are copied into the series bible and the next card's `setting`.
- **Steps:**
  1. `runs/<slug>.md` per fable with the frozen card copied in.
  2. `add_story` with the common fields plus the card fields. Record the returned slug.
  3. Unpause if REQ-0040 paused the factory (never `set_factory_only`). If another request's books are running, do not change their state.
  4. `wait_for_book {slug, timeout_seconds: 900}` loops; after each, `factory_status`: spend today unchanged, `blocked`, `limitedModels`. A job stuck over 30 minutes: `set_book_model`. A researcher job waiting on a client `web_search`: let it time out (HUB-45), log it.
- **Checks per fable:** K1-K9 (HUB-45 plan 2.4; K6's name list adds this plan's researchers: Li, Lotlikar, Roig, Cardenas, Voss, Hong, Stamatakis, Poole, Nestoriuc, Chaturvedi, Patwardhan, Baron, Harvey, Landvatter, Steger, Matuszewski, Edinger, Stenlund, O'Connor, Aknin, Diener, Seligman, Dunn, Norton, Killingsworth, Kahneman, Mellers, Lyubomirsky, and the Go deeper authors), plus:
  - **K10 status:** the debrief keeps every `Status:` wording and states nothing as proven.
  - **K11 simile rate:** at most 1 per 400 words in the story part.
  - **K12 health language:** a case-insensitive grep of the whole chapter (story and debrief) for `\bcure|\bcures|\btreat(s|ment)?\b|\bprevent|protects? against|\bboost|rewir|revers|science (proves|shows)|proven` returns nothing, except "treatment" inside a source title or Edinger's guideline name, each reviewed and logged. Fable 3 also: `(cuts|lowers|reduces) (the )?(risk|dementia)` returns nothing outside the line where Gus corrects the headline.
  - **K13 limits stated:** every number in the debrief appears in the card with its limit (who, how many, against what); no bare percentage.
  - **K14 brands:** grep the story part for `cerebri|nordic brain|oura|fitbit|apple|garmin|whoop|screen time|ayush|melatonin|kudzu` returns nothing.
  - **K15 trio continuity (fables 2 and 3):** names, ages, the town, the Long Steps and the fixed details match the series bible; the story stands alone (one reader check: "does it need the earlier fable to make sense?").
  - Read the book log for a `fable back matter:` line.
  - One retry: `add_book_note`, then `reopen_book`. After one retry, log any remaining flag and go on (as REQ-0038).
- **Output:** 7 books `published`; run logs with ids, score, words, the K table, paths.

### T4. Single-voice audio

As REQ-0038 T5, fable scope:

1. `C:/ab/<slug>/drama/` with `build.mjs` (from REQ-0038's fable `build.mjs`: title track "<Title>, by Taleidea Stories.", no "The end."), `mcp.mjs`, `sil0.4.wav`, `sil1.5.wav`.
2. `node .claude/temp/REQ-0038/narr-only.mjs <slug> '^\*\*Sources\*\*'` writes `attributed/ch-01.json`: title, story, "What just happened" and its three paragraphs without `[n]` marks; stops before `**Sources**`.
3. `config.mjs` `{slug, title, byline: 'Taleidea Stories', V: {NARR: '<voice>'}, key: {}, narrSpeed: 1.0}` with section 3's voice.
4. `node build.mjs plan` (UNATTRIBUTED and PROBLEMS empty), then render and join (`eval "$(fnm env)"; fnm use default` first). One render at a time.
5. Transcript check: `.claude/temp/REQ-0038/wv` venv, `tx.py <mp3> <start> 60` on the story track at a mid offset; record the match.
- **Output:** `<slug>-title.mp3`, `<slug>-ch01.mp3`, `<slug>.m3u`, `result.json`; an "Audio" section per run log ("Not verified: nobody has listened").
- **Estimate:** about 11-13 minutes of audio per fable, about 2-3 minutes to render.

### T5. Go deeper, audio list, dry runs

As REQ-0038 T6:

1. Taleidea (the T2 branch): `fnm exec --using default yarn.cmd story-kit go-deeper-isbn --dry-run`, then for real. Check each new ISBN-13 against its Open Library edition (title, author, check digit); type an owner ISBN for a `not_found`; set `reviewed: true` only on confirmed rows; reuse existing reviewed rows (for example *Spark* if fables 1 and 2 share it). If the tool reorders keys of an existing row, revert that hunk (REQ-0038 did). Every fable keeps at least 2 reviewed rows.
2. Creative-hub: `node scripts/audio-library.mjs`; all seven listed with minutes matching `result.json`.
3. `add-book <slug> --dry-run` for each: exit 0, no `idea_topic_missing`, `not_on_audio_list`, `audio_list_older`, `go_deeper_skipped`. Summaries in the run logs.
4. A read-only import into `.claude/temp/packs/<slug>` and `story-kit validate`: 0 errors.

### T6. Restore and hand off

1. Only if REQ-0040 started Scriptorium and no other request has a book in progress: `set_factory_paused {paused: true}`, `hub.ps1 stop scriptorium`, then restore `budget.md` `daily_cap_usd` and `factory.md` `paused:` to the T1 before-state. Otherwise leave it and name the request that owns the restore.
2. Leave the ACP proxy running.
3. `handoff.md`: the DONE / NOT DONE / UNTESTED list; every slug, voice, minutes and score; uncommitted files in both repos; facts still flagged "needs a better source"; what waits for the user.

### T7. User checkpoint: production upload

The user gets the seven slugs, scores and audio minutes, the evidence strength per fable, any flagged fact, the taleidea `git diff --stat`, and the dry-run summaries. They decide:

1. Commit the kit changes (on the T2 branch) and the creative-hub run logs.
2. `add-book <slug> --prod` (first `--dry-run`) with `TALEIDEA_API_URL` and `TALEIDEA_TOKEN` (`packs:write`, `packs:publish`; never printed or logged).
3. The publish checks in /admin.

Nothing in T7 runs without the user's yes.

## 5. Acceptance criteria

| # | Criterion | Proof |
|---|---|---|
| AC1 | Seven fables published | `get_book` stage `published` and score, in each run log |
| AC2 | Length | story part 1,500-2,000 words (K1 manual recount) |
| AC3 | Back matter | K2-K5 pass: debrief `[n]` match the frozen sources; 3-question quiz, one right answer each; Go deeper as frozen; disclaimer once |
| AC4 | Facts honest | `cards.md` Source check per fable; K10 and K13 pass; no "Claims to avoid" item appears; each fable has at least 4 facts |
| AC5 | Health language | K12 and K14 pass; no medical advice beyond "talk to a doctor"; fable 3 has no causal claim |
| AC6 | No real persons | K6 passes; no real product, institution or ministry in any story part |
| AC7 | Trio linked and standalone | K15 passes for fables 2 and 3; the series bible in `cards.md` is current; one shared voice (if open question 1 says so) |
| AC8 | $0 | `made.md` all `cost_usd: 0` and `acp/`; spend today unchanged from T1 |
| AC9 | Audio | `.m3u` for all seven; minutes recorded; one track per fable whisper-checked and matching |
| AC10 | Kit | 7 concept cards, 7 reviewed topic lines, Go deeper rows reviewed with ISBN-13 (at least 2 per fable), uncommitted on the recorded branch; story-kit tests pass |
| AC11 | Import ready | `add-book --dry-run` exit 0 without the four blocking codes, `story-kit validate` 0 errors, for all seven |
| AC12 | Records | 7 run logs with ids, models, checks, paths, verified versus not verified; `handoff.md` with DONE / NOT DONE / UNTESTED |
| AC13 | State | Scriptorium state restored by whichever request owns it (T6) |

The production is done only when the user has read and listened. Until then every fable is UNTESTED for reading and listening.

## 6. Risks

- **Claude capacity.** Three requests queue for the same Opus and Sonnet subscription. The T0 gate and the 2-at-a-time rule keep it in line; a fallback review (Hydrogen, Luna) can give a harsh score: check `modelDeviations`, then `reopen_book {mode: "review"}` when Claude is back.
- **Health over-claim.** The writer drifts toward "boosts", "protects", "cuts the risk". K12-K14 are mechanical; the one-retry rule fixes it. If the retry still fails K12, stop and ask the director rather than publish.
- **Unread abstracts.** The yoga and BJSM abstracts were not reached by the planner. If T2 cannot open them, those facts rest on press releases and are flagged "needs a better source before anything is public"; the user sees the flag at T7.
- **Trio continuity.** Writing 1 → 2 → 3 in order with a series bible keeps details in line; the cost is that the trio takes three sequential slots.
- **Voice `am_santa`.** May sound like a character voice for a teenager's story (open question 1).
- **Kit branch overlap with TAL-0070.** Section 0 Git decides at T2; if REQ-0038's kit changes are still uncommitted, REQ-0040's land in the same working tree, and the user commits them together or splits them by file.
- **Topic shelf crowding.** Five of seven are health stories under `ideas-science` (open question 2).
- **Cost.** `daily_cap_usd: 0` blocks paid rows; jobs wait, they do not spend.

Time (wall clock, mostly unattended, after the T0 release):

| Step | Time |
|---|---|
| T1 | 10-20 min |
| T2 | 4-5 h (about 35 facts; can run before the release) |
| T3 | 6-9 h for seven fables, 2 at a time, one retry each at most; the trio is sequential |
| T4 | about 30 min of render in total, interleaved with T3 |
| T5 | 1.5-2 h |
| T6 | 20 min |
| Total | about 1.5 days of wall clock once released, plus the wait for capacity |

Cost: $0.

## 7. Open questions for the user

1. **Voices.** The trio shares one voice (recommended, as the Marit/Teodor fables share af_sarah)? The draw gives it `am_santa`, Kokoro's Santa character voice: keep it, or take the next one (`am_fenrir`)?
2. **Topics.** Five fables are health stories. Use the existing topics as planned (1, 2, 4, 5 under `ideas-science`; 3 under `ideas-thinking`; 6 and 7 under `ideas-human-nature`), or add a new Taleidea topic "Body and health" (`ideas-health`, child of `ideas`), which also needs a line in `content-rules.md` section 3 and a check that the apps show a new ideas topic without code?
3. **Titles.** The seven working titles of section 2: keep, or change any?
4. **Order with REQ-0039.** Write these seven after REQ-0039's book 1 has left drafting (default), or before REQ-0039 starts? Seven short fables take about a day of the shared Claude capacity.
5. **Health line in the apps.** Should the six health fables carry a one-line note in their pack (for example "This story is not medical advice. Talk to a doctor about your health.") on top of the standard disclaimer? This would be added in the concept card's debrief rules (no code), and the importer keeps the standard disclaimer either way.

### Answers (user, 2026-12-18)

1. Plan approved.
2. Order: the seven fables are written BEFORE REQ-0039's series (open question 4). T2 starts now. T3 add_story may start once REQ-0038's novella F (`the-quiet-side-of-the-river`) has left drafting, or now if `books/*/book.md` shows at most one REQ-0038 novella in drafting; checked before each add_story; at most 2 books drafting at once overall.
3. Voices (open question 1): the trio shares `am_fenrir` (not am_santa). Others: 4 `af_aoede`, 5 `am_adam`, 6 `af_alloy`, 7 `af_sky`.
4. Health line (open question 5): yes. Fables 1-6 end with one back-matter line after the debrief: "This story is not medical advice; talk to a doctor about your own health." Not read aloud unless it falls inside the narrated scope (T4 narrates up to `**Sources**`).
5. Topics (open question 2): existing topics as planned. Titles (open question 3): working titles as planned.

Director constraints: Scriptorium, the proxy and VibeTTS are shared with REQ-0038/REQ-0039; do not stop Scriptorium, do not restore budget.md/factory.md (REQ-0039 restores); keep daily_cap_usd 0; never set_factory_only; one VibeTTS render at a time across requests; kit edits on TAL-0070 (re-read before each edit, never revert other lines). Commit nothing, push nothing, no add-book --prod.
