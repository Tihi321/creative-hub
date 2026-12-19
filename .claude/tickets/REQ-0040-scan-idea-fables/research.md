# REQ-0040 research: the seven topics

Checked 2026-12-18 by the planner with WebFetch and WebSearch. Most primary pages (PubMed, PNAS, Nature, BMJ) refused automated fetches (cookie wall, 403 or login redirect). Abstracts were read through the Europe PMC REST API (`ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:"..."`) and Crossref (`api.crossref.org/works/<doi>`), press releases on EurekAlert and ScienceDaily, and News-Medical for the yoga trial. T2 re-checks every fact it freezes. These calls work and are the fastest route.

Legend for "Opened": **abstract** = the Europe PMC or PubMed abstract was read; **release** = only a press release or news write-up was read; **metadata** = Crossref title, authors and venue only; **not opened** = not reached.

Scan inputs: `C:/Users/Infplane/Downloads/2026-11-30.md` (finding 1 Move to unlock, finding 5 yoga), `2026-12-07.md` (finding 1 Move then learn; "Also seen": the 13 researchers), `2026-12-14.md` (finding 1 Calm 10 migraine, finding 2 Burst counter; "Also seen": perfect sleep).

---

## 1. Move to unlock: exercise snacks and teen phone use (trio, fable 1)

**Primary study.** Li L, Peng B, Liu J, Tang D, Ma R. "Effectiveness of Exercise Snacks in Mitigating Adolescent Problematic Smartphone Use: a four-wave cluster randomized controlled trial". *Scandinavian Journal of Medicine & Science in Sports* 36(11), e70388, November 2026. DOI 10.1111/sms.70388. PubMed 42925061. Opened: **abstract** (Europe PMC).

- Design: cluster RCT, 12 classes, 386 adolescents, China, four measurement waves over 6 months.
- Intervention: four 2-minute bouts of vigorous activity a day during school breaks for 4 months. Control: usual routine (the scan calls it a wait-list).
- Primary outcomes: smartphone addiction severity (SAS-SV, self-report) and device-measured daily screen time.
- Result at month 4: pooled adjusted difference −6.55 SAS-SV points and −52.22 min/day of screen time (scan: 95% CI −37 to −67 min/day; the CI was in the scan, not in the abstract text I read).
- Fade: "some gains weakened" during a 2-month unguided follow-up.
- Authors' own limit: the psychological mechanisms and the clinical importance need further study.

**Support (context, not the idea).** WHO 2020 guidelines (Bull et al., *Br J Sports Med* 54(24):1451-1462, DOI 10.1136/bjsports-2020-102955, PMID 33239350, **abstract**): children and adolescents "an average of 60 min/day of moderate-to-vigorous intensity aerobic physical activity across the week"; "some physical activity is better than none".

**Evidence strength: moderate to strong.** One well-designed cluster RCT, sizeable effect, not replicated; no active control; one outcome self-reported; supervised in school; effect faded without guidance; one country.

**Scan said:** the same, plus the product idea. Claims to avoid: "cures phone addiction"; it was supervised in school and faded without guidance. Say "a 2026 trial in which 2-minute exercise breaks cut screen time".

**Claims to avoid in the fable:** "cures" or "treats phone addiction"; that the moves alone did it outside school; that the effect lasts; any figure other than about 52 minutes a day and the fade; "smartphones cause ..." as fact.

---

## 2. Move, then learn (trio, fable 2)

**Primary study A.** Lotlikar MS, Ayotte B, Choi A, Seo F, Robertson EM, Dal Maso F, Roig M. "Protecting episodic memory after sleep loss: Similar benefits of exercise and naps via distinct neural contributions". *PNAS* 123(32), e2528246123, 2026. DOI 10.1073/pnas.2528246123. PubMed 42566467. Opened: **abstract** (Europe PMC) and **release** (ScienceDaily, 5 Dec 2026, McGill).

