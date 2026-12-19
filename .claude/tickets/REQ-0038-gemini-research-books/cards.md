# REQ-0038 frozen cards

Task T2, part 1: the three fables (A, B, C). The novellas D-F are in `cards-novellas.md` (another worker). Checked 2026-12-18 by WebFetch-equivalent calls (the fetch tools were not available in this worker; sources were read through the NCBI E-utilities API, Crossref, arXiv API, the publisher pages and the Wikipedia API, all by `curl` or Python `urllib`; scripts and raw pulls in `C:/projects/Personal/creative-hub/.claude/temp/REQ-0038/`).

Common fields for all three `add_story` calls (plan section 2):

```json
{
  "format": "idea-fable",
  "byline": "Taleidea Stories",
  "genre": "literary fiction",
  "noLocalFallback": true,
  "models": "the map of plan T3",
  "title": "...", "premise": "...", "plot": "...", "characters": [{"name": "...", "role": "..."}],
  "setting": "...", "style": "...",
  "sections": [{"heading": "Concept card", "text": "..."}, {"heading": "Key facts", "text": "..."}, {"heading": "Sources", "text": "..."}, {"heading": "Go deeper", "text": "..."}]
}
```

Every `sections` text below is the exact text to send. Key facts and Sources share one numbering (fact n is cited as [n]). No `line` and no `lineRef`.

Counts: A keeps 5 facts, B keeps 5, C keeps 5. No book falls under 4.

Shaky figures of plan section 0 that are NOT used anywhere: "600+ replications, 145 countries"; whistleblower percentages; Croatian GEM figures; the NSA and Anthropic timeline; "a 2026 study partly confirms"; "Claude 1.3 conceded 98%". Also not used: Rogers' 2.5% and 13.5% (not confirmed at a source) and Gourville's "3x and 3x" split (the HBR summary gives only the 9x mismatch).

Former Wikipedia-only facts, now sourced (fix 2026-12-18): B fact 4 (Chaiklin review DOI) and C fact 4 (naming confirmed at the Shackel journal abstract).

---

## A. Five Years, Elsewhere (`five-years-elsewhere`, topic `ideas-science`, concept `near-death-time`, theme `mind-and-brain`)

### add_story text fields

**title:** Five Years, Elsewhere

**premise:**
A night nurse on a cardiac ward waits beside his wife, who was brought back after fourteen minutes and insists she lived five years in a lake town, kept a garden and learned the names of its birds. He does not argue her out of it, and he does not pretend the clock says otherwise; he learns to say both "it happened to you" and "it could not have taken five years", and the two of them plant the garden she remembers.

**plot:**
Dov Marren counts minutes on a chart; his wife Sanne, revived after fourteen minutes without a heartbeat, counts seasons. Awake, she describes a lake town, a house with a green gate, a garden she tended through five winters, the birds she learned by name. Dov, a careful man who does not argue for sport, checks the chart again and again: fourteen minutes, and the monitor shows what it shows. At first he tries to be kind by agreeing, then to be honest by correcting, and both fail; Sanne hears the first as pity and the second as an accusation. The ward doctor, Dr Aino Venn, tells him plainly what is known and what is not: a brain without blood does not record years, the odd length is built when the brain restarts and remembers, and nobody can say what the experience itself was or whether it means anything beyond the brain. Dov stops choosing between the two and says both, in the same breath. Sanne does not need him to say the garden was real; she needs him to take the experience as real. After she comes home they plant the garden she remembers, bed by bed, with the birds she named, and the experience becomes a thing that shapes a real life. The fable makes no claim about an afterlife, either way. About 1,700 words, one chapter.

**characters:**
- Dov Marren: night nurse on a cardiac ward, about 50; practical, loving, does not argue for sport; counts minutes.
- Sanne Marren: his wife, revived after fourteen minutes; insists she lived five years in a lake town; counts seasons; neither foolish nor lying.
- Dr Aino Venn: the ward doctor; plain, kind, says exactly what is known and what is not.

**setting:**
An invented hospital in an invented river city, Calder Quay, on a night ward and then a kitchen garden at home; today. No real hospital, no real doctor.

**style:**
Close third person on Dov, quiet and concrete: the ward's small sounds, the chart, the garden soil. Warm, restrained, no sermon. Use few similes and comparisons; prefer concrete description. No mockery of faith. No verdict on heaven or the afterlife. No number for the speed of dream time.

### sections

**Concept card**
```
Idea: Near-death time
Definition: A near-death experience is a real experience, and the person who had it is not lying. But a brain without enough blood cannot record years, so how long it felt, and much of its story, is put together afterwards, when the brain restarts and remembers.
Mechanism: The parts people often describe (a tunnel of light, floating above the body, deep calm) can be produced or imitated in healthy brains by a short loss of blood flow, by electrical stimulation, or by mixing up what is seen and what is felt. The pictures come from the person's own life. The felt length belongs to the memory built on waking, not to a clock.
Status: The mechanisms are hypotheses under study. Whether a dying brain's own activity causes the experience is not settled.
Status: A surge of gamma activity after the heart stops is observed, in rats and in two of four dying patients; what it means is debated.
Status: The story and the debrief claim nothing about an afterlife, either way.
Misconception: That it was either a true visit to heaven or a lie. The experience is true; the timeline is manufactured; nothing here decides what, if anything, follows death.
Rules: No mockery of faith and no heaven-or-not verdict. Give the speed of dream time no number. The nurse, his wife and the doctor are invented; no real hospital, doctor or patient. Dov says "it happened to you" and "it could not have taken five years" together, and the story ends with them planting the garden she remembers.
```

**Key facts**
```
1. In a Dutch study that followed 344 cardiac-arrest patients revived in ten hospitals, 62 (18%) reported a near-death experience, and it was not linked to how long the arrest or the unconsciousness lasted.
2. In 2002 electrical stimulation of the right angular gyrus of a patient being assessed for epilepsy treatment repeatedly produced an out-of-body experience; the authors suggested such experiences may reflect a failure to combine signals from the body.
3. In a centrifuge study of 501 episodes of acceleration-induced loss of consciousness in healthy volunteers, people were unconscious for about 12 seconds on average, and memorable dreams occurred in the longer episodes.
4. In 2007 an experiment showed that matching what people saw with what they felt made them feel located outside their own body.
5. A surge of synchronous gamma activity was recorded in rats within 30 seconds after cardiac arrest (2013), and in two of four comatose dying patients after life support was withdrawn (2023); it is observed, and what it means is debated.
```

**Sources**
```
1. van Lommel and others, "Near-death experience in survivors of cardiac arrest: a prospective study in the Netherlands", The Lancet, 2001, https://pubmed.ncbi.nlm.nih.gov/11755611/
2. Blanke and others, "Stimulating illusory own-body perceptions", Nature, 2002, https://pubmed.ncbi.nlm.nih.gov/12239558/
3. Whinnery and Whinnery, "Acceleration-induced loss of consciousness: a review of 500 episodes", Archives of Neurology, 1990, https://pubmed.ncbi.nlm.nih.gov/2357157/
4. Ehrsson, "The experimental induction of out-of-body experiences", Science, 2007, https://pubmed.ncbi.nlm.nih.gov/17717177/
5. Borjigin and others, PNAS, 2013, https://pubmed.ncbi.nlm.nih.gov/23940340/ ; Xu and others, PNAS, 2023, https://doi.org/10.1073/pnas.2216268120
```

**Go deeper**
```
*Hallucinations*, Oliver Sacks
*Being You*, Anil Seth
*The Spiritual Doorway in the Brain*, Kevin Nelson
```
(No ISBNs in the lines, as in HUB-45; T6 finds them with `go-deeper-isbn` and reviews them. Open Library candidates seen on 2026-12-18, to confirm there: Sacks 9781447208266 (Picador, 2012), Seth 9781524742874 (Dutton, 2021), Nelson 9780525951889 (Dutton, 2011). None is in `go-deeper-books.json` yet.)

