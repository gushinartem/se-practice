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
| T7 | error | title=No date, due date empty. | Required-date error; no task added. | Before the fix, the previous success remained beside `Please fill out this field.` After the fix, `Enter a due date.` replaced it; no task added. | PASS | `ERROR: enter a due date` in C18; no Added result. | PASS |
| T8 | error | Attempt to add title=Storage failure, due=2026-12-06 while persistence fails. | Save error; no success message and no task reported saved. | Injected storage callback threw; core returned `Could not save the task. Please try again.` and did not return an added task. | PASS | Not run: formulas cannot reliably inject or observe a Google service-side save failure. | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I reviewed the five code files in this chat in read-only mode and did not ask for or apply edits during the review. SHA-256 hashes of `code/validate.js`, `code/logic.js`, `code/app.js`, `code/index.html` and `code/README.md` were identical before and after. I did not run `git status` because my workflow explicitly forbids all Git commands.

What you sent, exactly:

```text
Review the files in code/ without making any automatic changes. You may not modify files. Evaluate correctness, security, maintainability, testing and failure handling. List candidate findings with the relevant file and code location, the condition that triggers each one, its impact, and a concrete way to verify it. Do not assume a suspected issue is real; mark uncertain points for independent verification.
```

The answer, pasted unedited:

```text
Read-only candidate review:

1. Correctness: `code/validate.js` uses `cleanTitle.length` for the 100-character limit. JavaScript counts UTF-16 code units, so a title containing 51 emoji may be rejected even though it has only 51 visible Unicode characters. Check with a non-BMP title.
2. Failure handling: `code/app.js` checks that parsed saved data is an array but not that its entries are valid task objects. `render()` dereferences `task.title`; a stored array such as `[null]` may stop the app at startup. Try that stored value.
3. Failure handling: the form's `required` fields can block the submit event before the handler updates `#message`. After a successful submission, omit the date and check whether the previous success message remains beside the browser's required-field prompt.
4. Security: check whether a title containing markup could execute when displayed. If the renderer inserts it as HTML, this could be stored XSS; verify the DOM-writing method.
5. Security: tasks are saved in `localStorage`, which other scripts running on the same origin can read. This matters if users put sensitive information in task titles; check the scope and data sensitivity.
6. Testing: `code/README.md` only documents starting the server, and there is no automated code test command or test file under `code/`. The manual common cases should be kept reproducible and compared with the report.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Title limit may reject short emoji titles | correctness | Ran the validator with 51 emoji | confirmed | `code/validate.js:5` rejects it although it contains 51 Unicode code points; the stated limit is 100 characters. |
| 2 | Malformed saved array entry can crash startup | failure handling | Ran `code/app.js` with local storage value `[null]` and a minimal DOM stub | confirmed | `code/app.js:11,17-22` accepted the array then threw `TypeError: Cannot read properties of null (reading 'title')`. |
| 3 | A stale success message remains when native required validation blocks submit | failure handling | Repeated T7 after a successful add in the browser | confirmed | `code/index.html:29-31` uses `required`; `code/app.js:26-34` updates the message only on `submit`. The browser showed “Please fill out this field.” while the prior “Added” message remained. |
| 4 | A markup title can execute as HTML in the task list | security | Opened the task rendering code | unsupported | `code/app.js:21` assigns the title through `textContent`, not an HTML parser. |
| 5 | Task titles are not isolated from other same-origin scripts | security | Opened the persistence reads and writes | plausible | `code/app.js:9,31` stores titles in same-origin `localStorage`; no malicious same-origin script is part of this app, and the data is fictional. |
| 6 | No automated code test command is documented | testing | Opened `code/README.md` and listed `code/` and `tests/` | confirmed | `code/README.md` has no test command; `code/` contains no test runner. The required manual suite is recorded in T1–T8. |

### 6.3 The first fix

**Finding:** #2

**What I changed, and why:** I validate that saved JSON is an array of task objects with string titles and due dates before rendering. Invalid saved data now shows the existing load-error message and starts with an empty in-memory list instead of crashing.

The manual diff (Git commands are not run in this workflow):

```text
if (stored) tasks = JSON.parse(stored);
- if (!Array.isArray(tasks)) tasks = [];
+ if (!Array.isArray(tasks) || tasks.some((task) =>
+   !task || typeof task.title !== "string" || typeof task.dueDate !== "string")) {
+   throw new Error("Saved task data has an invalid shape.");
+ }
  } catch {
+   tasks = [];
    message.textContent = "Saved tasks could not be loaded; new tasks may still be added for this session.";
```

The re-test (the real output, or the T-cases run again and their results):

