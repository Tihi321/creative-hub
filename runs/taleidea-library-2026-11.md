# Taleidea library batch (started 2026-11-28)

Goal: two new titles for each kind and shelf the Taleidea PLAN.md uses (C:\Users\Infplane\Downloads\PLAN.md), each with a multi-voice audio drama. User's choices (2026-11-28): idea fables, sequels, stories inspired by a real book, and the genre shelves fantasy, mystery and cosy, science fiction, children by age; audio for all.

Scriptorium needed no code change: the idea-fable format, series (add_series / add_story {series}) and every genre format already exist. "Inspired by a real book" is an idea-fable whose concept card comes from one real non-fiction book's idea; the book is first in Go deeper and the story never retells it.

## Ideas added (byline: settings default)
| Slug | Kind | Format |
|---|---|---|
| the-woman-who-kept-the-time | sequel, Hartley & Varga 3 | novella |
| the-unscheduled-review | sequel, Ash & Brass 5 | novella |
| the-saltglass-heir | fantasy | novella |
| the-hedge-kings-debt | fantasy | novella |
| murder-at-the-marmalade-fair | cosy mystery | novella |
| the-last-train-to-kessling-pier | puzzle mystery | novella |
| second-shift-on-halden-station | science fiction | novella |
| the-weather-archive | near-future science fiction | novella |
| bruno-and-the-very-quiet-snow | children 3-6 | bedtime-story |
| nell-and-the-lost-property-office | children 7-10 | chapter-book |

## Idea fables added (byline Taleidea Stories, format idea-fable)
Concept cards researched by a subagent on 2026-11-28, every key fact read at its source URL (cards kept in .claude/temp/concept-cards/). Not fully verified, per the researcher: the .85, .497 and 64%/59% anchoring figures are as reported in a 2023 review, not read in the originals; the Lally and two JPSP volume numbers were not read on a fetched page; Annie Duke's Quit confirmed only through a review.
| Slug | Kind | Idea |
|---|---|---|
| the-caravan-on-cinder-lane | idea fable | sunk cost fallacy |
| three-minutes-at-the-staff-meeting | idea fable | spotlight effect |
| the-ten-minute-call | inspired by Atomic Habits (James Clear) | small habits, environment, identity |
| who-says-the-first-number | inspired by Thinking, Fast and Slow (Daniel Kahneman) | anchoring |
"Inspired by" stories carry an "Inspired by" brief section and forbid retelling any anecdote, example or list from the book.

## Theory shelves added (2026-11-28, user's request)
Two more shelves, two stories each, made as idea fables (byline Taleidea Stories, one chapter) with a "Shelf" brief section and a concept card that carries a Status line (Untested / False) and "What the evidence says". The stories never present a theory as proven or true. Cards researched by a subagent (kept in .claude/temp/concept-cards/); all facts came through a fetch tool that summarises pages, varying-constants from abstract pages only, phantom-time from Wikipedia only (no primary source), Finland's post date differs between sources (Dec 2014 vs about 2015), and the Go-deeper books were confirmed from listings only.
| Slug | Shelf | Idea |
|---|---|---|
| the-clockmakers-last-appointment | Untested theories | block universe / eternalism |
| the-night-the-numbers-drifted | Untested theories | varying constants of nature (Three-Body Problem kind of idea) |
| the-three-hundred-missing-years | Conspiracy theories (for fun) | phantom time hypothesis (False) |
| the-country-that-wasnt-there | Conspiracy theories (for fun) | "Finland does not exist" internet joke (False) |

## Shelf "Another life (what if)" added (2026-11-29, user's request)
For stories where the reader lives the road not taken and makes peace with a missed opportunity: the other life is fair and good in real ways, does not work out for ordinary reasons, the present stays unchanged, and the character acts on a chance in the present at the end. The user wants more topics on this shelf later.
| Slug | Shelf | Format | Subject |
|---|---|---|---|
| the-summer-i-said-yes | Another life (what if) | novella (byline default) | a missed chance at love at 23: one week of remembering the life in Lisbon she did not take |