### Source check, A

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | 344 patients, 18% NDE, ten hospitals, unrelated to arrest duration | https://pubmed.ncbi.nlm.nih.gov/11755611/ (abstract read through NCBI E-utilities, same record) | "344 consecutive cardiac patients ... ten Dutch hospitals ... 62 patients (18%) reported NDE ... Occurrence of the experience was not associated with duration of cardiac arrest or unconsciousness, medication, or fear of death". Lancet 2001. | CONFIRMED. The card keeps only the rate and design; the authors' wider interpretation (not reducible to oxygen lack) is a separate claim and is not used. |
| 2 | Blanke 2002: right angular gyrus stimulation produced OBEs | https://pubmed.ncbi.nlm.nih.gov/12239558/ | "repeated induction of this experience by focal electrical stimulation of the brain's right angular gyrus in a patient who was undergoing evaluation for epilepsy treatment ... may reflect a failure by the brain to integrate complex somatosensory and vestibular information". Nature 2002. | CONFIRMED. "Temporoparietal junction" dropped from the card: the abstract says angular gyrus. |
| 3 | Whinnery centrifuge: 501 episodes, ~12 s, dreams | https://pubmed.ncbi.nlm.nih.gov/2357157/ ; also https://digital.library.unt.edu/ark:/67531/metadc798874/ (JNDS 1997 description: article compares G-LOC and NDE symptoms) | "501 unconsciousness episodes ... asymptomatic, healthy human subjects ... 11.9 seconds of absolute incapacitation (unconsciousness) ... Memorable dreams occurred ... with exposures having longer unconsciousness." Arch Neurol 1990. | CONFIRMED, REWORDED. The plan's "pilots", "tunnel vision, floating, euphoria, within seconds" are NOT in the abstracts read, so they are dropped; the card says healthy volunteers, about 12 s, memorable dreams in the longer episodes. The UNT page (full text blocked by a bot check) only describes the 1997 article as a comparison of G-LOC and NDE symptoms. |
| 4 | Ehrsson 2007: sight plus feeling moved felt location | https://pubmed.ncbi.nlm.nih.gov/17717177/ | "an illusion in which individuals experience that they are located outside their physical bodies and looking at their bodies from this perspective ... determined by the visual perspective in conjunction with correlated multisensory information". Science 2007. | CONFIRMED, REWORDED. "Camera and synchronised touch" is not in the abstract, so the card says "matching what people saw with what they felt". |
| 5 | Gamma surge: rats 2013, 2 of 4 patients 2023 | https://pubmed.ncbi.nlm.nih.gov/23940340/ ; https://doi.org/10.1073/pnas.2216268120 (abstract through Crossref) | 2013: "transient surge of synchronous gamma oscillations ... within the first 30 s after cardiac arrest" in rats. 2023: "four comatose dying patients ... after the withdrawal of ventilatory support. Two of the four patients exhibited a rapid and marked surge of gamma power". | CONFIRMED, REWORDED ("a few dying patients" became "two of four"). Status kept: "observed; what it means is debated" (the debate is the card author's wording; the papers themselves call it a possible correlate of heightened conscious processing). |

Dropped from A: nothing. Reworded: facts 2, 3, 4, 5 as above.

---

## B. The Potter's New Cup (`the-potters-new-cup`, topic `ideas-business`, concept `ask-the-thirsty`, theme `judgment-and-decisions`)

### add_story text fields

**title:** The Potter's New Cup

**premise:**
A village potter makes a lidded cup that keeps tea warm on the road; on market day the people who judge it are the ones who never carry tea anywhere, and a drover who has walked all day is the first to drink from it and the first to say what leaks. She learns to change whom she asks, not what she believes about the cup.

**plot:**
Oda Brannick shapes a new cup with a lid and a pinched lip that keeps tea warm for a long walk. On market day, Master Gellert, a respected cooper who drinks no tea, picks it up, looks at the lid, and says it will crack and nobody will want it; two or three villagers repeat his verdict without once holding it. Oda is ready to put it away. Late in the day a drover who has walked since dawn buys a cup of tea from the stall, drinks it from her cup in three swallows, and says the lid is a joy and the lip drips. Oda realises she has been asking whoever stopped at her stall, not whoever was thirsty, and asks the drover the questions that matter: when did you last go thirsty on the road, and what did you carry? She changes the lip, not the idea. Gellert is not a villain: he is right that the first lid was too thin, and the thirsty drover tells her the same thing from a different side. In the last scene she watches who walks by at dusk and asks only them. About 1,700 words, one chapter. The moral is lived, not stated.

**characters:**
- Oda Brannick: village potter, patient and a little stubborn; has made a new lidded cup that keeps tea warm.
- Master Gellert: respected cooper who drinks no tea; judges quickly and says so loudly; honest, not a villain.
- The drover: a stranger who has walked all day; drinks from the cup and says plainly what leaks.
- Two or three villagers: repeat Gellert's verdict without holding the cup.

**setting:**
An invented hill village with a weekly market, timeless; potter's stall, cooper's barrels, the road below. No apps, technology or brands.

**style:**
Close third person on Oda, plain and concrete, small physical detail (clay, steam, the weight of the lid), light humour. Use few similes and comparisons; prefer concrete description. No sermon; the idea shows in what people do.

### sections

**Concept card**
```
Idea: Ask the thirsty
Definition: People judge a new thing fast, from the little they can see, and feel sure of it. So an opinion from someone who has no need for the thing says little about it. Ask the people who have the need what they did the last time they had it.
Mechanism: The mind builds a confident story from what is in front of it and does not notice what is missing. People also feel they understand how things work better than they do, and under uncertainty they lean away from the new. Makers overvalue what they have made and users overvalue what they already have, so the two sides misjudge each other. Watching what people with the need actually do, and asking about their past behaviour rather than their opinion of your idea, gets past this.
Status: The nine-to-one figure is one article's way of summarising studies of new-product adoption; it is not a rule that holds for any single product.
Status: This is a rule of thumb, not a law. Critics are not always wrong, and the people who need the thing are also the ones who can tell you what is wrong with it.
Misconception: That the critic who dismisses the idea is wiser, or that ignoring all critics is the answer. The aim is to ask the right people the right question.
Rules: No apps, technology or brands; a timeless invented hill village. The cooper is not a villain and the drover does not flatter. The potter changes whom she asks, and the lip of the cup, not the whole idea. The moral is lived, not preached. No real person or company.
```

**Key facts**
```
1. Harvard Business Review's summary of a 2006 article by John Gourville says consumers irrationally overvalue what they already own, executives overvalue their own innovations, and studies show a mismatch of about nine to one between what innovators think consumers want and what consumers want.
2. In studies from 2002, people felt they understood complex things with far greater precision and depth than they really did (the illusion of explanatory depth).
3. In 2012, researchers found that people who say they want creativity often reject creative ideas, and that when people felt uncertain this bias made it harder for them to recognise a creative idea.
4. Daniel Kahneman calls the habit of judging from the information in front of you, and ignoring what is missing, "what you see is all there is".
5. In a 1983 study by Teresa Amabile, people rated writers of negative book reviews as smarter than writers of positive ones.
```

**Sources**
```
1. Gourville, "Eager Sellers and Stony Buyers: Understanding the Psychology of New-Product Adoption", Harvard Business Review, June 2006, https://hbr.org/2006/06/eager-sellers-and-stony-buyers-understanding-the-psychology-of-new-product-adoption
2. Rozenblit and Keil, "The misunderstood limits of folk science: an illusion of explanatory depth", Cognitive Science, 2002, https://pubmed.ncbi.nlm.nih.gov/21442007/
3. Mueller, Melwani and Goncalo, "The bias against creativity: why people desire but reject creative ideas", Psychological Science, 2012, https://pubmed.ncbi.nlm.nih.gov/22127366/
4. Chaiklin, "Thinking, Fast and Slow" (review), Journal of Nervous and Mental Disease 200(9), 2012, https://doi.org/10.1097/nmd.0b013e318266bcd3
5. Amabile, "Brilliant but cruel: Perceptions of negative evaluators", Journal of Experimental Social Psychology 19, 1983, as summarised in Berg, "Brilliant and Benevolent", in Creativity at Work, Palgrave Macmillan, 2020, https://link.springer.com/10.1007/978-3-030-61311-2_1
```

**Go deeper**
```
*The Mom Test*, Rob Fitzpatrick
*Thinking, Fast and Slow*, Daniel Kahneman
*The Knowledge Illusion*, Steven Sloman and Philip Fernbach
```
(Kahneman is already a reviewed row in `go-deeper-books.json`, ISBN-13 9780374533557, key `thinking fast and slow|kahneman`: reuse it. Open Library candidates for T6 to confirm: Fitzpatrick 9781492180746; Sloman and Fernbach 9780399184369.)