```text
Loaded without crash; tasks rendered=0; message=Saved tasks could not be loaded; new tasks may still be added for this session.
```

### 6.4 The second fix

**Finding:** #3

**What I changed, and why:** Added a capture-phase `invalid` handler on the form so native `required` validation updates the live status message. This prevents an earlier success message from remaining visible when submission is blocked.

The manual diff (Git commands are not run in this workflow):

```text
- // Before the fix, there was no form-level invalid-event handler.
  }

+ form.addEventListener("invalid", (event) => {
+   message.textContent = event.target.name === "dueDate" ? "Enter a due date." : "Enter a task title.";
+   message.dataset.kind = "error";
+ }, true);

  function render() {
```

The re-test (the real output, or the T-cases run again and their results):

```text
Browser retest: after a successful add, submitting with the due date empty showed the native `Please fill out this field.` prompt and the live status `Enter a due date.`. The previous success text was gone and no task was added. T7 passes after the fix.
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional task titles and due dates in browser local storage and the private Google Sheet; task-list integrity and availability. No credentials or sensitive records are intended. |
| Trust boundaries | User input crosses into browser validation and local storage; sheet entries are processed by formulas inside the Google account. Same-origin scripts can access local storage; Sheet access is controlled by Google sharing settings. |
| Attack surfaces | Title and date inputs, stored JSON, DOM rendering, spreadsheet cells/formulas, CSV export, and the Sheet sharing setting. |
| Likely misuse | Enter markup or oversized/invalid values; alter saved JSON; put sensitive real records in a demo; or accidentally enable broad Sheet sharing. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Checked `code/validate.js`, `code/app.js`, and the title/date form; also inspected the Sheet formula results. | ok | Empty/long titles and malformed, missing, and past dates produce errors; accepted task text is rendered via `textContent`. The app rejects malformed saved task entries. |
| Injection or XSS | Submitted `<img src=x onerror=alert(1)>` to the local app and inspected the DOM-writing code. | ok | The title appeared literally in the task list, no JavaScript dialog appeared, and `code/app.js:30` uses `textContent`. |
| Permissions | Inspected the static app and the Sheet's sharing dialog. | ok | The app has no multi-user account model; the spreadsheet's sharing panel listed only its owner. |
| Public sharing | Read the Google Sheet sharing panel without changing settings. | ok | General access was “Restricted”; the panel said only users with access can open the link. |
| Secrets | Searched `code/` and `lowcode/` for API keys, passwords, tokens, client secrets, and authorization strings. | ok | No matches; the code has no external API calls or credential files. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Read source code for unsafe input/output patterns before execution. | Inspected `code/` and searched for `innerHTML`, `outerHTML`, `eval`, `document.write`, `fetch`, and `XMLHttpRequest`; task output uses `textContent`. | No unsafe rendering or dynamic-code pattern found in the app source. |
| DAST | Ran the app and supplied hostile or invalid inputs to observe runtime behavior. | Tested only `http://localhost:8000`: markup title, a 10,000-character title, and `-1` as a due-date value through validation. | Markup remained literal with no dialog; oversized title was rejected; `-1` returned `Enter a valid due date.` |
| SCA | Checked third-party package dependencies for known vulnerable versions. | Not applicable to the code app: no package manifest or third-party dependencies are present. | n/a — the app uses browser APIs only; the low-code service itself is hosted by Google and was not scanned. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The coding assistant could read and change project files and run local commands. The Task 5 review was explicitly read-only and code hashes matched before and after. Browser inputs are stored in local storage or the private Sheet; no LLM or API receives them. If an AI feature is added later, task text must be treated as untrusted data rather than model instructions.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 15 | 15 |
| Implementation | 35 | 35 |
| Debugging | 20 | 15 |
| Testing | 20 | 25 |

