# Week 12 — Lab report

**Name:** Artem Guchshin
**Group:** Monday16-19
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | new |
| Baseline commit — Part 1, step 5 | 5f3cdb7 |
| Code-based stack (language, framework, test runner) | Plain HTML and JavaScript; no framework or test runner |
| Low-code builder | Appsmith, Free cloud plan |
| Assistant (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | GPT-6 (version not displayed) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 057a4ab |
| The availability function (file and name) | `app/index.html`, inline click handler on `#check` |
| The booking data the page holds now | One fictional booking, B1 from 10:00 to 11:00; no B2 yet. |
| The behaviour I expect, in one sentence | Clicking Check availability compares the requested interval with B1 and displays Available or Unavailable when it overlaps B1. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

`````text
none: this fresh plain HTML/JavaScript starting point has no existing checks or test runner.
Command used to run the page: `python -m http.server 8765`
Real server output:
::ffff:127.0.0.1 - - [06/Dec/2026 14:53:25] "GET /app/ HTTP/1.1" 200 -
::ffff:127.0.0.1 - - [06/Dec/2026 14:53:27] code 404, message File not found
::ffff:127.0.0.1 - - [06/Dec/2026 14:53:27] "GET /favicon.ico HTTP/1.1" 404 -
::ffff:127.0.0.1 - - [06/Dec/2026 14:53:58] "GET /app/ HTTP/1.1" 200 -
::ffff:127.0.0.1 - - [06/Dec/2026 14:53:58] code 404, message File not found
::ffff:127.0.0.1 - - [06/Dec/2026 14:53:58] "GET /favicon.ico HTTP/1.1" 404 -
```

### 2.3 The baseline screenshot

The real browser screenshot `evidence/baseline.png` shows the running initial Room A-101 checker with its single B1 booking, start-time and duration controls, and the initial prompt. It was captured at 1280 × 900 after the local page returned HTTP 200.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check a future room start time and duration against the fixed bookings, so that I can see availability and a clear reason without changing existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` time inputs; if start is not later than now, show `past_time` and a clear prompt. | Text inputs for `start` and `now`; if start is not later than now, show `past_time` and a clear prompt. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number input; reject non-whole, nonpositive, or over-120 values with the prescribed reason code. | Number input `durationMinutes`; same validation and reason codes. |
| SC3 | Overlapping bookings are unavailable. | Check `start < booking.end` and `end > booking.start` against B1 and B2; show `overlap` if true. | Same overlap expression against static B1 and B2 data; show `overlap` if true. |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; if yes, show `room_blocked`. | `roomBlocked` switch; if on, show `room_blocked`. |
| SC5 | Display a clear decision without changing existing bookings. | Show `isAvailable`, `reasonCode`, and a readable message; keep bookings constant. | Text outputs for `isAvailable`, `reasonCode`, and message; bookings are fixed data and checks do not write to them. |
| SC6 | Invalid input receives understandable feedback. | Validate time and duration inputs in the page and show a specific clear message. | Validate text time and numeric duration inputs in the workflow and show a specific clear message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| start | time `HH:MM`, same day | HTML time input with id `start` | Appsmith Input text widget, validated as `HH:MM` |
| durationMinutes | whole number of minutes | HTML number input with id `duration` | Appsmith Input widget with Number data type |
| `roomBlocked` | yes / no | checkbox `id="blocked"` | Appsmith Switch widget |
| `now` | time `HH:MM`, same day | `<input type="time" id="now">`, default `09:00` | Appsmith Input text widget, default `09:00`, validated as `HH:MM` |
| `bookings` | fixed list: B1 10:00–11:00; B2 14:00–15:00 | Constant JavaScript array in the availability calculation | Static JavaScript object data in the app, not editable by the check form |
| `isAvailable` | boolean `true` / `false` | Plain-text result output | Appsmith Text widget bound to the result |
| `reasonCode` | one of the six exact codes | Plain-text result output | Appsmith Text widget bound to the result |
| `message` | clear student-facing sentence | Plain-text result output | Appsmith Text widget bound to the result |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/validation.js` — `SmartCampusValidation.validateRequest` | Checks HH:MM times, positive whole-minute duration, end-of-day bound, future start, and 120-minute maximum in contract order. |
| Availability calculation | `app/availability.js` — `SmartCampusAvailability.checkAvailability` | Holds immutable B1/B2 data and applies blocked-room and strict overlap rules, returning all three outputs. |
| UI display | `app/index.html` and `app/ui.js` — submit handler | Collects the four inputs and writes `isAvailable`, `reasonCode`, and message with `textContent`; responsive layout. |

### 4.2 How to run it

```text
From the project root: python -m http.server 8765
Open http://127.0.0.1:8765/app/
Run tests from the project root: node --test app/tests.cjs
```

### 4.3 The implementation prompt and the answer

The shared contract supplied was README §3: the fixed data, SC1–SC6, field names, rule order, reason codes, and T1–T8.

What I sent, exactly (the deck's prompt with [environment] replaced):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (plain HTML/JavaScript). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code is long):

```text
Implemented a plain HTML/JavaScript checker with separate validation, availability calculation, and UI display files. It uses fixed, immutable fictional bookings B1 and B2, applies the contract's validation and availability rule order, and displays isAvailable, reasonCode, and a plain-text message. The responsive layout was adjusted after the first narrow capture showed horizontal overflow.

Files:
- app/validation.js: validates HH:MM times and duration, returning invalid_time, past_time, or too_long in contract order.
- app/availability.js: holds immutable B1/B2 data and returns room_blocked, overlap, or available with the decision and message.
- app/index.html and app/ui.js: provide responsive controls and render output using textContent.
- app/tests.cjs: dependency-free Node tests for T1–T8.

Limitations: the data and current time are fictional and local to this page; there is no login, persistence, or production database.

Test command: node --test app/tests.cjs
✔ T1: a free interval is available (1.2877ms)
✔ T2: an overlapping interval is unavailable (0.1502ms)
✔ T3: a blocked room is unavailable (0.141ms)
✔ T4: zero duration is invalid (0.993ms)
✔ T5: a duration over 120 minutes is too long (0.2756ms)
✔ T6: a past start is rejected (0.2536ms)
✔ T7: an interval touching B2 does not overlap (0.1446ms)
✔ T8: checks do not mutate the fixed bookings (1.0838ms)
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 113.9477
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/validation.js` | Added input parsing and ordered validation | accept | It follows the contract and returns clear validation messages. |
| `app/availability.js` | Added fixed B1/B2 data and deterministic availability rules | accept | It preserves the touching-time boundary and does not mutate bookings. |
| `app/index.html` | Replaced baseline form with the Week 12 controls and responsive page | accept | It exposes the required inputs and outputs and fits the narrow capture. |
| `app/ui.js` | Added submit handling and plain-text output rendering | accept | It keeps presentation separate and uses `textContent` for output. |
| `app/tests.cjs` | Added eight dependency-free tests | accept | The real `node --test` run passed T1–T8. |

### 4.5 Desktop and narrow screens

`evidence/code-desktop.png` shows the completed page at 1280 px. `evidence/code-narrow.png` shows a 476 CSS-pixel viewport using the browser's narrow-window minimum; fields stack and the complete card stays visible. The first 390-pixel capture clipped horizontally, so I bounded the mobile layout and recaptured at the browser's 476 CSS-pixel minimum.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Appsmith Cloud, app `Smart Campus Room Checker` |
| Plan (must be a free one: say so) | Free cloud plan ($0) |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `lowcode/appsmith-export.json`, exported Appsmith application configuration; working example screenshot: `evidence/lowcode-working.png` |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Input1`, text input, initial value `11:30`; `JSObject1.check` validates `HH:MM`. |
| Duration control | `Input2`, Number input, initial value `60`, minimum `0`, maximum `1440`; the workflow requires a positive whole number and applies the 120-minute limit. |
| Room-status control | `Switch1`, “Room is blocked”, default off. |
| Current-time control | `Input3`, text input, initial value `09:00`; `JSObject1.check` validates `HH:MM`. |
| Bookings data (where B1 and B2 live) | Fixed values in `JSObject1.check`: B1 600–660 minutes and B2 840–900 minutes; `Text1` shows the corresponding clock times. The check does not edit bookings. |
| Availability workflow (the rules, in order) | Invalid time/duration or end after midnight → `invalid_time`; start not later than now → `past_time`; duration over 120 → `too_long`; blocked switch → `room_blocked`; strict interval overlap → `overlap`; otherwise → `available`. |
| Expressions or scripts (paste each one) | `JSObject1.check()` is the button action. The full JavaScript function and Text2 expression are below. |

`JSObject1.check`:

```javascript
async check() {
  const time = s => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s)
    ? Number(s.slice(0, 2)) * 60 + Number(s.slice(3)) : null;
  const start = time(Input1.text), now = time(Input3.text);
  const duration = Number(Input2.text);
  let r;
  if (start === null || now === null || Input2.text === '' || !Number.isInteger(duration) || duration <= 0 || start + duration > 1440) {
    r = { isAvailable: false, reasonCode: 'invalid_time', message: 'Enter valid times and a positive whole duration ending by midnight.' };
  } else if (start <= now) {
    r = { isAvailable: false, reasonCode: 'past_time', message: 'The requested start time must be later than the current time.' };
  } else if (duration > 120) {
    r = { isAvailable: false, reasonCode: 'too_long', message: 'The duration cannot exceed 120 minutes.' };
  } else if (Switch1.isSwitchedOn) {
    r = { isAvailable: false, reasonCode: 'room_blocked', message: 'The room is currently blocked.' };
  } else {
    const end = start + duration;
    const b = [{ id: 'B1', start: 600, end: 660 }, { id: 'B2', start: 840, end: 900 }];
    const o = b.find(x => start < x.end && end > x.start);
    r = o
      ? { isAvailable: false, reasonCode: 'overlap', message: 'The request overlaps booking ' + o.id + '.' }
      : { isAvailable: true, reasonCode: 'available', message: 'The requested time is available.' };
  }
  await storeValue('isAvailable', r.isAvailable);
  await storeValue('reasonCode', r.reasonCode);
  await storeValue('message', r.message);
  return r;
}
```

`Text2` expression:

```text
{{ "isAvailable: " + (appsmith.store.isAvailable ?? "—") + "\nreasonCode: " + (appsmith.store.reasonCode || "—") + "\n" + (appsmith.store.message || "Enter a start time and duration, then check availability.") }}
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| none | All six acceptance criteria are implemented. T1–T7 outcomes were exercised in the live editor, and the static booking values remain B1 10:00–11:00 and B2 14:00–15:00. |

### 5.4 Incomplete, mocked or simulated

None. The app is a real Appsmith draft and its button executes the JavaScript Object. B1 and B2 are the assignment's fixed fictional bookings, held as static values as required; there is no external database or connector. The real working screen is captured in `evidence/lowcode-working.png`.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | start=11:30, durationMinutes=60, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Available · `available` | `true` · `available` | PASS | `true` · `available` | PASS |
| T2 | start=10:30, durationMinutes=60, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Unavailable · `overlap` | `false` · `overlap` | PASS | `false` · `overlap` | PASS |
| T3 | start=11:30, durationMinutes=60, roomBlocked=yes, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Unavailable · `room_blocked` | `false` · `room_blocked` | PASS | `false` · `room_blocked` | PASS |
| T4 | start=11:30, durationMinutes=0, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | validation error · `invalid_time` | `false` · `invalid_time` | PASS | `false` · `invalid_time` | PASS |
| T5 | start=11:30, durationMinutes=121, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | validation error · `too_long` | `false` · `too_long` | PASS | `false` · `too_long` | PASS |
| T6 | start=08:00, durationMinutes=30, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | validation error · `past_time` | `false` · `past_time` | PASS | `false` · `past_time` | PASS |
| T7 | start=13:00, durationMinutes=60, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Available · `available` | `true` · `available` | PASS | `true` · `available` | PASS |
| T8 | Run T1–T7, then inspect bookings | Still exactly B1 10:00–11:00 and B2 14:00–15:00 · `unchanged` | unchanged — B1 10:00–11:00 and B2 14:00–15:00 | PASS | unchanged — B1 10:00–11:00 and B2 14:00–15:00 after T1–T7 | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not recorded | not recorded |
| Implementation | not recorded | not recorded |
| Debugging | not recorded | not recorded |
| Testing | not recorded | not recorded |

I estimate that the work took about 180 minutes total across both builds. I did not record a build-by-build or phase-by-phase split, so these totals cannot support a measured speed comparison.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 known | 0 known |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review source changes directly and rerun `node --test app/tests.cjs`. | Review the visual editor and JavaScript Object, then rerun the T1–T8 cases; inspect the exported JSON for the saved configuration. |
| How it is exported | The HTML, JavaScript and test files are already in `app/`. | Use Appsmith's Export application action to create `lowcode/appsmith-export.json`. |
| How it is version-controlled | Commit the readable project source and tests in Git. | Commit the exported JSON in Git; visual edits are reviewed in Appsmith and JSON changes can be compared, though the export is less direct to review than source files. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8 of 8 acceptance tests, according to §6. | measured |
| The code build's separated source files were easier for me to inspect than the Appsmith editor configuration. | impression |
| The work took about 180 minutes overall, estimated retrospectively without phase or build timings. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Checked HH:MM and duration validation; confirmed the code page writes results with `textContent`. In Appsmith, checked the ordered JS validation and Text2 result binding. | ok | ok | `app/validation.js`, `app/ui.js`, `lowcode/appsmith-export.json`, `evidence/security-code.png`, `evidence/security-lowcode.png` |
| Permissions and public sharing | The code build ran only on localhost. Appsmith's Share dialog showed public access off; no invites or deployment were made. Workspace membership grants access to workspace apps; I did not inspect other members. | ok | ok | Local URL `127.0.0.1:8765`; `lowcode/appsmith-export.json` has `isPublic: false`; Share dialog public toggle was off. |
| Secrets | Searched the project source and export for credentials and key-like strings. No user-provided secrets or tokens are used; the Appsmith app has no configured connector credentials. The Appsmith editor itself displayed its own invisible CAPTCHA component, which is not configured by or included as a key in the app export. | ok | ok | `app/`; `lowcode/appsmith-export.json`; sanitized evidence screenshots |
| Connector access | Both builds use only fixed fictional booking values; neither calls a database or API. | n/a | n/a | `lowcode/appsmith-export.json` has an empty `datasourceList`; code booking values are in `app/availability.js`. |
| Dependency and platform updates (SCA) | Ran `npm audit --prefix app`; npm returned `ENOLOCK` because this dependency-free app has no lockfile. Appsmith Cloud is vendor-managed; Appsmith's [managed hosting guidance](https://docs.appsmith.com/getting-started/setup/best-practices) assigns platform maintenance to Appsmith. | n/a | n/a | No `package.json` or lockfile; `npm audit` output was `ENOLOCK`; no custom libraries in the Appsmith export; [Appsmith managed hosting guidance](https://docs.appsmith.com/getting-started/setup/best-practices). |
| Safe manual runtime checks (DAST) | Typed `abc`, `-5` and `<img src=x onerror=alert(1)>` into my own running builds. Code's number/time controls rejected nonnumeric markup; `-5` returned `invalid_time`. Appsmith returned `invalid_time` for the attempted invalid values; the markup stayed text, no image was inserted and no alert opened. | ok | ok | `evidence/security-code.png`, `evidence/security-lowcode.png`; `app/ui.js` uses `textContent`; Appsmith export and live editor result |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: every T1–T8 verdict is PASS on both builds. These are the assignment's eight cases only. |
| Build and repair time | Not measured by phase | Not measured by phase | §7.1 records a retrospective estimate of about 180 minutes total, without a build or phase split. |
| Customization | Directly edit the plain HTML and JavaScript files. | Adjust widgets visually and rules in the JavaScript Object; configuration remains tied to Appsmith's export format. | `app/`; `lowcode/appsmith-export.json`; §7.3. |
| Security controls | Browser input constraints, explicit validation, and `textContent`; served only locally during this lab. | JavaScript validation and a text output; app public access off and no datasource configured. Neither build received a production security assessment. | §8; `app/validation.js`, `app/ui.js`, `lowcode/appsmith-export.json`. |
| Versioning / portability | Plain project files and tests can be reviewed and committed directly. | Appsmith export JSON can be committed, but restoring/editing it depends on Appsmith and its export schema. | §7.3; `lowcode/appsmith-export.json`. |
| Ongoing cost | No paid tools or application dependencies used; hosting was not used or priced. | Appsmith Free Cloud plan used at $0; future plan limits or changes were not assessed. | §1; [Appsmith pricing](https://www.appsmith.com/pricing). |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Context supplied: the shared contract in §3, the T1–T8 observed results in §6, the effort and review information in §7, and the security checklist in §8.

Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
Both builds passed all eight listed acceptance cases. That supports correctness for the tested inputs and fixed bookings, but it does not establish production readiness, concurrent-request behavior, or behavior outside T1–T8.

The code build is easier to inspect as ordinary source files: validation, availability rules, UI output, and tests are separate. Appsmith also exposes its JavaScript rule and widgets for review, but its exported JSON is less direct to read and depends on the Appsmith format for restoration.

Both builds use explicit validation and plain-text output. The code page writes results through textContent; the Appsmith result comes from a text expression. The local hostile-input checks returned validation errors without creating an image or alert. The Appsmith app is not public and has no datasource, but workspace members may have access under workspace roles. Neither build was deployed for production or security-tested beyond this lab's own inputs.

The code build has no third-party packages or lockfile, so npm audit could not run. Appsmith Cloud is vendor-managed; this lab did not independently verify its patch level. The Appsmith export is useful for backup and version control, but its portability outside Appsmith was not demonstrated.

The code build used no paid hosting or dependencies. Appsmith's Free Cloud plan was used at $0. No phase-level time records are available, so the evidence does not support a claim that one build was faster. For a small fixed-data checker, I would favor the code build for direct review and portability, while keeping the Appsmith build as a working alternative if its editor workflow is preferred.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed all eight listed cases. | Compared every verdict in §6 with the recorded code test output and Appsmith run results. | confirmed |
| The Appsmith app is not public and has no datasource. | Checked the Share dialog's public toggle and `exportedApplication.isPublic`; parsed `datasourceList` in the exported JSON (empty). | confirmed |
| Plain source files are more direct to review and move than the Appsmith export JSON. | Inspected the separated `app/` files and the Appsmith JSON export. This is a maintainability judgment; portability outside Appsmith was not tested. | plausible |

### 9.4 My recommendation

**Recommended:** code-based

I recommend the code-based build for this fixed-data checker. Both versions passed 8/8 cases, so correctness alone does not distinguish them. The code version is split into validation, availability, and UI files, and the hostile-input check confirmed textContent output. Appsmith also passed and its public switch was off, but the build depends on Appsmith's editor and export format. I cannot claim a time advantage: the phase split was not recorded, and §7.1 only has an estimated 180-minute total.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L7 | The retrospective estimate was about 180 minutes total across both builds, but the setup, implementation, debugging, and testing phase split was not recorded. I have not invented per-phase times. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

I produced the plain HTML/JavaScript build, its tests, and the Appsmith rule script. The first Appsmith editing attempt put code into the result widget by mistake; I corrected that binding before exporting and tested the actual button. T2 returned `overlap` in both builds. T7 returned `available` when the requested interval ended exactly as B2 began, confirming the touching-time rule. I also tried `abc`, `-5`, and an image-with-onerror string in each app. Invalid values returned `invalid_time` or were blocked by browser controls; no image or alert appeared. Both builds passed T1–T8, and the static B1/B2 data stayed unchanged. I estimate roughly 180 minutes overall, but phase times were not recorded, so I cannot claim either approach was faster. `npm audit` reported `ENOLOCK` because the code app has no lockfile.

