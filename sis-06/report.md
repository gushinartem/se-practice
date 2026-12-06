# SIS #06 — Report

**Name:** Artem Guchshin
**Group:** Monday 16-19
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | DueDate Task List: stores a task only when its due date is today or later. |
| The feature (one line) | Add a task with a required title and valid, non-past due date. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript, plain HTML/CSS/JS in a browser |
| Low-code platform and plan | Google Sheets, free Google account (planned; verify on use) |
| Assistant (tool) | ChatGPT (Codex) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | Windows 10.0.19045; ChatGPT in-app browser (version not displayed); VS Code 1.148.0; Node.js v24.22.0; Python 3.14.7. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

A student who keeps a short personal task list needs a quick way to record work and its due date without accidentally accepting a date that has already passed. DueDate Task List has one feature: add one task with a title and a due date. The user enters both values and submits them. The application checks the title and date, then either confirms that the task was added or explains why it was rejected. A valid title is non-empty after trimming whitespace and no longer than 100 characters. A valid due date is a real calendar date in YYYY-MM-DD form that is today or later, using the computer local date. The same contract will be implemented in a small browser app and a Google Sheets configuration on a free account, using fictional sample tasks only. In scope are input validation, a clear success or error message, and retaining accepted tasks during the active session or sheet. Repeating a submission is treated as two separate add actions; no hidden deduplication rule is intended. If the task list cannot be saved, the user should receive an error and the task must not be reported as saved. Out of scope are accounts, sharing, reminders, editing or deleting tasks, synchronization, notifications, and real student records. This is a single-user practice feature, not a production task manager.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A non-empty title of at most 100 characters and the current date are accepted and the task appears in the list. | normal | Submit a valid title and the current date. |
| AC2 | A valid title and a future date are accepted and shown with the entered date. | normal | Submit a valid title with a later date. |
| AC3 | An empty or whitespace-only title is rejected, with no task added. | invalid input | Submit a blank title. |
| AC4 | An invalid or past date is rejected with an explanation, and no task is added. | invalid input | Submit an impossible date and a past date. |
| AC5 | If storage fails, the app shows a save error and does not report the task as saved. | failure | Make task storage unavailable and submit valid data. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Title: text, 1 to 100 characters after trimming; due date: YYYY-MM-DD real calendar date, today or later in local time. |
| Outputs | On success, confirmation and the task title/date appear in the list. On rejection, a specific message appears and the list is unchanged. |
| Rules | Trim title; reject empty or over 100 characters. Strictly parse date; reject missing, malformed, impossible, or past dates. Add once per valid submission. A save failure must not claim success. |
| Error feedback | Explain missing/long title, missing/invalid/past date, or save failure; do not add a task on error. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | title=Read chapter, due=today | Accepted; one task appears. |
| 2 | title=blank, due=today | Rejected: enter a title; no task appears. |
| 3 | title=Submit lab, due=yesterday | Rejected: due date cannot be in the past; no task appears. |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js`: `validateTask` | Trims and checks title length; strictly checks calendar date and rejects past dates. |
| Core logic | `code/logic.js`: `addTask` | Adds one valid task and handles a storage callback failure without claiming success. |
| User-facing output | `code/app.js`, `code/index.html` | Renders accepted tasks as text, shows feedback, and saves to browser local storage. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
python -m http.server 8000
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-task-added.png` shows the browser app after adding the fictional task “Read chapter” with a due date of 2026-12-06.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked for the simplest browser implementation of the Task 1 contract with validation, core logic, and display separated. | Kept the app dependency-free and aligned it with the defined contract. |
| 2 | edit | Added a strict local-calendar date check and made persistence injectable in the core logic. | This avoids accepting impossible dates and allows a real save-error path. |
| 3 | decision | Used local storage and safe `textContent` rendering for a single-user demo. | It provides persistence without accounts, a server database, or HTML injection. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `DueDate Task List - SIS 06.csv`; live sheet link and export notes in `lowcode/README.md` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | One title per row in column A and a date in column B; the sample uses a real date value. |
| Rules | Column C checks trimmed title is 1–100 characters; rejects an empty, non-date, or past due date. It reports a row as added only after all checks pass. |
| Outputs | Column C shows `Added: <title> - due <date>` or a specific title/date error. Rows 2–20 have a status formula prefilled. |
| Sample data | Row 2 is the valid “Read chapter” example; row 3 is a blank title; row 4 is the past-date “Submit lab” example. Rows 5–6 demonstrate impossible and missing dates. |
| Expressions | A per-row `IF` formula combines `TRIM`, `LEN`, `ISNUMBER`, `TODAY` and `TEXT`; see formula screenshot and live sheet link in `lowcode/README.md`. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| CSV export contains calculated values and does not preserve formulas. | The private live sheet is the formula source; `lowcode/README.md` links it and the formula screen is in `evidence/lowcode-rules-formula.png`. |
| A formula-only sheet cannot reliably detect a Google service-side write failure or guarantee a failed write was not saved. | No formula workaround was used; Task T8 is not runnable faithfully in this platform and is labelled incomplete below. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

