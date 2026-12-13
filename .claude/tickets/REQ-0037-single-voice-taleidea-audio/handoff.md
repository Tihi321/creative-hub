# Handoff: REQ-0037 single-voice Taleidea audio (updated 2026-12-13, all renders done)

Request: `.claude/director/requests/REQ-0037-single-voice-taleidea-audio.md`.
No plan.md exists for this ticket; the request file holds the scope.

## Goal
Re-render the English audio of 22 Taleidea books with ONE randomly drawn Kokoro voice per book (VibeTTS local, port 7723, $0). Soother/kids visual stories and the-iron-tide-2 keep multiple voices. The 35 books that were already single-voice are untouched. Existing attributed segments are reused (no re-attribution).

## Status: 22 of 22 rendered
All 22 books are re-rendered with one voice each. queue3.sh ran successfully 2026-12-13 11:23 to 13:13 (the-woman-who-kept-the-time chapters 12-17, then the-saltglass-heir and murder-at-the-marmalade-fair). The director checked the last three on 2026-12-13: the-woman-who-kept-the-time am_echo 18 tracks 240.6 -> 239.9; the-saltglass-heir am_michael 13 tracks 241.9 -> 249.9; murder-at-the-marmalade-fair af_river 13 tracks 243.3 -> 217.6 (all speed 1.0).
Done: audio-library.md and .html regenerated (all 22 listed with audio, last three durations match); run-log section added to runs/audiobooks-2026-11.md.
Transcript check 2026-12-13 (local whisper): Kessling track 9 and Marmalade track 10 contain the whole text; this replaces the "unconfirmed" notes on track 9 below. Other tracks were not transcribed.
Remaining: only the user listening to the audio, then closing REQ-0037.

## Decisions by the user (2026-12-12)
- The reading pace is fine as it is, as long as each book has a single voice. No speed changes and no re-renders for pace.
- the-country-that-wasnt-there keeps af_nicole.

## Voices
- Seeded shuffle (mulberry32, seed 20261208) in `.claude/temp/draw.mjs`. Mapping in `.claude/temp/req0037-voices.json`.
- Pool = 25 English Kokoro voices minus bf_emma, af_heart, bm_george.
- the-caravan-on-cinder-lane and three-minutes-at-the-staff-meeting share af_sarah (the Marit/Teodor series voice).
- Nell uses bf_lily at 0.9 and Bruno uses af_bella at 0.9. All other books use 1.0.

## Done table (first 19; the last three are in Status and in the run log) (old -> new, minutes)
| book | voice | old -> new |
|---|---|---|
| nell-and-the-lost-property-office | bf_lily 0.9 | 80.6 -> 85.3 |
| bruno-and-the-very-quiet-snow | af_bella 0.9 | 4.0 -> 3.8 |
| the-caravan-on-cinder-lane | af_sarah | 15.6 -> 14.1 |
| the-clockmakers-last-appointment | am_liam | 12.6 -> 11.1 |
| the-country-that-wasnt-there | af_nicole | 14.7 -> 19.6 (slow voice, see Findings) |
| the-night-the-numbers-drifted | af_nova | 15.9 -> 15.5 |
| the-ten-minute-call | bm_fable | 13.6 -> 13.2 |
| the-three-hundred-missing-years | bf_alice | 14.4 -> 13.7 |
| three-minutes-at-the-staff-meeting | af_sarah | 13.8 -> 12.4 |
| who-says-the-first-number | af_kore | 13.4 -> 12.5 |
| the-hedge-kings-debt | af_aoede | 198.7 -> 178.7 |
| the-weather-archive | af_alloy | 207.6 -> 213.4 |
| the-other-kitchen | am_fenrir | 193.3 -> 174.8 |
| second-shift-on-halden-station | af_sky | 184.8 -> 166.6 |
| the-last-train-to-kessling-pier | am_eric | 193.6 -> 164.6 |
| encore-at-the-blue-anchor | bm_daniel | 196.0 -> 179.9 |
| the-summer-i-said-yes | bf_isabella | 204.1 -> 187.4 |
| a-ticket-to-montreal | am_puck | 211.4 -> 195.1 (11 tracks, 195 wpm) |
| the-unscheduled-review | am_santa | 234.0 -> 227.3 (17 tracks, 168 wpm) |

Track counts are unchanged. Only who-says-the-first-number was checked track by track; Montreal and the-unscheduled-review were checked only by track counts and result.json; the others from result.json. Nobody has listened to any of it.

Most books are 3-15% shorter than before: the old dramas rendered the cast at 1.0 and the narrator at 0.95, so a single 1.0 voice is faster. Nell is the exception (longer, since it runs at 0.9). weather-archive is slightly longer, unexplained.

## Findings (2026-12-12)
- the-country-that-wasnt-there anomaly is resolved: no duplicated passages; af_nicole simply reads slowly (117 wpm against 145-209 for the others). Removed from the to-do list.
- the-last-train-to-kessling-pier track 9 is 25% shorter than before. All segment files exist and pace is even across short and long passages, so probably fast reading rather than lost text. Not confirmed by listening or transcription.
- Helper scripts in `.claude/temp`: `wpm.mjs` (pace and track counts for all 22; a book without its final join still shows old figures), `tracks.mjs <slug>` (per track).

## Method
Per book in C:/ab/<slug>/drama/ (all 22 have both files; the audio output goes to C:/Users/Infplane/Scriptorium/books/<slug>/out/audio):
- `config-single.mjs` imports config.mjs and maps all speakers plus NARR to one voice, with narrSpeed = the book speed.
- `build-single.mjs` is a copy of build.mjs that imports config-single, with speed = v => narrSpeed.
- Runner `.claude/temp/run1.sh <slug>`: creates `multivoice-backup/` once (moves the out/audio files and copies result.json), then runs `node build-single.mjs render > render-single.log` and `node build-single.mjs join > join-single.log`.
- VibeTTS must be up. Check with `scripts/hub.ps1 status` (pwsh 7).

Gotchas:
- run1.sh skips the backup when `multivoice-backup/` already exists. Do not delete any backup.
- Backup folders hold one extra file (result.json) compared with out/audio. Expected.

## Remaining
The user listens; the director then closes REQ-0037. Nothing is committed for this ticket; the ticket folder is untracked in git.

## Final-summary status
- DONE: backup and single-voice render of all 22 books; config-single and build-single for all 22; country-that-wasnt-there check (slow voice); user decision on pace; audio-library regeneration; run-log section in runs/audiobooks-2026-11.md.
- NOT DONE: closing REQ-0037 (waits for the user listening).
- UNTESTED: no listening check on any book; Kessling track 9 shortening unconfirmed.
