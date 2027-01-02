# HANDOFF — «نجوم البيت» (kids rewards app)

Everything a new agent needs to continue this work without asking the user to start over.

## 1. Where things live

| Thing | Value |
| --- | --- |
| Repo (public, no token needed to read/clone) | https://github.com/arihnotes/kids-rewards |
| **Live app (hers — the only build that gets published)** | **https://arihnotes.github.io/kids-rewards/app-marmar/** |
| Public build — **FROZEN, never edit or bump** | https://arihnotes.github.io/kids-rewards/app/ (VER `2027.01.01.3`, cache `stars-home-v34`) |
| Root URL (redirect only) | https://arihnotes.github.io/kids-rewards/ → `app/` (the frozen build) |
| Current version | `VER = '2027.01.01.13'` (in `app-marmar/app.js`) |
| Current service worker cache | `stars-home-v44` (in `app-marmar/sw.js`) |
| Local working copy (agent workspace box) | `/workspace/kids-rewards/` (git clone; edit `app-marmar/`) — `/workspace/work/` holds a local test mirror plus `puppeteer-core`; serve with `python3 -m http.server` and run the puppeteer scripts there |

Repo layout:

```
/                index.html (redirect to app/), sw.js (self-unregistering SW killer),
                 README.md, styles.css, app.js, audio.js, manifest.webmanifest, icon.svg  ← OLD app, not used
/app-marmar/     **THE LIVE APP SHE USES**: index.html, app.js, audio.js, sw.js, manifest.webmanifest, icon.svg
/app/            the public build, FROZEN at 2027.01.01.3 / stars-home-v34 — do not touch
/app/adhan-p1..p4.js  ← leftovers from the removed adhan feature (unused, not in SW cache, safe to delete)
/app/app-marmar/ ← stray duplicate of the app, unused (safe to delete; not served)
```

The root files are the previous generation of the app. Only `app-marmar/` is published from now on. Do not edit root files and do not touch `app/`.

Both builds are served from the same origin (`arihnotes.github.io`), so they share `localStorage['stars-home-v1']` — that is deliberate: she can open either URL and see the same data.

## 2. How to publish

GitHub Pages serves the repo's `main` branch automatically; there is **no build step**. Deploy = commit the changed file(s) to `main`, wait ~30–90 s for the Pages build, then verify.

### Route A — GitHub web editor (what has been used; needs the signed-in cloud browser, no token)

1. `tools cloud_browser_scheduler acquire --url "https://github.com/arihnotes/kids-rewards/edit/main/app-marmar/app.js" --task-description "…"`
2. For each file: `navigate` to `https://github.com/arihnotes/kids-rewards/edit/main/app-marmar/<file>` → `cloud_browser find "editor textbox"` (take the ref whose text starts with `Editing <file>`) → `cloud_browser form-input --ref <ref> --value-file /workspace/kids-rewards/app-marmar/<file>` → click «Commit changes…» → wait 2–3 s → click the dialog's «Commit changes» → poll `execute-js "return location.href"` until it becomes `/…/blob/main/app-marmar/<file>`.
3. A commit sometimes takes 20–40 s to land; re-poll before assuming failure. If the editor still shows `/edit/`, re-open the commit dialog and click the confirm button again.
4. Do **not** trust reading the editor back: CodeMirror virtualizes `.cm-content`, so a correct 115 KB file reads back as a couple of KB. Verify by committing and comparing md5 of `https://raw.githubusercontent.com/arihnotes/kids-rewards/main/app-marmar/<file>` against the local file.
5. New files: `https://github.com/arihnotes/kids-rewards/new/main?filename=<path>`.
6. Binary uploads through the web upload page fail (HTTP 400 at commit for mp3 ≥ ~350 KB). Text files up to ~100 KB are fine.

### Route B — clone + push (needs a GitHub token/PAT the user supplies)

```bash
git clone https://github.com/arihnotes/kids-rewards.git
cd kids-rewards
# edit app/*, then
git commit -am "…" && git push        # requires a PAT or cached credential
```

Reading/cloning works anonymously (repo is public). Pushing does not: no credential for this repo is stored in the agent environment. Ask the user for a fine-grained PAT if Route B is preferred.

### Verification after every deploy

```bash
curl -s "https://arihnotes.github.io/kids-rewards/app-marmar/index.html?n=$RANDOM" | grep -o "v=20[0-9][0-9][0-9.]*" | sort -u
curl -s "https://arihnotes.github.io/kids-rewards/app-marmar/sw.js?n=$RANDOM"        | grep -o "stars-home-v[0-9]*" | head -1
curl -s "https://arihnotes.github.io/kids-rewards/app-marmar/app.js?n=$RANDOM"       | grep -o "VER = '[^']*'" | head -1
```