The student supplied a total of 180 minutes and asked me to allocate it across these phases. The split above is an estimate; phase-by-phase stopwatch times were not recorded.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 7/8 | §5: code passed T1–T8; Sheets passed T1–T7, with T8 `NOT RUN`. |
| Customization | Validation and task logic can be changed separately in JavaScript. | Formula rules can be edited in the sheet; prefilled status formulas cover rows 2–20. | `code/validate.js`, `code/logic.js`; `lowcode/README.md` documents formula range. |
| Maintainability | Three small source files separate validation, logic, and UI; no third-party packages. | Formula is repeated down the rows; CSV export loses formulas, so the private live sheet is the rule source. | §3.1; `lowcode/README.md`; exported CSV. |
| Security controls | Uses `textContent`, validates inputs and stored task shapes; browser local storage is readable by same-origin scripts. | Sheet access is restricted to its owner; formula-only design cannot verify service-side write failure. | §7.2; app source; inspected Google sharing panel; T8. |
| Portability / versioning | HTML/JS files can run locally and be versioned as source. | The working configuration is in a private Google Sheet; CSV preserves results but not the formulas. | `code/README.md`; `lowcode/README.md`; CSV export. |
| Cost | No paid service or third-party dependency is required for the local demo. | Used an existing free Google account; no subscription was purchased. | `code/README.md`; §4.1. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I selected the code-based version. It passed all eight shared cases, including the storage-error case; Google Sheets passed seven and could not faithfully run T8. The code keeps validation, task logic, and display in separate files, safely renders titles as text, and can be versioned as ordinary source files. The Sheet is useful for quick formula-driven lists, but this feature needs a clear save-failure result and a portable record of its rules.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Finding 1: `String.length` counts UTF-16 code units, so 51 emoji are rejected despite being 51 code points. Findings 2 (malformed saved array crashes startup) and 3 (stale success after native required validation) were confirmed and fixed. |
| Fixes | Finding 2: validate saved task record shapes and handle invalid storage without crashing (`code/app.js`). Finding 3: show a native required-field status message (`code/app.js`). Both were retested. |
| Remaining limitations | Finding 1's Unicode character-count mismatch remains. Google Sheets T8 could not be run because formulas cannot reliably trigger or detect a service-side save failure. Sheet formulas are prefilled only through row 20. |
| Residual security risks | Same-origin scripts can read browser local storage. The Sheet is cloud-hosted even though access is restricted to its owner. Use only fictional, non-sensitive tasks. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The selected code version passed T1–T8, and findings 2 and 3 were fixed and retested. Release is conditional because finding 1 remains: the title limit counts UTF-16 code units rather than user-perceived characters. Keep this demo to fictional, non-sensitive tasks and ordinary titles until the character-count rule is clarified and corrected.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

AI helped turn the contract into two working versions quickly, but its output still needed checking. The first implementation passed normal and boundary cases, yet review uncovered malformed saved data that could crash startup and a stale success message after native required validation blocked submission. I reproduced the storage case with a `[null]` saved value and tested T7 after a successful add; both were fixed and rerun. I also checked a markup title in the browser: it appeared as text and no script dialog opened, so the review’s possible XSS finding was unsupported. The reviewer’s concern about title length was real for emoji because JavaScript counts UTF-16 units; it remains a limitation. The browser version passed all eight shared cases. Sheets passed seven; formulas cannot reproduce a real service-side save failure, so I did not count T8 as a pass. I chose the code version because it expresses the failure behavior, keeps logic in editable files, and can be versioned as ordinary source. Next time I would define Unicode character counting and add a small automated regression command before comparing implementations. The 180-minute phase split here is estimated; I recorded only a total afterward.

**Next improvement:**

Define Unicode title-length behavior and add an automated regression command before the next comparison.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT (Codex), 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Implement the Task 1 contract as a simple dependency-free browser app, with validation, core logic, and user-facing output kept separate. |
| Output I used | `code/validate.js`, `code/logic.js`, `code/app.js`, `code/index.html`, and `code/README.md`; a browser form that stores accepted tasks in local storage. |
| Problems I found in it | The first date round-trip check depended on UTC; I changed it to compare local calendar components. Read-only review later found saved-record shape handling and stale native-validation feedback; both were fixed. The title-length implementation still counts UTF-16 units. |
| Changes I made | Corrected the calendar-date check; added saved-task shape validation and native `invalid` feedback handling; used `textContent` for task titles. |
| Verification sources | Browser demo in `evidence/code-task-added.png`; Node checks for T1–T8 and `[null]` storage; browser retest of T7; §5 and §7.2. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT (Codex), 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | The exact read-only review prompt is in §6.1; it asks for correctness, security, maintainability, testing, and failure-handling candidates and forbids file edits. |
| Output I used | The six candidate findings and the unedited review answer in §6.1. |
| Problems I found in it | The possible XSS claim was unsupported because the renderer uses `textContent`. The same-origin storage concern is plausible but this app stores only fictional data. The Unicode length concern was confirmed and remains unresolved. |
| Changes I made | Fixed findings 2 and 3 in separate commits; did not change files for the unsupported XSS claim. |
| Verification sources | `code/app.js`, `code/validate.js`, T7 browser retest, `[null]` storage reproducer, and common tests T1–T8. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| None | The latest `python tests/check_sis.py --json` run reports 22 PASS, 0 FAIL, and 0 ERROR. |