Incomplete: the sheet cannot expose a reliable service-side save-failure outcome using formulas alone. This behavior is not mocked; T8 is `NOT RUN` for low-code with this reason. The formula does not update automatically below row 20 unless copied down.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | title=Read chapter, due=2026-12-06 (today) | One task added and success shown. | `Added “Read chapter”.`; a new matching task row appeared. | PASS | `Added: Read chapter - due 2026-12-06` in C2. | PASS |
| T2 | boundary | Title `x` (1 char), `y` repeated 100 times, blank title, `z` repeated 101 times; due=2026-12-06. | Endpoint lengths accepted; out-of-range lengths rejected, without adding tasks. | Lengths 1 and 100 added. Empty was blocked by browser required feedback (`Please fill out this field.`); length 101 showed `Title must be 100 characters or fewer.` No rejected task appeared. | PASS | Lengths 1 and 100 showed Added; empty and 101 showed `ERROR: title must be 1-100 characters`. | PASS |
| T3 | boundary | `Today boundary` due=2026-12-06, `Tomorrow boundary` due=2026-12-07, `Yesterday boundary` due=2026-12-05. | Today/tomorrow accepted; yesterday rejected without adding a task. | Today and tomorrow added; yesterday showed `Due date cannot be in the past.` and was not added. | PASS | Today/tomorrow showed Added; yesterday showed `ERROR: due date cannot be in the past`. | PASS |
| T4 | invalid | title=three spaces, due=2026-12-06 | Title validation message; list unchanged. | `Enter a task title.`; list unchanged. | PASS | `ERROR: title must be 1-100 characters`; no Added result. | PASS |
| T5 | invalid | title=Impossible date, due=2026-02-30 | Invalid date message; list unchanged. | Validation function returned `Enter a real calendar date.`; core logic did not add a task. | PASS | `ERROR: enter a real date` in C15. | PASS |
| T6 | repeated | Submit title=Repeat same, due=2026-12-06 twice. | Two accepted submissions produce two list entries. | Both submissions showed Added; two `Repeat same` rows appeared. | PASS | Rows 16 and 17 each showed `Added: Repeat same - due 2026-12-06`. | PASS |
| T7 | error | title=No date, due date empty. | Required-date error; no task added. | Browser required feedback showed `Please fill out this field.`; no task added. | PASS | `ERROR: enter a due date` in C18; no Added result. | PASS |
| T8 | error | Attempt to add title=Storage failure, due=2026-12-06 while persistence fails. | Save error; no success message and no task reported saved. | Injected storage callback threw; core returned `Could not save the task. Please try again.` and did not return an added task. | PASS | Not run: formulas cannot reliably inject or observe a Google service-side save failure. | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