## 3. Release ritual (mandatory)

Every change that touches `app.js`, `audio.js` or the CSS must bump **all** of:

1. `VER = 'YYYY.MM.DD.N'` in `app/app.js` (also shown in the About panel),
2. `?v=<same>` on **both** script tags in `app/index.html` (audio.js and app.js),
3. `const CACHE = 'stars-home-vN'` in `app/sw.js` (and its `SHELL` list `?v=` values).

Her phone keeps stale caches otherwise. Never clear her localStorage as a "fix" — that destroys the kids' data.

## 4. What the app does (state as of VER 2027.01.01.13)

Single-page, offline-capable, Arabic RTL, no accounts, no email, no server. All data in `localStorage['stars-home-v1']`.

- **Kid picker** (`route=pick`): each kid card shows photo/avatar, «كوين النهاردة», and «الرصيد X كوين · Y ج.م» (all-time coins × coin value).
- **Today screen** (`route=today`, kid chosen): date in Arabic + Hijri, progress ring, prayer times panel (computed on-device, Egyptian General Authority method, Africa/Cairo, default أسيوط), then one card per task with three faces: «أنجز» (+gain), «لم ينجز» (−deduct), «مفيش النهاردة» (skip, no coins).
- **Marks lock permanently** on first tap (`ALLOW_PARENT_CORRECTION = false`). Coins move once.
- **Only today is markable.** Past/future days are never openable and never get marks; `viewDate` rolls over after midnight. The «الأسبوع» tab is configuration only (which task happens on which weekday).
- **Tasks** (default set): 5 prayers, مذاكرة, الاستحمام, قراءة قرآن, حفظ قرآن, «التنظيف وترتيب المكان» (merged from تنظيف + ترتيب المكان by `migrateTasks()` at boot; old marks carried over, done wins over missed, duplicate task id deleted).
- **Weekly close + reward (VER 2027.01.01.3)**: the week closes by itself at Friday 24:00 (Saturday 00:00, from `settings.weekStart` = 6). `closeWeeks()` runs at boot, on `visibilitychange` resume and every 30 s when the week boundary passes. Each finished week is snapshotted into `S.weeks` (per-kid coins, EGP, done/missed/skipped counts, coin rate frozen) — **empty weeks are not stored**. The snapshot is read-only forever.
- **Reward screen** (`route=reward`): auto-opens once per closed week (`settings.lastRewardSeen` guards it) after the PIN unlock, or immediately if the app is open at midnight. Shows each kid's coins + money, a «نجم الأسبوع» badge only when there is a clear winner (never on a tie), and the week total.
- **Tab «المكافآت»** (`route=rewards`): live current week + every closed week as a `<details>` block, each with a «شاشة المكافأة» button to re-open that week's screen. Read-only.
- **Ranking** «الترتيب»: most-committed kids by coins/completion.
- **Coins & money**: `settings.coin = 0.5` EGP per coin (fixed, do not change), `gain = 1`, `deduct = 1`.
- **Prayer penalty** (coins, negative): a day counts as "didn't pray" only when *every* prayer mark that day is «لم ينجز» (unmarked days and «مفيش النهاردة» never count). Runs of consecutive missed days are decomposed **week → 3-day → 1-day**: 7 days = −25, 3 days = −10, 1 day = −2, so 4 days = −12 and 11 days = −37. Each segment is charged once; `S.penalties` is recomputed at boot and after every mark, `S.penaltyRemoved` remembers deleted entries so they never come back. Settings panel «خصومات الصلاة» lists them with dates and a «شيل الخصم» button. The charge is posted on the last day of the segment, so a −25 week shows on one day and a balance can go negative.
- **PIN lock**: 4 digits, stored as PBKDF2-SHA256 (random salt, 120 000 iterations) in `S.security = {v, salt, hash, iter, setAt}` — never plaintext. `showLock()` full-screen Arabic keypad on every open (no bypass), 5 wrong tries = 30 s cooldown, re-locks after 60 s in background. Settings: set / change (asks old) / remove (asks old). Forgot PIN = restore from a backup file, or type «امسح» for a full wipe — there is **no backdoor**. Importing/restoring forces the lock when a PIN exists.
- **Safety net**: automatic backup before destructive actions, export/import backup file, 30-day trash with undo, typed «امسح» confirmation for the full wipe (never a one-tap reset).
- **Sounds**: effects only, no speech — `right`, `wrong`, `done` (WebAudio synth + base64 in `audio.js`). No adhan: it was removed by request on 29 Dec 2026 (short alert, full adhan, the 4 base64 parts, the settings controls and the About attribution are all gone; the prayer notification uses the OS notification sound only).
- **Theme**: dark (default) + light. The light palette was enriched on 29 Dec 2026 (lavender/cyan/peach background, white cards with violet borders, coloured task icons, readable faces). Dark theme untouched.
- **About panel**: version, prayer-method note, and the «منطقة خطرة» wipe block.