- After 30 h awake, three conditions: 20 min of moderate-to-vigorous cycling, a 90-min nap, or nothing; then images to learn; recall tested 3 days later (release).
- Both exercise and nap preserved memory, "about 22% higher performance than control" (abstract).
- n = 54 healthy young adults (release only; the abstract gives no n). Randomisation is stated in neither.
- EEG: after the nap, fatigue and sleep-pressure markers predicted memory; after exercise, only memory markers did.
- Release: exercise did not make people feel more tired; "physical activity is not a substitute for adequate sleep" (the researchers' caution).

**Primary study B.** Cardenas AR, ..., Voss MW. "Exercise enhances hippocampal-cortical ripple interactions in the human brain". *Brain Communications* 8(2), fcag041, 2026. DOI 10.1093/braincomms/fcag041. PubMed 42022290. Opened: **abstract** and **release** (ScienceDaily, 3 Dec 2026, Iowa).

- 14 people with epilepsy (aged 17 to 50) with implanted electrodes; recordings at rest before and after one 20-minute bike ride.
- More hippocampal ripples and stronger hippocampus-cortex ripple coupling after exercise; higher heart rate during exercise went with a bigger later increase.
- Did not test memory: the authors "have yet to establish" whether more ripples mean better memory.

**Background.** Roig M, Nordbrandt S, Geertsen SS, Nielsen JB. "The effects of cardiovascular exercise on human memory: a review with meta-analysis". *Neurosci Biobehav Rev* 37(8):1645-1666, 2013. DOI 10.1016/j.neubiorev.2013.06.012. PubMed 23806438. Opened: **abstract**. Acute exercise: moderate effect on short-term memory (SMD 0.26, 95% CI 0.03-0.49) and moderate-to-large on long-term memory (SMD 0.52, 0.28-0.75); the abstract does not say before, during or after learning.

**Evidence strength: moderate.** Two small human studies pointing the same way plus an older meta-analysis. McGill: one lab, sleep-deprived young adults, randomisation not stated. Iowa: a brain signal, no memory test, patients with epilepsy.

**Scan said:** the same. Claims to avoid: "boosts memory by 22%" (that number is from people kept awake 30 h in a lab) and "replaces sleep".

**Claims to avoid in the fable:** exercise replaces sleep; 22% as a promise for anyone; an all-nighter as a good plan; that ripples were shown to improve memory.

---

## 3. Burst counter: short vigorous bursts and dementia risk (trio, fable 3)

**Primary study.** Hong C, Sakal C, Li X, Luo Y. "Device-measured vigorous intermittent lifestyle physical activity and its association with dementia risk among non-exercising adults". *British Journal of Sports Medicine*, online 8 Dec 2026. DOI 10.1136/bjsports-2026-111776. PubMed 43154839. Opened: **release** (EurekAlert, BMJ) and **metadata** (Europe PMC record has no abstract; bjsm.bmj.com returned 403).

- 103,684 UK Biobank adults (mean age 63, 57% women) who reported no structured exercise; one week of wrist-tracker data; about 7 years of follow-up; 280 dementia cases.
- VILPA = vigorous bouts of daily life (stairs, brisk walking, heavy shopping) of up to 1 or 2 minutes.
- About 2 min/day total: linked to 28% lower risk. 7-8 daily bouts: 26% lower. About 4.5 min/day (bouts up to 1 min): roughly half the risk.
- Exploratory imaging subset (5,594): more VILPA, larger total brain volume.
- Authors: "no conclusions can be drawn about cause and effect"; the long early phase of dementia may itself lower activity (reverse causation); one week of tracking may not reflect habits; VILPA "should not be interpreted as a replacement for structured exercise".

**Earlier work in the same line.** Stamatakis E, Ahmadi MN, Gill JMR, et al. "Association of wearable device-measured vigorous intermittent lifestyle physical activity with mortality". *Nature Medicine* 28(12):2521-2529, 2022. DOI 10.1038/s41591-022-02100-x. PubMed 36482104. Opened: **abstract**. 25,241 non-exercisers, 6.9 years, 852 deaths: about 3 bouts a day of 1-2 minutes linked to 38-40% lower all-cause and cancer mortality; observational.

**Evidence strength: moderate, observational.** Very large sample and device-measured, but a link only, few cases (280), wide uncertainty (the release gives both 26% and 28%), and healthier people may move more.

**Scan said:** the same; "do not say it lowers dementia risk. Say a 2026 study linked short daily bursts to lower dementia risk."

**Claims to avoid in the fable:** any causal word ("cuts", "lowers", "prevents", "protects against") for dementia; percentages stated as a personal promise; that bursts replace exercise. The fable's own idea is exactly this: a link is not a cause.

---

## 4. Calm 10: app-guided biofeedback for migraine

**Primary study.** Poole AC, Stubberud A, Simpson MR, Øie LR, Tronvik E, et al. (19 authors, NTNU and others). "App-based self-administered biofeedback for the prevention of episodic migraine: A randomized controlled trial". *Cephalalgia* 46(9), 2026 (online 9 Sep 2026). DOI 10.1177/03331024261480724. PubMed 42669793. Opened: **abstract** (Europe PMC) and **release** (EurekAlert, 3 Dec 2026).

- Open-label, multicentre (four Norwegian hospitals), waitlist-controlled RCT. 1,113 screened, 279 randomised (140 / 139); mean age 41, 92% women; intention to treat, statistician masked.
- Intervention: 10 minutes of daily training at home for 12 weeks with a phone app plus two wireless sensors (finger: skin temperature and heart rate variability; neck and shoulder muscle tension). No therapist.
- Baseline about 4.7 migraine days a month. Weeks 9-12: −0.9 days (95% CI −1.4 to −0.5) with biofeedback vs 0.0 with waitlist; difference 0.9 days (95% CI 0.3 to 1.5; P = 0.002).
- Release: 1.3 fewer headache days than controls; 44% vs 30% had at least 30% fewer migraine days; ≥90% adherence: 1.5 fewer migraine days than controls; less pain intensity and acute medication (no number given); migraine quality of life +5.3 points (abstract).
- Nine device-related adverse events, all mild.
- Cautions (release): participants knew their group, so expectation can explain part; no clear dose-response; long-term durability unknown; many found the daily routine hard; averages hide people who gained a lot and people who gained nothing.

**Background.** Nestoriuc Y, Martin A. "Efficacy of biofeedback for migraine: a meta-analysis". *Pain* 128(1-2):111-127, 2007. DOI 10.1016/j.pain.2006.09.007. PubMed 17084028. Opened: **abstract**. 55 studies; medium effect (d = 0.58, 95% CI 0.52-0.64), stable over an average 17-month follow-up; home training added to the effect.

**Evidence strength: strong for sensor-based biofeedback training; moderate at best for a phone-only relaxation routine** (not what was tested). The effect is modest: about one day a month on average.

**Scan said:** the same. Claims to avoid: "prevents or treats migraine" (an EU medical device claim); the trial used real sensors that a phone-only version does not copy; say "relaxation training based on methods used in migraine research" and tell people to see a doctor.

**Claims to avoid in the fable:** cure, treat, prevent, "no more migraines"; that a breathing app alone does what the trial did; stopping or changing medication; any product name (Cerebri, Nordic Brain Tech stay out of the story; the debrief may name the trial's sensors generically).

---

## 5. The 45-day yoga programme

**Primary study.** Chaturvedi S, Rao P, Rao R, Rohatgi S, Rachalwar V, Shejwal B, Vadiraja HS, Patwardhan B. "Common yoga protocol improves cognitive functions and neural connectivity: a randomized controlled fMRI study in healthy adults". *Scientific Reports* 16, article 36893, 2026 (online 9 Nov 2026). DOI 10.1038/s41598-026-76430-y. Opened: **metadata** (Crossref) and **release** (News-Medical 10 Nov 2026; HeadTopics). nature.com redirected to a login; Europe PMC has no record yet. **The abstract itself was not read.**

- Open-label RCT, one university in Pune, India, Oct 2023 to Jan 2025; sealed-envelope allocation. Healthy adults 18-55 without prior yoga.
- 139 randomised, 125 completed. Imaging subset: 25 per group selected, 43 analysed.
- Intervention: the Common Yoga Protocol (the Indian AYUSH ministry's public routine: loosening exercises, postures, breathing, yoga nidra, meditation) for 45 days, one instructor, sessions of about 50 minutes. Sessions per week not stated in the write-ups.
- Control: waitlist with general advice to stay active.
- Versus control: positive affect (PANAS) about 4 points higher, negative affect about 3.5 lower; self-reported sleep quality about 1.2 points better; forward digit span and the combined score better.
- No difference: backward digit span; a symbol-matching test.
- fMRI: connectivity changes in movement, attention and language networks. The authors: connectivity changes do not show the brain became "more efficient"; the yoga group had group contact the control lacked; open label, so expectation may have shaped questionnaires; the study did not look at decline or dementia; "preliminary evidence"; larger, longer multicentre trials needed. Two serious health events, judged unrelated.

**Evidence strength: moderate.** A genuine RCT, mid-size, but open-label, waitlist control, self-reported mood and sleep, single site and instructor, mixed cognitive results.

**Scan said:** the same (the scan's "Brain scans showed changes in connectivity. Two other memory and attention tests did not change"). Claims to avoid: "boosts memory"; say "in a 2026 trial, participants' mood and sleep improved".

**Claims to avoid in the fable:** "boosts memory", "rewires the brain", "makes the brain more efficient", anything about dementia; that the effect was all from the poses (group contact and expectation are not ruled out). The CYP is an Indian government routine: the story names no real ministry; the debrief may.

---

## 6. "Our obsession with perfect sleep may be what's keeping us awake" (orthosomnia)

**The news item.** ScienceDaily, 10 Dec 2026, from the University of Cambridge: about *A Cultural History of Sleep and Dreaming* (six volumes, Bloomsbury; co-editors Dr Brigitte Steger, Cambridge, and Dr Rafał Matuszewski, Leiden; 56 contributors; about 3,000 years). Opened: **release**. A history, not a study. Points: people have always regulated and worried about sleep; sleeplessness worn as a badge of honour; "the poor sleep better" is a myth; some old advice (relaxation, activity, food) still holds; Steger: "The thing that keeps us awake most is worry", and sleep trackers add "growing pressure to achieve ideal sleep". The release never says "orthosomnia".

**Primary sources for the idea.**

1. Baron KG, Abbott S, Jao N, Manalo N, Mullen R. "Orthosomnia: Are Some Patients Taking the Quantified Self Too Far?" *J Clin Sleep Med* 13(2):351-354, 2017. DOI 10.5664/jcsm.6472. PubMed 27855740, PMC5263088. Opened: **abstract**. Case-report article that coined the term: patients chasing perfect tracker data; they find tracker data more convincing than validated tests; the authors suggest bringing tracker data into CBT-I. A clinical description of a few cases, not a prevalence study.
2. Harvey AG. "A cognitive model of insomnia". *Behav Res Ther* 40(8):869-893, 2002. DOI 10.1016/s0005-7967(01)00061-4. PubMed 12186352. Opened: **abstract**. Model: worry about sleep and its daytime cost raises arousal and distress; attention to sleep threats makes people overestimate their deficits; "safety behaviours" (trying to control thoughts) feed it. A theory with preliminary support.
3. Landvatter J, Ryan JT, Depner CM, Baron K. "Real-World Use of Consumer Sleep Devices: A Rapid Review". *Chest* 169(4), 2026. DOI 10.1016/j.chest.2025.10.039. PubMed 41811282. Opened: **abstract**. 29 studies against polysomnography: moderate accuracy for total sleep time and time in bed, lower for wake after sleep onset and sleep efficiency; REM and deep sleep estimates "particularly unreliable".
4. Edinger JD, et al. "Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline". *J Clin Sleep Med* 17(2):255-262, 2021. DOI 10.5664/jcsm.8986. PubMed 33164742. Opened: **abstract**. Strong recommendation for multicomponent CBT-I; sleep hygiene alone is suggested against as a standalone treatment. Used only as "there is a recognised talking therapy; talk to a doctor".

**Evidence strength: weak to moderate for "orthosomnia" itself** (a named clinical pattern from case reports, plus a well-cited theory of worry and insomnia); **moderate** for "consumer trackers estimate deep and REM sleep poorly" (a review of 29 studies); the Cambridge piece is history and opinion. The scan itself filed it under "Also seen, not picked" as "a history book series, not a study, but a good tone note".

**Claims to avoid in the fable:** that trackers cause insomnia; that throwing the tracker away cures anything; how common orthosomnia is (no figure exists in these sources); any medication or melatonin advice (the 7 Dec scan notes an observational melatonin heart-failure signal; leave melatonin out entirely); "orthosomnia" as a diagnosis (it is a descriptive term). If poor sleep lasts, talk to a doctor.

---

## 7. What makes people happier, from 13 researchers

**The item.** Stenlund S, O'Connor KJ, Aknin LB. "Reflections on the Past, Present, and Future of Well-Being Science from Several of Its Pioneers". *Journal of Happiness Studies* 27(7), 2026 (online 25 Aug 2026). DOI 10.1007/s10902-026-01092-6. Opened: **metadata** (Crossref) and **release** (ScienceDaily, 30 Nov 2026, Simon Fraser University: "600 years of collective happiness research points to one surprisingly simple secret").

- Method: a Zoom discussion of 13 well-being researchers (about 600 years of combined experience). Not a poll and not a new study; the other 12 are not named in the release.
- Five common themes, not ranked: (1) personal relationships are among the most powerful sources of happiness, "one of the most reliable predictors" (Aknin); (2) more money does not necessarily make us happier once basic needs and security are met; (3) a sense of purpose matters; (4) everyday habits help (gratitude, savouring, listening, volunteering, community); (5) a happy life does not require constant happiness.
- The release also repeats the "10% circumstances, up to 40% volitional activities" model and calls the figures theoretical.

**Primary research behind the main points.**

1. Relationships. Diener E, Seligman MEP. "Very happy people". *Psychological Science* 13(1):81-84, 2002. DOI 10.1111/1467-9280.00415. PubMed 11894851. Opened: **abstract**. 222 students; the happiest 10% were highly social with strong relationships; good social relationships were "necessary" but not "sufficient"; the very happy still had bad moods. Correlational, students only.
2. Money and others. Dunn EW, Aknin LB, Norton MI. "Spending money on others promotes happiness". *Science* 319(5870):1687-1688, 2008. DOI 10.1126/science.1150952. PubMed 18356530. Opened: **abstract**. A survey, a windfall field study and an experiment: people randomly assigned to spend on others reported more happiness than those who spent on themselves. Small samples; the replication record is mixed (T2 to check before stating any size).
3. Money's ceiling, revised. Killingsworth MA, Kahneman D, Mellers B. "Income and emotional well-being: A conflict resolved". *PNAS* 120(10), e2208661120, 2023. DOI 10.1073/pnas.2208661120. PubMed 36857342. Opened: **abstract**. A plateau with income shows only for the least happy people; for most, happiness keeps rising with log income. So "money stops mattering above X" is too simple: **Status needed**.
4. Habits. Sin NL, Lyubomirsky S. "Enhancing well-being and alleviating depressive symptoms with positive psychology interventions: a practice-friendly meta-analysis". *J Clin Psychol* 65(5):467-487, 2009. DOI 10.1002/jclp.20593. PubMed 19301241. Opened: **abstract**. 51 interventions, 4,266 people: well-being r = .29. Later meta-analyses found smaller effects (T2 may add one; not checked here).
5. The 40% claim is weak. Brown NJL, Rohrer JM. "Easy as (Happiness) Pie? A Critical Evaluation of a Popular Model of the Determinants of Well-Being". *J Happiness Stud* 21(4):1285-1301, 2020 (online 2019). DOI 10.1007/s10902-019-00128-4. Opened: **metadata with abstract** (Crossref). The 50/10/40 split from Lyubomirsky, Sheldon and Schkade (2005) rests on weak evidence.

**Evidence strength: expert opinion (soft) for the 13-researcher piece itself**, as the scan said ("too soft" for an app). The individual points have moderate support: relationships (consistent correlational evidence), giving (experimental but small), money (debated), habits (small-to-moderate effects). The 40% figure: **do not use**.

**Claims to avoid in the fable:** the 40% / 10% / 50% "happiness pie"; "13 researchers agree" as proof; "money doesn't buy happiness" flat (Status: debated); constant happiness as the goal; naming any of the researchers inside the story.

---

## Not sourced or not opened (for T2)

- Li 2026: the 95% CI −37 to −67 min/day is from the scan; the Europe PMC abstract text I read did not show it. T2 confirms or drops the CI.
- McGill: n = 54 and "three groups" come from the release; randomisation is not stated anywhere I read.
- Hong 2026 (BJSM): abstract not reached (403 at bmj.com; no abstract at Europe PMC yet). All numbers are from the BMJ press release.
- Chaturvedi 2026 (yoga): abstract not reached (nature.com login redirect; no Europe PMC record). Numbers from News-Medical and HeadTopics. Sessions per week unknown. The AYUSH Common Yoga Protocol page was not opened.
- Poole 2026: medication reduction has no number in either source.
- Stenlund 2026: abstract not in Crossref; the 13 participants are not named in the release.
- Dunn 2008: replication status not checked.