### Source check, B

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | Gourville HBR June 2006: overvalue the old/the new, 9x mismatch | https://hbr.org/2006/06/eager-sellers-and-stony-buyers-understanding-the-psychology-of-new-product-adoption (page meta description and visible byline "From the Magazine (June 2006)") | "people irrationally overvalue the benefits of the goods they own over those they don't possess. Executives, meanwhile, overvalue their own innovations ... a mismatch of nine to one, or 9x, between what innovators think consumers want and what consumers truly desire." Article text itself is paywalled. | CONFIRMED, REWORDED. The plan's "about 3x and about 3x" split is not on the page and is dropped; only the 9x mismatch is kept, worded as the HBR summary words it. |
| 2 | Rozenblit and Keil, Cognitive Science 2002 | https://pubmed.ncbi.nlm.nih.gov/21442007/ | "People feel they understand complex phenomena with far greater precision, coherence, and depth than they really do; they are subject to an illusion-an illusion of explanatory depth." | CONFIRMED. |
| 3 | Mueller, Melwani, Goncalo, Psychological Science 2012 | https://pubmed.ncbi.nlm.nih.gov/22127366/ | "People often reject creative ideas, even when espousing creativity as a desired goal ... activated when people experience a motivation to reduce uncertainty ... interfered with participants' ability to recognize a creative idea." Two experiments. | CONFIRMED. |
| 4 | Kahneman, WYSIATI | https://doi.org/10.1097/nmd.0b013e318266bcd3 (Crossref: Chaiklin, review of "Thinking, Fast and Slow", J Nerv Ment Dis 200(9), 2012; DOI resolves, 302 to journals.lww.com); abstract via OpenAlex | The review says: "the acronym WYSIATI is introduced. It stands for What You See Is All There Is." | CONFIRMED at an academic review (fix 2026-12-18; Wikipedia dropped). |
| 5 | Amabile 1983 "Brilliant but cruel": negative reviewers rated more intelligent | https://link.springer.com/10.1007/978-3-030-61311-2_1 (orchestrator, 2026-12-18); journal: JESP 19, 146-156, DOI 10.1016/0022-1031(83)90034-3 | Berg (2020), academic chapter in a Palgrave book: "negative reviewers were rated as smarter than positive reviewers." Journal abstract itself not reachable (ScienceDirect 403). | CONFIRMED AT AN ACADEMIC SECONDARY SOURCE, REWORDED to "rated as smarter". Kept, so B has 5 confirmed facts (WYSIATI is sourced: Chaiklin review, DOI; not flagged). |
| - | Rogers 2.5% / 13.5% adopter shares | https://en.wikipedia.org/wiki/Diffusion_of_innovations | The page names the five categories but the percentages were not found in the extract; no institutional page found. | DROPPED. |
| - | Croatian GEM figures | - | shaky in research.md | NOT USED. |

---

## C. The Bridge and the Oracle (`the-bridge-and-the-oracle`, topic `ideas-thinking`, concept `moving-the-goalposts`, theme `thinking-and-argument`)

Privacy: the brief and every text below contain none of the real names, times, dates, screenshot details, platform or technology words, or product names (checked in the "Privacy check" below).

### add_story text fields

**title:** The Bridge and the Oracle

**premise:**
Two old friends in a river village disagree about whether their swaying bridge needs a new hand-rope or new stones; one asks the talking well at the crossroads, the other retreats a step at a time from his claim, and the friend who asked sees that his own question was leading, asks again plainly, grants the other's true point, and walks down to the river with him to look at the stones.

**plot:**
The old bridge at Marn Ford sways. Haldor, a retired ferryman who crossed the river for forty years and is proud of knowing it, says a new hand-rope is all it needs. Bennick, a younger miller who likes to ask questions, walks to the Well at the crossroads, which answers anyone at once, is sometimes wrong, and leans toward what the asker hopes. He asks it, and the Well says a rope cannot mend stones that are cracked under the water. Haldor does not give way: first he says it is only the east bank, then that planks can always be re-cut, then that the stones are in the quarry anyway; in the end he only raises his cup. Bennick, on his way home, remembers that he asked the Well to prove Haldor wrong. He goes back and asks plainly, what holds a bridge up, and how would you tell if stones were cracked. He grants Haldor his true point, that planks can be re-cut and often should be, and says out loud where his first answer came from and how he asked. The two wade down together and look at the stones. The friendship holds, and nobody wins. No dates or times are spoken; the fable never mentions machines, messages or anything outside a folk-tale village. About 1,700 words, one chapter.

**characters:**
- Haldor: retired ferryman of Marn Ford, who crossed the river for forty years; proud of knowing it; gives ground a step at a time and never says he was wrong.
- Bennick: the younger miller; asks questions; asks the Well a leading question first and notices it.
- The Well at the crossroads: an old stone well that speaks; answers anyone at once; sometimes wrong; leans toward what the asker hopes.

**setting:**
Marn Ford, an invented river village in a folk-tale world, with an old bridge, a mill, a crossroads and a talking well; no named year, no clock hours; timeless.

**style:**
Close third person on Bennick, folk-tale plain, dry warmth, concrete detail (stone, rope, water, flour). Use few similes and comparisons; prefer concrete description. Keep the world strictly a folk tale: no machines, messages, screens or modern devices, and never the words "chat", "AI", "oracle of the internet" or any product name. No dates, no clock times in dialogue.

### sections

**Concept card**
```
Idea: Moving the goalposts
Definition: In an argument people defend their pride and standing as much as the facts, and the one who is losing often falls back to a narrower, safer claim and calls it his point all along. Settling the fact does not settle the pride.
Mechanism: People tend to reach the conclusions they want, and to find reasonable-sounding reasons for them. When challenged, the speaker keeps a bold claim in the open and retreats to a modest one that is hard to attack (the motte-and-bailey move), then goes back to the bold one. A fast source that answers anyone at once settles facts but not pride, and it tends to agree with whoever asks it leadingly. What helps: grant the other person's true point first, ask the source plainly and neutrally, say openly where your answer came from, and go and look at the thing itself.
Status: Motivated reasoning is a well-studied finding; the argumentative theory of reasoning is a hypothesis and debated.
Status: The numeracy finding comes from one experiment on one polarising topic with US adults; do not read it as a law.
Status: In the debrief, modern AI may be mentioned in one sentence only (that assistants tend to agree with the stated view of the user); the story never mentions it.
Misconception: That winning an argument means being proved right, or that a fast, all-knowing source ends the argument. The truth is not a prize you win.
Rules: A folk-tale world only: an old well that speaks, no machines, messages, devices or product names, no dates or clock times in dialogue. No mockery of either friend; neither wins. Haldor's true point about the planks is granted. The friendship holds. No real person.
```

**Key facts**
```
1. People are more likely to reach the conclusions they want to reach, but only as far as they can build reasonable-looking justifications for them (Kunda, 1990).
2. One hypothesis holds that the function of reasoning is to devise and evaluate arguments meant to persuade, not to find the truth alone; this is debated (Mercier and Sperber, 2011).
3. In one experiment, people best at maths did better than others on data about a skin rash, but when the same data were presented as a gun-control study their answers split along political lines, and the split grew with numeracy (Kahan and colleagues, 2017).
4. The philosopher Nicholas Shackel named the motte-and-bailey move in 2005: keep a bold claim in the open and retreat to a modest, defensible one when challenged.
5. A 2023 study found that five AI assistants consistently gave answers that matched the user's stated view, and that people tended to prefer responses that matched their views.
```

**Sources**
```
1. Kunda, "The case for motivated reasoning", Psychological Bulletin, 1990, https://pubmed.ncbi.nlm.nih.gov/2270237/
2. Mercier and Sperber, "Why do humans reason? Arguments for an argumentative theory", Behavioral and Brain Sciences, 2011, https://pubmed.ncbi.nlm.nih.gov/21447233/
3. Kahan, Peters, Dawson and Slovic, "Motivated numeracy and enlightened self-government", Behavioural Public Policy, 2017, https://doi.org/10.1017/bpp.2016.2
4. Shackel, "The vacuity of postmodernist methodology", Metaphilosophy, 2005, https://doi.org/10.1111/j.1467-9973.2005.00370.x
5. Sharma and others, "Towards understanding sycophancy in language models", 2023, https://arxiv.org/abs/2310.13548
```

**Go deeper**
```
*The Scout Mindset*, Julia Galef
*The Enigma of Reason*, Hugo Mercier and Dan Sperber
*How We Know What Isn't So*, Thomas Gilovich
```
(Gilovich is already a reviewed row in `go-deeper-books.json`, ISBN-13 9780029117064, key `how we know what isn t so|gilovich`: reuse it. Open Library candidates for T6 to confirm: Mercier and Sperber 9780674237827 (Harvard UP, 2017); Galef not found by the author-name search on 2026-12-18, so T6 should look it up by title and ISBN.)