## 5. Data model (`localStorage['stars-home-v1']`)

```js
{ v:1,
  settings:{ coin:0.5, gain:1, deduct:1, weekStart:6, sound:true, theme:'dark'|'light',
             prayer:{on,notify,city,lat,lng,tz, adhan?, mute?},   // adhan/mute are legacy leftovers, ignored
             prayerPenalty:{on:true} },
  kids:[{ id, name, sex:'f'|'m', img }],
  tasks:[{ id, name, icon, days:[0..6] }],
  log:{ 'YYYY-MM-DD': { kidId: { taskId: 1|-1|2 } } },   // 1 done, -1 missed, 2 skipped
  weeks:[{ start, end, closedAt, coin, kids:[{id,name,coins,egp,done,missed,skipped}] }],  // closed weeks, read-only
  settings.lastRewardSeen: ''   // start date of the newest closed week whose reward screen was dismissed
  penalties:[{ key, kid, date, start, days, coins, label }],
  penaltyRemoved:[key], trash:[…], security:{…} }
```

## 6. Rules that came from the user (do not silently change)

0. **Publish only to `app-marmar/`.** The public `app/` build stays frozen at `2027.01.01.3` — never edit it, never bump it, never repoint the root redirect at it. Nothing may spend money, sign up, or send email.

1. No seeded/example kid names and no importing old data — she enters real names and photos.
2. Only today is markable by hand; nothing about past or future days. **One exception she asked for (1 Jan 2027):** the bulk «أنجز الكل» button can also mark **yesterday**, and only until 12:00 noon device time (`yesterdayOpen()`); after noon the «أمس» option disappears.
3. All times are 12-hour with ص/م and Arabic-Indic digits.
4. Marks lock on first tap; coins move once.
5. Sounds are effects, not speech.
6. Bump `?v=` and the SW cache name on every JS/audio/CSS change; never clear her localStorage.
7. Keep the design/layout; she asks for palette changes, not restyling.
8. Narrow Samsung screen: 4 tabs must fit without clipping; must be readable in light mode.
9. Prayer times computed on-device and kept offline.
9b. **Weekly close is automatic and permanent** (1 Jan 2027): closes Friday 24:00, no manual trigger, no retroactive closing, never zero the current week by hand, closed weeks are read-only and stay saved.
10. Destructive actions must be typed-confirmed and recoverable (backup + trash + undo).

## 7. Local testing (no deploy needed)

Copy `app-marmar/` into the test mirror, serve it, and drive it with puppeteer:

```bash
cp /workspace/kids-rewards/app-marmar/* /workspace/work/app/
cd /workspace/work && python3 -m http.server 8221 --directory /workspace/work/app &
node /workspace/work/verify.js      # needs puppeteer-core in /workspace/work/node_modules
```

Chrome is at `/usr/bin/google-chrome-stable`; `puppeteer-core` is installed in `/workspace/work/node_modules`. Screenshots land in `/workspace/work/shots*/`; copy them to `/downloads/` before attaching them to a message (attachment paths are workspace paths).

A device timezone/hour can be faked with `page.evaluateOnNewDocument` overriding `Date.prototype.getHours`, which is how the «أمس» before-noon rule and the Saturday weekly close get tested.

## 8. Last changes

**Maintenance handover (2 Jan 2027, ~10:00 EET)**
- Ownership passed to the standing maintenance agent. Verified before touching anything: `app-marmar/` on `main` is byte-identical to the live build (md5 of `app.js`, `index.html`, `sw.js`, `audio.js`, `manifest.webmanifest`) at `VER 2027.01.01.13` / `stars-home-v44` / `?v=2027.01.01.13`, and the public `app/` is still frozen at `2027.01.01.3` / `v34`.
- This handoff file previously described `app/` as the live app and told the reader to publish there — that would have shipped her changes to the frozen public build. Sections 1, 2 and 6 now point at `app-marmar/`.


