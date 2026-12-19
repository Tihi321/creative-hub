---
status: in-progress
request: REQ-0038
repos: [creative-hub, taleidea]
branch: none (content production; commits only on the user's word)
updated: 2026-12-18
---

# REQ-0038: six books from the Gemini research chats

Six new English books for the user's apps, each with single-voice audio: three idea fables for Taleidea, three novellas for Tale Library. Built from the user's Gemini chats. Source notes: `research.md` in this folder (chats 1-5) and the full chat texts in `gemini/` (`01-happiness-curve.md`, `02-near-death.md`, ... and `06-nato-serbia-croatia.md` for book F, which is still being saved).

Reading: the full one. Every book is written, published in Scriptorium, narrated, and passes `add-book --dry-run`. The upload to production (`--prod`) waits for the user (T8).

Every worker reads this whole plan first. Then the worker reads `C:/projects/Personal/creative-hub/CLAUDE.md` and `C:/projects/Personal/taleidea/docs/content-rules.md` (sections 1-4 and 9).

## 0. Ground rules (every task)

- **Theories are not facts.** No theory or figure appears as proven. Each key fact was checked at a primary or institutional source in T2, or it is dropped. A contested idea keeps a `Status:` line in its card (for example "contested", "average, not a rule"), and the story and the debrief keep its wording. Figures that `research.md` flags as shaky are not used unless T2 finds them at the source:
  - "600+ replications, 145 countries";
  - the whistleblower-retaliation percentages;
  - the Croatian GEM figures;
  - the NSA and Anthropic timeline;
  - "a 2026 study partly confirms" the 25% figure;
  - "Claude 1.3 conceded 98%".
- **Privacy (book C).** Book C comes from a real private argument between the user and a friend. Fictionalise it fully. Do not use:
  - real names, times or dates, or anything from the screenshot;
  - WhatsApp, Linux, Windows, firmware, UEFI, PCIe, NSA, quantum, cryptography or "chat group";
  - any AI product name.

  The argument is about a bridge, in a folk-tale world.
- **No real persons** (content rules section 2). All characters, towns, offices and firms are invented.
  - Book F names real countries and NATO only as the setting, with the content rules section 7 rules 4-6 applied by analogy: no real public figure appears or speaks, no real office that identifies one person, and no real organisation is shown doing an invented wrong.
  - The back matter may name researchers and books. The story part may not.
- **House style.** Every brief says: "Use few similes and comparisons; prefer concrete description." The user wants fewer similes. The check limit is at most 1 simile per 400 words in a sampled chapter.
- **Money.** The production costs $0.
  - Every book's `models` map lists only ACP rows (subscriptions behind the proxy), and `noLocalFallback: true` is set.
  - While the books are in Scriptorium, `budget.md` has `daily_cap_usd: 0`, so the router refuses every paid model (DeepSeek and the rest). T1 sets this and T7 restores it.
  - Audio is local Kokoro through VibeTTS.
- **Git.**
  - Nothing is committed or pushed in either repo without the user's word.
  - In taleidea, kit changes go on the branch `TAL-0070_req-0038-books` (the next number after TAL-0069) and stay uncommitted.
  - Creative-hub run logs stay untracked until the user says to commit.
  - Never force-push.
- **Node and yarn.** Run commands as `fnm exec --using default <cmd>`. If `fnm exec yarn` fails, put the fnm default alias directory on PATH (memory note "Yarn under fnm") and run `yarn.cmd` from there.
- **Temp files** go under `C:/projects/Personal/creative-hub/.claude/temp/REQ-0038/`. Audio work folders are `C:/ab/<slug>/drama/` (C:/ab is a junction into creative-hub `.claude/temp/audiobooks`).
- **Logs.**
  - One run log per book: `C:/projects/Personal/creative-hub/runs/<slug>.md`. It holds every id, decision, check result and path, plus what was verified and what was not. Copy the layout of `runs/the-clock-on-the-hill.md`.
  - Workers append to this ticket's `handoff.md` at the end of each task.

## 1. Scope

In scope:

1. Fact-check and freeze the six briefs: the concept cards for the fables, and the "Research" sections for the novellas.
2. Kit entries in taleidea for the fables:
   - concept cards;
   - `idea-topics.json` lines;
   - `go-deeper-books.json` rows with ISBN-13, reviewed.

   Plus the category decision for book F (section 4).
3. Six Scriptorium stories through `add_story`, written to `published`.
4. One Kokoro voice per book, rendered with VibeTTS. Each book gets mp3 tracks and an `.m3u` in `books/<slug>/out/audio/`.
5. `audio-library.md` regenerated, `add-book <slug> --dry-run` run for every book, and run logs written.

Out of scope:

- Translations (English only, content rules section 2).
- New cover art. Scriptorium makes `out/cover.png`, and `add-book` builds the template cover itself in the non-dry run. No cover is drawn by hand.
- Visual novels, video, music, and multi-voice dramas.
- Committing or pushing in creative-hub or taleidea. This waits for the user.
- `add-book --prod`, the production upload and publish (T8):
  - It needs `TALEIDEA_API_URL` and `TALEIDEA_TOKEN`, from a token made in /admin, Service tokens, with the scopes `packs:write` and `packs:publish`.
  - It also needs the kit branch to be committed (or at least present in the checkout that holds the packs folder).
  - The user runs it, or says yes to it.
- Code changes in any tool. If one turns out to be needed (for example a new app category needs code, section 4), it becomes a ticket in that repo, not part of this production.
- The 5 blocked dragon-soother ideas in Scriptorium. They stay blocked: do not touch their topic or targets.

## 2. The six books

Slugs were checked against `C:/Users/Infplane/Scriptorium/books/`, `ideas/` and `kit/idea-topics.json` on 2026-12-18, and none clashes. Scriptorium derives the slug from the title. If it returns a different slug, use the returned one everywhere and log it.

Common fable fields (books A, B and C):

- `format: "idea-fable"`
- `byline: "Taleidea Stories"`. This is the house byline of all live fables (the-clock-on-the-hill, orvane-again, the 10 batch fables), and the template cover band prints it. `kit/byline-map.json` maps only the agent "Culo". The reserved-pen-name check (`isReservedPenName`) applies only to community handles and submissions.
- `genre: "literary fiction"`
- `noLocalFallback: true`
- no `line` and no `lineRef`
- length 1,500-2,000 story words, 1 chapter
- `sections`: `Concept card`, `Key facts`, `Sources`, `Go deeper` (the four headings the engine needs). Add `Status` lines inside `Concept card` where needed.

The engine writes the back matter: "What just happened" (The idea, Where it showed up, How to use it tomorrow), `**Sources**`, a quiz of 3 questions with answers, Go deeper, and the disclaimer.

Common novella fields (books D, E and F):

- `format: "novella"`
- `byline: "Mara Kestrel"` (the settings default, set explicitly)
- `genre: "literary fiction"`, which maps to the `literary` category
- `noLocalFallback: true`
- no `line`
- format bounds 20,000-50,000 words and 10-25 chapters. Target 12 chapters of about 2,200 words, about 26,000 words; say so in `plot`.
- `sections`: `Research` (the frozen key facts and their rules) and `Rules` (the originality and safety rules below).
- No debrief, quiz or Go deeper. A Tale Library book has `concept: null`, and back matter is optional; see open question 3.

### A. "Five Years, Elsewhere": idea fable, Taleidea

- **Slug:** `five-years-elsewhere`. **Topic:** `ideas-science`. **Concept id:** `near-death-time` (theme `mind-and-brain`).
- **Core idea:** "The experience is true, the timeline is manufactured."
  - A near-death experience is a real experience, and the person who had it is not lying.
  - But a brain without blood flow cannot record five years. The felt length and much of the story are assembled when the brain restarts and remembers.
  - Its parts (a tunnel, floating above the body, deep calm) match what is known about a brain under stress. The images come from the person's own life.
  - **Status:** the mechanisms are hypotheses under study. Whether a dying brain's activity causes the experience is not settled. The fable claims nothing about an afterlife, either way.
- **Key facts to carry** (verify each in T2):
  1. Van Lommel et al., Lancet 2001: of 344 resuscitated cardiac-arrest patients, about 18% reported a near-death experience.
  2. Blanke et al., Nature 2002: electrical stimulation of the right angular gyrus (temporoparietal junction) in a patient with epilepsy produced out-of-body experiences.
  3. Whinnery's centrifuge studies of pilots who briefly lost consciousness under G-force: tunnel vision, then short "dreamlets" with floating, people from their lives and euphoria, within seconds.
  4. Ehrsson, Science 2007: a camera and synchronised touch moved people's felt location outside their body.
  5. Borjigin et al. (PNAS 2013 in rats; PNAS 2023 in a few dying patients) recorded a surge of gamma activity after the heart stopped.

  Keep the Status wording for fact 5: "observed; what it means is debated".
- **Characters:**
  - Dov Marren, about 50, a night nurse on a cardiac ward. Practical, loving, does not argue for sport.
  - Sanne Marren, his wife, revived after 14 minutes. She insists she lived five years in a lake town, kept a garden and learned the names of its birds.
  - Optional: Dr Aino Pell, the ward doctor. If this name echoes an earlier fable (Otho Pell), use another name.
- **Shape:** Dov counts the minutes on the chart. Sanne counts the seasons.
  - He does not argue her out of it. He learns to say "it happened to you" and "it could not have taken five years" in the same breath.
  - It ends with them planting the garden she remembers: the experience shapes a real life.
  - Rules:
    - no mockery of faith;
    - no heaven-or-not verdict;
    - no number for the "speed" of dream time;
    - no real hospital.
- **Sources for the debrief:** the primary papers for facts 1-5. If a paper is paywalled, use its abstract page.
- **Go deeper candidates:** T2 looks up the ISBN-13 with `go-deeper-isbn` and reviews it.
  - Oliver Sacks, *Hallucinations*;
  - Anil Seth, *Being You*;
  - Kevin Nelson, *The Spiritual Doorway in the Brain*.

### B. "The Potter's New Cup": idea fable, Taleidea

- **Slug:** `the-potters-new-cup`. **Topic:** `ideas-business`. **Concept id:** `ask-the-thirsty` (theme `judgment-and-decisions`).
- **Core idea:** "Ask the thirsty."
  - People judge a new thing quickly, from the little they can see (what you see is all there is).
  - Makers overvalue their new thing, and users overvalue what they already have.
  - So a verdict from someone who does not have the need carries little information. Watch what people with the need actually do, and ask about their past behaviour, not their opinion of the idea.
  - The fable does not say critics are always wrong. The thirsty also tell the potter what is wrong with the cup.
- **Key facts** (verify):
  1. Gourville, Harvard Business Review 2006 ("Eager Sellers and Stony Buyers"): users overweight the old by about 3x and developers overweight the new by about 3x, a mismatch of about 9x.
  2. Kahneman, *Thinking, Fast and Slow* (2011): WYSIATI.
  3. Rozenblit and Keil, Cognitive Science 2002: the illusion of explanatory depth.
  4. Amabile, JESP 1983 ("Brilliant but cruel"): negative reviewers were judged more intelligent than positive ones.
  5. Mueller, Melwani and Goncalo, Psychological Science 2012: a hidden bias against creative ideas under uncertainty.

  Optional: Rogers' adopter categories (2.5% innovators, 13.5% early adopters), only if T2 confirms them at a source. Drop the Croatian GEM figures.
- **Characters:**
  - Oda Brannick, a village potter who shapes a new lidded cup that keeps tea warm on the road.
  - Master Gellert, a respected cooper who drinks no tea and condemns the cup at market. He is not a villain.
  - A drover who has walked all day, who drinks from it.
  - Two or three villagers who repeat Gellert's verdict without holding the cup.
- **Shape:**
  - Market day: the cup is judged by the part people can see.
  - The drover drinks, then says what leaks.
  - Oda changes whom she asks ("When did you last go thirsty on the road? What did you carry?"), not the cup's whole idea.
  - Rules: no apps, technology or real brands; a timeless invented hill village; the moral is lived, not preached.
- **Go deeper candidates:**
  - Rob Fitzpatrick, *The Mom Test*;
  - Daniel Kahneman, *Thinking, Fast and Slow*. It is already in `go-deeper-books.json` and reviewed: reuse that row.
  - Steven Sloman and Philip Fernbach, *The Knowledge Illusion*.

### C. "The Bridge and the Oracle": idea fable, Taleidea

- **Slug:** `the-bridge-and-the-oracle`. **Topic:** `ideas-thinking`. **Concept id:** `moving-the-goalposts` (theme `thinking-and-argument`).
- **Core idea:** "The truth is not a prize you win."
  - In an argument, people defend their identity and status as much as the facts (motivated reasoning). The one who is losing often retreats to a narrower, safe claim and calls it his point all along (moving the goalposts, motte-and-bailey).
  - A fast, all-knowing oracle settles facts but not pride, and it tends to agree with whoever asks it leadingly.
  - What helps:
    - grant the other's valid point first;
    - ask the oracle neutrally;
    - say openly where your answer came from;
    - go and look at the thing itself.
- **Key facts** (verify):
  1. Kunda, Psychological Bulletin 1990, "The case for motivated reasoning".
  2. Mercier and Sperber, Behavioral and Brain Sciences 2011: reasoning evolved to argue.
  3. Kahan et al. ("Motivated numeracy", 2017): more numerate people were more polarised on politically charged data.
  4. Shackel 2005 named the motte-and-bailey move.
  5. Sharma et al. 2023 ("Towards understanding sycophancy in language models"): AI assistants tend to agree with the user's stated view.

  The debrief may mention modern AI in one sentence. The story never does.
- **Characters:**
  - Two old friends in a river village: Haldor, a retired ferryman who has crossed the river for forty years and is proud of knowing it; and Bennick, a younger miller who asks questions.
  - The Oracle: a talking well, or an old crow at the crossroads. It answers anyone at once, is sometimes wrong, and leans toward what the asker hopes.
- **Shape:** The old bridge sways.
  - Haldor says a new hand-rope is all it needs. Bennick asks the oracle, which says the rope cannot fix stones that are cracked under the water.
  - Haldor retreats step by step: "only on the east bank"; "planks can always be re-cut"; "the stones are in the quarry anyway". Finally he only raises his cup.
  - Bennick notices he asked the oracle "prove him wrong". He asks again plainly, grants Haldor's true point about the planks, and they wade down together to look at the stones.
  - The friendship holds, and nobody wins.
  - Privacy rule as in section 0. No dates or clock times in the dialogue.
- **Go deeper candidates:**
  - Julia Galef, *The Scout Mindset*;
  - Hugo Mercier and Dan Sperber, *The Enigma of Reason*;
  - Thomas Gilovich, *How We Know What Isn't So*. It is already in the file: reuse it.

### D. "The Bottom of the Curve": novella, Tale Library

- **Slug:** `the-bottom-of-the-curve`. **Category:** `literary` (from the genre). **Length:** 12 chapters, about 26,000 words.
- **Core idea:**
  - On average, life satisfaction in rich countries dips to a low around the late 40s and then climbs: the U-curve.
  - Recent data suggest that in the US, the UK and many other countries, the young now report the most despair, so the old midlife hump has flattened.
  - The curve is an average, not a fate: it is contested outside rich English-speaking countries and in same-person data.
  - What helps at the low: name it as normal and temporary, do not demolish a life to escape it, adjust expectations, and invest in close ties.
- **Key facts** for the `Research` section (verify; drop any that fail):
  1. Blanchflower and Oswald, Social Science & Medicine 2008: a U-shape with a low in midlife across many countries.
  2. Schwandt, JEBO 2016: the young overpredict their future satisfaction, and older people underpredict it (unmet aspirations).
  3. Carstensen, socioemotional selectivity theory: a shorter time horizon shifts people toward close ties and the present.
  4. Weiss et al., PNAS 2012: a U-shape in the rated well-being of about 500 captive great apes.
  5. Blanchflower, Bryson and Xu 2025: the midlife peak in despair has disappeared in the US and UK, because the young got worse.
  6. Steptoe, Deaton and Stone, Lancet 2015: the U is not found everywhere.
- **Rules (`Rules` section):**
  - Figures appear only from this list and only as approximate.
  - No one says "smartphones caused it" as fact.
  - Depression may appear, handled with care: no self-harm method and no melodrama.
  - Neither generation is the villain.
  - Avoid any echo of The Midnight Library, Eat Pray Love, or other famous midlife and coming-of-age plots (originality gate).
  - Invented town.
- **Characters:**
  - Dagny Holm, 48, a hospital pharmacist with a "good" life who feels flat for no reason. She is tempted to sell the house and quit.
  - Elin Holm, 22, her daughter, back home after university, doing gig work, anxious, and told she has her whole life ahead.
  - Margit, 74, Dagny's mother, who is cheerfully content. This irritates both of them.
  - A colleague and a friend of Elin's as minor characters.
- **Arc:**
  - Each is told the other has it easy.
  - Midpoint turn: Dagny signs papers to sell, and Elin finds them.
  - Climax: each sees the other's low.
  - Resolution: Dagny does not burn the road. Elin takes one small real step. Nothing is "fixed", but both lows are named.
- **Sources:** the papers above, for the brief only. There is no back matter in the book.

### E. "Load-Bearing": novella, Tale Library

- **Slug:** `load-bearing`. **Category:** `literary`. **Length:** 12 chapters, about 26,000 words.
- **Core idea:**
  - A lone righteous person pays a high cost and seldom changes anything.
  - People reject help that threatens their self-esteem, punish the very good as well as the free-riders, and discount distant dangers.
  - Cooperation does win when it is built: allies one by one, a reputation that protects them, a committed minority. In one experiment, about 25% was enough to flip a group norm.
  - The price of doing right is real. Do it with others, and in a way that respects people's dignity.
- **Key facts** (verify):
  1. Nadler and Fisher's threat-to-self-esteem model of help (1986).
  2. Minson and Monin, SPPS 2012: do-gooder derogation.
  3. Herrmann, Thöni and Gächter, Science 2008: antisocial punishment across societies.
  4. Darley and Latané, 1968: a bystander is less likely to help when others are present. Use the 85% / 31% figures only if confirmed at the source.
  5. Centola et al., Science 2018: tipping points in social convention at about 25%.
  6. Nowak, Science 2006: five rules for the evolution of cooperation.
- **Originality rule (must hold):** do not copy the film Durak (Bykov, 2014). Not allowed:
  - a collapsing dormitory or apartment block;
  - a night evacuation;
  - residents beating the hero;
  - a mayor's birthday party;
  - a plumber or student hero;
  - a lone hero against a crowd;
  - the names Dima, Nikitin, Galaganova or Fedotov;
  - any line from the film.

  Our story is a school gym roof, a summer deadline before the term starts, a hero who builds a network, a cost paid without martyrdom, and a partial, earned win.
- **Characters:**
  - Isak Dremmel, 41, a municipal building inspector in Corvell, an invented post-industrial river city. Careful and stubborn.
  - Leda Sorvik, a teacher.
  - Mr Gaal, the school caretaker, who has seen the leaks for years.
  - Rhea Antal, a retired structural engineer.
  - A local reporter.
  - Bram, a parent who first sneers at Isak.
  - Isak's oldest friend, who works in the mayor's office and sides with it.
  - An invented mayor of the invented city, who is not a cartoon.
- **Arc:**
  - Isak finds corroded trusses and a snow-load risk.
  - The roof repair line in the maintenance fund is hollow: the money was moved.
  - His report is buried, he is reassigned, and neighbours say he is "playing hero".
  - He learns to ask, not order. Allies join one at a time.
  - About a quarter of the school's parents commit to keeping their children home until an independent inspection, and the norm flips.
  - The roof is closed and repaired before term. Isak keeps his integrity, but not his old post.
- **Sources:** the papers above, for the brief only. There is no back matter.

### F. "The Quiet Side of the River": novella, Tale Library (working title)

- **Slug:** `the-quiet-side-of-the-river`. **Category:** see section 4 (user decision). **Length:** 12 chapters, about 26,000 words.
- **Source:** `gemini/06-nato-serbia-croatia.md`. It was not present when this plan was written: **research pending.** T2 reads it when it lands and fills the key facts below from it. Until then, F's brief is the general premise.
- **Premise:** an alternate timeline, clearly framed as invented. A confrontation between NATO and Serbia, with Croatia on the front edge, changes ordinary lives in a border region. The book is about normal lives: work, school, shortages, families split across a river, rumours, the price of bread, a wedding moved, an elderly parent on the other bank. It is not about geopolitics, leaders or battles.
- **Rules (`Rules` section, strict):**
  - Real countries and NATO are named only as the setting and as institutions.
  - No real public figure appears, speaks or is described doing anything.
  - No invented holder of a real single office.
  - No real private persons.
  - Invented towns and characters.
  - No side is a caricature: people on both banks are drawn with equal care, and no ethnic group is blamed.
  - No graphic violence. War stays at the edge of daily life (sirens, closed bridges, call-ups, power cuts).
  - No real place or person shown committing a wrong.
  - The scenario's events are vague and invented, never a forecast.
  - Chapter 1 opens with a single plain line saying this is an imagined alternate timeline. The brief asks the writer for it, and T4 checks it.
- **Characters (draft, refine after the research):**
  - Mira, a pharmacist in an invented Croatian river town.
  - Her brother-in-law Stevan, who runs a bakery in the twin town on the Serbian bank.
  - Their families.
  - A teenage son who wants to enlist.
  - A ferryman who keeps carrying letters.
- **Arc:** one season from the first rumour to an uneasy quiet. The bridge closes, the families improvise, small loyalties are tested, and the book ends on a reopened crossing, not a victory.
- **Series:** book 1 stands alone, with a closed ending. Later books could take other towns or other branches of the same timeline. Do not create a Scriptorium series now. If the user wants one later, `add_series` can be used then.
- **Sources:** from the Gemini file, verified as for D and E. Any figure about real forces, casualties or economics is dropped unless T2 confirms it.

## 3. Voices (single voice per book, Kokoro through VibeTTS, speed 1.0)

The rule is REQ-0037's seeded shuffle (mulberry32, the code of `.claude/temp/draw.mjs`):

- seed `20261218`;
- the pool is the 25-voice list of that script minus `af_sarah` and `bm_fable` (`bf_emma`, `af_heart` and `bm_george` are not in that list);
- the books are taken in the order A-F.

Result (computed 2026-12-18):

| Book | Slug | Voice |
|---|---|---|
| A | five-years-elsewhere | am_puck |
| B | the-potters-new-cup | bf_lily |
| C | the-bridge-and-the-oracle | am_echo |
| D | the-bottom-of-the-curve | am_fenrir |
| E | load-bearing | am_eric |
| F | the-quiet-side-of-the-river | am_michael |

The shuffled pool order was: am_puck bf_lily am_echo am_fenrir am_eric am_michael af_bella bm_daniel af_river am_adam ... If the user rejects a voice (open question 1), take the next unused voice in this order (af_bella, then bm_daniel ...).

## 4. Book F's shelf: user decision

The "Another life (what if)" shelf from the 2026-11 batch exists only as a brief label in Scriptorium (`runs/taleidea-library-2026-11.md`). The taleidea kit has no such category: `kit/categories.json` has none, `category-map.json` `overrides` is empty, and those novellas sit under `literary`. It is also about one person's road not taken, not a changed history.

- **Option 1: no new category.** F goes under `literary` like the "Another life" novellas. Nothing changes in the kit. Alternate history is invisible as a shelf.
- **Option 2 (recommended): a new Tale Library category `alternate-history`, named "What if: alternate history", a child of `fiction`.**
  - The change: add it to `kit/categories.json`, and put `"the-quiet-side-of-the-river": ["alternate-history", "literary"]` in `kit/category-map.json` `overrides`, on the TAL-0070 branch.
  - Why: the user calls this "a huge area" and may make a series, so a shelf will be needed. A category is kit data like `from-the-news`.
  - T2 must first check whether a new category needs anything beyond these two files (catalog text in `text/en.json`, a Browse shelf, `sync-kit`). If it needs app code, it becomes a separate taleidea ticket, and F ships under `literary` in the meantime.

T2 does option 1 unless the user has chosen option 2 before T2 starts.

**Change (user, 2026-12-18, after T2):** the shelf is "Dystopian futures" (id `dystopian-futures`, parent `fiction`), replacing `alternate-history`; the override is `"the-quiet-side-of-the-river": ["dystopian-futures", "literary"]`. Book F is framed as an imagined NEAR FUTURE, not an alternate past: chapter 1 opens with "This story is set in an imagined near future. It is not a forecast." The scenario stays vague and is never a forecast; all other F rules stay. Done in the kit on TAL-0070 (uncommitted) and in `cards.md` before F was added to Scriptorium.

## 5. Tasks

Parallelism:

- Claude through the proxy serves about 2 requests at once, so run at most 2 books in writing at the same time (Opus writer and architect, Sonnet humanizer).
- VibeTTS is a single engine: render one book at a time.
- Audio (T5) runs while the novellas write (T4), because it uses no Claude.

Order: T1 → T2 → T3 → (T4 ∥ T5 for the fables) → T5 for the novellas → T6 → T7 → T8.

### T1. Start the services and check their health

- **Inputs:** the user's approval (given: "Yes, start both"); `scripts/hub.ps1`.
- **Steps:**
  1. Record the before-state in `handoff.md`:
     - `pwsh -File C:/projects/Personal/creative-hub/scripts/hub.ps1 status`;
     - `C:/Users/Infplane/Scriptorium/config/factory.md`: `paused: false`, no `only:`;
     - `budget.md`: `daily_cap_usd: 20`, `monthly_cap_usd: 40`, `per_book_cap_usd: null`;
     - the count of open ideas: 5, all blocked soothers;
     - `jobs/queued` and `jobs/running`: empty.
  2. With Scriptorium still down, edit only these frontmatter lines: `factory.md` `paused: true`, and `budget.md` `daily_cap_usd: 0`.
  3. `hub.ps1 start acp-proxy`, then `hub.ps1 start scriptorium -Force`.
  4. Health checks:
     - `curl http://127.0.0.1:8787/v1/models` lists `claude/claude-opus-5`, `claude/claude-sonnet-5`, `antigravity/gemini-4-neon`, `antigravity/gemini-4-hydrogen` and `codex/gpt-6-luna`.
     - Scriptorium MCP `factory_status`: paused, no running jobs, spend today recorded.
     - `list_models` agrees with the proxy.
     - `blockedIdeas` lists the 5 soothers.
     - `config/formats.md` has `id: idea-fable` and `id: novella`.
  5. Check that VibeTTS is up (`hub.ps1 status`; VibeTTS MCP `list_voices` includes the six voices of section 3). If VibeTTS is down, start it with `hub.ps1 start vibetts` (it is local and free).
- **Output:** the `handoff.md` section "T1", with the before-state, the model list, and any substitution.
- **Contract:**
  - If a model in the maps of section 5 T3 is missing, replace it with another listed ACP cloud model of a different family than the writer, and log it.
  - Never Strata, Gufo or Llama for a chat role.
  - Never start Strata by hand.

### T2. Fact-check the briefs and add the kit entries

- **Inputs:** section 2, `research.md`, `gemini/*.md`, `kit/concepts/sunk-cost.md` (the card format), and content rules section 3.
- **Steps:**
  1. For each key fact of A-F, open the primary source or an institutional page (WebFetch) and confirm the claim, the year, the venue and any figure. Reword to what the source says, or drop the fact. A book keeps at least 4 facts; if it has fewer, report back.
  2. Freeze the result per book in `C:/projects/Personal/creative-hub/.claude/tickets/REQ-0038-gemini-research-books/cards.md`:
     - the exact text of each `sections` entry;
     - a "Source check" table: fact, URL, what the page says, verdict.
     - Mark Wikipedia-only facts "needs a better source before anything is public", as in the-clock-on-the-hill.
  3. For F: if `gemini/06-nato-serbia-croatia.md` exists, read it in full, write F's facts and refine the characters. If it does not exist, mark F "research pending" in `cards.md` and continue with A-E.
  4. In taleidea:
     - `git checkout -b TAL-0070_req-0038-books` from up-to-date master.
     - Add `kit/concepts/near-death-time.md`, `ask-the-thirsty.md` and `moving-the-goalposts.md`, in the sunk-cost format: front matter `id`, `theme`, `name`; `# Name`; a one-paragraph definition; `## Facts` with sources; `## Books`.
     - Add three lines to `kit/idea-topics.json`, with `"reviewed": true` and the topics of section 2.
  5. Category for F: section 4 (option 1 unless the user decided).
  6. Leave everything uncommitted. Show the result with `git diff --stat`.
- **Output:** `cards.md`, the uncommitted kit changes, and the "T2" section in `handoff.md`.
- **Contract:**
  - No `sync-scriptorium` is needed, because no line files change. Run it only if T2 touched `kit/prompts`.
  - The `go-deeper-books.json` rows are added in T6, after the fables exist, because `go-deeper-isbn` reads the Scriptorium idea-fables.

### T3. Write the three fables in Scriptorium

- **Inputs:** `cards.md`, the T1 health record, and the procedure in `.claude/tickets/HUB-45-idea-fable-pilots/plan.md` sections 2.2-2.4 (the call shape, the wait loop, the K1-K9 checks, the one-retry rule).
- **The models map** (each list in order):

```json
{
  "editor-in-chief": ["acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "architect": ["acp/claude/claude-opus-5", "acp/claude/claude-sonnet-5", "acp/codex/gpt-6-luna"],
  "writer": ["acp/claude/claude-opus-5", "acp/claude/claude-sonnet-5", "acp/codex/gpt-6-luna"],
  "humanizer": ["acp/claude/claude-sonnet-5", "acp/codex/gpt-6-luna"],
  "developmental-editor": ["acp/antigravity/gemini-4-neon", "acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "line-editor": ["acp/antigravity/gemini-4-neon", "acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "copy-editor": ["acp/antigravity/gemini-4-neon", "acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "beta-reader": ["acp/antigravity/gemini-4-neon", "acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "continuity-checker": ["acp/antigravity/gemini-4-neon", "acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "originality-checker": ["acp/antigravity/gemini-4-neon", "acp/claude/claude-sonnet-5", "acp/codex/gpt-6-luna"],
  "fact-checker": ["acp/antigravity/gemini-4-neon", "acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "publisher": ["acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "archivist": ["acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"],
  "researcher": ["acp/antigravity/gemini-4-hydrogen", "acp/codex/gpt-6-luna"]
}
```

- **Steps:**
  1. Create `runs/<slug>.md` for each fable, with the frozen card copied in verbatim.
  2. Call `add_story` for A, B and C. Use the common fable fields of section 2 plus `title`, `premise`, `plot`, `characters`, `setting`, `style` and `sections`, all from `cards.md`. The style includes the few-similes line. Record the returned slugs.
  3. `set_factory_paused {paused: false}`. Do not use `set_factory_only`: it takes one idea only, and the blocked soothers cannot start.
  4. Loop `wait_for_book {slug, timeout_seconds: 900}` per book. After each return, check `factory_status`:
     - spend today is still 0.00;
     - `blocked` and `limitedModels`.
  5. If a job is stuck for more than 30 minutes (a limited model, or no usable model), fix it with `set_book_model {book, role, model}`.
  6. A researcher job that waits on a client `web_search` task: do not answer it. It times out by itself (HUB-45). Log it.
- **Checks per fable:** K1-K9 of the HUB-45 plan section 2.4, plus these:
  - **K10 status:** the debrief keeps each `Status:` wording and states no theory as proven.
  - **K11 simile rate:** at most 1 per 400 words (count "like a/an/the", "as if", "as though" in the story part).
  - **K12 privacy (C only):** a case-insensitive grep of the story part for `linux|windows|nsa|quantum|firmware|uefi|pcie|whatsapp|chat|ai |gemini|claude|gpt` returns nothing.
  - Read the book log for a `fable back matter:` line.
  - The one-retry rule applies: `add_book_note`, then `reopen_book`.
- **Output:** 3 books `published`, and the run logs filled with ids, score, words, the K table and paths.
- **Contract:**
  - At most 2 books write at once. If all three are drafting at the same time, that is fine (jobs queue for Claude). Do not add the novellas until at least two fables are past drafting.

### T4. Write the three novellas in Scriptorium

- **Inputs:** `cards.md` (D, E, F), the same models map as T3 (all roles), and the common novella fields.
- **Steps:**
  1. `add_story` D and E as soon as two fables have left drafting.
  2. `add_story` F only when its research is frozen in `cards.md`. If it is still pending when D and E publish, stop and ask the director.
  3. Wait and fix stuck jobs as in T3, with `wait_for_book` loops of 900 s; a novella takes hours.
  4. After `published`, run the checks below.
  5. A book that is `rejected`:
     - Read the reviews, write an owner note naming the concrete problems (as in `runs/taleidea-library-2026-11.md` for Montreal and Summer), and `reopen_book {mode: "rewrite"}`. Allow up to 2 extra rounds.
     - If round-1 reviews fell back to a weaker model (`get_book.modelDeviations`), first try `reopen_book {mode: "review"}` once the primary model is back.
     - After that, stop and ask.
- **Checks per novella:**
  - **N1 published:** `get_book` `stage: published`. Record the score; below 7.0, ask the user before going on.
  - **N2 length:** words 20,000-50,000 (target about 26,000); chapters 10-25.
  - **N3 byline:** Mara Kestrel. Format `novella`.
  - **N4 $0:** `made.md` rows all `cost_usd: 0` and `acp/...`; spend today 0.00.
  - **N5 originality:**
    - E: grep for `dima|nikitin|galaganova|fedotov|durak|dormitor`, which must return nothing. Also read the outline for any plot point banned in section 2 E.
    - D: no echo flagged by the originality reviewer.
  - **N6 facts:** every figure in the text appears in `cards.md`; no theory is stated as proven.
  - **N7 simile rate:** at most 1 per 400 words in two sampled chapters.
  - **N8 F only:**
    - the opening line of chapter 1 frames the imagined near future and says it is not a forecast (changed 2026-12-18 from "alternate timeline");
    - a grep of the text for the names of real leaders, which must return nothing. T2 writes this list into `cards.md`.
    - Read 3 chapters for caricature and blame. Record a short verdict per chapter.
  - **N9 continuity:** read one middle chapter and the last chapter: names, ages and dates agree with the bible.
- **Output:** 3 books published; run logs with ids, rounds, scores, words, chapters, checks and paths.

### T5. Single-voice audio for each published book

- **Inputs:** section 3; the reference scripts `C:/ab/the-saltglass-heir/drama/build.mjs`, `mcp.mjs`, `sil0.4.wav` and `sil1.5.wav`; VibeTTS at port 7723.
- **Method:** no LLM attribution is needed for one voice.
  1. Create `C:/ab/<slug>/drama/` and copy the four files there.
  2. Write `attributed/ch-NN.json` for each chapter as `{"status":"single-voice","segments":[{"v":"NARR","text":<paragraph>}...]}`:
     - Make the paragraphs as `attribute.mjs` does: strip the front matter, apply `clean()`, split on lines, drop rules made of `-`, `*` and `_`.
     - Also strip leading `#` marks from headings.
     - The script that writes them goes in `.claude/temp/REQ-0038/narr-only.mjs`.
  3. **Fables:** narrate the title track ("<Title>, by Taleidea Stories.") and the story. Then narrate "What just happened" and its three debrief paragraphs, without `[n]` marks. End the narration before `**Sources**`, so no quiz, sources, Go deeper or disclaimer is read aloud. This is the scope of the-clock-on-the-hill and orvane-again.
  4. **Novellas:** every chapter in full.
  5. Write `config.mjs`:

     ```js
     {slug, title, byline, V: {NARR: '<voice>'}, key: {}, narrSpeed: 1.0}
     ```

  6. Run `node build.mjs plan`. Both UNATTRIBUTED and PROBLEMS must be empty.
  7. Run `node build.mjs render > render.log && node build.mjs join > join.log`. Run `eval "$(fnm env)"; fnm use default` first.
- **Order:** A, B, C as each fable is published (render while the novellas write), then D, E, F. One render at a time.
- **Transcript check** (as REQ-0037 P7): run `python .claude/temp/mismatch/tx.py <mp3> <start> 60` (faster-whisper small.en, CPU) on one track per book, at a mid-track offset. Compare with the chapter text and record the match.
- **Output:**
  - `books/<slug>/out/audio/<slug>-title.mp3`, `-chNN.mp3` and `<slug>.m3u`;
  - `result.json` with the minutes;
  - an "Audio" section in each run log: voice, tracks, minutes, wpm, the transcript check, "Not verified: nobody has listened".
- **Estimates:** a fable is about 12-16 min of audio and 10-20 min to render. A novella of 26k words is about 2.5-3 h of audio and 1-2 h to render.

### T6. Go deeper, dry runs, audio list, logs

- **Steps:**
  1. In taleidea (TAL-0070 branch):
     - `fnm exec --using default yarn.cmd story-kit go-deeper-isbn --dry-run`, then run it without `--dry-run`.
     - Check each new row's ISBN-13 against its Open Library edition link. Type an owner ISBN for a `not_found` book.
     - Set `"reviewed": true` only on the confirmed rows, and reuse the existing reviewed rows (Kahneman, Gilovich).
     - Every fable keeps at least 2 reviewed Go deeper books.
  2. In creative-hub: `node scripts/audio-library.mjs`. All six books are listed with audio, and the minutes match `result.json`.
  3. In taleidea: `fnm exec --using default yarn.cmd add-book <slug> --dry-run` for each of the six slugs. It must exit 0 with no `idea_topic_missing`, `not_on_audio_list`, `audio_list_older` or `go_deeper_skipped` for the reviewed rows.
     - If the dry run needs the local API, start `db:migrate:local` and `yarn dev` in the background, and stop only those processes afterwards.
     - Record each summary line in the run log.
  4. Run `story-kit validate` on each imported pack in `.claude/temp/packs/<slug>`.
- **Output:** `go-deeper-books.json` rows (uncommitted), `audio-library.md`, the dry-run summaries in the run logs.

### T7. Restore Scriptorium and hand off

**Change (director, 2026-12-18):** REQ-0040 and then REQ-0039 use Scriptorium next; the last of them restores it. T7 therefore does not pause or stop Scriptorium and does not restore `budget.md` or `factory.md`; it records the T1 before-state values in `handoff.md` instead. AC11 is replaced by that record.

- **Steps:**
  1. Once no book is in progress: `set_factory_paused {paused: true}`, then `hub.ps1 stop scriptorium`.
  2. With the engine down, restore `budget.md` `daily_cap_usd: 20`. Restore `factory.md` `paused:` to its T1 before-state (`false`), with no `only:` line.
  3. Leave the ACP proxy running, as `hub.ps1` leaves it, and say so in the handoff.
  4. Write `handoff.md` for this ticket:
     - the DONE / NOT DONE / UNTESTED list;
     - every slug, voice and minutes;
     - the uncommitted files in both repos;
     - what waits for the user.

### T8. User checkpoint: production upload

The user is asked, with the facts:

- the six slugs, scores and audio minutes;
- the `git diff --stat` of TAL-0070;
- the dry-run summaries.

They decide:

1. Commit the taleidea kit changes on TAL-0070 (and open a PR or merge), and commit the creative-hub run logs.
2. Run `TALEIDEA_API_URL=... TALEIDEA_TOKEN=... fnm exec --using default yarn.cmd add-book <slug> --prod` (first with `--dry-run`). The token comes from /admin, Service tokens, with `packs:write` and `packs:publish`. The token is never printed or logged.
3. Run the publish checks in /admin.

Nothing in T8 runs without the user's yes.

## 6. Acceptance criteria

| # | Criterion | Proof |
|---|---|---|
| AC1 | All six books are published in Scriptorium | `get_book` stage `published` and the score, in each run log |
| AC2 | Lengths | fables: story part 1,500-2,000 words (K1 manual recount); novellas: 20,000-50,000 words and 10-25 chapters (N2) |
| AC3 | Fable back matter | K2-K5 pass: debrief with `[n]` matching the frozen sources, 3-question quiz with one right answer each, Go deeper as frozen, disclaimer once |
| AC4 | Facts honest | `cards.md` source-check table per book; K10 and N6 pass; no shaky figure from section 0 appears |
| AC5 | Privacy and originality | K12 (C) empty grep; N5 (E) empty grep and outline read; N8 (F) passes; no real person in any story part (K6) |
| AC6 | $0 | `made.md` all `cost_usd: 0`; `factory_status` spend today unchanged from T1 |
| AC7 | Audio | `.m3u` present for all six; minutes recorded; one track per book whisper-checked with the text matching |
| AC8 | Kit | the 3 topic lines reviewed; 3 concept cards; Go deeper rows reviewed with ISBN-13; all on TAL-0070, uncommitted |
| AC9 | Import ready | `add-book <slug> --dry-run` exits 0 with no errors for all six, and `story-kit validate` passes; summaries in the run logs |
| AC10 | Records | `runs/<slug>.md` for all six, with ids, models, checks, paths, and verified versus not verified; `handoff.md` with the final DONE / NOT DONE / UNTESTED list |
| AC11 | State restored | `budget.md` `daily_cap_usd: 20`; `factory.md` as before; Scriptorium stopped |

The production is done only when the user has read and listened (CLAUDE.md). Until then, every book is UNTESTED for reading and listening.

## 7. Risks

- **Claude limits.** Opus and Sonnet share the subscription.
  - A limit or an expired login sends jobs to Hydrogen or Luna. Reviews that fell back give weaker or harsher scores (the 2026-11 batch: 6.25 rejections that were really model fallbacks).
  - Fix: `modelDeviations`, then `reopen_book {mode: "review"}` when Claude is back. A worker that hits its own 5-hour limit hands off through `handoff.md`.
- **The originality gate** (Summer and Montreal: echoes of The Midnight Library). Risk is highest for D (midlife-crisis tropes) and E (Durak).
  - The briefs ban the echoes up front. On a gate failure: rename, re-plot the flagged element, add an owner note, reopen.
- **Stuck research jobs.** A client `web_search` with no answer stalls a researcher job. It times out on its own; if not, `set_book_model` the researcher.
- **The FALLBACK trap** (attribute.mjs) does not apply: T5 uses no LLM attribution. A wrong `clean()` could read markdown aloud, so check `segs.json` after `plan`.
- **Book F sensitivity.** It is a real-world conflict close to the user's home. The rules of section 2 F are strict, and N8 is read by a person-like check; the user still reads it before `--prod`. F's research may arrive late.
- **Cost.** A daily cap of 0 blocks every paid row. If every ACP model of a role is down or used up, jobs wait; they do not spend.
- **Time (wall clock, mostly unattended):**

  | Step | Time |
  |---|---|
  | T1 | 20 min |
  | T2 | 3-4 h (WebFetch checks for about 30 facts) |
  | T3 | 2-4 h for three fables, with one retry each at most |
  | T4 | 8-20 h per novella including review rounds, with two in parallel: about 1-2 days for D and E, plus F |
  | T5 | about 1 h for the fables, 4-6 h for the novellas |
  | T6 | 1-2 h |
  | Total | about 2-3 days |

  Cost: $0.

## 8. Open questions for the user

1. **Voices.** The draw gives D (mother and daughter) a male voice (am_fenrir), and B gives bf_lily, which was Nell's children's voice at 0.9. Keep the draw, or redraw D with the next voice (af_bella)?
2. **Strict $0.** The plan sets a daily cap of 0 (no DeepSeek fallback). The alternative is to allow DeepSeek for cents when Claude and Gemini are limited.
3. **Novella afterword.** Novellas get no back matter by default. Add a short "The research behind this story" note with sources?
4. **Book F.** The shelf (section 4: option 1, or the recommended option 2), and the working title "The Quiet Side of the River".

### Answers (user, 2026-12-18)

1. Plan approved. Start the ACP proxy and Scriptorium (T1); `daily_cap_usd: 0` while running (strict $0 stands).
2. Book F's shelf: option 2, a new Tale Library category "What if: alternate history" (id `alternate-history`, child of `fiction`). If T2 finds it needs app code, F ships under `literary` and a separate taleidea ticket is listed under Discoveries; no app code is written. Working title kept.
3. Voices: D is redrawn to `af_bella`. Others as drawn: A am_puck, B bf_lily, C am_echo, E am_eric, F am_michael.
4. Novellas D, E and F get a short afterword "The research behind this story" with the checked sources (from `cards.md`). It is not read aloud in the audio.
5. (2026-12-18, later) Book F's shelf is "Dystopian futures" (`dystopian-futures`, child of `fiction`), replacing answer 2's "What if: alternate history"; F is an imagined near future, not an alternate past (see section 4, Change).
