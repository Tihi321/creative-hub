# REQ-0040 frozen cards

Task T2: the seven idea fables, fact-checked and frozen. Checked 2026-12-18 by the T2 worker. No WebFetch or WebSearch was available to this worker: sources were opened with `curl` and Python (Europe PMC REST, Crossref, OpenAlex, PMC and nature.com full text, link.springer.com, clinicaltrials.gov API, ScienceDaily, Open Library). Scratch scripts and raw pages are in `C:/projects/Personal/creative-hub/.claude/temp/REQ-0040/` (`ep.py`, `oab.py`, `ft.py`, `ol2.py`, `sr.html`, `p1.html`, `c1.html`, `sd_sleep.html`, `sd_happy.html`).

Common fields for all seven `add_story` calls (plan section 2; answers of 2026-12-18 applied):

```json
{
  "format": "idea-fable",
  "byline": "Taleidea Stories",
  "genre": "literary fiction",
  "noLocalFallback": true,
  "models": "the map of REQ-0038 plan T3 (ACP only)",
  "title": "...", "premise": "...", "plot": "...", "characters": [{"name": "...", "role": "..."}],
  "setting": "...", "style": "...",
  "sections": [{"heading": "Concept card", "text": "..."}, {"heading": "Key facts", "text": "..."}, {"heading": "Sources", "text": "..."}, {"heading": "Go deeper", "text": "..."}]
}
```

No `line`, no `lineRef`. 1,500-2,000 story words, one chapter. Key facts and Sources share one numbering (fact n is cited as [n]). Every `sections` text below is the exact text to send. Sources 1..n for facts that come from one paper repeat that paper with a short "same trial as source 1" note, so the numbers line up.

Voices (user answer 3, 2026-12-18; all five are in VibeTTS `list_voices`, T1 check): fables 1-3 (the "Movement snacks" trio) `am_fenrir`; fable 4 `af_aoede`; fable 5 `am_adam`; fable 6 `af_alloy`; fable 7 `af_sky`. Speed 1.0. Run logs record `am_fenrir` as the series voice for any later fable in the set.

Topics (kept as planned): 1, 2, 4, 5 `ideas-science`; 3 `ideas-thinking`; 6, 7 `ideas-human-nature`. Titles as planned.

## Counts, flags and what changed from the plan