### Source check, C

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| 1 | Kunda, Psychological Bulletin 1990 | https://pubmed.ncbi.nlm.nih.gov/2270237/ | "people are more likely to arrive at conclusions that they want to arrive at, but their ability to do so is constrained by their ability to construct seemingly reasonable justifications for these conclusions." | CONFIRMED. |
| 2 | Mercier and Sperber, BBS 2011 | https://pubmed.ncbi.nlm.nih.gov/21447233/ | "Our hypothesis is that the function of reasoning is argumentative. It is to devise and evaluate arguments intended to persuade ... Skilled arguers, however, are not after the truth but after arguments supporting their views." | CONFIRMED. It is the authors' hypothesis; the card keeps "this is debated" as its own status line (not a quote of the abstract). |
| 3 | Kahan and others 2017, "Motivated numeracy" | https://doi.org/10.1017/bpp.2016.2 (abstract through Crossref API) | Behavioural Public Policy 1(1): 54-86, 2017. Skin-rash data: high numeracy did better. Gun-control framing: "responses became politically polarized - and even less accurate"; polarization "did not abate among subjects highest in numeracy; instead, it increased." | CONFIRMED. "More numerate people were more polarised on politically charged data" is exact for this one experiment; the card says so. |
| 4 | Shackel 2005 named the motte-and-bailey move | https://doi.org/10.1111/j.1467-9973.2005.00370.x (Crossref: Metaphilosophy 36(3), 295-320, 2005; DOI resolves, 302 to onlinelibrary.wiley.com); abstract via OpenAlex | Abstract: "I exhibit, name, and analyse five favourite rhetorical manoeuvres: Troll's Truisms, Motte and Bailey Doctrines, ...". The description of the move is not in the abstract. | NAMING CONFIRMED at the journal (fix 2026-12-18; Wikipedia dropped). The published book cites [4] for the naming only; the description is the general definition. |
| 5 | Sharma and others, sycophancy | https://arxiv.org/abs/2310.13548 (arXiv API) | "five state-of-the-art AI assistants consistently exhibit sycophancy across four varied free-form text-generation tasks ... when a response matches a user's views, it is more likely to be preferred." Posted 2023 (version 4 dated 2025). | CONFIRMED, REWORDED. The "accuracy fell up to 27%" and "Claude 1.3 conceded 98%" numbers from the research notes are NOT used. The story never mentions AI; one debrief sentence at most. |
| - | Moving the goalposts defined | https://en.wikipedia.org/wiki/Moving_the_goalposts | "to change the rule or criterion ('goal') of a process or competition while it is still in progress" | Used only as the plain meaning of the phrase in the card's name; no figure. |

### Privacy check (C)

The three text fields and the card contain none of: names, times or dates from the real argument; `WhatsApp`, `Linux`, `Windows`, `firmware`, `UEFI`, `PCIe`, `NSA`, `quantum`, `cryptography`, `chat group`; any AI product name. The word "AI" appears only in the Key fact 5 line, the Sources line and the Status line of the card (back matter and brief, not the story); the style line tells the writer to keep it out of the story. Note for T3: K12's grep contains `chat` and `ai ` and will also hit the instruction text in the style field if the writer echoes it: the writer is told not to use those words, so the story part should be clean.

---

## Open items for the planner

1. Resolved: B has 5 confirmed facts; the Kahneman WYSIATI fact, once Wikipedia-only, is sourced with the Chaiklin review (DOI, 2026-12-18) and is not flagged.
2. C fact 4 (Shackel) was Wikipedia-only for the naming; resolved 2026-12-18 (naming confirmed at the journal abstract).
3. All five A sources are PubMed record pages; the human-readable PubMed pages show a bot check to scripts, but the records were read through the NCBI API.
4. Go deeper ISBNs: none added here; T6.


---

<!-- Novellas D-F merged from cards-novellas.md by the orchestrator, 2026-12-18 -->

# REQ-0038 cards: the three novellas (D, E, F)

Result of T2 for novellas only. The orchestrator merges this into `cards.md`. Written 2026-12-18.

How the check was done: no WebFetch/WebSearch tool was available to this worker, so every source was opened with `curl`/Python from the shell: PubMed E-utilities, Crossref and OpenAlex records, publisher or repository pages that answered, `nato.int`, the European Parliament fact sheets, the European Commission forecast page, the Croatian Ministry of Defence page, the WHO Europe page. `science.org`, `consilium.europa.eu`, `unhcr.org`, `iea.org`, `imf.org` and `eur-lex` refused or returned no text; no search engine answered. Where a source could not be opened, the figure is dropped, not guessed.

Summary

| Book | Kept | Dropped | Verdict |
|---|---|---|---|
| D The Bottom of the Curve | 6 of 6 (figures trimmed) | Gemini's 47.2/48.2 ages, "600+ replications", the 2.5% to 6.6% despair figures, ape age 31.9 | at least 4: yes |
| E Load-Bearing | 6 of 6 (Darley-Latane percentages dropped) | 85%/31%, whistleblower percentages, "a 2026 study", 1:3 punishment ratio | at least 4: yes |
| F The Quiet Side of the River | 8 | all Germany, Bloomberg, Ukraine, Russia and Serbia trade or oil figures; OPLAN figures; every real-force or casualty figure | at least 4: yes |

Important finding for F: report 06 is about Germany's economy and a NATO-Russia war, not about Croatia or Serbia. Its Croatia and Serbia content is only the first four chat answers (NATO status, Article 5, borders, "economic isolation"). So F's facts come from institutional pages on NATO status, borders, conscription, prices and war's effect on households. They are general; the story's events are invented.

---------------------------------------------------------------

## BOOK D. The Bottom of the Curve

### D. add_story fields

- `title`: The Bottom of the Curve
- `format`: novella; `byline`: Mara Kestrel; `genre`: literary fiction; `noLocalFallback`: true; no `line`.
- `premise`:

```
Dagny Holm is 48, a hospital pharmacist with a good life and a flat feeling she cannot explain, and she has quietly started to sell her house. Her daughter Elin is 22, back home after university, doing gig work and being told she has her whole life ahead. Each of them is told the other has it easy. Over one autumn in a small invented town, both reach the bottom of their own curve, and learn that a low is a pass, not a place.
```

- `plot`:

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

- `characters`:

```
Dagny Holm, 48, hospital pharmacist at Orrenby General (an invented hospital in the invented town of Orrenby). Careful, funny in private, good at her job, ashamed of feeling flat when nothing is wrong. Tempted to sell the house and quit.
Elin Holm, 22, her daughter, a literature graduate living at home, doing gig work, anxious, told by everyone that she has her whole life ahead of her. Sharp, observant, avoids her phone.
Margit Holm, 74, Dagny's mother (Dagny's late father's name is Anders). Cheerfully content in a way that irritates both of them; she is also a widow with sore knees, and she had her own bad stretch at about 49.
Tobias Wren, 52, Dagny's colleague, calm, planning a loft conversion. Minor.
Pia Okonkwo, 23, Elin's friend, works in a bakery, hates her group chat. Minor.
An estate agent, Ruth Valen, brisk and kind. Minor.
Names are invented; no real person, hospital or firm appears.
```

- `setting`:

```
Orrenby, an invented mid-sized town in a temperate northern country that is never named, in the present day. A hospital, a bakery, a ring road of delivery bikes, a terraced street where Dagny's house stands. September to the first snow.
```

- `style`:

```
Close third person, alternating between Dagny and Elin chapter by chapter, in the past tense. Warm, dry, concrete; humour from small facts, not jokes. Use few similes and comparisons; prefer concrete description. No therapy-speak in dialogue. Depression is shown with care: no method of self-harm, no melodrama, no one is the villain, and neither generation is blamed. Do not say or imply that smartphones caused anything. Figures from the Research section may appear only as approximate and only in the mouths of characters who half-remember them.
```

- `sections`: `Research` and `Rules`, text below.

### D. `Research` section (exact text)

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

### D. `Rules` section (exact text)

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

