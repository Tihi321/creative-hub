# Taleidea library batch: handoff (2026-12-01, 18:45; closed 21:15)

## Closed 2026-12-01 21:15
- All 22 books are published and all 22 have an audio drama (.m3u in `books/<slug>/out/audio/`). Casts, minutes and speaker checks are in `runs/audiobooks-2026-11.md`.
- `audio-library.md` was regenerated and lists 68 books with audio. The run logs are updated and committed.
- Open: nobody has read or listened to any of the 22 books. More "Another life" topics are wanted later.
- The rest of this file is the 18:45 state, kept for the record.

## Goal (the user's words, paraphrased)
- Write two titles for each kind and shelf in the Taleidea app plan (`C:\Users\Infplane\Downloads\PLAN.md`).
- The user added three more shelves: Untested theories, Conspiracy theories (for fun), and Another life (what if). The user wants more Another life topics later.
- That makes **22 books**. Every one gets a **multi-voice audio drama**.
- The full record is in `runs/taleidea-library-2026-11.md`, which is untracked and uses CRLF line endings. Append to it with `sed 's/$/\r/'`.

## State at 18:45
- **All 22 books are published.** The last two:
  - **the-summer-i-said-yes:** 7.46, after 4 rounds. The heroine was **renamed from Nora to Mirna** on 12-01, because the originality gate said "Nora" echoes The Midnight Library. A backup from before the rename is at `.claude/temp/summer-before-rename-2026-12-01.tgz`.
  - **a-ticket-to-montreal:** 7.79, after 4 rounds.
  - In both books, the round-3 reviews fell back to gpt-6-luna while the Claude login was expired. Round 4 was a Sonnet review only, with no rewrite.
- Scriptorium (7341), the ACP proxy (8787) and VibeTTS (7723) were running at 18:41. Nothing is rendering, and no node processes are running.
- Nothing is committed.
- Nobody has read or listened to any of these books.

### Audio: 18 of 22 done (an .m3u in `books/<slug>/out/audio/`)
- **Done:**
  - saltglass-heir, bruno, nell, caravan, three-minutes, ten-minute-call, who-says-the-first-number
  - clockmakers, numbers-drifted, three-hundred-missing-years, country-that-wasnt-there
  - hedge-kings-debt (198.7 min), weather-archive (207.6), murder-at-the-marmalade-fair (243.3), the-other-kitchen (193.3), the-unscheduled-review (234.0), second-shift-on-halden-station (184.8)
  - **the-woman-who-kept-the-time:** an .m3u and 18 mp3s were made at 16:52. It is **not in the progress file and its speakers were not spot-checked.** Do both.
- **To verify:**
  - The worker's last note was "Unscheduled refix done; verify and log". Check that the Unscheduled mp3s cover all 16 chapters plus the title, then listen to a few seconds of a re-rendered chapter.
  - Bruno's playlist (from an earlier worker) has not been spot-checked.
- **Not done:**
  - the-last-train-to-kessling-pier: speakers tagged in 3 of 10 chapters, no config.mjs.
  - encore-at-the-blue-anchor: nothing yet.
  - the-summer-i-said-yes: nothing yet. The heroine is Mirna, so add no "Nora" alias.
  - a-ticket-to-montreal: nothing yet.
- The progress file has one line per book (cast, minutes, speaker check): `C:/ab/taleidea-audio-progress.md`.
- No FALLBACK files were left at 18:41.
- The worker (a49a4713e83317149) stopped on the 5-hour limit and will not resume in a new session. Start a new worker with the 4 books above, plus the Woman and Unscheduled checks.

## Audio pipeline for prose books
1. The reference folder is `C:/ab/the-saltglass-heir/drama/` (C:/ab is a junction to `.claude/temp/audiobooks`). Copy these files from it into `C:/ab/<slug>/drama/`: `attribute.mjs`, `build.mjs`, `mcp.mjs`, `sil0.4.wav`, `sil1.5.wav`.
2. Run `node attribute.mjs <slug>`. It sends each chapter to Sonnet through the proxy (`/v1/chat/completions`, model `claude/claude-sonnet-5`, streamed) and writes `attributed/ch-NN.json`.
   - **The FALLBACK trap.** Each of these makes the script write an all-narrator FALLBACK file, which a re-run then treats as cached:
     - Sonnet drops words, so the text is no longer verbatim;
     - the proxy cuts the request ("terminated");
     - the Claude limit is hit.
   - Before every render, check with: `for f in /c/ab/*/drama/attributed/*.json; do head -c 120 "$f" | grep -q '"status": "FALLBACK' && echo "$f"; done`
   - Delete any FALLBACK file and re-run. For chapters that keep failing, use a smaller CHUNK (e.g. 1200).
   - Tag one chapter at a time while Scriptorium is also reviewing, because Claude allows only 2 requests at once.
3. Write `config.mjs`:
   - Narrator: bm_lewis at narrSpeed 0.95.
   - One distinct Kokoro voice per character, with aliases in `key`.
   - Byline `Mara Kestrel`. All 4 remaining books are novellas; `Taleidea Stories` is only for the 8 fables.
4. Run `node build.mjs plan` until UNATTRIBUTED and PROBLEMS are both empty.
5. Run `node build.mjs render > render.log && node build.mjs join > join.log`. Render one book at a time, because VibeTTS is a single engine.
6. Run `eval "$(fnm env)"; fnm use default` first.
7. Spot-check about 10 consecutive speaker lines per book.
8. Tagging takes a few minutes per chapter, and rendering a novella takes about 1–2 hours.

## Reviews
- Neon (antigravity) is used up until **2026-12-03 12:41**.
- Reviewers are set per book to `acp/claude/claude-sonnet-5`. The global `roles.md` is unchanged; a backup is at `.claude/temp/roles.md.before-sonnet-reviews-2026-11-29`.
- When Claude is down, reviews fall back to gpt-6-luna or DeepSeek. Check `modelDeviations` in `get_book`. The fix is `reopen_book` in mode "review" once Claude works again.
- No book is in the factory now, so the watcher (`.claude/temp/taleidea-next.sh`) is not needed.

## When the audio is done
1. Run `node scripts/audio-library.mjs`.
2. Append the casts and durations to `runs/audiobooks-2026-11.md`, and the final scores to the taleidea run log.
3. Commit on master and push. Write the message with a Bash heredoc, leave a blank line after the subject, and end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never commit `.claude/director/`, keys or temp files.
4. Final report: DONE / NOT DONE / UNTESTED. All reading and listening is UNTESTED.

## Side note
- The Taleidea read-along aligner flagged 4 tracks as mismatched: rust-and-ruin ch4 and echoes-in-the-deep ch1, ch7 and ch8.
- The audio matches the text. The aligner loses sync partway through; the fix belongs in the Taleidea repo.
- The check script is `.claude/temp/mismatch/tx.py`.

## Rules
- Never start Scriptorium without asking the user. If it is down, ask before running `pwsh -File C:\projects\Personal\creative-hub\scripts\hub.ps1 start acp-proxy` and `... start scriptorium -Force`.
- The 5 blocked dragon-soother ideas stay blocked, and the soother topic stays off.
- Every brief says "Use few similes and comparisons".
