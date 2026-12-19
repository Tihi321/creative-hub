# REQ-0042 research: publishing the audio books to Taleidea / Tale Library (2026-12-19)

## Question
What must happen, in what order, from this machine, to put every hub book that has audio and is not live yet onto Taleidea / Tale Library (Cloudflare)?

## Answer
- 15 of the 83 audio books are not live (confirmed, below). All 15 have complete audio, all pass `add-book --dry-run` (exit 0). Slugs in section "Books".
- Order: (1) deploy API with migration 0020 (remote D1 still lacks it, confirmed); (2) deploy the two web sites and web Worker (same `deploy:prod` run does all); (3) `add-book <slug> --prod` per book (it runs the kit sync itself, so a separate `sync-kit` is optional); (4) commit the covers `add-book` builds; (5) mobile can wait.
- Deploy is one command from this machine: `yarn deploy:prod` (the TAL-0068 local deploy). Present: Cloudflare token file keys, WSL Ubuntu, wrangler OAuth login. Missing: `TALEIDEA_API_URL` and `TALEIDEA_TOKEN` env vars (both NO in this shell). The user must set the token; `C:/Users/Infplane/keys/taleidea/prod-token.txt` exists (not read) and may be the service token, to be confirmed by the user.
- Two blockers before the REQ-0039 books: `content_note:` is not in either book.md (so the import produces no note), and the Scriptorium audio list is older than their mp3s (warning only).

## Path through the code

### Current state (confirmed)
- taleidea master = origin/master = `2a9e4a1 Merge TAL-0071` (`git status -sb`, `git log`). Working tree clean. Kit already has the REQ-0038/0040/0039 data (commit `cd528cd`, `e49749d`).
- Remote D1: `wrangler d1 migrations list taleidea-db --remote` (run from apps/api) lists exactly one pending: `0020_story_series.sql`. (confirmed, read-only)
- Live API `GET /v1/stories/windward-drift` has no `series`, `contentNote`, `minAge` keys (curl, confirmed): old API, so the strict schema would reject packs with the new fields. Which of the 15 packs carry the new fields: only the two REQ-0039 books (series, minAge 16, contentNote once set). The 13 others should pass an old API, but deploy first anyway (inferred).
- `wrangler whoami` (apps/api): logged in by OAuth as the owner's Cloudflare account (confirmed). `C:/Users/Infplane/keys/taleidea/cloudflare.env` has keys `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (names only read). `wsl.exe -l -q` lists Ubuntu. `.claude/temp/align-venv/Scripts/python.exe`, ffmpeg, uv and Chrome all exist (confirmed with ls/which).
- Env in this shell: `TALEIDEA_API_URL` no, `TALEIDEA_TOKEN` no, `SCRIPTORIUM_ROOT` no (default `~/Scriptorium` works), `CLOUDFLARE_API_TOKEN` no (the deploy launcher reads it from the file, README "Local CI and deploy", line 540).

### Step 1 and 2: deploy (README:523-543, `.github/workflows/deploy.yml`, `package.json` root)
- `yarn deploy:prod` -> `packages/deploy` launcher. It runs, in this order: install, test, guards, `secret list`, `d1 migrations apply taleidea-db --remote` (applies 0020), Deploy API, Deploy site (taleidea.com), Deploy Tale Library site (`wrangler.books.toml`), Deploy web (OpenNext, app.taleidea.com and app.talelibrary.com), 11 smoke checks. It also runs the `ci:local` checks first unless GitHub CI passed for that commit.
- Run `yarn deploy:prod --dry-run` first (read only, builds everything, `wrangler deploy --dry-run`, lists migrations). Then `yarn deploy:prod`. Default ref `origin/master`, which is the TAL-0071 merge. It refuses if a GitHub deploy run is in progress, if the Turnstile site key is empty (repo variable `TURNSTILE_SITE_KEY` or `--turnstile-site-key`), or if Node does not match `.nvmrc`. `gh auth status` must be logged in (README:541). Not checked here: gh login, Turnstile variable, WSL fnm/Node 24 (README:538 says already done on this PC).
- The README migration notes (0013 Time Travel bookmark) do not apply to 0020. The launcher logs the D1 Time Travel bookmark before applying (README:534). 0020 only adds nullable columns plus an index (TAL-0071 plan.md:69), so it is additive (confirmed in plan; SQL file not read).
- The web deploy is needed for series shelf, book-page series row, content note box and `16+` to show (plan.md:71). Without it the books publish fine but the notes do not show. Web treats missing fields as null, so web before or after the API is safe; API first is the plan's order (plan.md:92).
- Web caches HTML for 5 minutes (README:340): a new book can take up to 5 min to appear.

