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

```text
none: this fresh plain HTML/JavaScript starting point has no existing checks or test runner.
Command used to run the page: `python -m http.server 8765`
Real server output:
`GET /app/ HTTP/1.1` 200; `GET /favicon.ico HTTP/1.1` 404 (no favicon is included).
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
| `start` | time `HH:MM`, same day | `<input type="time" id="start">` | Appsmith Input text widget, validated as `HH:MM` |
| `durationMinutes` | whole number of minutes | `<input type="number" id="duration">` | Appsmith Input widget with Number data type |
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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | start=11:30, durationMinutes=60, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Available · `available` | | | | |
| T2 | start=10:30, durationMinutes=60, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Unavailable · `overlap` | | | | |
| T3 | start=11:30, durationMinutes=60, roomBlocked=yes, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Unavailable · `room_blocked` | | | | |
| T4 | start=11:30, durationMinutes=0, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | validation error · `invalid_time` | | | | |
| T5 | start=11:30, durationMinutes=121, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | validation error · `too_long` | | | | |
| T6 | start=08:00, durationMinutes=30, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | validation error · `past_time` | | | | |
| T7 | start=13:00, durationMinutes=60, roomBlocked=no, now=09:00, bookings=B1 10:00–11:00 and B2 14:00–15:00 | Available · `available` | | | | |
| T8 | Run T1–T7, then inspect bookings | Still exactly B1 10:00–11:00 and B2 14:00–15:00 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->