| # | Slug | Frozen facts | Flagged "needs a better source before anything is public" |
|---|---|---|---|
| 1 | `two-minutes-on-the-long-steps` | 5 | none |
| 2 | `the-ride-before-the-revision` | 4 | none |
| 3 | `the-headline-on-the-long-steps` | 6 | fact 4 (the authors' cautions: press release only, the BJSM full text was blocked) |
| 4 | `one-day-back-a-month` | 5 | none (the trial design details come from the clinicaltrials.gov registration, not the abstract: see the table) |
| 5 | `forty-five-mornings-at-the-depot` | 5 | none (read in full from the open-access paper) |
| 6 | `the-ring-in-the-drawer` | 5 | fact 4 (the 2026 sleep history: ScienceDaily/University of Cambridge release only) |
| 7 | `the-thirteen-answers` | 5 | fact 1, the "13 researchers, about 600 years" detail (the Springer abstract says "several pioneers"; the number is from the Simon Fraser University release) |

No fable falls under 4 facts.

Corrections to `research.md` (found at primary sources):

- **Fable 3.** The sample is **31,733** UK Biobank adults, not 103,684 (the press release number is the wider cohort). The abstract was read through OpenAlex. Mean follow-up 7.4 years, 280 cases. About 1.8 minutes a day (hazard ratio 0.72, 95% CI 0.59 to 0.88), not "about 2"; 4.5 minutes a day: hazard ratio 0.50 (0.32 to 0.77). 7 daily bouts: 0.74.
- **Fable 5.** The paper's own abstract and full text were opened (open access). The routine is a 45-minute protocol; the average session was 50 minutes. 70 yoga and 69 waitlist participants were randomised; 59 and 66 finished (125 in all, 11 versus 3 dropped out). The sleep score is the PSQI, where a lower score is better (difference -1.2). Forward digit span +0.84, total span +1.1, backward span not significant, symbol test not significant (p = 0.076). The paper's own conclusion says the routine has "potential at preventing cognitive decline": that claim is NOT used (HEALTH rule 1; research.md already banned dementia). The study was funded by the Indian government's yoga research council; its former director is an author (declared).
- **Fable 2.** The McGill paper is open access (PMC): 54 enrolled, randomised, 53 analysed (18 exercise, 18 nap, 17 control); memory measure is the hit rate, 0.56 (exercise), 0.57 (nap) and 0.46 (control), about 21% and 23% higher (average 22%); false alarms and d-prime did not differ significantly. Test was 3 days later with 150 old and 75 new images. Another limit: its 30 hours awake were lab-induced.
- **Fable 4.** The abstract gives baselines 4.8 and 4.6 migraine days a month and the exact figures. The "44% against 30%" and "less acute medication" came only from a press release and are NOT used. The sensors, the four Norwegian hospitals and "10 minutes a day" come from the registry entry NCT05616741. That entry names the company behind the device as the trial's sponsor.
- **Fable 1.** The 95% CI (-67.21 to -37.23 min/day) is confirmed in the abstract. The abstract does not name the country; authors are at Chinese universities. The card says "adolescents in 12 school classes" with no country.

Used in the debrief only as already written: "Ministry", "Pune", and the sponsor of the trial may appear in the debrief; the story never names a ministry, brand, hospital, country or university.

## How the health line is placed (fables 1-6) and the fallback

User answer 4: fables 1-6 end with one back-matter line after the debrief: **"This story is not medical advice; talk to a doctor about your own health."**

What is controllable (checked in `C:/Users/Infplane/Scriptorium/prompts/writer/draft_chapter_fable.md`, `rewrite_chapter_fable.md`, `config/formats.md` and the taleidea importer `packages/story-kit/src/node/scriptorium/fable.ts`):

- The engine writes the tail in a fixed layout: `## What just happened` with exactly three bold-led paragraphs (`**The idea.**`, `**Where it showed up.**`, `**How to use it tomorrow.**`), then `**Sources**` (engine), `## Quiz`, `### Answers`, `## Go deeper`, and a closing disclaimer line (engine). The writer prompt ends "Write nothing after the last answer."
- The taleidea importer (`parseFableTail`) needs exactly 3 bold-led blocks between `## What just happened` and `**Sources**`. A fourth bold-led block makes the whole tail unparsed (`fable_tail_unparsed`: no debrief, quiz or sources in the pack). A plain (not bold-led) block there is dropped silently from the pack. A non-matching line in `## Go deeper` is skipped with the warning `go_deeper_line_unparsed`. Any line between `## Quiz` and `### Answers` that is not a question or an option makes the tail unparsed.
- So the only place where an extra line survives import is **inside the third debrief paragraph**. That is also inside the narrated scope of T4 (it narrates up to `**Sources**`), so the line is read aloud; the user's answer allows that.

**Method (primary).** The concept card's `Rules:` line, the story `style` and the `plot` of each health fable all say: the third debrief paragraph (`**How to use it tomorrow.**`) ends with its own last sentence, exactly `This story is not medical advice; talk to a doctor about your own health.` in the same paragraph, no new heading and no new bold paragraph. The sentence is the one sentence in the debrief allowed to carry no `[n]`.

**T3 check (new K16, health line).** In the published `chapters/ch-01.md`: the exact sentence appears once, as the last sentence of the `**How to use it tomorrow.**` paragraph, before `**Sources**`. Command: `grep -c "This story is not medical advice; talk to a doctor about your own health\." chapters/ch-01.md` returns 1, and the line number is between `**How to use it tomorrow.**` and `**Sources**`. Also run a count of bold-led blocks between the two headings: 3. Fable 7 has no such line (and must not get it).

**Fallback if it is missing or misplaced after the one retry.**
1. `add_book_note` with the exact sentence and the exact place, then `reopen_book` (the one-retry rule of plan T3).
2. If it is still missing, do not publish a bold-led fourth paragraph. The worker reports to the director. With the director's yes, append the sentence by hand to the end of the third debrief paragraph in `books/<slug>/chapters/ch-01.md` (one edit, logged in the run log with the before and after line), then re-run K2-K5 and K16. A hand edit of book text is not a change to Scriptorium code or config.
3. A taleidea-side fix is NOT available without code (the importer builds the debrief from the file); a ticket in the taleidea repo for a pack-level "health note" field is the only code route and is out of scope.

Rejected options: a line in the `Go deeper` section (skipped as an unparsed Go deeper line, lost from the pack); a fourth paragraph in the debrief (breaks the import); a line after the last answer (the importer ignores it; the engine's own closing line follows it).

## Series bible: "Movement snacks" (fables 1-3)

T3 updates this block after each trio fable is published (fixed details in the text), as plan section 2.1.

- **Voice:** `am_fenrir` for all three.
- **Place:** Brassick, an invented hill town; the lower town and the upper town are joined by the Long Steps: a public stone stair of 112 steps, an iron handrail, a bench at the halfway landing. Today.
- **Family (the Tannicks):** Tilda Tannick, 14, Brassick Upper School, quick, sceptical, lives on her phone. Kasimir "Kas" Tannick, 20, her brother, first-year student at the college in the lower town, works some night shifts at a bakery. Augustin "Gus" Tannick, 71, their grandfather, retired land surveyor, counts things, carries a pencil, lives in the upper town, takes the Long Steps every day.
- **Frame and roles:** in each fable one Tannick learns something about moving for a few minutes. Gus asks the one good question in fables 1 and 2; in fable 3 Tilda turns his own question back on him.
- **Recurring minor character:** Mr Brede Olafsen, PE teacher at Brassick Upper (fable 1; may be mentioned in 3).
- **Fixed in the text (filled by T3 after fable 1 was published, 2026-12-18):** school is Brassick Upper School (said as "Brassick Upper"); the bakery is NOT named (Kas is only "home between night shifts", twenty, nocturnal); Tilda's classmate is Nerys; the Long Steps are "one hundred and twelve treads" from the lower town to the upper, an iron handrail with eleven gaps where brackets are gone, a bench on the halfway landing, a chapel roof in view from the bench with pigeons on it; Gus walked them every day for longer than Tilda has been alive, worked forty years as a land surveyor, keeps a pencil behind his ear, counts aloud ("Fifty-six up, fifty-six to go"); Mr Olafsen carries a closed stopwatch and said "I don't know exactly what it will do. That's why it's a trial."; Tilda records her phone's weekly minutes in the back of her maths book; Tilda's home has a hall with a phone charger and a short stair (four treads before the turn). Fable 2's and 3's `setting` repeat these where used.
- **Added by T3 after fable 2 was published (2026-12-18):** Kas studies at "the college" in the lower town (not at Brassick Upper); Odran is his classmate at the college; Gus's yard is at the top of the hill behind a low wall, with a gate that sticks when it rains, a workbench, a shed and an old blue bicycle with chipped paint; Gus is seventy-one, keeps a pencil behind his ear, counts out loud, has a kitchen timer and a notebook; a river path runs below the upper town; the bakery is still unnamed; the Long Steps are 112 stone treads with an iron handrail and a bench at the halfway landing.
- **Order:** 1, then 2, then 3, each added only after the previous one is `published`; its fixed details go into the next `setting`. Each fable stands alone (no reference that needs an earlier story).
- **Names checked 2026-12-18** against `Scriptorium/books` and `ideas`: Tannick, Brassick, Olafsen, Odran, Kasimir and the other names of all seven fables have no match.

---

## 1. Two Minutes on the Long Steps (`two-minutes-on-the-long-steps`, topic `ideas-science`, concept `exercise-snacks`, theme `body-and-health`)

### add_story text fields

**title:** Two Minutes on the Long Steps

**premise:**
Mr Olafsen, a PE teacher in the hill town of Brassick, starts a term-long trial in which his class does two minutes of fast movement at every break before phones come out. Tilda Tannick thinks it is a stunt, and checks the number her phone shows for the minutes she spends on it, out of spite. The number falls. In the summer holidays there is no bell and no teacher, and the number climbs back. Her grandfather Gus, who counts everything, asks the one good question, and Tilda builds her own bell and finds that it works some days and not others.

**plot:**
Brassick is a hill town: a lower town, an upper town, and between them the Long Steps, 112 stone steps with an iron handrail and a bench on the halfway landing. At Brassick Upper School, Mr Brede Olafsen tells his class they will do four short bursts a day, two minutes each, at the breaks: step-ups on the school stairs, squats, high knees, then phones out. Tilda Tannick, 14, quick and sceptical, calls it a stunt and keeps her own score, as spite: the weekly number her phone gives for the minutes she spends on it. After a few weeks it drops, a lot. The phone is still in her hand; what changed is how the minutes after a burst feel, which she cannot explain and does not enjoy. In the summer holidays there is no bell, no teacher and no class, and the number climbs back over three weeks. Her grandfather Gus Tannick, 71, a retired land surveyor who takes the Long Steps every day and counts everything, asks at the halfway bench the one good question: what was doing the work, the two minutes or the bell that made you do them? Tilda does not know. She makes her own bell: a note on the charger, a set of step-ups before she unlocks the phone. It works some days and not others. No miracle, an honest middle. Nobody is shamed about the phone; the phone is not the villain. Exercise is safe and ordinary: no injury, no medical drama. Do not explain the change as a habit loop. The last debrief paragraph ends with the health line. About 1,700 words, one chapter.

**characters:**
- Tilda Tannick: 14, Brassick Upper School; quick, sceptical, lives on her phone; keeps score out of spite.
- Augustin "Gus" Tannick: 71, her grandfather; retired land surveyor; counts things, carries a pencil, takes the Long Steps daily; asks the one good question.
- Mr Brede Olafsen: PE teacher; runs the term-long trial; brisk, fair, not a saint.
- Kasimir "Kas" Tannick: 20, Tilda's brother; a first-year student who works some night shifts; a small part, may only be mentioned.
- Classmates: a few, unnamed or briefly named, who do the bursts without drama.

**setting:**
Brassick, an invented hill town of a lower and an upper half joined by the Long Steps (112 stone steps, an iron handrail, a bench at the halfway landing); Brassick Upper School; today. No real school, town, brand or app.

**style:**
Close third person on Tilda, dry and quick, concrete detail (stone, iron, breath, the weight of a bag on the stairs). Use few similes and comparisons; prefer concrete description. In the story never write the words "screen time"; say the minutes the phone counts, or the number on the phone. This is a health story: no cure or treatment claims; findings are "a study found", with who was studied and the main limit; no real product names; no medical advice beyond "talk to a doctor". End the third debrief paragraph ("How to use it tomorrow") with this exact last sentence, in the same paragraph: This story is not medical advice; talk to a doctor about your own health.

### sections

**Concept card**
```
Idea: Exercise snacks
Definition: An exercise snack is a very short burst of hard movement, a minute or two, worked into an ordinary day. In a school trial, a few bursts a day went with fewer minutes on the phone; the gain faded when the breaks stopped being guided, so what carried the effect, the movement or the routine around it, is not settled.
Mechanism: The trial did not test why it worked. A short burst can change how a person feels afterwards, and a fixed routine in class gives a bell and a reason to start. Without the routine, the minutes crept back. Whether the movement, the routine or both did the work is open.
Status: One trial, in schools, with the breaks supervised; not a promise for any one teenager or home.
Status: The effect faded without guidance.
Misconception: That the exercise cures a phone habit, or that the phone is the villain. The trial found a difference on average in one group of classes, for four months, and part of it faded.
Rules: No "cures phone addiction". No claim that the moves alone work at home. The phone is not a villain; nobody is shamed for using it. No real app, phone brand or school. In the story never write "screen time". Exercise is safe and ordinary: no injury, no medical drama. Do not explain the idea as a habit loop (the fable the-ten-minute-call covers habits). Gus asks the one good question: what was doing the work, the two minutes or the bell? Tilda ends in an honest middle: her own bell works some days. The third debrief paragraph ends with the exact sentence: This story is not medical advice; talk to a doctor about your own health.
```

**Key facts**
```
1. In a 2026 trial, 386 adolescents in 12 school classes were assigned by class, at random, to do four 2-minute bouts of vigorous activity a day during school breaks for 4 months, or to a wait-list group that kept its usual routine; the trial followed them for 6 months.
2. At month 4, compared with the wait-list classes and as a difference in change from the start, the exercise classes had about 52 fewer minutes a day of device-measured screen time (95% confidence interval 37 to 67 minutes) and scored about 6.5 points lower on a self-reported smartphone-addiction questionnaire.
3. During the 2 months after the guided breaks, some of these improvements weakened.
4. It is one trial; the comparison group kept its usual routine instead of doing a different activity; the addiction questionnaire was self-reported; and the authors write that the psychological mechanisms and the practical importance of the changes need further study.
5. The World Health Organization's 2020 guidelines say that children and adolescents get health benefits from an average of 60 minutes a day of moderate-to-vigorous physical activity across the week, and that some physical activity is better than none.
```

**Sources**
```
1. Li, Peng, Liu, Tang and Ma, "Effectiveness of Exercise Snacks in Mitigating Adolescent Problematic Smartphone Use: A Four-Wave Cluster Randomized Controlled Trial", Scandinavian Journal of Medicine & Science in Sports, 2026, https://doi.org/10.1111/sms.70388
2. Li and others, 2026, same trial as source 1, https://doi.org/10.1111/sms.70388
3. Li and others, 2026, same trial as source 1, https://doi.org/10.1111/sms.70388
4. Li and others, 2026, same trial as source 1, https://doi.org/10.1111/sms.70388
5. Bull and others, "World Health Organization 2020 guidelines on physical activity and sedentary behaviour", British Journal of Sports Medicine, 2020, https://doi.org/10.1136/bjsports-2020-102955
```

**Go deeper**
```
*Spark*, John J. Ratey
*The Joy of Movement*, Kelly McGonigal
*Digital Minimalism*, Cal Newport
```
(Candidates for T5: Ratey 9780316113502 (Little, Brown, 2008, OL10426581M); McGonigal 9780525534105 (Avery 2019, OL27907351M) or 9780593087442; Newport 9780525542872 (Portfolio 2019, OL37845644M). None is in `go-deeper-books.json`.)

### Source check, 1

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | 386 adolescents, 12 classes, randomised at class level, four daily 2-minute bouts, wait-list control, 6 months, four waves | https://doi.org/10.1111/sms.70388 (abstract through Europe PMC, PMID 42925061) | "A total of 386 adolescents from 12 classes were randomized at the class level to an intervention group, which performed four daily 2-minute bouts of vigorous physical activity during scheduled school breaks, or a wait-list control group that maintained standard routines ... Outcomes were assessed at baseline and months two, four, and six." "Four months" for the bouts is from the abstract's "month four" and the plan; the abstract does not say how long bouts ran: reworded to "for 4 months" per the research note. | CONFIRMED (6-month, four-wave, 12 classes, 386). The "4 months" duration of the bouts: the abstract reports month-four results and a 2-month unguided follow-up, so 4 months guided + 2 months unguided is consistent; kept. |
| 2 | -52.22 min/day (CI -67.21 to -37.23); -6.55 SAS-SV | same | "The pooled model-adjusted between-group differences in change from baseline to month four were -6.55 SAS-SV points (95% CI, -7.38 to -5.71) and -52.22 min/day of screen time (95% CI, -67.21 to -37.23)." Primary outcomes: smartphone addiction severity and device-derived daily screen time. | CONFIRMED. The CI that was only in the scan is in the abstract. "Self-reported" for the questionnaire: SAS-SV is a self-report scale (standard), not stated in the abstract text. |
| 3 | Some gains faded in the 2 months unguided | same | "During the 2-month unguided follow-up, some improvements attenuated." | CONFIRMED. |
| 4 | Limits | same | "These findings suggest that school-based exercise snacks may help reduce problematic smartphone use. The psychological mechanisms and clinical importance of the observed changes require further investigation." Control: "wait-list control group that maintained standard routines". | CONFIRMED. "One trial" is a statement about this paper alone; "not replicated" is not claimed. Country not stated in the abstract (authors are at Chinese universities): the card names none. |
| 5 | WHO 2020 | https://doi.org/10.1136/bjsports-2020-102955 (Europe PMC, PMID 33239350) | "Among children and adolescents, an average of 60 min/day of moderate-to-vigorous intensity aerobic physical activity across the week provides health benefits." "... some physical activity is better than none, that more physical activity is better for optimal health outcomes". | CONFIRMED. |

---

## 2. The Ride Before the Revision (`the-ride-before-the-revision`, topic `ideas-science`, concept `move-before-learning`, theme `mind-and-brain`)

### add_story text fields

**title:** The Ride Before the Revision

**premise:**
Kas Tannick covers a night shift at a bakery and has a vocabulary test for his language course the next afternoon. His grandfather Gus, who once learned survey tables on foot, asks him what he will do first: coffee, or the old bicycle in the yard? Kas rides for twenty minutes along the river and then studies; his classmate Odran drinks coffee and studies. Kas remembers more than he expected. Then he wants to make the ride and a missed night his system, and Gus asks one good question, and Kas goes to bed.

**plot:**
Kas Tannick, 20, works a night shift at a bakery in the lower town of Brassick because the shift needed covering, not because he planned an all-nighter. At seven in the morning he has been awake a long time, and he has a vocabulary test in his language course that afternoon. His grandfather Gus, 71, retired land surveyor, who learned his survey tables on foot, asks the question that starts it: coffee first, or the old bicycle in my yard? Kas, grumbling, takes the bicycle and rides twenty minutes along the river at an effort that makes him breathe, then sits down with the word list. His classmate Odran, a sensible person, drinks coffee and studies. In the test Kas remembers more of the list than he expected, and Odran does fine too: nobody is a fool and nothing is proved by two people. The turn is Kas's: he wants to make the bike ride plus a short night his system. Gus asks the one good question: in the study you read about, did the riders skip sleep on purpose, or was sleep taken from them in a lab? Kas goes to bed that evening, early. The shape of the lesson: move before you learn; sleep anyway. No all-nighter is shown as a good plan. The last debrief paragraph ends with the health line. About 1,700 words, one chapter.

**characters:**
- Kasimir "Kas" Tannick: 20, first-year student at the college in the lower town; works some night shifts at a bakery; practical, a little proud.
- Augustin "Gus" Tannick: 71, retired land surveyor; counts things, carries a pencil; asks the one good question.
- Odran: Kas's classmate; sensible, friendly; drinks coffee and studies; does fine.
- A shift supervisor at the bakery: one or two lines.

**setting:**
Brassick, an invented hill town, as in the series bible: a lower and an upper town joined by the Long Steps (112 stone steps, an iron handrail, a bench at the halfway landing); a bakery in the lower town, a river path, a yard in the upper town; today. Copy any fixed detail from the published first fable (the bakery's name if it was set, the school) into this text. No real bakery, college or brand. The story stands alone: it needs no knowledge of the first fable.

**style:**
Close third person on Kas, plain and warm, concrete detail (flour, the river path, the weight of tiredness, a word list). Use few similes and comparisons; prefer concrete description. This is a health story: no cure or treatment claims; findings are "a study found", with who was studied and the main limit; no real product names; no medical advice beyond "talk to a doctor". End the third debrief paragraph ("How to use it tomorrow") with this exact last sentence, in the same paragraph: This story is not medical advice; talk to a doctor about your own health.

### sections

**Concept card**
```
Idea: Move before you learn
Definition: One session of moderate exercise just before learning has been linked to better memory in small studies, and in one lab trial it helped people remember after a night without sleep. It does not replace sleep.
Mechanism: In people with epilepsy who had electrodes implanted, one session of light cycling was followed by more brief brain waves in the hippocampus, the memory region, called ripples. Ripples are a known marker of memory processing, but that study did not test memory, so it is a possible route, not a shown cause.
Status: Small lab studies. The 22% comes from healthy young adults kept awake for 30 hours in a lab, remembering images three days later; it is not a promise for anyone else.
Status: The ripple study recorded a brain signal in 14 patients and did not test memory.
Misconception: That exercise can stand in for sleep. The researchers say their results do not mean that exercise can replace the many functions of sleep.
Rules: No "replaces sleep". No all-nighter shown as a good plan (Kas's night shift is work, not a choice to cram). No 22% as a personal promise. Odran is not a fool. No real university, college or bakery chain. Gus asks the one good question: in the study, did the riders skip sleep on purpose? Kas goes to bed. The third debrief paragraph ends with the exact sentence: This story is not medical advice; talk to a doctor about your own health.
```

**Key facts**
```
1. In a 2026 lab trial, 54 healthy adults aged 18 to 35 were kept awake for 30 hours and then randomly assigned to 20 minutes of exercise on a stationary bike, a 90-minute nap, or 20 minutes of no intervention (53 were analysed: 18, 18 and 17), and were then shown images; three days later the correct-recognition rate was 0.56 after exercise and 0.57 after the nap against 0.46 with no intervention, about 21% and 23% higher.
2. In the same trial two other measures of recognition (false alarms and a combined accuracy score) did not differ significantly between the groups; the authors write that the results do not represent an endorsement of the idea that exercise can replace the many functions of sleep, and that 30 hours awake in a lab may not represent the sleep loss of everyday life.
3. In a 2026 study of 14 patients with epilepsy who had electrodes implanted for surgical planning, brain recordings at rest after one session of about 20 minutes of light-to-moderate cycling showed more hippocampal ripples, brief waves linked to memory processing, than before; the recordings did not include a memory test.
4. A 2013 review of 29 studies of single bouts of exercise found, across studies, a moderate effect on short-term memory (standardised difference 0.26) and a moderate-to-large effect on long-term memory (0.52); the authors describe the effect as depending on timing.
```

**Sources**
```
1. Lotlikar and others, "Protecting episodic memory after sleep loss: Similar benefits of exercise and naps via distinct neural contributions", PNAS, 2026, https://doi.org/10.1073/pnas.2528246123
2. Lotlikar and others, 2026, same trial as source 1, https://doi.org/10.1073/pnas.2528246123
3. Cardenas and others, "Exercise enhances hippocampal-cortical ripple interactions in the human brain", Brain Communications, 2026, https://doi.org/10.1093/braincomms/fcag041
4. Roig, Nordbrandt, Geertsen and Nielsen, "The effects of cardiovascular exercise on human memory: a review with meta-analysis", Neuroscience & Biobehavioral Reviews, 2013, https://doi.org/10.1016/j.neubiorev.2013.06.012
```

**Go deeper**
```
*How We Learn*, Benedict Carey
*Healthy Brain, Happy Life*, Wendy Suzuki
*Spark*, John J. Ratey
```
(Candidates for T5: Carey 9780812993882 (Random House 2014, OL26344570M); Suzuki 9780062366788 (Dey Street 2015, OL27180914M); Ratey 9780316113502, shared with fable 1: reuse the row. None is in `go-deeper-books.json`.)

### Source check, 2

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | n = 54, 30 h awake, 20 min exercise vs 90 min nap vs 20 min no intervention, images, 3 days, 21% / 23% | https://doi.org/10.1073/pnas.2528246123 (Europe PMC abstract; full text read at https://pmc.ncbi.nlm.nih.gov/articles/PMC13462932/) | Full text: "Fifty-four healthy individuals aged 18 to 35 y were enrolled"; "randomized into 20-min aerobic exercise (EXE), 90-min nap (NAP), or 20-min no-intervention (CON) groups"; "Three days later, participants were tested"; Table 1 N 17 (control) / 18 / 18; Table 2 hit rate 0.46 (control), 0.56 (EXE), 0.57 (NAP), P = 0.0161; "average improvements of 21% ... and 23%". Abstract: "an average of 22% higher memory performance than the control condition". | CONFIRMED. The release's n = 54 and "randomisation not stated" are both settled by the paper: randomised, 54 enrolled, 53 analysed. |
| 2 | Other measures not different; not a substitute; lab sleep deprivation limit | same (full text) | Table 2: false alarm rate P = 0.28 and d prime P = 0.27 ("n.a." post hoc); "these results do not represent an endorsement of the idea that exercise can replace the many functions of sleep"; limitation: "the lab-induced acute SD may not fully represent the chronic sleep insufficiency commonly experienced in society and by shift workers." | CONFIRMED. |
| 3 | 14 patients, ripples after about 20 min cycling; no memory test | https://doi.org/10.1093/braincomms/fcag041 (abstract; full text at https://pmc.ncbi.nlm.nih.gov/articles/PMC13098182/) | "Neurosurgical patients (a total of 14 included) ... exercise on a mini bike (~20 min)"; target 50-60% of age-predicted maximum heart rate; "light-to-moderate intensity"; abstract: "Exercise increased ripple rate in the hippocampus ... hippocampal ripples as a potential mechanism". The full text, searched for a memory task or test, has none. | CONFIRMED. |
| 4 | Roig 2013 | https://doi.org/10.1016/j.neubiorev.2013.06.012 (abstract, Europe PMC, PMID 23806438) | "Data from 29 and 21 studies including acute and long-term cardiovascular interventions ... acute exercise had moderate (SMD=0.26; 95% CI=0.03, 0.49 ... ) ... short-term memory ... moderate to large (SMD=0.52; 95% CI=0.28, 0.75 ...) ... long-term memory ... Acute exercise improves memory in a time-dependent fashion." | CONFIRMED. Timing wording kept ("depending on timing"); the abstract does not say before, during or after learning, and the card does not say it either. |

---

## 3. The Headline on the Long Steps (`the-headline-on-the-long-steps`, topic `ideas-thinking`, concept `a-link-is-not-a-cause`, theme `thinking-and-argument`)

### add_story text fields

**title:** The Headline on the Long Steps

**premise:**
Tilda Tannick reads her grandfather Gus a headline at the halfway bench of the Long Steps: two minutes a day of fast stair-climbing "cuts dementia risk by 28%". Gus, who has climbed fast for fifty years because the bus is always leaving, is delighted, then suspicious: he spent his life measuring land and knows that a reading is not a cause. Tilda turns his own question back on him: who were these people, and who did they leave out? Gus keeps climbing fast for honest reasons, and stops saying "cuts".

**plot:**
Tilda Tannick, 14, and her grandfather Gus, 71, rest at the halfway bench of the Brassick Long Steps (112 stone steps, an iron handrail). Tilda reads a headline from her phone: two minutes a day of fast stair-climbing "cuts dementia risk by 28%". Gus, who has taken these steps fast for fifty years because the bus is always leaving, is delighted. Then he is suspicious: he spent his working life as a land surveyor, and he knows the difference between a reading and a cause. Tilda, who has been on the receiving end of his one good question for years, turns it back on him: who were these people, and who did they leave out? They work it out on the bench: people who already feel well may climb faster; someone whose memory is slipping may slow down years before anyone writes a diagnosis; one week on a wrist tracker is not a life; a large study can still show only a link. Gus keeps climbing fast, for the honest reasons (it is cheap, it feels good, it is linked to good things, it may help), and stops saying "cuts". He reads the next headline aloud with "linked to". The headline's wrong word appears in the story only as the thing Gus corrects. Nobody with dementia is mocked or used as a scare. The debrief may add, once: if you have a heart condition, ask a doctor before hard bursts. The last debrief paragraph ends with the health line. About 1,700 words, one chapter.

**characters:**
- Tilda Tannick: 14; quick and sceptical; reads the headline; turns Gus's question back on him.
- Augustin "Gus" Tannick: 71, retired land surveyor; counts things, carries a pencil; delighted, then suspicious; corrects himself.
- Mr Olafsen: may be mentioned in passing (Tilda's PE teacher); no scene.
- A neighbour on the steps: optional, one or two lines.

**setting:**
Brassick, an invented hill town, as in the series bible: the Long Steps (112 stone steps, an iron handrail, a bench at the halfway landing), the lower and the upper town; today. Copy any fixed detail the published fables 1 and 2 set (names of the school, bakery) into this text if the story uses them. No real town, news site or brand. The story stands alone: it needs no knowledge of the earlier fables.

**style:**
Close third person on Tilda, dry and warm, concrete detail (stone, handrail, breath, the bus timetable). Use few similes and comparisons; prefer concrete description. In the story never write "screen time", never use a causal verb for dementia (cuts, lowers, reduces, prevents, protects) except in the one headline line Gus corrects. This is a health story: no cure or treatment claims; findings are "a study found" or "linked to", with who was studied and the main limit; no real product names; no medical advice beyond "talk to a doctor". End the third debrief paragraph ("How to use it tomorrow") with this exact last sentence, in the same paragraph: This story is not medical advice; talk to a doctor about your own health.

### sections

**Concept card**
```
Idea: A link is not a cause
Definition: A link between two things, such as short bursts of hard movement and dementia, shows that they go together in a group of people. It does not show that one makes the other happen. The cause could run the other way, or a third thing could drive both. A link can still be a fair reason to do something cheap and pleasant, as long as nobody says "cuts" or "prevents".
Mechanism: In this kind of study people are measured at one time and followed for years. People who feel well may move more. Someone whose memory is slipping may slow down for years before a diagnosis, so low activity can be an early sign instead of a cause (reverse causation). One week on a tracker may not reflect a lifetime of habits.
Status: Observational: a link, not a cause.
Status: Few cases (280), so the percentages are uncertain.
Status: The authors' own cautions (no conclusions about cause and effect; early dementia may lower activity; one week of tracking) are reported in a press release; the full paper text was not reachable. Treat as reported, not as quoted.
Misconception: That "cuts the risk by 28%" is what a link means. The study reports a hazard ratio of 0.72 in a group of people; "linked to" is the accurate wording.
Rules: No causal verb for dementia anywhere (cuts, lowers, reduces, prevents, protects against), except the one headline line that Gus corrects. No percentage as a personal promise. Nobody with dementia is mocked or used as a scare. The only medical advice allowed, once and in the debrief only, is that someone with a heart condition should ask a doctor before hard bursts. Gus and Tilda end honest: he keeps climbing fast and says "linked to". The third debrief paragraph ends with the exact sentence: This story is not medical advice; talk to a doctor about your own health.
```

**Key facts**
```
1. In a 2026 study, 31,733 UK adults who reported no structured exercise wore a wrist accelerometer for one week and were followed for 7.4 years on average, during which 280 were diagnosed with dementia.
2. Compared with people with no such bursts, about 1.8 minutes a day of vigorous bursts in daily life (bouts of up to a minute) was associated with a hazard ratio for dementia of 0.72 (95% confidence interval 0.59 to 0.88), about 28% lower, and about 4.5 minutes a day with a hazard ratio of 0.50 (0.32 to 0.77).
3. The study was observational: it compared people who happened to be active in this way with people who were not, it reports associations, and its authors write that future studies are needed.
4. According to a press release about the study, its authors say that no conclusions can be drawn about cause and effect, that the long early phase of dementia may itself lower activity, that one week of tracking may not reflect habits, and that bursts should not replace structured exercise.
5. In a 2022 study of 25,241 UK adults who did no exercise, followed for 6.9 years with 852 deaths, about 3 bouts a day of 1 to 2 minutes of vigorous activity were associated with 38% to 40% lower all-cause and cancer mortality; it was also observational.
6. The World Health Organization's 2020 guidelines say that some physical activity is better than none.
```

**Sources**
```
1. Hong, Sakal, Li and Luo, "Device-measured vigorous intermittent lifestyle physical activity and its association with dementia risk among non-exercising adults", British Journal of Sports Medicine, 2026, https://doi.org/10.1136/bjsports-2026-111776
2. Hong and others, 2026, same study as source 1, https://doi.org/10.1136/bjsports-2026-111776
3. Hong and others, 2026, same study as source 1, https://doi.org/10.1136/bjsports-2026-111776
4. BMJ press release on Hong and others, 2026, as reported on EurekAlert; the paper itself, https://doi.org/10.1136/bjsports-2026-111776
5. Stamatakis and others, "Association of wearable device-measured vigorous intermittent lifestyle physical activity with mortality", Nature Medicine, 2022, https://doi.org/10.1038/s41591-022-02100-x
6. Bull and others, "World Health Organization 2020 guidelines on physical activity and sedentary behaviour", British Journal of Sports Medicine, 2020, https://doi.org/10.1136/bjsports-2020-102955
```

**Go deeper**
```
*Exercised*, Daniel E. Lieberman
*How to Make the World Add Up*, Tim Harford
*The Art of Statistics*, David Spiegelhalter
```
(Candidates for T5: Lieberman 9781524746995 (Knopf Doubleday 2021, OL34080409M) or 9780525434788 (Vintage); Harford 9780349143866 (Little, Brown 2021, OL29518521M; the US edition is titled *The Data Detective*, so check which edition the importer matches); Spiegelhalter 9781541618510 (Basic Books 2019, OL28052042M). None is in `go-deeper-books.json`.)

### Source check, 3

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | 31,733 adults, one week accelerometer, 7.4 years, 280 cases | https://doi.org/10.1136/bjsports-2026-111776 (abstract read through OpenAlex; the BJSM pages and Europe PMC have no abstract text, bmj.com returned 403) | "Using accelerometer data from 31 733 UK Biobank participants who reported no structured exercise ... Over a mean follow-up of 7.4 years (SD=1.0), 280 incident all-cause dementia cases were identified among 31 733 participants." | CONFIRMED, and CORRECTED: the research notes' "103,684" is not the analysed sample. |
| 2 | 1.8 min/day HR 0.72; 4.5 min/day HR 0.50 | same | "For bouts up to 1 min, 1.8 total minutes per day (HR=0.72, 95% CI 0.59 to 0.88) or 7 daily bouts (HR=0.74, 95% CI 0.60 to 0.91) achieved 50% of the maximal benefit, whereas 4.5 total minutes per day (HR=0.50, 95% CI 0.32 to 0.77) or 18 daily bouts (HR=0.52, 95% CI 0.34 to 0.82) were needed to achieve 90% of the maximal benefit, compared with no VILPA." | CONFIRMED. "About 2 minutes" in the plan is 1.8. "28% lower" is 1 minus 0.72. Phrasing "associated" kept. |
| 3 | Observational, associations, further studies needed | same | "Small amounts of VILPA were associated with substantially lower dementia risk among non-exercisers. Future studies are needed to determine how VILPA might complement physical activity recommendations." Design: Cox models of UK Biobank participants. | CONFIRMED. |
| 4 | The authors' cautions | BMJ release via EurekAlert (read by the planner on 2026-12-18; T2 did not find its URL again; no search engine answered) | "no conclusions can be drawn about cause and effect"; early dementia may lower activity; one week of tracking; not a replacement for structured exercise. | **Needs a better source before anything is public.** Press release only; the paper PDF (https://bjsm.bmj.com/content/bjsports/early/2026/12/01/bjsports-2026-111776.full.pdf) is listed as open access but returned 403 to curl. The first three facts and the story do not depend on it: the card keeps it flagged, and the debrief may use it only as "according to a press release". |
| 5 | Stamatakis 2022 | https://doi.org/10.1038/s41591-022-02100-x (Europe PMC abstract, PMID 36482104) | "25,241 nonexercisers ... Over an average follow-up of 6.9 years, during which 852 deaths occurred ... 3 length-standardized bouts per day (lasting 1 or 2 min each) showed a 38%-40% reduction in all-cause and cancer mortality risk". | CONFIRMED. Reworded to "associated with 38% to 40% lower", kept observational. |
| 6 | WHO 2020 | https://doi.org/10.1136/bjsports-2020-102955 | "some physical activity is better than none" | CONFIRMED (shared with fable 1). |

---

## 4. One Day Back a Month (`one-day-back-a-month`, topic `ideas-science`, concept `relaxation-training-migraine`, theme `body-and-health`)

### add_story text fields

**title:** One Day Back a Month

**premise:**
Calla Imber, a piano tuner in the harbour town of Vellmouth, loses about five days a month to migraine. Her doctor offers a place in a twelve-week home programme of ten minutes a day, with a finger clip and a neck patch that show her hand warmth and shoulder tension while she slows her breathing. She keeps a diary. Her sister tries a free breathing app and calls it the same thing. Week nine, Calla is angry; the diary shows four days instead of five. Her doctor is plain: it does not cure migraine, the average hides people it helped a lot and people it did not, and her sister's app is not what was tested.

**plot:**
Calla Imber, 38, tunes pianos in Vellmouth, an invented harbour town, and loses about five days a month to migraine. Her doctor, Dr Linnet, offers her a place in a twelve-week home programme: ten minutes a day sitting down with a phone, a clip on a finger and a patch on the neck that show her, as numbers, how warm her hand is and how tight her shoulders are while she slows her breathing. Calla keeps a daily diary. Her sister Wenna tries a free breathing app with no sensors and says it is the same thing. By week nine Calla is angry: she still has migraines; a trick that does not stop them is not worth ten minutes. The turn is the diary: four days instead of five, a concert she tuned for and attended, and fewer tablets taken on the days it came. Dr Linnet is plain with her: it does not cure migraine, the average hides people who gained a lot and people who gained nothing, the people in the study knew which group they were in, and Wenna's app is not what was tested. Calla keeps her ten minutes because the day it gives back is hers. She never stops or changes any medicine on her own; the fewer tablets are what the diary shows, not advice, and not something the study claims. The last debrief paragraph says to see a doctor about migraine and ends with the health line. About 1,700 words, one chapter.

**characters:**
- Calla Imber: 38, piano tuner in Vellmouth; practical, impatient; loses about five days a month to migraine.
- Dr Linnet: her doctor; plain, kind; says what the study did and did not show.
- Wenna Imber: Calla's sister; tries a free breathing app and calls it the same; not mocked.
- A client or two at the pianos: a line or two.

**setting:**
Vellmouth, an invented harbour town; Calla's workshop and her kitchen table; the doctor's surgery; today. No real country, hospital, device or app is named; the town is invented and nowhere placed in a country.

**style:**
Close third person on Calla, plain and exact, concrete detail (felt hammers, strings, the clip on a finger, a diary page). Use few similes and comparisons; prefer concrete description. This is a health story: no cure or treatment claims; findings are "a study found", with who was studied and the main limit; no real product names (never name the app, the sensors or a company; the sensors are "a finger clip and a neck patch"); no medical advice beyond "talk to a doctor". End the third debrief paragraph ("How to use it tomorrow") with this exact last sentence, in the same paragraph: This story is not medical advice; talk to a doctor about your own health.

### sections

**Concept card**
```
Idea: Training the body to relax
Definition: Relaxation training with body sensors, practised for ten minutes a day, gave adults with migraine about one fewer migraine day a month on average in one trial. It is a modest gain, not a cure, and the average hides people who gained a lot and people who gained nothing.
Mechanism: Sensors on a finger and the neck show the body's signs of tension, hand temperature, heart-rate variability and muscle tension, so a person can practise slowing them down while they watch the numbers. How much of the benefit comes from the body's response and how much from time set aside, attention and expectation is not known from this trial.
Status: Tested with real sensors; a phone app without sensors is not the same thing.
Status: About one day a month on average, not a cure.
Status: Participants knew which group they were in, so expectation may explain part of the difference; the trial lasted 12 weeks and did not test how long the gain lasts.
Status: Talk to a doctor about migraine.
Misconception: That any breathing app does what the trial's training did, or that it cures migraine. The trial used two sensors and a daily routine, measured an average of about one fewer migraine day a month, and tested nothing about stopping medicines.
Rules: No cure, treat or prevent claim. Calla never stops or changes medication on her own; "fewer tablets" is shown in her diary only, never stated as something the trial found and never advised. No real product, company, hospital, app or country in the story (the town is invented and nowhere named as Norway); the sensors are "a finger clip and a neck patch". Wenna is not mocked. Dr Linnet is plain; the debrief says to talk to a doctor about migraine. The third debrief paragraph ends with the exact sentence: This story is not medical advice; talk to a doctor about your own health.
```

**Key facts**
```
1. In a 2026 trial at four Norwegian hospitals, 279 adults with episodic migraine were randomly assigned to 12 weeks of 10 minutes a day of phone-guided biofeedback training at home with two wireless sensors, measuring finger temperature, heart-rate variability and neck muscle tension, or to a wait-list group; the trial was open-label, so participants knew which group they were in.
2. In weeks 9 to 12 the training group had 0.9 fewer migraine days a month than at the start (95% confidence interval 0.5 to 1.4) and the wait-list group 0.0 fewer, a difference between the groups of 0.9 days (95% confidence interval 0.3 to 1.5); the groups started at 4.8 and 4.6 migraine days a month.
3. The comparison was with a wait-list, not a sham training; 92% of participants were women; the trial measured weeks 9 to 12 and so did not show how long a gain lasts; and the trial's registered sponsor is the company behind the device.
4. Nine device-related adverse events occurred in the trial, all mild.
5. A 2007 meta-analysis of 55 studies (randomised and not randomised) found a medium effect of biofeedback on migraine (standardised difference 0.58, 95% confidence interval 0.52 to 0.64) that held over an average follow-up of 17 months, and that training with home practice worked better than training without it.
```

**Sources**
```
1. Poole, Stubberud, Simpson, Oie, Tronvik and others, "App-based self-administered biofeedback for the prevention of episodic migraine: A randomized controlled trial", Cephalalgia, 2026, https://doi.org/10.1177/03331024261480724 ; trial registration https://clinicaltrials.gov/study/NCT05616741
2. Poole and others, 2026, same trial as source 1, https://doi.org/10.1177/03331024261480724
3. Poole and others, 2026, same trial as source 1, https://doi.org/10.1177/03331024261480724 ; trial registration https://clinicaltrials.gov/study/NCT05616741
4. Poole and others, 2026, same trial as source 1, https://doi.org/10.1177/03331024261480724
5. Nestoriuc and Martin, "Efficacy of biofeedback for migraine: a meta-analysis", Pain, 2007, https://doi.org/10.1016/j.pain.2006.09.007
```

**Go deeper**
```
*Why Zebras Don't Get Ulcers*, Robert M. Sapolsky
*The Relaxation Response*, Herbert Benson
*The Migraine Brain*, Carolyn Bernstein
```
(Candidates for T5: Sapolsky 9780805073690 (Holt 2004, OL7932949M); Benson 9780061966002 (HarperCollins 2009, OL24263282M); Bernstein 9781416547686 (Free Press 2008, OL11758052M). None is in `go-deeper-books.json`.)

### Source check, 4

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | Open-label, randomised, wait-list, multicentre, 279 adults, 12 weeks; 10 min a day, two sensors, four Norwegian hospitals | https://doi.org/10.1177/03331024261480724 (abstract via Europe PMC, PMID 42669793); https://clinicaltrials.gov/api/v2/studies/NCT05616741 (registry, read through the API) | Abstract: "This open-label, randomized, waitlist-controlled multicenter trial included adults with episodic migraine assigned to 12 weeks of daily biofeedback or a waitlist control ... 279 participants ... randomized to the intervention (n = 140) or waitlist control (n = 139)". Registry: "10 minutes biofeedback daily"; intervention "mobile application connected with two wireless sensors for measurement of muscle tension, heart rate variability, and peripheral finger temperature"; actual enrolment 279; locations Akershus, Haukeland, University Hospital of North Norway, St. Olavs (four hospitals). | CONFIRMED. The sensor list, "10 minutes" and "four hospitals" rest on the registry (an institutional source), not on the abstract. The sponsor named there is the company behind the device. |
| 2 | -0.9 vs 0.0; difference 0.9 (0.3 to 1.5); 4.8 and 4.6 baseline | same abstract | "Baseline MMDs were 4.8 (2.4) and 4.6 (2.3) ... During weeks 9-12, the estimated reduction in MMDs was 0.9 days (95% CI, -1.4 to -0.5) in the intervention group and 0.0 days (95% CI, -0.5 to 0.4) in the control group (between-group difference, 0.9 days; 95% CI, 0.3 to 1.5; P = 0.002)." | CONFIRMED. |
| 3 | Limits | same abstract and registry | Open-label, waitlist; "mean [SD] age, 41 [10] years; 92% women"; primary outcome weeks 9-12. Registry lead sponsor: the device company (named in the registry; not named in the story). | CONFIRMED. "Did not show how long a gain lasts" is the card's reading of the 12-week design. |
| 4 | Nine mild device-related adverse events | same abstract | "Nine device-related adverse events occurred, all with mild severity." | CONFIRMED. |
| 5 | Nestoriuc and Martin 2007 | https://doi.org/10.1016/j.pain.2006.09.007 (abstract, PMID 17084028) | "A total of 55 studies, including randomized controlled trials as well as pre-post trials ... A medium effect size (d =0.58, 95% CI=0.52, 0.64) ... stable over an average follow-up phase of 17 months ... BFB in combination with home training to be more effective than therapies without home training." | CONFIRMED. |
| - | "44% of the trained group cut migraine days by at least 30% against 30%"; "less acute medication"; "many found the routine hard"; "no clear dose-response" | press release only (research.md) | not in the abstract text | DROPPED (not used). Calla's fewer tablets is her own diary, not a finding. |

---

## 5. Forty-Five Mornings at the Depot (`forty-five-mornings-at-the-depot`, topic `ideas-science`, concept `forty-five-days-of-yoga`, theme `body-and-health`)

### add_story text fields

**title:** Forty-Five Mornings at the Depot

**premise:**
The night dispatchers at the Pennick Lane bus depot are offered a 45-day morning yoga course after their shift, fifty minutes, the same set routine every time, led by Saffi Quayle. Wilf Pardoe, 52, does not believe in it and says he will prove it, keeping a mood line, a sleep line and the number game from his grandson's puzzle book in his notebook. By day 45 his mood and sleep lines are better and his forward digits are up; his backward digits are not. A colleague who came only for the tea and talk afterwards feels better too, and Wilf works out what his test cannot separate: the poses, the company, the hope.

**plot:**
At the Pennick Lane bus depot in the invented city of Ostrel, the night dispatchers are offered a 45-day morning programme after their shift: about fifty minutes, the same set routine every time (loosening movements, postures, breathing, a lying-down relaxation, a quiet sit), led by Saffi Quayle, a calm instructor who does not oversell it. Wilf Pardoe, 52, a dispatcher, does not believe in it and says he will prove it. He keeps score in his notebook: a mood line each day, a sleep line each morning, and the number game from his grandson's puzzle book (repeat a string of digits forwards, then backwards), before the course and after. By day 45 his mood line and his sleep line are better and his forward digits are up by one. His backward digits are not. The turn: his colleague Raffa, who did not do the course but came for the tea and the talk afterwards, feels better too. Wilf works out what his notebook cannot separate: the poses, the company, the hope. He does not stop; he asks Raffa onto the mat to find out. No one is mocked: not yoga, not Wilf, not Saffi. No spiritual claims. No memory boosting, no brain talk, nothing about dementia. The last debrief paragraph ends with the health line. About 1,700 words, one chapter.

**characters:**
- Wilf Pardoe: 52, night dispatcher; sceptical, exact, keeps a notebook.
- Saffi Quayle: the instructor; calm, honest, does not oversell.
- Raffa: Wilf's colleague; did not do the course, came for the tea and talk; feels better too.
- Wilf's grandson: appears only as the owner of the puzzle book.

**setting:**
The Pennick Lane bus depot in Ostrel, an invented city; the dispatch room at night, the canteen and a hall at the depot in the morning; today. No real ministry, programme name or country in the story: the routine is "the standard routine".

**style:**
Close third person on Wilf, dry, exact, concrete detail (the dispatch board, notebook lines, tea, the hall floor). Use few similes and comparisons; prefer concrete description. This is a health story: no cure or treatment claims; findings are "a study found", with who was studied and the main limit; no real product names; no medical advice beyond "talk to a doctor". End the third debrief paragraph ("How to use it tomorrow") with this exact last sentence, in the same paragraph: This story is not medical advice; talk to a doctor about your own health.

### sections

**Concept card**
```
Idea: A fair test of a yoga routine
Definition: In one trial, 45 days of a standard yoga routine went with better mood, better sleep and a longer forward digit span than a wait-list. Part of the gain may come from the company, the routine and hope, which the trial could not separate from the poses. A fair test helps tell the parts apart.
Mechanism: The trial compared a group that did the routine with a group that waited. People in the routine group had company, a set time and expectation of benefit; the wait-list group had none of these. So mood and sleep, which people report themselves, may be shaped by all of them, and the trial cannot say how much came from the poses.
Status: Open-label and wait-list-controlled: expectation and company may explain part.
Status: Not a memory booster: one memory test improved, two did not.
Status: One site, one instructor, volunteers who were probably motivated; more people dropped out of the yoga group (11 of 70) than of the wait-list (3 of 69); funded by a government yoga research council, with ties declared by some authors.
Misconception: That a yoga routine boosts memory or rewires the brain. One digit test went up and two other tests did not; scans show changed connectivity at rest, not better thinking.
Rules: No "boosts memory", "rewires the brain", "makes the brain more efficient"; nothing about dementia or preventing decline (the paper's own conclusion says "preventing cognitive decline": do not repeat it). No real ministry, country or programme name in the story (the debrief may name the Indian government's yoga research council and the trial's city). No spiritual claims, no mockery of yoga. Saffi does not oversell. Do not state a number of sessions a week: the paper does not give one. Wilf ends curious, not converted: he asks Raffa onto the mat. The third debrief paragraph ends with the exact sentence: This story is not medical advice; talk to a doctor about your own health.
```

**Key facts**
```
1. In a 2026 trial in Pune, India, 139 healthy adults aged 18 to 55 were randomly assigned to a 45-day course of the Common Yoga Protocol, a standard routine of loosening movements, postures, breathing, relaxation and meditation taught by one instructor in sessions averaging 50 minutes, or to a wait-list group given general advice to stay active; the trial was open-label, so participants knew their group, and 125 finished (59 of 70 in the yoga group and 66 of 69 on the wait-list).
2. Compared with the wait-list, the yoga group reported feeling more positive (about 4 points higher on a mood questionnaire) and less negative (about 3.4 points lower), and reported better sleep (1.2 points better on a sleep-quality questionnaire, where a lower score is better).
3. On memory tests, the yoga group's forward digit span, repeating numbers in order, was about 0.84 higher than the wait-list's; backward digit span and a symbol-matching test did not differ significantly between the groups.
4. The authors list limits: the comparison group was passive and had no group activity, so company as well as yoga could explain the better scores; the volunteers had come forward in response to an open invitation and may have been motivated; 45 days says nothing about longer practice; and the trial was funded by a government yoga research council, whose former director is one of the authors.
5. In a subgroup of 43 people who had brain scans before and after, the yoga group showed different resting connectivity between several brain networks; these are scans at rest, and they are not a measure of how well anyone thinks.
```

**Sources**
```
1. Chaturvedi, Rao, Rao, Rohatgi, Rachalwar, Shejwal, Vadiraja and Patwardhan, "Common yoga protocol improves cognitive functions and neural connectivity: a randomized controlled fMRI study in healthy adults", Scientific Reports, 2026, https://doi.org/10.1038/s41598-026-76430-y
2. Chaturvedi and others, 2026, same trial as source 1, https://doi.org/10.1038/s41598-026-76430-y
3. Chaturvedi and others, 2026, same trial as source 1, https://doi.org/10.1038/s41598-026-76430-y
4. Chaturvedi and others, 2026, same trial as source 1, https://doi.org/10.1038/s41598-026-76430-y
5. Chaturvedi and others, 2026, same trial as source 1, https://doi.org/10.1038/s41598-026-76430-y
```

**Go deeper**
```
*The Science of Yoga*, William J. Broad
*The Joy of Movement*, Kelly McGonigal
*Bad Science*, Ben Goldacre
```
(Candidates for T5: Broad 9781451641424 (Simon & Schuster 2012, OL24917826M); McGonigal 9780525534105, shared with fable 1: reuse the row; Goldacre: no English edition came back from Open Library on 2026-12-18 (only translations), so T5 types an owner ISBN after a look-up, or swaps in another fair-test book. None is in `go-deeper-books.json`.)

### Source check, 5

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | 139 healthy adults 18-55, Pune, 45-day CYP or waitlist; open-label; 125 finished; session about 50 min; one instructor | https://doi.org/10.1038/s41598-026-76430-y (abstract through OpenAlex; full text read at https://www.nature.com/articles/s41598-026-76430-y, open access) | Abstract: "randomized controlled study in Pune, India recruited 139 non-alcoholic and nonsmoking healthy adults (18-55 years) to either a 45-day CYP intervention or waitlist control". Full text: "single-centre two-arm, open label parallel group waitlist randomized controlled trial between Oct 2023- Jan 2025"; "yoga group (n = 70) and wait listed group (n = 69). Eleven participants in the yoga group and three participants in the wait listed group did not complete"; "trained and supervised by the same yoga instructor ... The average session duration was 50 min"; "The waitlist group was given general advice on being physically active"; the protocol "includes loosening exercises yoga postures (asanas), breathing practices (pranayama), relaxation technique (yoga nidra), meditation (dhyana)". | CONFIRMED. The research notes' "sealed-envelope allocation" is also confirmed (opaque sealed envelopes). The abstract calls the protocol "45-min"; the Methods say the average session was 50 minutes: both appear, the card uses the Methods' average. |
| 2 | Mood and sleep differences | same | Abstract: "improved positive affect (delta = 4, p < 0.001), reduced negative affect (delta = -3.4, p < 0.001) ... improved sleep quality (delta = -1.2, p < 0.001)". Full text: PSQI 0 to 21, "higher scores indicating poorer sleep quality". | CONFIRMED. Self-reported scales (PANAS and PSQI). |
| 3 | Digit span; backward and symbol test | same | "enhanced digit span scores (total delta = 1.1, p = 0.01; forward delta = 0.84, p < 0.001) ... Backward span gains were nonsignificant, and DSST showed no group differences." Full text DSST: F(1,136) = 3.20, p = 0.076. | CONFIRMED. The abstract's "enhanced" is the paper's wording; the card says "higher" and "did not differ significantly". |
| 4 | Limits | same (full text, "Strengths and limitations"; Methods; Ethics declarations) | "We did not limit any activities of the control group ... the better scores in the yoga group could also be because of participation in a group activity"; "participants had come forward ... in response to an open invitation, and it may be likely that they were highly motivated"; "With a study duration of 45 days ... we are limited in stating the effects of longer practice"; funded by "Central Council for Research in Yoga and Naturopathy, Ministry of Ayush, Govt of India"; "RR was Director of [CCRYN]". | CONFIRMED. Names of the council and ministry may appear in the debrief only (not in the story). |
| 5 | MRI subgroup | same | "Out of the 50 participants randomized for fMRI, 43 completed ... (yoga group, n = 21 and control group, n = 22)"; abstract: "fMRI revealed altered connectivity in sensorimotor, cerebellar, language, salience, and dorsal attention networks favouring yoga". "Not a measure of how well anyone thinks" is the card's caution, not a quote. | CONFIRMED, with the card's caution. The paper's conclusion "potential at preventing cognitive decline" is NOT used. |

---

## 6. The Ring in the Drawer (`the-ring-in-the-drawer`, topic `ideas-human-nature`, concept `orthosomnia`, theme `mind-and-brain`)

### add_story text fields

**title:** The Ring in the Drawer

**premise:**
Bastien Kroll, 41, writes tram timetables and likes numbers that add up. A sleep ring tells him each morning his "sleep score" and how much deep sleep he got; a bad number ruins his day before it starts, and he lies awake checking whether he is asleep yet. His partner finds his great-grandmother's household notebook, and his doctor tells him what the ring can and cannot measure and that the worry itself is part of the problem. He puts the ring in a drawer for two weeks and writes one line a day on how he felt, not how he slept. Sleep is not perfect; the dread is quieter.

**plot:**
Bastien Kroll, 41, writes tram timetables in the invented city of Harnmere and likes numbers that add up. A sleep ring tells him each morning his sleep score and how much deep sleep he got. A bad number ruins his day before it starts, and at night he lies awake checking whether he is asleep yet. His partner Liesl finds his great-grandmother's household notebook in a box: recipes, a list of rent, a page about poppy tea for the children's nights and, in a corner, "slept badly again, worried about the rent". (Period colour only: poppy tea was a risky remedy, and Bastien does not try it; the story says it was risky.) His doctor, Dr Agathe Ferrier, tells him what the ring can and cannot measure (it estimates total sleep fairly well and deep sleep poorly) and that the worry itself is part of the problem. He puts the ring in a drawer for two weeks and writes one line a day on how he felt, not how he slept. Sleep is not perfect; the dread is quieter. He keeps the ring for the weekly total only and stops reading the deep-sleep line. Dr Ferrier says in her own words: if poor sleep lasts, talk to a doctor; there is a talking therapy a doctor can arrange. No medication, no melatonin, no supplement, no brand. The ring is not the enemy. The last debrief paragraph ends with the health line. About 1,700 words, one chapter.

**characters:**
- Bastien Kroll: 41, writes tram timetables in Harnmere; careful, numerate, anxious about numbers that do not add up.
- Liesl: his partner; finds the household notebook; patient, a little amused.
- Dr Agathe Ferrier: his doctor; plain, warm; says what the ring can and cannot measure; says "talk to a doctor if it lasts" in her own words.
- Bastien's great-grandmother: appears only in her notebook.

**setting:**
Harnmere, an invented tram city; Bastien's flat, the timetable office, the doctor's surgery; today, with a page of the past in the notebook. No real hospital, doctor or device; the ring is "a sleep ring".

**style:**
Close third person on Bastien, precise and gently funny, concrete detail (timetable columns, the ring on the bedside table, notebook ink). Use few similes and comparisons; prefer concrete description. This is a health story: no cure or treatment claims; findings are "a study found", with who was studied and the main limit; no real product names (no ring or app brand); no medical advice beyond "talk to a doctor"; no medication, no melatonin, no supplement. End the third debrief paragraph ("How to use it tomorrow") with this exact last sentence, in the same paragraph: This story is not medical advice; talk to a doctor about your own health.

### sections

**Concept card**
```
Idea: Orthosomnia: chasing perfect sleep
Definition: Orthosomnia is a descriptive term, from clinic reports, for people who chase perfect sleep data from a tracker and end up worrying more about their sleep. Worry about sleep is part of how poor sleep keeps going, and consumer trackers estimate deep sleep poorly.
Mechanism: A cognitive model of insomnia proposes that worry about sleep and its daytime effects raises arousal and distress, and makes people overestimate how badly they slept. A score from a tracker can become one more thing to worry about, especially when the number looks exact and is not. Trackers estimate total sleep fairly well and sleep stages, especially deep and REM sleep, poorly.
Status: Orthosomnia is a descriptive term from case reports, not a diagnosis, and nobody knows how common it is.
Status: Trackers are not the enemy: they estimate total sleep fairly well.
Status: The cognitive model of insomnia has preliminary support, not proof.
Status: The 2026 history of sleep is a history and an opinion from its editors, not a study.
Misconception: That trackers cause insomnia, or that putting the tracker away cures it. Neither is shown.
Rules: Trackers do not cause insomnia; putting the ring away cures nothing. No medication, melatonin or supplement. The poppy tea in the notebook is a historical detail Bastien does not try, and the story says it was risky. No real brand. No figure for how common orthosomnia is. Dr Ferrier says "talk to a doctor if it lasts" in her own words and mentions that a talking therapy exists. The third debrief paragraph ends with the exact sentence: This story is not medical advice; talk to a doctor about your own health.
```

**Key facts**
```
1. In 2017 sleep clinicians described "orthosomnia" in a clinical report: patients seeking help for self-diagnosed sleep problems because of light or restless sleep on a tracker, in what the authors call a perfectionistic quest for the ideal sleep; they found the tracker data more convincing than validated sleep tests. It is a description from clinic experience, not a measure of how common it is.
2. A 2002 cognitive model of insomnia proposes that excessive worry about sleep and its daytime effects triggers arousal and distress and makes people overestimate how big their sleep deficit is; the paper reviews literature giving the model preliminary support.
3. In a 2026 rapid review of 29 studies, consumer sleep trackers showed moderate accuracy for total sleep time and time in bed, lower precision for sleep efficiency, time awake after falling asleep and sleep stages, and estimates of REM and deep sleep that were particularly unreliable; few of the studies included people with insomnia.
4. A 2026 six-volume history of sleep and dreaming, by 56 contributors covering about 3,000 years, reports that people have always worried about sleep and tried remedies, some dangerous: an 11th-century European writer recommended a poppy-seed drink for sleep and warned against too much; one of its editors says worry is what keeps us awake most.
5. The American Academy of Sleep Medicine's 2021 guideline strongly recommends multicomponent cognitive behavioural therapy for insomnia for adults with chronic insomnia disorder.
```

**Sources**
```
1. Baron, Abbott, Jao, Manalo and Mullen, "Orthosomnia: Are Some Patients Taking the Quantified Self Too Far?", Journal of Clinical Sleep Medicine, 2017, https://doi.org/10.5664/jcsm.6472
2. Harvey, "A cognitive model of insomnia", Behaviour Research and Therapy, 2002, https://doi.org/10.1016/S0005-7967(01)00061-4
3. Landvatter, Ryan, Depner and Baron, "Real-World Use of Consumer Sleep Devices: A Rapid Review", Chest, 2026, https://doi.org/10.1016/j.chest.2025.10.039
4. University of Cambridge release on A Cultural History of Sleep and Dreaming (Bloomsbury, 2026), as published by ScienceDaily, 10 December 2026, https://www.sciencedaily.com/releases/2026/12/261209235634.htm
5. Edinger and others, "Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline", Journal of Clinical Sleep Medicine, 2021, https://doi.org/10.5664/jcsm.8986
```

**Go deeper**
```
*Quiet Your Mind and Get to Sleep*, Colleen E. Carney and Rachel Manber
*At Day's Close*, A. Roger Ekirch
*The Sleep Book*, Guy Meadows
```
(Candidates for T5: Carney, Manber and Bootzin 9781608825523 (New Harbinger 2009, OL37412596M); Ekirch 9780393344585 (Norton 2006, OL29652863M); Meadows 9781409149101 (Orion 2014, OL47055897M). Matthew Walker's *Why We Sleep* is deliberately not used. None is in `go-deeper-books.json`.)

### Source check, 6

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | Baron 2017 | https://doi.org/10.5664/jcsm.6472 (Europe PMC abstract, PMID 27855740) | "a growing number of patients who are seeking treatment for self-diagnosed sleep disturbances ... The patients' inferred correlation between sleep tracker data and daytime fatigue may become a perfectionistic quest for the ideal sleep ... sleep tracker data often feels more consistent with their experience of sleep than validated techniques, such as polysomnography or actigraphy." | CONFIRMED. The abstract does not use the word "orthosomnia" in the text, the title does; the term is the article's. No prevalence is given: the card says so. |
| 2 | Harvey 2002 | https://doi.org/10.1016/S0005-7967(01)00061-4 (abstract, PMID 12186352) | "individuals who suffer from insomnia tend to be overly worried about their sleep and about the daytime consequences ... triggers both autonomic arousal and emotional distress ... tricks the individual into overestimating the extent of the perceived deficit ... The literature providing preliminary support for the model is reviewed." | CONFIRMED. |
| 3 | Landvatter 2026 | https://doi.org/10.1016/j.chest.2025.10.039 (abstract, PMID 41811282) | "This review identified 29 studies evaluating CSTs in ambulatory settings. CSTs showed moderate accuracy in estimating total sleep time and time in bed but lower precision for sleep efficiency, wake after sleep onset, and stage classification. Rapid eye movement and deep sleep estimates were particularly unreliable ... Few studies included clinical populations such as individuals with insomnia". | CONFIRMED. |
| 4 | 2026 history of sleep | https://www.sciencedaily.com/releases/2026/12/261209235634.htm (read in full) | "A six-volume global history ... brings together 56 historians ... 3,000 years"; Steger: "The thing that keeps us awake most is worry ... we should try to worry less about sleep itself"; "Macer Floridus recommended a drink containing black poppy seeds and wine to promote sleep, although he warned against consuming too much 'because it often brings more lethargy and death'." The release never says "orthosomnia" and names no study: it is a history and an opinion. | **Needs a better source before anything is public.** University press release (via ScienceDaily) only; the books themselves (Bloomsbury) were not opened. Kept because the card words it as "reports" and "one of its editors says", with the Status line. |
| 5 | AASM 2021 | https://doi.org/10.5664/jcsm.8986 (abstract, PMID 33164742) | "We recommend that clinicians use multicomponent cognitive behavioral therapy for insomnia for the treatment of chronic insomnia disorder in adults. (STRONG)" and "We suggest that clinicians not use sleep hygiene as a single-component therapy" (conditional). | CONFIRMED. The story and the debrief say only that a talking therapy exists and to talk to a doctor. |

---

## 7. The Thirteen Answers (`the-thirteen-answers`, topic `ideas-human-nature`, concept `what-makes-people-happier`, theme `human-nature`)

### add_story text fields

**title:** The Thirteen Answers

**premise:**
Effie Mattock, 11, has a school project: ask thirteen of the oldest people on Saddler Street what made them happiest. Her grandfather Cyril, 68, drives her round; he has been saving to buy a small boat he plans to sail alone. The thirteen answers are ordinary and different and nobody names money first, though two say money troubles made everything worse; one woman says she was never happy all the time and did not need to be. Cyril sees what his boat plan leaves out, and makes a small choice of his own.

**plot:**
Effie Mattock, 11, has a school project: ask thirteen of the oldest people on Saddler Street, in the invented town of Marrowby, what made them happiest. Her grandfather Cyril, 68, a widower (mentioned once, plainly), drives her round in his van. He has been saving for a small boat he plans to sail alone. Over a few afternoons Effie collects thirteen answers, ordinary and different: a sister, a choir, a job that mattered, a garden shared over a fence, a bad year got through. Nobody names money first. Two say that money troubles made everything worse. One woman says she was never happy all the time and did not need to be. Cyril listens from the van and sees what his boat plan leaves out. The turn is small and his own: he buys a smaller boat than he planned and spends the rest on a long table for the street's summer supper. Nobody lectures anyone. Nobody in the story is a scientist, and the thirteen neighbours are not the thirteen researchers. Effie gets a B. No money slogan, no happiness percentages, no grief melodrama, no sermon. Not a health story: no health line. About 1,700 words, one chapter.

**characters:**
- Effie Mattock: 11; curious, a little bossy; writes the project down in a notebook.
- Cyril Mattock: 68, her grandfather; widower (once, plainly); saving for a small boat to sail alone; drives the van; decides small.
- Thirteen older neighbours on Saddler Street: each one or two lines; a sister, a choir singer, a retired bus driver, a gardener, a woman who was never happy all the time.
- Effie's teacher: one line at the end, the B.

**setting:**
Saddler Street, a street in Marrowby, an invented town; the neighbours' kitchens, front steps and gardens; Cyril's van; a long table in the street at the end; today. No real town, school or brand.

**style:**
Close third person on Effie, plain, warm and funny, concrete detail (kitchens, gardens, a notebook, a van). Use few similes and comparisons; prefer concrete description. No researcher, study or percentage inside the story. No medical content (this is not a health story).

### sections

**Concept card**
```
Idea: What makes people happier
Definition: When well-being researchers compare what they have learned, the common answer is other people first, then meaning and small daily habits; once needs are met, extra money seems to matter less than we expect, though how much less is debated, and a happy life is not a constantly happy one.
Mechanism: This idea is a summary of several lines of work, not one mechanism: good relationships keep appearing alongside happiness; spending on other people has raised happiness in experiments; income keeps going with happiness for most people but with a plateau among the least happy; and small practices such as gratitude or kindness raise well-being modestly.
Status: Expert opinion and correlational studies, not proof.
Status: How much money matters after needs are met is debated.
Status: Small positive-practice effects (gratitude, kindness) are modest and later reviews find them smaller than the 2009 review.
Status: The 13 researchers' reflection is a conversation among pioneers, not a new study.
Misconception: That "40% of happiness is in your control" or that "money does not buy happiness" flat. The 50/10/40 "happiness pie" rests on weak evidence (a 2019 re-examination found little empirical support for the split); and money's role is debated.
Rules: No "money doesn't buy happiness" flat. No happiness pie, no "40%" anywhere. No researcher named in the story, and no one in the story is a scientist; the thirteen neighbours are not the thirteen researchers. No grief melodrama: Cyril is a widower, mentioned once, plainly. No sermon: nobody tells Cyril what to do; he sees it himself. Not a health story: no health line.
```

**Key facts**
```
1. In 2026 a group of well-being researchers, 13 pioneers of the field with about 600 years of combined experience according to a university release, discussed what they had learned; a published perspective on the discussion reports basic needs met, relationships, meaningful work and living in line with one's values as central themes. It is expert reflection, not a new study.
2. In a 2002 study of 222 university students, the happiest 10% were highly social and had stronger relationships than the others; the authors concluded that good social relationships seemed necessary but not sufficient, and that even the happiest still had occasional bad moods. It is correlational and used students only.
3. In a 2008 study, people randomly assigned to spend a small windfall on others reported more happiness than those assigned to spend it on themselves; a 2022 review of 15 preregistered experiments called the evidence somewhat mixed but argued the benefit is robust in large samples.
4. A 2023 analysis found that happiness keeps rising with income for most people, and that a flattening at higher incomes appears only among the least happy.
5. A 2009 review of 51 positive-psychology interventions, with 4,266 people, found a moderate average effect on well-being (r = .29); a 2013 review of 39 studies with 6,139 people found small effects (a standardised difference of 0.34 for subjective well-being) and signs of publication bias.
```

**Sources**
```
1. Stenlund, O'Connor and Aknin, "Reflections on the Past, Present, and Future of Well-Being Science from Several of Its Pioneers", Journal of Happiness Studies, 2026, https://doi.org/10.1007/s10902-026-01092-6 ; Simon Fraser University release, ScienceDaily, 30 November 2026, https://www.sciencedaily.com/releases/2026/11/261130004241.htm
2. Diener and Seligman, "Very happy people", Psychological Science, 2002, https://doi.org/10.1111/1467-9280.00415
3. Dunn, Aknin and Norton, "Spending money on others promotes happiness", Science, 2008, https://doi.org/10.1126/science.1150952 ; Aknin, Dunn and Whillans, "The emotional rewards of prosocial spending are robust and replicable in large samples", Current Directions in Psychological Science, 2022, https://doi.org/10.1177/09637214221121100
4. Killingsworth, Kahneman and Mellers, "Income and emotional well-being: A conflict resolved", PNAS, 2023, https://doi.org/10.1073/pnas.2208661120
5. Sin and Lyubomirsky, "Enhancing well-being and alleviating depressive symptoms with positive psychology interventions: a practice-friendly meta-analysis", Journal of Clinical Psychology, 2009, https://doi.org/10.1002/jclp.20593 ; Bolier and others, "Positive psychology interventions: a meta-analysis of randomized controlled studies", BMC Public Health, 2013, https://doi.org/10.1186/1471-2458-13-119
```

**Go deeper**
```
*The Good Life*, Robert Waldinger and Marc Schulz
*Happy Money*, Elizabeth Dunn and Michael Norton
*Stumbling on Happiness*, Daniel Gilbert
```
(Candidates for T5: Waldinger and Schulz 9781982166694 (Simon & Schuster 2023, OL58752934M); Dunn and Norton 9781451665062 (Simon & Schuster 2013, OL26258460M); Gilbert 9780307265302 (Knopf 2006, OL24251127M) or 9781400077427 (Vintage). *The How of Happiness* is deliberately not used: it carries the 40% pie. None is in `go-deeper-books.json`.)

### Source check, 7

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | The 13 pioneers, themes | https://doi.org/10.1007/s10902-026-01092-6 (Springer page, abstract read at https://link.springer.com/article/10.1007/s10902-026-01092-6; full text is behind a subscription); https://www.sciencedaily.com/releases/2026/11/261130004241.htm (read in full) | Springer abstract: "Drawing on reflections from several of the field's most prominent pioneers ... having basic needs met, relationships, meaningful work, and living in ways that align with one's values and circumstances emerged as central themes." Release: "Aknin joined 12 other internationally recognized experts ... virtual discussion over Zoom ... approximately 600 years of collective experience". | PARTLY CONFIRMED. Themes confirmed at the journal abstract. "13" and "about 600 years" rest on the university release, so the card says "according to a university release": **needs a better source before anything is public** for that detail alone (the full paper was not reachable). |
| 2 | Diener and Seligman 2002 | https://doi.org/10.1111/1467-9280.00415 (abstract, PMID 11894851) | "A sample of 222 undergraduates ... the upper 10% ... very happy people were highly social, and had stronger romantic and other social relationships ... No variable was sufficient for happiness, but good social relations were necessary. ... they reported occasional negative moods." | CONFIRMED. |
| 3 | Dunn, Aknin and Norton 2008; 2022 review | https://doi.org/10.1126/science.1150952 (abstract, PMID 18356530); https://doi.org/10.1177/09637214221121100 (abstract through OpenAlex) | 2008: "participants who were randomly assigned to spend money on others experienced greater happiness than those assigned to spend money on themselves." The abstract gives no sample size; none is stated in the card. 2022: "we consider all 15 published preregistered experiments ... Although the evidence appears somewhat mixed, we argue that the emotional benefits of prosocial spending are robust and replicable in large samples." | CONFIRMED. The "windfall" wording follows the 2008 abstract (windfall field study) but the experiment's money is not specified in the abstract: the card says "a small windfall" in the plain sense; T3 keeps it that general. Replication status settled: mixed, argued robust. |
| 4 | Killingsworth, Kahneman and Mellers 2023 | https://doi.org/10.1073/pnas.2208661120 (abstract, PMID 36857342) | "A reanalysis ... confirmed the flattening pattern only for the least happy people. Happiness increases steadily with log(income) among happier people, and even accelerates in the happiest group." | CONFIRMED. "Most people" is a plain paraphrase of "among happier people". |
| 5 | Sin and Lyubomirsky 2009; Bolier 2013 | https://doi.org/10.1002/jclp.20593 (PMID 19301241); https://doi.org/10.1186/1471-2458-13-119 (PMID 23390882) | 2009: "A meta-analysis of 51 such interventions with 4,266 individuals ... significantly enhance well-being (mean r=.29)". 2013: "Forty articles, describing 39 studies, totaling 6,139 participants ... SMD 0.34 for subjective well-being ... indications for publication bias were found". | CONFIRMED. The 2009 abstract calls r=.29 an enhancement; "moderate" is the plain reading of that r. |
| - | "40% of happiness is in your control" / 50-10-40 pie | https://doi.org/10.1007/s10902-019-00128-4 (Brown and Rohrer 2020, abstract via OpenAlex) | "we conclude that there is little empirical evidence for the variance decomposition suggested by the 'happiness pie'". | NOT USED as a fact; stated only as a Misconception in the card. |

---

## Go deeper candidates (all seven, in one place)

Each fable needs at least 2 reviewed rows after T5 (`go-deeper-isbn`, REQ-0038's procedure, including reverting a reordered existing row). ISBN-13s below are Open Library candidates seen 2026-12-18 with a valid check digit; T5 confirms each against its edition. `go-deeper-books.json` is untouched in T2 (plan: T5).

| # | Book | Candidate ISBN-13 | Edition | Note |
|---|---|---|---|---|
| 1, 2 | *Spark*, John J. Ratey | 9780316113502 | Little, Brown 2008, OL10426581M | shared by fables 1 and 2 |
| 1, 5 | *The Joy of Movement*, Kelly McGonigal | 9780525534105 | Avery 2019, OL27907351M (or 9780593087442) | shared by fables 1 and 5 |
| 1 | *Digital Minimalism*, Cal Newport | 9780525542872 | Portfolio 2019, OL37845644M | |
| 2 | *How We Learn*, Benedict Carey | 9780812993882 | Random House 2014, OL26344570M | |
| 2 | *Healthy Brain, Happy Life*, Wendy Suzuki | 9780062366788 | Dey Street 2015, OL27180914M | |
| 3 | *Exercised*, Daniel E. Lieberman | 9781524746995 | Knopf Doubleday 2021, OL34080409M | or 9780525434788 (Vintage) |
| 3 | *How to Make the World Add Up*, Tim Harford | 9780349143866 | Little, Brown 2021, OL29518521M | US edition titled *The Data Detective* |
| 3 | *The Art of Statistics*, David Spiegelhalter | 9781541618510 | Basic Books 2019, OL28052042M | |
| 4 | *Why Zebras Don't Get Ulcers*, Robert M. Sapolsky | 9780805073690 | Holt 2004, OL7932949M | |
| 4 | *The Relaxation Response*, Herbert Benson | 9780061966002 | HarperCollins 2009, OL24263282M | |
| 4 | *The Migraine Brain*, Carolyn Bernstein | 9781416547686 | Free Press 2008, OL11758052M | |
| 5 | *The Science of Yoga*, William J. Broad | 9781451641424 | Simon & Schuster 2012, OL24917826M | |
| 5 | *Bad Science*, Ben Goldacre | not found | Open Library returned only translations | owner ISBN or a swap in T5 |
| 6 | *Quiet Your Mind and Get to Sleep*, Carney and Manber | 9781608825523 | New Harbinger 2009, OL37412596M | Open Library lists Bootzin as a third author |
| 6 | *At Day's Close*, A. Roger Ekirch | 9780393344585 | Norton 2006, OL29652863M | |
| 6 | *The Sleep Book*, Guy Meadows | 9781409149101 | Orion 2014, OL47055897M | |
| 7 | *The Good Life*, Waldinger and Schulz | 9781982166694 | Simon & Schuster 2023, OL58752934M | |
| 7 | *Happy Money*, Elizabeth Dunn and Michael Norton | 9781451665062 | Simon & Schuster 2013, OL26258460M | |
| 7 | *Stumbling on Happiness*, Daniel Gilbert | 9780307265302 | Knopf 2006, OL24251127M | or 9781400077427 (Vintage) |

## Names for K6 (researchers and authors; the story part of every fable must contain none)

Li, Peng, Liu, Tang, Ma, Bull, Lotlikar, Ayotte, Choi, Seo, Robertson, Dal Maso, Roig, Nordbrandt, Geertsen, Nielsen, Cardenas, Voss, Hong, Sakal, Luo, Stamatakis, Ahmadi, Gill, Hamer, Poole, Stubberud, Simpson, Oie, Tronvik, Nestoriuc, Martin, Chaturvedi, Rao, Rohatgi, Rachalwar, Shejwal, Vadiraja, Patwardhan, Baron, Abbott, Jao, Manalo, Mullen, Harvey, Landvatter, Ryan, Depner, Edinger, Steger, Matuszewski, Stenlund, O'Connor, Aknin, Diener, Seligman, Dunn, Norton, Killingsworth, Kahneman, Mellers, Sin, Lyubomirsky, Bolier, Brown, Rohrer, Ratey, McGonigal, Newport, Carey, Suzuki, Lieberman, Harford, Spiegelhalter, Sapolsky, Benson, Bernstein, Broad, Goldacre, Carney, Manber, Ekirch, Meadows, Waldinger, Schulz, Gilbert. Also not in any story part: the brand and product words of K14 (cerebri, nordic brain, oura, fitbit, apple, garmin, whoop, screen time, ayush, melatonin, kudzu), plus Pune, India, Norway, Norwegian, UK Biobank, Cambridge, Leiden, McGill, Iowa.

## Name check of the invented names

Tannick, Brassick, Olafsen, Odran, Kasimir, Tilda, Gus, Calla Imber, Vellmouth, Linnet, Wenna, Wilf Pardoe, Pennick Lane, Ostrel, Saffi Quayle, Raffa, Bastien Kroll, Liesl, Agathe Ferrier, Harnmere, Effie Mattock, Cyril, Saddler Street, Marrowby: a search of `Scriptorium/books/**/*.md` and `Scriptorium/ideas/**/*.md` on 2026-12-18 found no match for any of them. Kessling is used by another book and is not used here.