### Step: mobile (apps/mobile, README:276-296)
- Mobile (Android only) shows series and notes only after a new AAB goes to Play: `yarn workspace @taleidea/mobile release:local --books <versionCode> [--ideas <code>]` (needs keystore.properties in `C:/Users/Infplane/keys/taleidea` and `talelibrary`; both folders exist; bundletool jar, EAS login, versionCode above EAS remote value not checked) or `eas build --profile production`. Then a manual send for review in Play.
- It can wait: old builds ignore the new JSON fields (plan.md:91). The books show and play in the old app, only the content note and series are missing there. Risk of waiting: the suicide / assisted-dying books show no note on mobile (only the in-text front note at chapter 1 start, per cards.md:11). The user may prefer to hold the two REQ-0039 books until the mobile build is out (decision for the user).

### Step: add-book --prod (README:93-113, `packages/story-kit/scripts/add-book.ts`)
- Needs `TALEIDEA_API_URL=https://api.taleidea.com` and `TALEIDEA_TOKEN` (service token with `packs:write` and `packs:publish`). It calls `GET /v1/service/whoami` first (add-book.ts:132-134, 442-453) and exits 2 if a scope is missing. No wrangler or Cloudflare login is used by add-book.
- Rehearsal: `yarn add-book <slug> --dry-run --prod` proves the token and scopes with no write.
- Per book: import (read only; builds cover from template via uv + Chrome; imports again), align (CPU, `small.en`; align cache `.claude/temp/align-cache` is empty so every track is aligned: hours, 2 tracks for a fable, 13 for a novella), upload with kit sync (`PUT /v1/kit`, categories, topics, series) and EPUB, publish via `POST /v1/packs/:slug/:hash/publish` (runs the admin publish checks).
- Because the kit sync is part of `upload` (story-kit README line 22) a separate `sync-kit` is not required; running `yarn story-kit sync-kit` once first is safe and idempotent (upserts, never deletes, README line 24) and shows `category_unknown` problems early. It needs the same two env vars.
- Upload the smallest first (setup-books-machine.md section 9 step 8; README:517): a 2-track fable, e.g. `five-years-elsewhere`, with `wrangler tail taleidea-api --format json` watching for `exceededCpu`. README:518 says the first full audio upload had a CPU-limit caveat, owner decision 2026-12-02 to optimise before paying. 84 titles are live already, so audio uploads have worked, but those 15 are not guaranteed to fit (open question).

## Books (the 15)
Source of "live": all 84 live cards from `GET https://api.taleidea.com/v1/stories` (paged, read only) against the 83 slugs in `C:/Users/Infplane/Scriptorium/audio-library.md` (generated 2026-12-19 19:19). Also confirmed 83 books in Scriptorium have `out/audio/*.mp3`, so no audio book is missing from the list. "Dry-run" = `yarn.cmd add-book <slug> --dry-run` from taleidea, all exit 0, all "audio complete", all "valid, would upload and publish" (two said "no pack folder yet (the import would build it)": the-ride-before-the-revision, two-minutes-on-the-long-steps; not a failure). Not live: yes for all 15. All carry only the warning `recently_changed` (text changed within the last day, harmless).