**VER 2027.01.01.3 — weekly close + reward screen (1 Jan 2027, ~11:20 EET)**
- Her request (app chat, 1 Jan): the week closes every Friday at 12, a screen shows each kid's coins and money, Saturday starts a new week from zero, the closed week stays saved and can be revisited. Confirmed by main as a permanent in-app setting, no retroactive closing, no manual zeroing.
- New: `weekStartStr/weekEndStr/weekTotals/weekSnapshot/closeWeeks/weekActivity/pendingReward/markRewardSeen`, `viewReward`, `viewRewards`, `rewardRowHtml`, `topIdOf`, `numAr/egpAr`.
- `yesterdayOpen()` now also requires that yesterday is in the **open** week, so the «أنجز الكل» «أمس» option disappears on Saturday morning.
- Tabs went from 4 to 5 (`repeat(5,1fr)`, `font-size:clamp(10px,2.7vw,13px)`); verified no clipping at 360 px.
- Tests (agent workspace): `/workspace/work/t1.js` (week maths, reward screen, read-only, tabs, «أمس» guard), `t2.js` (two-week gap, midnight rollover with the app open, PIN then reward, existing-data preservation), `live.js` (live site smoke test). Fake clock is injected by overriding `Date` from `localStorage.__fakeNow`; the Chrome driver is `cdp.js` (raw CDP over Node's built-in WebSocket, no npm install needed).

**VER 2027.01.01.1 — «أنجز الكل» bulk button (1 Jan 2027, ~01:00 EET)**
- Her request: mark every task «أنجز» in one tap for her kids (ملك and شدوى), except bath and exam.
- Today screen, above the task grid: `أنجز الكل` + a `النهاردة` / `أمس` switch (`أمس` only before 12:00 device time) + a badge counting the tasks it will mark + a note listing what is skipped.
- Bulk marking goes through the same `setMark()` as a manual tap: coins, day progress, week total and the prayer-penalty recompute all follow. Only unmarked tasks are touched, so pressing it twice changes nothing (second press toasts «مفيش مهام جديدة تتعلم»).
- Undo: after the bulk run a `تراجع` bar (the existing `showUndo`) restores the exact previous marks for that kid and day.
- Exclusions live in `S.settings.doneAllExclude` (default `['الاستحمام','الامتحان']`), matched as **substrings** of the task name. Settings has a panel «استثناءات أنجز الكل» to add a word, add a task by name, or remove any chip.
- New settings key is merged by `load()` for existing users (no migration needed). No new sounds: the bulk uses the existing `right` (and `done` when the day completes).


**VER 2026.12.29.3 — revert of the rejected .2 (29 Dec 2026, ~18:00 EET)**
- Her words: «لأ رجعه زي ما كان قبل اخر تعديل». VER 2026.12.29.2 (lock screen stopped hiding `#app`, «التطبيق مقفول» badge, global error card, render/sound try-catch) was **rejected by the user and rolled back the same evening**.
- `.3` is **byte-for-byte the `.1` code** (`git show a91de4c:app/{app.js,index.html,sw.js}`) with only the three release numbers changed: `VER = '2026.12.29.3'`, `?v=2026.12.29.3` on both script tags, `CACHE = 'stars-home-v31'`. Nothing else differs — do not re-apply the `.2` hardening without her explicit ask.
- Why it was rolled back: the «black screen» she reported was the PIN lock screen (verified by reproducing it in the live app where a test PIN was set), not a crash, and she wants the app exactly as it was. If a real crash ever shows up, get her approval before changing anything.

**VER 2026.12.29.1 — adhan removed + richer light theme (29 Dec 2026)**
- Adhan deleted end-to-end (audio buffers, loader, settings select «صوت الأذان», mute switch, both test buttons, About attribution, in-app playback on the prayer alert). Prayer alert keeps the OS notification and only a «تم» button. Reward sounds untouched.
- Light theme: new palette variables plus `body.light` overrides for tabs, panels, hero, pills, kid cards, task cards, day chips, faces, ranking rows, buttons, badges, switches. Layout unchanged, dark theme unchanged.

**VER 2026.12.28.27 — PIN lock, merged cleaning task, prayer penalties (28 Dec 2026)**
- 4-digit PIN lock (PBKDF2-SHA256, hashed, no backdoor, forgot = restore backup or typed wipe).
- `migrateTasks()` merged «تنظيف» + «ترتيب المكان» into «التنظيف وترتيب المكان» keeping old marks.
- Prayer penalty engine (−2 / −10 / −25, week-first decomposition, removable ledger) and the per-kid balance line in coins + EGP.

## 9. Known leftovers / open items

- `app/adhan-p1..p4.js` are still in the repo but unreferenced and not cached. Safe to delete.
- GitHub web upload rejects binary files (mp3) at commit; text/base64 only.
- `README.md` at the repo root still describes the old app; the app itself is documented here.
- No analytics, no backend, no scheduled jobs. Nothing server-side to maintain.