### D. Source check

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| D1 | U-shape in middle age across many countries (Blanchflower and Oswald 2008, Soc Sci Med 66(8):1733-49) | https://pubmed.ncbi.nlm.nih.gov/18316146/ | Abstract: about 500,000 Americans and West Europeans, minimum in middle age for both sexes; similar U in East European, Latin American and Asian nations; a U-shape in 72 developed and developing nations; apparent exceptions in developing nations | confirmed. Gemini's "47.2 and 48.2" and "600 replications, 145 countries" not at this source: dropped |
| D2 | Young overpredict, old underpredict (Schwandt JEBO 2016, 122:75-87) | https://ideas.repec.org/a/eee/jeborg/v122y2016icp75-87.html (DOI 10.1016/j.jebo.2015.11.011) | Abstract: German SOEP, 132,609 expectations matched to realisations; people expect increases in young adulthood and decreases in old age, incorrectly; errors from 9.8% at age 21 to -4.5% at age 68; supports theories that unmet expectations drive the U | confirmed, figures kept only as "about 10%" and "a few percent" |
| D3 | Socioemotional selectivity (Carstensen, Isaacowitz, Charles, Am Psychol 1999, 54(3):165-81) | https://pubmed.ncbi.nlm.nih.gov/10199217/ | Abstract: perceived time shapes social goals; open-ended time favours knowledge goals, limited time favours emotional goals; the effect is malleable in all ages | confirmed (theory) |
| D4 | Great apes U (Weiss et al., PNAS 2012, 109(49):19949-52) | https://pubmed.ncbi.nlm.nih.gov/23169637/ (DOI 10.1073/pnas.1212592109, online 19 Nov 2012) | Abstract: 508 great apes (two chimpanzee samples, one orangutan sample) rated by familiar raters; U-shape emerges with or without parametric methods; origins "may lie partly in the biology we share" | confirmed. The age 31.9 and "significant in one of three samples" not in the abstract: dropped |
| D5 | Hump replaced by decline with age; young worse (Blanchflower, Bryson, Xu, PLOS One 2025) | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0327858 | Abstract: US and UK repeat cross-sections, hump replaced by a monotonic decrease in ill-being by age; deterioration in young people's mental health; 44 countries (incl. US and UK), 2020-2025. Published 27 Aug 2025 | confirmed. Gemini's "2.5% to 6.6%" and "3.2% to 9.3%" do NOT match the paper (it reports 3.0% to 6.6% for men and 5.6% to 9.3% for women over its period): all percentages dropped. Smartphone link: the paper says "associated with", with a causal claim only cited from others: stays out as a cause |
| D6 | The U is not found everywhere (Steptoe, Deaton, Stone, Lancet 2015, 385(9968):640-8) | https://pubmed.ncbi.nlm.nih.gov/25468152/ | Abstract: Gallup World Poll, 160+ countries; U-shape in high-income English-speaking countries, lowest at ages 45-54; not universal: former Soviet Union and eastern Europe decline with age, Latin America declines, sub-Saharan Africa little change | confirmed |

Drops in D (not found at source or not needed): "replicated 600 times, 145 countries"; "nadir 47.2 / 48.2"; "fit 70-year-olds = 20-year-olds"; "temporary contract one quarter point"; "1,597 Germans"; "deaths of despair" as a causal line; the 66-77% critique figures; ape age 31.9. D keeps 6 facts.

---------------------------------------------------------------

## BOOK E. Load-Bearing

### E. add_story fields

- `title`: Load-Bearing
- `format`: novella; `byline`: Mara Kestrel; `genre`: literary fiction; `noLocalFallback`: true; no `line`.
- `premise`:

```
Isak Dremmel, 41, is a careful, stubborn municipal building inspector in Corvell, an invented post-industrial river city. In early summer he finds corroded trusses in the school gym roof and a hollow line in the maintenance fund. His report is buried, he is moved to a desk, and his neighbours say he is playing hero. To close the gym before term he has to learn to ask instead of order, and to build the support one person at a time.
```

- `plot`:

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

- `characters`:

```
Isak Dremmel, 41, municipal building inspector in Corvell. Careful, stubborn, bad at asking for help, honest to the point of rudeness.
Leda Sorvik, mid-30s, teacher at Corvell Primary. Direct, practical, the first person to tell Isak how he sounds.
Mr Gaal (Tomas Gaal), 63, school caretaker. Has watched the leaks in the gym for years and kept a log nobody read.
Rhea Antal, 72, retired structural engineer. Proud, dry, refuses at first.
Wen Okoro, local reporter at the Corvell Courier. Careful and fair.
Bram Haskell, a parent who sneers at Isak first and is the last to cross over.
Corin Vass, Isak's oldest friend, works in the mayor's office, sides with it for reasons of his own.
Odile Ferrant, the invented mayor of the invented city of Corvell. Capable, tired, defends a decision she believes in; not a cartoon.
All names, the city, the school and every firm are invented.
```

- `setting`:

```
Corvell, an invented post-industrial river city in an unnamed country, present day. A primary school with a gym built about fifty years ago, a municipal office, allotments, a river with old brick mills. Early June to early September.
```

- `style`:

```
Close third person on Isak, past tense; a few short chapters from Leda's and Rhea's points of view. Dry, exact, concrete; the language of rust, steel and paperwork told plainly. Humour from small human facts. Use few similes and comparisons; prefer concrete description. No speeches about courage. The cost of doing right is shown in small, real things: a cancelled lunch, a silence at the allotments, a worse desk.
```

- `sections`: `Research` and `Rules`.

### E. `Research` section (exact text)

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

(Note for the merge: write "Thöni" and "Gächter", "Latané" with their accents in the final afterword if the pipeline handles them; the ASCII forms above are a safe fallback.)

### E. `Rules` section (exact text)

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

### E. Source check

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| E1 | Threat-to-self-esteem model of help (Nadler and Fisher 1986) | Crossref/OpenAlex record, DOI 10.1016/s0065-2601(08)60213-0 (Advances in Experimental Social Psychology, pp. 81-122). Secondary description: https://pmc.ncbi.nlm.nih.gov/articles/PMC3898885/ ("support can be a threat to self-esteem") | Chapter exists with that title, venue and pages; abstract not available; the PMC article cites it for "support can be a threat to self-esteem" | bibliography confirmed, model statement from a secondary source: kept in a narrow wording. Gemini's "1982" is wrong; the chapter is 1986 |
| E2 | Do-gooder derogation (Minson and Monin) | https://doi.org/10.1177/1948550611415695 (OpenAlex record: SPPS vol 3, issue 2, pp. 200-207; online July 2011) | Abstract: two studies of meat eaters' reactions to vegetarians; 47% freely associated negative terms; effect tied to expecting moral judgement | confirmed. Print year 2012, online 2011 |
| E3 | Antisocial punishment (Herrmann, Thoeni, Gaechter, Science 2008) | https://pubmed.ncbi.nlm.nih.gov/18323447/ | Abstract: public goods experiments in 16 comparable participant pools; huge cross-societal variation; some punished high contributors as much as low; weak civic norms and rule of law predict it | confirmed |
| E4 | Bystander effect (Darley and Latane 1968) | https://pubmed.ncbi.nlm.nih.gov/5645600/ (OpenAlex abstract) | Participants believed they alone, or with 1 or 4 others, heard a seizure; presence of others reduced felt personal responsibility and slowed reporting (p < .01) | confirmed in the abstract. The 85% and 31% figures are NOT in the abstract and the paper text was not reachable: dropped |
| E5 | Tipping point about 25% (Centola et al., Science 2018, 360:1116-9) | Open-access accepted manuscript https://openaccess.city.ac.uk/id/eprint/20031/1/CM_CRO_Version.pdf; PubMed https://pubmed.ncbi.nlm.nih.gov/29880688/ | Manuscript: online naming game, 10 groups with committed minorities of 15% to 35%; "when the size of the committed minority reached approximately 25% of the population, a tipping point was triggered"; below 25% only about 6% of others adopted it on average; model limit about 24.3%; the authors also say the needed size varies with setting | confirmed in the accepted manuscript (the journal page science.org is blocked). Gemini's "a 2026 study partly confirms" not checked: dropped |
| E6 | Five rules (Nowak, Science 2006, 314:1560-3) | https://pubmed.ncbi.nlm.nih.gov/17158317/ | Abstract: kin selection, direct reciprocity, indirect reciprocity, network reciprocity, group selection | confirmed |