| Slug | Request | Product / format | Audio | Category and kit | Blocker |
|---|---|---|---|---|---|
| five-years-elsewhere | REQ-0038 | Taleidea idea-fable, 2 tracks 12 min | complete | topic ideas-science reviewed; no cover yet (template builds it) | none |
| the-potters-new-cup | REQ-0038 | idea-fable, 2 tr, 12 min | complete | ideas-business reviewed | none; B fact 4 (WYSIATI) rests on Wikipedia only (handoff T3) |
| the-bridge-and-the-oracle | REQ-0038 | idea-fable, 2 tr, 11 min | complete | ideas-thinking reviewed | none; C fact 4 (Shackel) Wikipedia only |
| the-quiet-side-of-the-river | REQ-0038 | Tale Library novella, 13 tr, 3 h 13 | complete | override `["dystopian-futures","literary"]`... the file shows this for it (see note) | none |
| load-bearing | REQ-0038 | novella, 13 tr, 2 h 26 | complete | NO override in `kit/category-map.json`; default novella maps to `fiction` only (category-map.json:4) | none technical: it imports as plain fiction; user may want a genre override |
| the-bottom-of-the-curve | REQ-0038 | novella, 13 tr, 2 h 43 | complete | NO override (as load-bearing) | same |
| forty-five-mornings-at-the-depot | REQ-0040 | idea-fable, 2 tr, 12 min | complete | ideas-science reviewed | none |
| one-day-back-a-month | REQ-0040 | idea-fable, 2 tr, 11 min | complete | ideas-science reviewed | none |
| the-headline-on-the-long-steps | REQ-0040 | idea-fable, 2 tr, 12 min | complete | ideas-thinking reviewed | none |
| the-ride-before-the-revision | REQ-0040 | idea-fable, 2 tr, 11 min | complete | ideas-science reviewed | none |
| the-ring-in-the-drawer | REQ-0040 | idea-fable, 2 tr, 14 min | complete | ideas-human-nature reviewed | none |
| the-thirteen-answers | REQ-0040 | idea-fable, 2 tr, 13 min | complete | ideas-human-nature reviewed | none |
| two-minutes-on-the-long-steps | REQ-0040 | idea-fable, 2 tr, 12 min | complete | ideas-science reviewed | none |
| the-work-of-staying | REQ-0039 (series book 1) | novella, 13 tr, 2 h 51 | complete | override `["dystopian-futures","literary"]`; `age_band: "16+"`, `series: what-kind-of-world`, index 1; Scriptorium `series/what-kind-of-world.md` exists | **`content_note:` missing in book.md**; audio list older than mp3s (warning) |
| who-keeps-the-lights | REQ-0039 (book 2, title "Who Keeps the Lights On") | novella, 13 tr, 2 h 43 | complete | same override; series index 2 | same two |

Note on the-quiet-side-of-the-river: my grep found `"the-quiet-side-of-the-river": ["dystopian-futures", "literary"]` in `kit/category-map.json`. The REQ-0038 handoff T2 said the override was `["alternate-history","literary"]`; the file now says dystopian-futures, so it was changed later (not investigated; ask the user if it is intended).

Covers: none of the 15 has `kit/covers/<slug>.webp` or a lock line (`kit/cover-art/books.lock.json`, grep count 0). `add-book` builds them (README:102): novellas with the stamped-cloth template, fables with above-below. After the run commit `kit/covers/<slug>.webp`, the lock line and `kit/cover-colors.json` (README:131), otherwise another checkout derives a different `packHash`.