## Audio for prose books (2026-11-29)
The drama builder only reads screenplay labels (NAME: line). The novellas and fables are prose with quoted dialogue, so a speaker-attribution step (attribute.mjs, an LLM through the ACP proxy, validated to keep the text verbatim) is being built and tried on the-saltglass-heir (published 2026-11-29 at 7.73) first.
Three more on the same shelf (user's "Yes, add three", 2026-11-29), each novella with its own fable device and an ending that takes a chance in the present:
| Slug | Missed chance | Device |
|---|---|---|
| the-other-kitchen | the chef's career he turned down at 22 | a recipe notebook in his own handwriting |
| a-ticket-to-montreal | emigrating to Canada in 1996 | the returned ticket, remembered on the last ferry |
| encore-at-the-blue-anchor | the band she quit before it became famous | the band's old demo cassette |

## Reviews redone with Claude Sonnet (2026-11-29, user's "Yes, all three")
Neon (antigravity) is used up until 2026-12-03, and the Claude limit was hit on the morning of 2026-11-29, so the first reviews fell to fallbacks: the 9 short books (bruno + 8 idea/theory fables) were reviewed only by the local Strata qwen3.8 model (8 fables got identical marks, 9.17), and the 5 published novellas by deepseek-flash (7.69-8.06). Done:
- set_book_model for the 9 reviewer roles (developmental, line, copy, beta, child-safety, read-aloud, continuity, originality, fact) = acp/claude/claude-sonnet-5 on the 9 short books, nell, and the 5 books in progress (kessling, halden, weather-archive, summer-i-said-yes, other-kitchen); update_story models the same on a-ticket-to-montreal and encore-at-the-blue-anchor. roles.md itself is unchanged (backup in .claude/temp/roles.md.before-sonnet-reviews-2026-11-29). The 5 published novellas keep their DeepSeek reviews.
- reopen_book review on the 9 short books.
- nell-and-the-lost-property-office (rejected 6.21: chapter 8 repeated the Mrs. Okafor scene from chapter 7 word for word): owner note + reopen_book rewrite of chapter 8.

## 2026-11-30 evening
- The audio worker reached a 5-hour limit after 11 books (adds clockmakers 12.6 min, numbers-drifted 15.9, three-hundred 14.4, country 14.7). It was resumed at 21:00; encore was added to its queue.
- encore-at-the-blue-anchor published.
- the-summer-i-said-yes and a-ticket-to-montreal were rejected at 6.25. Every round-1 review fell back to acp/codex/gpt-6-luna (Claude backend down). The problems were real: in Summer, the heroine is called Vera in ch1, the October dates and the night count disagree, and the key timeline slips; in Montreal, ages and dates are off, the father's death year differs, and ch9-10 are out of order and repeat. Owner notes were added and both books were reopened for a rewrite (round 2, reviewers still set to Sonnet).

## 2026-11-30 23:10
- Handoff refreshed. Audio: 12 of 20 published books done (hedge-kings-debt 198.7 min added). Montreal is in review and Summer is being rewritten (round 2).

## 2026-12-01 morning
- Scriptorium and the proxy were down overnight; both restarted at 08:48 with the user's yes.
- a-ticket-to-montreal was rejected again in round 2 at 6.58 (continuity 5.33, threads 4; some reviews fell back to gpt-6-luna on timeouts). The user chose one more rewrite: an owner note pins the seven nights Sat-Fri, the September 1996 ticket with an autumn arrival, the envelope found this week, the Radović boy and grandchildren threads, and the Ana/Sophie ages. Reopened as round 3, rewriting all 10 chapters.
- The audio worker was resumed.
- 10:20: the-summer-i-said-yes was rejected in round 2 at 7.12, because the originality must-pass gate (Sonnet) found that the heroine Nora plus the premise echoes The Midnight Library (Nora Seed). The heroine was renamed Mirna across chapters, bible, summaries, outline and pitch (history files left alone; backup .claude/temp/summer-before-rename-2026-12-01.tgz). An owner note covers the remaining date and typo fixes. Reopened as round 3.
- 13:50: In round 3, summer (6.5) and montreal (6.33) were rejected, but 18 of 19 reviews each came from gpt-6-luna because the Claude login had expired. With Sonnet working again, both were reopened in review mode (round 4, no rewrite). Audio: weather-archive 207.6 min and marmalade done; the worker was resumed after the auth expiry.
- 14:35: the-summer-i-said-yes published at 7.46 after the Sonnet re-review (round 4). Heroine Mirna Vidal. Added to the audio queue.
- 14:45: a-ticket-to-montreal published at 7.79 after the Sonnet re-review (round 4; 6 of 19 reviews still fell back to gpt-6-luna). All 22 books are now published. Added to the audio queue.
- 18:45: Stopped for the day. Audio is done for 18 of 22 (halden 184.8 min, woman made at 16:52 but not yet checked). Left: kessling (3 of 10 tagged), encore, summer, montreal. Handoff refreshed.

## 2026-12-01 evening
- 21:10: All 22 books have an audio drama. Added since 18:45: woman-who-kept-the-time 240.6 min, kessling-pier 193.6, encore 196.0, summer-i-said-yes 204.1, montreal 211.4. Speaker checks done for all 22 (summer ch04/ch06 mother relabelled and re-rendered). Casts and minutes are in runs/audiobooks-2026-11.md. audio-library.md regenerated: 68 books with audio.
- Final scores: summer-i-said-yes 7.46 and a-ticket-to-montreal 7.79 (both 4 rounds); the other 20 as logged above.
- Not verified: nobody has read or listened to any of the 22 books.