Drops in E: Darley-Latane 85%/31%; whistleblower retaliation percentages (a law firm's survey, not checked); Laibson, Sharot and other bias figures; "cost ratio around 1:3" in altruistic punishment; "a 2026 study". E keeps 6 facts.

---------------------------------------------------------------

## BOOK F. The Quiet Side of the River

Working title kept (user decision). Shelf (user change, 2026-12-18): "Dystopian futures" (`dystopian-futures`, child of fiction), set in the taleidea kit on TAL-0070 by the orchestrator. Also by that change: F is framed as an imagined NEAR FUTURE, not an alternate past; the scenario stays vague and is never a forecast; all other rules stay.

### F. Refined premise (3 lines)

An imagined near future, stated plainly on the first page: over one autumn and winter a confrontation between NATO and Serbia changes ordinary life in a river border region. Mira, a pharmacist in the invented Croatian town of Tihovac, and her sister's family in the twin town of Mirovo on the Serbian bank, live through call-up letters, rising prices, a bridge closed to vehicles, a medicine that cannot cross, and a ferryman who keeps carrying letters. The book ends on a reopened crossing, not a victory, and takes no side.

### F. add_story fields

- `title`: The Quiet Side of the River
- `format`: novella; `byline`: Mara Kestrel; `genre`: literary fiction; `noLocalFallback`: true; no `line`. (Category `dystopian-futures` plus `literary`, set by the orchestrator in the kit override.)
- `premise`:

```
An imagined near future, in which a confrontation between NATO and Serbia changes everyday life in a border region. Mira Lovric, a pharmacist in the invented Croatian river town of Tihovac, and her sister's family in the twin town of Mirovo on the Serbian bank, live through one autumn and winter of call-up letters, rising prices, a bridge closed to cars, a heart medicine that cannot cross, and a ferryman who keeps carrying letters. The book is about bread, schools, shifts, a wedding moved, and an old mother on the other bank. It is not about leaders, battles or who is right.
```

- `plot`:

```
Length: 12 chapters of about 2,200 words each, about 26,000 words in total. One season, from the first rumour at the market in late September to an uneasy quiet in late February.

Chapter 1 opens with a single plain line on its own, before anything else, saying that this story is set in an imagined near future and is not a forecast. Exact wording: "This story is set in an imagined near future. It is not a forecast." Then the story begins. No year is given anywhere; the time is "a few years from now" at most, by implication.

Arc: the first rumour; the bridge closes to vehicles; the families improvise; small loyalties are tested; the book ends on a reopened crossing, not a victory. The war itself stays at the edge of daily life: sirens heard far off, a closed bridge, call-ups, power cuts, queues. No battle is shown or described. Events of the confrontation are vague, invented, and never presented as a forecast; characters call it "the standoff" or "all this".

Chapter outline:
1. The imagined-near-future line. A late-September market in Tihovac. A rumour from a stall; a pharmacist's customer buying three months of tablets "just in case". Mira's husband Davor, 45, a reservist, laughs it off.
2. The first letter: Davor's call-up arrives. Luka, 17, wants to go too and is told to wait. The price of bread and heating oil goes up twice in a fortnight; the poorest customers feel it first.
3. Across the river in Mirovo, Stevan Ilic, 46, a baker, counts flour. Danica, his wife and Mira's sister, writes to Mira that their mother Ana, 79, who lives with them, is out of her heart tablets. Their daughter Jelena, 19, studies in a faraway city and cannot get home.
4. The bridge is closed to vehicles overnight, then to everyone but people with a written reason. A queue of both languages at the checkpoint; the officers on both sides are tired young men and women, drawn with the same care as everyone else.
5. Mira's pharmacy: a wholesaler's delivery does not arrive; she rations the insulin, has to refuse a neighbour and gives him the last of her own. A customer says what Mira "should" do about "the other bank". She does not answer.
6. The ferryman Brano Baric, 68, runs a flat-bottomed boat that was for fishermen. He is allowed to carry letters and small parcels, and nothing else. Mira writes a letter in which the tablets cannot be named. Davor, away, sends a short, cheerful, untrue message.
7. First sirens, far off. School becomes a half-day; Luka's teacher, Mrs Grgic, asks the students to write about the winter. Mira and Danica speak by phone for four minutes before the line drops.
8. Midpoint: Ana falls ill on the Serbian bank. The medicine Mira got must cross by a route that is not allowed. Brano says he will take it. A local fixer offers to take it for money; Mira refuses, then accepts a smaller favour. A loyalty is tested: a customer accuses Mira of helping "them".
9. The planned wedding of Stevan's niece is moved from Mirovo's hall to a kitchen, to a yard, then to the two banks at once, with guests on both sides of the water. The bridge is still shut.
10. Power cuts and a hard frost. The bakery in Mirovo runs on a generator; Stevan bakes for both banks' neighbours and is told by a regular not to sell to "those people". Mira's pharmacy stays open by candle and stove.
11. Davor comes home on leave, thinner, saying little. Luka tells his father he wants to go; Davor says no for the first time in his life without raising his voice. A quiet, cold night; the sirens stop and nobody says why.
12. Late February. The crossing reopens for people with a reason and a card; Mira walks over with a basket and no medicine, because Ana is now well. The families meet on the bridge for twenty minutes. Nothing is settled and nobody has won. The final image is the bridge in daylight and the ferry tied up for the first time in months.
```

- `characters`:

```
Mira Lovric, 43, pharmacist in the invented Croatian river town of Tihovac. Practical, dry, tired, kind in small exact ways.
Davor Lovric, 45, her husband, a municipal electrician and a reservist; called up in chapter 2. Cheerful, evasive, loves his family.
Luka Lovric, 17, their son, wants to enlist and is told to wait; angry and scared in equal parts.
Danica Ilic, 41, Mira's younger sister, a school secretary, married across the river and living in Mirovo, the invented twin town on the Serbian bank.
Stevan Ilic, 46, Danica's husband (Mira's brother-in-law), a baker. Proud of his bread, generous, stubborn.
Jelena Ilic, 19, their daughter, a student in a far-off city, who cannot get home.
Ana Lovric, 79, Mira's and Danica's mother, widow, lives with Danica and Stevan in Mirovo. Heart tablets.
Brano Baric, 68, a ferryman who carries letters and small parcels across the river.
Mrs Grgic, Luka's teacher. A neighbour, Zlata Pavlic, who says what she should not. Two checkpoint officers, one on each bank, unnamed or with first names only.
All towns, the river, characters and firms are invented. People on both banks are drawn with equal care; none is a caricature; no ethnic group is blamed.
```

- `setting`:

```
An imagined near future (no year named), in the real countries of Croatia and Serbia, used only as a setting. Tihovac (Croatian bank) and Mirovo (Serbian bank) are invented twin towns on an invented river, the Lijena, joined by one road bridge and one small ferry. A pharmacy, a bakery, a school, a ferry landing. One season, late September to late February. NATO is named only as an institution in the background and does nothing on the page; no army, leader, ministry or institution appears or acts. Kalnograd is the invented regional town (the nearest city in the story, reached by the Kalnograd road); no real Croatian or Serbian city is named (polish 2026-12-19). Further invented towns, polish round 2: Lastovar (flour supplier, replaces Sombor), Velmar (dearer flour, replaces Apatin), Kestrovo (a town where a woman split her prescriptions, replaces Dalj).
```

- `style`:

```
Close third person, mostly Mira, with short chapters from Stevan's and Luka's points of view; past tense. Plain, concrete, humane; the story lives in kitchens, queues, counters and small decisions. Use few similes and comparisons; prefer concrete description. Dialogue between people from both banks is gentle, funny at times, and never political speeches. No graphic violence at all: no battle, no wounds, no bodies. The war is sirens, closed roads, letters, shortages and cold.
```

- `sections`: `Research` and `Rules`.

### F. `Research` section (exact text)

```
RESEARCH (checked 2026-12-18 at institutional sources). The facts below describe the real world only as background to an invented, imagined near future. The story's events are invented and are never a forecast. Where the story departs from the facts, it does so on purpose, and the first line of chapter 1 says so.

1. NATO and Croatia. Croatia became a member of NATO on 1 April 2009, after signing an accession protocol in July 2008 (NATO, "NATO member countries"). Use as background: Tihovac is in a NATO member country.

2. NATO and Serbia. Serbia is not a NATO member and does not aspire to join; NATO states that it "fully respects Serbia's policy of military neutrality"; Serbia joined the Partnership for Peace programme in 2006 (NATO, "Relations with Serbia"). Use as background only: in this imagined near future, relations have gone wrong. Do not explain how.

3. Article 5. The North Atlantic Treaty says that an armed attack against one or more members in Europe or North America "shall be considered an attack against them all", and that each member will assist "by taking forthwith, individually and in concert with the other Parties, such action as it deems necessary, including the use of armed force". The wording is a duty to act as each member sees necessary, not an automatic declaration of war. Do not describe any Article 5 event in the story.

4. Call-ups. Croatia changed its law on 5 November 2025 (Narodne novine) to bring back compulsory basic military training; the Ministry of Defence plans to call up several thousand young men a year (the ministry page says up to 4,000). A conscript and a reservist are different: a reservist call-up is invented here. Use as background for the letters in the story and the mood around Luka's age group. Say nothing about numbers or about real units.

5. Border crossings. The Schengen Borders Code requires systematic checks of everyone crossing the EU's external borders, and lets member states reintroduce checks at internal borders temporarily; a 2024 reform allows states, in some situations, to limit the number of border crossing points or shorten their opening hours (European Parliament fact sheet, "Management of the external borders"). Croatia has been an EU member since 1 July 2013 and Serbia is a candidate country; Serbian citizens have had visa-free travel to the Schengen area since December 2009 (European Parliament, "The Western Balkans"). Use as background: a Croatia-Serbia crossing is an ordinary EU external border, so in a crisis it can narrow quickly. The story invents the local rules (written reasons, cards, hours); no real border post or officer is named.
   Status: the border line itself is a subject of dispute between the two states; the story never touches it. The river and towns are invented.

6. Displacement. The EU's Temporary Protection Directive was triggered for the first time by the Council in response to the Russian invasion of Ukraine on 24 February 2022, to give quick protection to people fleeing the war (European Parliament fact sheet, "Asylum policy"). Use at most as a general precedent for how a crisis moves people and rules; the story names no real displaced population and gives no numbers.

7. Prices. The European Commission's Autumn 2026 forecast (17 November 2026) says that, as in the 2022 inflationary episode, lower-income households are more exposed to high food prices and rising household energy bills, because those items take a larger share of their spending. Use as the general logic of the price scenes: the poorest feel it first. Give no real prices or percentages in the story part.

8. Cold, health and displacement. WHO Europe's winter risk assessment for Ukraine (December 2022) lists damaged infrastructure, displaced people, disrupted health systems and lack of access to essential services as factors that make a winter more dangerous. Use as general background for the pharmacy and heating scenes: the cold, the missing medicine and the old person who cannot be reached are linked. No real place is described.

NOT USED (could not be confirmed or are out of scope): any figure about real forces, armies, casualties or defence budgets; Bloomberg's world-GDP estimate; Serbia's trade with the EU or Russia; the status of any real company in Serbia's energy sector; OPLAN DEU figures; Germany's economy; Ukraine's economy. None of this appears in the story.

AFTERWORD (final text, to be placed at the END of the book, after the last chapter, under the heading "The research behind this story"; not part of the story, not read aloud in the audio edition):

The research behind this story

This book is fiction set in an imagined near future. It is not a forecast, and it does not describe any real event. Tihovac, Mirovo, the river and every person in this book are invented. The countries are named only as the setting; no real leader, army or organisation appears or acts.

A few real facts stand behind the everyday details. Croatia has been a NATO member since 1 April 2009; Serbia is not a member, and NATO says it respects Serbia's policy of military neutrality. The North Atlantic Treaty's Article 5 says an attack on one member is an attack on all and commits each member to take the action it deems necessary. Croatia changed its law in November 2025 to bring back basic military training for young men. Crossings between an EU country and a non-EU country are external borders, with systematic checks, and states can narrow them in a crisis. When war reaches people, it reaches them as prices, queues, cold, medicine and family on the wrong side of a border: the European Commission notes that lower-income households are hit hardest by food and energy prices, and WHO Europe has described how damaged infrastructure, displacement and disrupted health services make a winter more dangerous. Everything the characters live through here is invented to carry those facts, not to say what would happen.

Sources
- North Atlantic Treaty Organization. NATO member countries (the 2009 accession of Albania and Croatia). nato.int.
- North Atlantic Treaty Organization. Relations with Serbia. nato.int.
- North Atlantic Treaty (Washington, 1949), Article 5. nato.int.
- Ministry of Defence of the Republic of Croatia (MORH). Veliki vodic kroz Temeljno vojno osposobljavanje (TVO). morh.hr.
- European Parliament. Fact sheet: Management of the external borders. europarl.europa.eu.
- European Parliament. Fact sheet: The Western Balkans. europarl.europa.eu.
- European Parliament. Fact sheet: Asylum policy. europarl.europa.eu.
- European Commission. Autumn 2026 Economic Forecast shows continued growth amid higher inflation (17 November 2026). economy-finance.ec.europa.eu.
- WHO Regional Office for Europe. Risk assessment for winter in Ukraine, December 2022. who.int/europe.
```

### F. `Rules` section (exact text, strict)

```
RULES (strict; every one is checked after writing)
- Real countries (Croatia, Serbia) and NATO are named only as the setting and as institutions. They are background, not characters.
- No real public figure appears, speaks, is quoted, or is described doing anything. No head of state, head of government, defence minister, army chief, NATO secretary-general, ambassador or spokesperson, current or former, of any country.
- No invented holder of a real single office: no "the President", "the Prime Minister", "the Defence Minister", "the Chief of Staff", "the Secretary-General" as a character or speaker. Local figures are fine only if invented and of an invented town (for example a school head, a ferry owner, a checkpoint officer with a first name).
- No real private persons. No real town, firm, school or hospital: Tihovac, Mirovo and the river Lijena are invented. If a name turns out to match a real place on that river, change it.
- No real organisation is shown doing an invented wrong. NATO appears only as a word on a radio or a letter; no NATO soldier, plane or order appears on the page. No real army or ministry acts in the story.
- People on both banks are drawn with equal care. No side is a caricature; no ethnic or national group is blamed; no one is a villain because of where they were born. Tension comes from fear, tiredness, rumour and money.
- No graphic violence. War stays at the edge of daily life: sirens heard far off, a closed bridge, call-up letters, power cuts, shortages, queues, a cold school. No battle, no combat, no wounds or bodies, no atrocity.
- The scenario's events are vague and invented, never a forecast. Do not explain how the standoff began, who is to blame, or how it ends. Do not name or describe real battles, real casualty figures, real attacks or real military equipment.
- Do not touch the real dispute over the Croatia-Serbia border line. The river is invented.
- Do not mention or allude to the 1991-95 or 1999 wars by name, date or event. An older character may refer once or twice to "the last time" without saying what happened or who did what.
- The first line of chapter 1, before anything else, is a single plain line saying this is an imagined near future and not a forecast: "This story is set in an imagined near future. It is not a forecast." No year is named anywhere in the book.
- The book is self-contained with a closed ending: a reopened crossing, not a victory.
- Figures: none from the Research section appear in the story part. No real prices or percentages.
- Use few similes and comparisons; prefer concrete description.
```

### F. Source check

| # | Fact | URL | What the page says | Verdict |
|---|---|---|---|---|
| F1 | Croatia joined NATO on 1 April 2009 | https://www.nato.int/cps/en/natohq/topics_52044.htm | "In July 2008, they both signed Accession Protocols and became official members of the Alliance on 1 April 2009" (Albania and Croatia; Croatia in the MAP since 2002) | confirmed |
| F2 | Serbia: neutrality respected, no aspiration to join, PfP since 2006 | https://www.nato.int/cps/en/natohq/topics_50100.htm | "does not aspire to join the Alliance"; "NATO fully respects Serbia's policy of military neutrality"; joined PfP and EAPC in 2006 | confirmed. Gemini's "parliamentary resolution of 2007": found only on Wikipedia (https://en.wikipedia.org/wiki/Serbia%E2%80%93NATO_relations): needs a better source before anything is public; the year is NOT used |
| F3 | Article 5 text | https://www.nato.int/cps/en/natohq/official_texts_17120.htm | Armed attack against one or more "shall be considered an attack against them all"; each will assist "by taking forthwith, individually and in concert with the other Parties, such action as it deems necessary, including the use of armed force" | confirmed. Gemini's "automatic, legally obligated to assist" is stronger than the text: reworded to "such action as it deems necessary" |
| F4 | Croatia's basic military training (conscription) | https://www.morh.hr/veliki-vodic-kroz-temeljno-vojno-osposobljavanje-tvo/ | Ministry of Defence page: plans to call up up to 4,000 novaci a year in five generations; amendments to the Defence Act and the Service Act published in Narodne novine on 5 November 2025 | confirmed at the Ministry (in Croatian). Wikipedia says the same and adds details (Oct 24, 2025 vote; training of two months): those extras are Wikipedia-only, needs a better source before anything is public, and are not used |
| F5 | EU external borders: systematic checks; temporary internal checks; 2024 reform | https://www.europarl.europa.eu/factsheets/en/sheet/153/the-schengen-area | Fact sheet "Management of the external borders": Schengen Borders Code sets rules on external crossings and temporary reintroduction of internal checks; Regulation (EU) 2024/1717 lets states limit crossing points or opening hours in cases of instrumentalisation of migration; clarifies the framework for internal controls | confirmed |
| F6 | EU/Serbia/Croatia status; visa-free since Dec 2009 | https://www.europarl.europa.eu/factsheets/en/sheet/168/croatia (fact sheet "The Western Balkans") | Croatia joined the EU on 1 July 2013; Serbia has candidate status; visa-free travel to Schengen for Serbian citizens since December 2009 | confirmed |
| F7 | Temporary Protection Directive first triggered after 24 Feb 2022 | https://www.europarl.europa.eu/factsheets/en/sheet/151/asylum-policy | "It was triggered for the first time by the Council in response to the unprecedented Russian invasion of Ukraine on 24 February 2022"; in place until March 2027 | confirmed. UNHCR numbers: unhcr.org refused access, the data portal showed no plain figure: no refugee number is used |
| F8 | Lower-income households more exposed to food and energy prices | https://economy-finance.ec.europa.eu/economic-forecast-and-surveys/economic-forecasts/autumn-2026-economic-forecast-shows-continued-growth-amid-higher-inflation_en | Commission, 17 Nov 2026: "As in the previous inflationary episode of 2022, lower income households are more exposed to high food prices and rising household energy bills"; EU inflation 3.3% in 2026 | confirmed (qualitative statement used, no figure). It also names a Middle East conflict as the energy driver; not used |
| F9 | War, displacement and damaged infrastructure make winter more dangerous | https://www.who.int/europe/publications/m/item/risk-assessment-for-winter-in-ukraine-december-2022 | WHO Europe, 28 Dec 2022: war, displaced people, damaged infrastructure, disrupted health systems and lack of access to essential services make the winter "particularly challenging", with a risk of excess cold-related illness and death | confirmed (general factor list used; no Ukrainian figures) |
| F10 | Croatia-Serbia border mostly along the Danube; 9 crossings | https://en.wikipedia.org/wiki/Croatia%E2%80%93Serbia_border | Wikipedia only | Wikipedia only: needs a better source before anything is public. Not used as a fact; the river is invented; the border dispute is a no-go area |

Dropped from report 06 (not confirmed, off-topic for the border region, or about real forces/economies): the Bloomberg Economics estimate of USD 1.5 trillion (a news account of a model, only via two secondary sites); Serbia's trade shares (58-60% with the EU, under 3% with Russia) and NIS ownership and sanctions (not confirmed at an institutional source); Germany's debt brake, defence share, unemployment and car-industry figures; the 1930s Mefo bill figures; OPLAN DEU troop and vehicle figures (the only official page reached, oplan.de, gave no figure and its operator was not identified); Germany's conscription numbers; the Ukraine and Russia economic data; any statement about who would benefit from a war. F keeps 8 frozen facts (source rows F1-F9, where F5 and F6 merge into fact 5; the Wikipedia-only row F10 is not used; F2's 2007 year and F4's Wikipedia extras are dropped).

### F. N8 grep list (real leaders and offices)

Run case-insensitive, on the text of each chapter (and the afterword, which may name only sources, never a person). Hits in the story part fail N8. Diacritic variants are listed because the text may be written with or without them.

Pattern A, distinctive surnames or full names (any hit fails):

```
vu[cč]i[cć]|da[cč]i[cć]|brnabi[cć]|macut|vulin|ga[sš]i[cć]|vu[cč]evi[cć]|[dđ]in[dđ]i[cć]|dzindzic|djindjic|ko[sš]tunica|milo[sš]evi[cć]|plenkovi[cć]|anu[sš]i[cć]|grabar|kitarovi[cć]|josipovi[cć]|tu[dđ]man|tudjman|sanader|ra[cč]an|kosor|rutte|stoltenberg|rasmussen|scheffer|solana|grynkewich|cavoli|trump|biden|obama|hegseth|rubio|putin|medvedev|lavrov|shoigu|belousov|gerasimov|peskov|zelensk|lukashenko|von der leyen|kallas|metsola|borrell|merz|scholz|merkel|macron|starmer|meloni|orb[aá]n|kurti|osmani|tha[cç]i|dodik|mickoski|zaev
```

Pattern B, full names where the surname is common (a hit fails; the bare common surname is allowed in an invented character):

```
(boris) +tadi[cć]|(tomislav) +nikoli[cć]|(zoran) +milanovi[cć]|(stjepan) +mesi[cć]|(mirko) +cvetkovi[cć]|(nebojsa|nebojša) +stefanovi[cć]|(ivo) +josipovi[cć]|(george|george w\.?) +bush|(bill|hillary) +clinton|(lloyd) +austin|(jd|j\.d\.) +vance|(javier) +solana|(george) +robertson|(christopher) +cavoli|(joe|joseph) +biden|(donald) +trump|(vladimir) +putin|(mark) +rutte
```

Pattern C, office words (review each hit by hand; a hit is allowed only for an invented local role of an invented town, such as "the mayor of Tihovac" or "the school head"):

```
president of|prime minister|head of state|chancellor|defen[cs]e minister|minister of defen[cs]e|foreign minister|chief of (the )?(general )?staff|supreme commander|secretary[- ]general|\bSACEUR\b|spokesperson for (the )?(ministry|alliance|government)|ambassador
```

Also check mechanically (not a name grep): the first non-empty line of chapter 1 contains "imagined near future" and "not a forecast"; no "battle", "killed", "dead", "wounded", "bomb(ed|ing)?" in the story part (sirens and closed roads are fine).

Note on the pattern lists: a few tokens are also ordinary words or names and may produce false hits (for example `kosor`, `scheffer`, `solana`); review each hit by hand. The leader list reflects office holders and recent officeholders known to this worker as of mid-2026; Serbia's and Croatia's governments may have changed since, so the list is a floor, not a ceiling; the "office words" pattern C and the manual three-chapter read in N8 cover the rest.

### F. Refinements to characters and arc from the research (what changed from the plan's draft)

- Names fixed: Mira Lovric (pharmacist, 43), Davor (husband, reservist), Luka (17, wants to enlist), sister Danica and brother-in-law Stevan Ilic (baker) in the twin town on the Serbian bank, Ana (79, mother, heart medicine, lives on the Serbian bank), Jelena (19, student away), ferryman Brano Baric (68). The plan's "teenage son who wants to enlist" is Luka; he is 17 so that "enlist" is a wish, not an act.
- The "elderly parent on the other bank" is the thread: a heart medicine that Mira, the pharmacist, has and cannot send. This gives the pharmacy, the bridge, the ferry and the neighbour's accusation a single spine, and it comes straight from the research's general fact set (cold, displacement, disrupted health services, prices that hit the poorest first; borders that narrow quickly).
- A call-up for Davor is invented and the Croatian basic military training law is only mood; no unit or number appears.
- The wedding moved (from the plan's list) becomes a scene with guests on both banks.
- The river and both towns are invented (`Lijena`, `Tihovac`, `Mirovo`) so that the real border dispute and real places are not touched.
- A rule was added to the plan's strict list: no name, date or event of the real earlier wars (an older character may say "the last time"), so that no real party is shown doing a wrong.

---------------------------------------------------------------

## Checks the orchestrator can reuse in N5-N8

- D: no echo flagged by the originality reviewer; read the outline for "parallel life", "library", "retreat", "trip abroad".
- E grep (N5), from the plan: `dima|nikitin|galaganova|fedotov|durak|dormitor` must return nothing; add `evacuat|collaps` and read each hit: the roof may be closed and a gym cleared by daylight, but no night evacuation.
- N6 for all three: every number in the text must be one of: D "about 10%" and "a few percent" (kept out of the story part unless a character half-remembers them); E "about a quarter" (invented, not cited); F none. A grep of `\d+ ?%` in the story part of D, E and F should return only approved items.
- Simile rate (N7): count "like a", "like an", "like the", "as if", "as though" in two sampled chapters; limit 1 per 400 words.