content_note text (from `.claude/tickets/REQ-0039-what-kind-of-world/cards.md:11`, the front note at the start of chapter 1): "This book deals with suicide and assisted dying; a note with places to find help is at the end." Set `content_note: <that text>` in both `C:/Users/Infplane/Scriptorium/books/the-work-of-staying/book.md` and `.../who-keeps-the-lights/book.md` (importer reads `data.content_note`, `packages/story-kit/src/node/scriptorium/build.ts:401`; README:87 says to add it by hand). Scriptorium books are outside git; editing book.md while Scriptorium is not running is the safe way (inferred: Scriptorium's own engine owns the file when running). Decide whether the front note stays in the audio / text of chapter 1 as well (it already does) or is stripped on import: not checked.

Outside the 15: 83 audio books minus 15 = 68 already live (by slug). 16 live titles have no audio (soother books etc.), irrelevant. Other Scriptorium books without audio are out of scope ("all books with audio"). Group caveat: the live list shows group cards, and `/v1/stories` hides non-default versions of a work, so a slug could be live as a hidden version. I think none of the 15 is in `kit/works.json` (not checked), so risk is low.

## Reproduction
Not a bug. The dry-runs above are reproduced results; no prod write was made. `wrangler whoami`, `d1 migrations list --remote` and the public GETs were the only remote calls, all read only.

## What the plan needs
1. User action: put the service token in `TALEIDEA_TOKEN` (user-scope or one-shell), `TALEIDEA_API_URL=https://api.taleidea.com`. Never read or print it. Confirm it has `packs:write` and `packs:publish`.
2. Edit the two REQ-0039 book.md files (content_note) and refresh the audio list: `node C:/projects/Personal/creative-hub/scripts/audio-library.mjs`. Re-run the dry-run for both.
3. `yarn deploy:prod --dry-run`, then (with the user's go) `yarn deploy:prod` from `C:/projects/Personal/taleidea`. Check afterwards: `curl https://api.taleidea.com/v1/health`, and `wrangler d1 migrations list taleidea-db --remote` shows none pending. Read the log for the Time Travel bookmark.
4. `yarn add-book five-years-elsewhere --prod --dry-run`, then the same without `--dry-run` with `wrangler tail` open (CPU test). Then the other 14 one at a time or in a loop; exit 0 required each, read the `failed:` line.
5. Commit covers, lock lines, cover-colors in taleidea, push to master.
6. Check the live API shows the 15 slugs; check the two series books show series and note on the web page after the 5 min cache.
7. Mobile build later (separate decision).
Time: align on CPU for 15 books (about 14 two-track fables are short; 5 novellas have 13 tracks, about 2.5 to 3.2 h each) will take hours; `--no-align` would upload without read-along (not recommended; would need a re-upload later, which makes a new revision).

## Risks
- Irreversible or hard to undo: D1 migration 0020 (additive; the old code ignores the columns; rollback only by Time Travel restore, README:551 which also drops later writes). A deploy replaces all four Workers.
- Failed upload: a pack upload is idempotent (same pack, same hash, does nothing; README:79). A half upload leaves a draft revision and R2 files that are cleaned by the revision cleanup, and a rerun finishes it (README:227). EPUB failure leaves the pack uploaded and published; rerun the same command. A failed align gate uploads without read-along for that chapter; fixing it needs a new revision. `publish_checks_failed` leaves a draft in /admin.
- Publish/unpublish: add-book publishes automatically. Unpublish exists only as an admin action `POST /admin/stories/:id/unpublish` (editor session in /admin, `apps/api/src/routes/admin-stories.ts:9`), not with a service token; a published revision can be superseded by publishing another. Unpublish hides it; the web cache can still show it up to 5 min (README:340). Not deleted from R2.
- `exceededCpu` on large audio ingest (README:517-518). Stop on the first sign and report.
- Covers: not committing them changes `packHash` on the next build and causes a second upload.
- Deploy refuses if a GitHub deploy run is queued; WSL deploy needs the Windows git checkout to be on origin/master (it is).
- The content-note books: publishing before the web is deployed hides the note; publishing before mobile means the app has no note box. Sequence web before them.
- Series (REQ-0039): book 2's slug is `who-keeps-the-lights` but its title is "Who Keeps the Lights On". Series shelf lists live members only: publish book 1 first or both together.

## Open questions
1. Is `prod-token.txt` the service token with both scopes? The user must set env vars; I only checked they are unset.
2. Does the user want mobile built now, or the REQ-0039 books held until it is out?
3. Should load-bearing and the-bottom-of-the-curve get a genre override in `kit/category-map.json` before going live (they would sit only under general fiction)? And is the-quiet-side-of-the-river's `dystopian-futures` intended (the handoff said `alternate-history`)?
4. Will all 15 fit the Worker CPU limit on ingest? Unknown until the first upload; README flags it.
5. Not checked: `gh auth status`, `TURNSTILE_SITE_KEY` repo variable, bundletool jar, and whether `yarn ci:local` or GitHub CI passed for `2a9e4a1` (the launcher decides; if neither, deploy:prod runs ci:local itself, which takes a while).
