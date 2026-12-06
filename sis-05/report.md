# SIS #05 — Report

**Name:** Artem Guchshin
**Group:** Monday 16-19
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker — checks a proposed booking for fictional Room A-101 against fixed bookings. |
| Language and stack | JavaScript, HTML and CSS; Node.js built-in test runner; Python standard-library HTTP server. |
| Where it comes from (my own / Smart Campus / other: say what) | Other: my Week 12 coursework app, copied unchanged as the baseline. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `985412a` |
| Assistant (tool) | Codex|
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer, in PowerShell from `sis-05/project/`. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` is the browser entry point and loads the three JavaScript files. |
| Modules | `project/validation.js` parses and validates time/duration; `project/availability.js` applies booking, blocked-room and overlap rules; `project/ui.js` handles form submission and renders the result. |
| Dependencies (and where they are declared) | No third-party dependencies. Tests use Node's built-in `node:test` and `node:assert/strict`; there is no package manifest. |
| Tests | At baseline, `project/tests.cjs` contained eight automated cases, T1–T8; after Task 7 it is `project/availability.test.js` with the two regression cases. |
| Build / run scripts | No build script. `project/README.md` documents `node --test tests.cjs` and `python -m http.server 8000` for local browser use. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `node --test tests.cjs` | test | yes | pass | 8 tests passed, 0 failed (output below). |
| `npm run lint` | lint | no | missing | No `package.json` or linter configuration in `project/`. |
| `npm run build` | build | no | missing | No build script or `package.json` in `project/`. |
| `python -m http.server 8000` | run | yes | pass | Started the local server; `Invoke-WebRequest http://127.0.0.1:8000/` returned HTTP 200. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
✔ T1: a free interval is available (1.5859ms)
✔ T2: an overlapping interval is unavailable (0.24ms)
✔ T3: a blocked room is unavailable (0.1514ms)
✔ T4: zero duration is invalid (1.0988ms)
✔ T5: a duration over 120 minutes is too long (0.1909ms)
✔ T6: a past start is rejected (0.1708ms)
✔ T7: an interval touching B2 does not overlap (0.1585ms)
✔ T8: checks do not mutate the fixed bookings (1.4107ms)
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 135.5043
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | There is no configured linter or build check. | `project/` has no `package.json`, linter config or build config; `npm run lint` and `npm run build` are missing. | fact |
| 2 | The automated tests cover the rules module, but do not exercise browser form wiring or rendered output. | At baseline `project/tests.cjs:1-3` imported only `availability.js`; current `project/availability.test.js:1-3` still tests only the rules module; UI submission is in `project/ui.js:3-13`. | fact |
| 3 | There is no CI workflow to rerun checks on pushes. | No workflow/configuration files are present in `project/`; its files are the app, test and README listed in §2.1. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A future free interval returns `isAvailable: true` and `available`. | T1 in `npm test`. |
| AC2 | An interval overlapping B1 returns `overlap`; an interval touching B2's start remains available. | T2 and T7 in `npm test`. |
| AC3 | Blocked rooms, zero duration, durations over 120 minutes, and past starts retain their specific reason codes. | T3–T6 in `npm test`. |
| AC4 | Availability checks never mutate the fixed B1/B2 bookings. | T8 in `npm test`. |
| AC5 | The page has time, duration and blocked inputs plus result fields, and the UI handler writes the returned result into them. | Inspect the form/result IDs in `project/index.html` and their selectors and `textContent` updates in `project/ui.js:3-13`; load the page with `npm start` when changing the UI. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created for this assignment. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No, I pasted the relevant instructions into this conversation because the file was created during the task. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe Commands` |
| Coding conventions | `## Coding Conventions` |
| Test expectations | `## Test Expectations` |
| Forbidden actions | `## Forbidden Actions` |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

`project/availability.js:16-38` puts the input validation result, blocked-room condition, booking overlap check and user-facing result messages in `checkAvailability`. Adding another availability rule would require editing this function and preserving its current precedence, which makes rule changes harder to review as the list grows.

### 4.2 The pattern I evaluated

I evaluated Strategy: each availability rule could become a separate function checked in order. That would separate rule decisions, but this app has only a blocked-room check and a fixed-booking overlap check. There is no variable rule set or second implementation that needs to be swapped.

### 4.3 My decision, before and after

**Decision:** not warranted

No refactoring was made. The before and after structure is the same: `validation.js` exports `validateRequest`; `availability.js` keeps `formatTime` and `checkAvailability`; `ui.js` handles form submission and displays the result. A Strategy layer would add indirection without reducing current change cost. If multiple room types or configurable rules are added later, I would reassess it.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> test
> node --test tests.cjs

✔ T1: a free interval is available (1.3635ms)
✔ T2: an overlapping interval is unavailable (0.1635ms)
✔ T3: a blocked room is unavailable (0.1465ms)
✔ T4: zero duration is invalid (0.8621ms)
✔ T5: a duration over 120 minutes is too long (0.2043ms)
✔ T6: a past start is rejected (0.162ms)
✔ T7: an interval touching B2 does not overlap (0.1596ms)
✔ T8: checks do not mutate the fixed bookings (1.1621ms)
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 112.9643

> lint
> node --check validation.js && node --check availability.js && node --check ui.js

> build
> node build.cjs

Static app files are present; no compilation is required.

The project files remained unchanged, so AC1–AC4 are covered by the passing tests. AC5 was checked by inspecting the unchanged form IDs in `index.html` and matching selectors and `textContent` updates in `ui.js`. The server returned HTTP 200 in Task 1; I did not submit the form in a browser in this turn.
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

I kept the review read-only in this chat: the assistant was asked to suggest candidates only, without commands or edits. The review used the project files as read-only context. I captured SHA-256 hashes for every file under `project/` before and after the review; all nine hashes matched. I did not run `git status` because my workflow instructions prohibit every Git command. After the review answer, I opened the cited files and ran one reproduction command to investigate the candidates.

What you sent, exactly:

```text
Read-only review of project/AGENTS.md, README.md, package.json, build.cjs, validation.js, availability.js, ui.js, index.html and tests.cjs. Do not edit files or run commands, and do not claim test results. Identify at least five specific candidate risks spanning correctness, maintainability, security, dependency and agent operations. For each, cite a path and line or configuration evidence, and state what should be checked before treating it as confirmed. Do not invent project features or evidence.
```

The answer, pasted unedited:

```text
1. Correctness candidate — `validation.js:8-10` reads fields from `input` without checking that the object exists. A null or undefined request may throw instead of returning a validation result.
2. Maintainability candidate — `availability.js:16-38` combines request validation, the blocked-room rule, overlap detection and message creation in one function. The order of these checks is coupled.
3. Security candidate to verify — confirm the UI renders result messages as text. If it interprets a message as HTML, user-controlled content could become markup.
4. Dependency candidate — `package.json` does not pin runtime versions. Check whether this matters; it lists no third-party packages.
5. Agent-operations candidate — no CI workflow is present under `project/`, so project checks may not run automatically on pushes.
These are candidates, not confirmed findings. No commands were run and no files were changed for this response.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Null request may throw instead of returning a validation error. | correctness | Ran `node -e` calling `checkAvailability(null)`; it printed a `TypeError`. | confirmed | `validation.js:8-10` dereferences `input`; command output: `TypeError: Cannot read properties of null (reading 'start')`. |
| 2 | Availability rules and result formatting are combined in one function. | maintainability | Opened `availability.js:16-38`. | confirmed | The function validates, checks blocked state and overlap, and creates all result messages. |
| 3 | A result message could be interpreted as HTML and allow markup injection. | security | Opened `ui.js:11-13` and followed the output sinks. | unsupported | All three result fields use `textContent`; the file has no `innerHTML` sink. |
| 4 | Runtime/dependency versions may be unpinned. | dependency | Opened `package.json` and checked the project file list. | unsupported | `package.json` contains scripts only and no third-party dependency declarations; there is nothing external to pin. |
| 5 | Project checks do not run automatically on pushes. | agent operations | Inspected the project tree for workflow files. | confirmed | No `.github/workflows` directory or CI configuration is present under `project/`. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | No object guard → caller passes `null` → request throws instead of returning a validation result. | `project/validation.js` | `node -e` reproduction printed `TypeError: Cannot read properties of null (reading 'start')`; `validation.js:8-9`. | confirmed | 2 | 2 | 4 | Guard missing/non-object input and return `invalid_time`. | Student | Add `test_R1_null_request_returns_invalid_time`; verify it fails before the fix and passes with `npm test`. |
| R2 | correctness | `Number()` coerces booleans → caller passes `true` as duration → malformed request is accepted as a one-minute booking. | `project/validation.js` | Reproduction returned `{"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available 11:30–11:31."}`; `validation.js:11`. | confirmed | 2 | 2 | 4 | Reject booleans and other non-numeric duration types while retaining the numeric string supplied by the browser input. | Student | Add `test_R2_boolean_duration_is_invalid`; verify it fails before the fix and passes with `npm test`. |
| R3 | correctness | No automated browser-form test → a broken selector or event handler goes unnoticed → the user receives no visible result. | `missing: browser form integration test` | `project/availability.test.js:1-3` imports only `availability.js`; form wiring is in `project/ui.js:2-13`. | confirmed | 1 | 2 | 2 | Add a small UI-level test or documented manual form check. | Student | Exercise form submission after a UI change and confirm the three result fields update. |
| R4 | agent operations | No CI workflow → a failing change is pushed without automatic checks → broken behavior reaches the review branch. | `missing: CI workflow` | The `project/` file list has no `.github/workflows` directory or CI configuration. | confirmed | 1 | 2 | 2 | Add a CI workflow if this project is maintained beyond the assignment. | Student | Confirm a workflow runs `npm test`, `npm run lint` and `npm run build` on pushes. |
| R5 | security | No secret scanner → a real token is added by mistake → the credential is exposed in repository history. | `missing: secret scanning check` | No secret-scanning tool or configuration is present in `project/`; `AGENTS.md` forbids committing secrets but no scanner enforces it. | confirmed | 1 | 3 | 3 | Keep the project free of credentials; add secret scanning if real credentials ever become relevant. | Student | Confirm a secret-scanning check is configured before accepting any real credential-bearing change. |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — Score 4 (L2 × I2): `checkAvailability(null)` reproducibly throws rather than returning a validation result. It is possible for a caller of the exported function to pass a null request; one request would fail, so impact is moderate.
2. **R2** — Score 4 (L2 × I2): a boolean duration reproducibly returns an available booking. It is possible for another caller to supply a value outside the documented whole-number type; the checker can then approve an unintended one-minute slot. R1 and R2 tie for the highest score; they are ordered by register ID.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/package.json` defines `npm test`; it runs ten tests in `availability.test.js`. |
| 1b | Lint or type check | yes | `npm run lint` runs `node --check` on all three JavaScript modules; passed. |
| 1c | Build or run from a clean copy | yes | `npm run build` checks the static files and `npm start` serves the app; both worked without installed third-party packages. |
| 1d | Pinned dependencies | yes | `package.json` declares no third-party dependencies, so none need pinning. |
| 2a | README accurate | yes | `project/README.md` commands `npm test`, `npm run lint`, `npm run build` and `npm start` were run successfully; the server returned HTTP 200. |
| 2b | Reproducible setup | yes | README names Node.js and Python 3, states no packages need installing, and gives the commands from the project directory. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` has all seven required headings, working commands and the four forbidden actions. |
| 3a | CI | no | No CI workflow or push-triggered checks are present under `project/`. |
| 3b | Logging an agent can read | yes | `validation.js` returns reason codes and readable messages; `ui.js:11-13` displays them, and Node test failures print to the terminal. |
| 3c | Security safeguards | yes | `validation.js` checks time/duration input and `ui.js:11-13` uses `textContent`; there are no third-party packages. No secret scanner is configured. |
| 3d | Review gate before merge | no | `AGENTS.md` requires review for dependency changes but does not require human approval before merge. |

### 7.2 The level and the missing evidence

**Level:** 2

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- Row 3a needs a CI workflow that runs the test, lint and build checks on every push. Row 3d needs an explicit repository or AGENTS.md rule requiring human approval before merge. Secret scanning and dependency auditing would also add stronger evidence for row 3c.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I added an early guard in `validateRequest` so a null or non-object input returns the existing `invalid_time` result before its fields are read. No third-party validator or larger refactor was added. I did not use a separate assistant-generated patch; the only rejected option was adding a dependency for this one guard.

The test that fails before the fix (or why a test is not feasible):

```text
> test
> node --test tests.cjs

✔ T1: a free interval is available (1.3572ms)
✔ T2: an overlapping interval is unavailable (0.2875ms)
✔ T3: a blocked room is unavailable (0.1442ms)
✔ T4: zero duration is invalid (1.0203ms)
✔ T5: a duration over 120 minutes is too long (0.2191ms)
✔ T6: a past start is rejected (0.1459ms)
✔ T7: an interval touching B2 does not overlap (0.1463ms)
✔ T8: checks do not mutate the fixed bookings (1.0321ms)
✖ test_R1_null_request_returns_invalid_time (0.3174ms)
ℹ tests 9
ℹ suites 0
ℹ pass 8
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 142.1207

✖ failing tests:

test at tests.cjs:43:1
✖ test_R1_null_request_returns_invalid_time (0.3174ms)
  TypeError [Error]: Cannot read properties of null (reading 'start')
      at Object.validateRequest (E:\Github\se-practice\sis-05\project\validation.js:9:42)
      at checkAvailability (E:\Github\se-practice\sis-05\project\availability.js:17:34)
      at TestContext.<anonymous> (E:\Github\se-practice\sis-05\project\tests.cjs:44:16)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7)
```

The diff (`git diff`):

```text
Unified diff against the unchanged source copy (`git diff` was not run because all Git commands are prohibited):

--- a/project/validation.js
+++ b/project/validation.js
@@ -6,6 +6,9 @@
   }

   function validateRequest(input) {
+    if (!input || typeof input !== 'object') {
+      return { reasonCode: 'invalid_time', message: 'Enter a valid time and a duration of at least 1 minute.' };
+    }
     const startMinutes = parseTime(input.start);
     const nowMinutes = parseTime(input.now);
     const duration = Number(input.durationMinutes);
--- a/project/tests.cjs
+++ b/project/tests.cjs
@@ -39,3 +39,7 @@
   assert.equal(JSON.stringify(bookings), before);
   assert.deepEqual(bookings, [{ id: 'B1', start: 600, end: 660 }, { id: 'B2', start: 840, end: 900 }]);
 });
+
+test('test_R1_null_request_returns_invalid_time', () => {
+  assert.equal(checkAvailability(null).reasonCode, 'invalid_time');
+});
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I added a type check before numeric coercion: duration must be a number or a non-empty string, preserving the string supplied by the browser's number input. No separate assistant-generated patch was used. I rejected a numeric-only check because it would reject valid browser form input.

The test that fails before the fix (or why a test is not feasible):

```text
> test
> node --test tests.cjs

✔ T1: a free interval is available (2.6841ms)
✔ T2: an overlapping interval is unavailable (0.2711ms)
✔ T3: a blocked room is unavailable (0.3065ms)
✔ T4: zero duration is invalid (0.1847ms)
✔ T5: a duration over 120 minutes is too long (0.1996ms)
✔ T6: a past start is rejected (0.1618ms)
✔ T7: an interval touching B2 does not overlap (0.1555ms)
✔ T8: checks do not mutate the fixed bookings (1.7812ms)
✔ test_R1_null_request_returns_invalid_time (0.2638ms)
✖ test_R2_boolean_duration_is_invalid (1.7609ms)
ℹ tests 10
ℹ suites 0
ℹ pass 9
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 141.6385

✖ failing tests:

test at tests.cjs:47:1
✖ test_R2_boolean_duration_is_invalid (1.7609ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + 'available'
  - 'invalid_time'
      at TestContext.<anonymous> (E:\Github\se-practice\sis-05\project\tests.cjs:48:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 'available',
    expected: 'invalid_time',
    operator: 'strictEqual',
    diff: 'simple'
  }
```

The diff (`git diff`):

```text
Change-only unified diff against the R1 commit (`git diff` was not run because all Git commands are prohibited):

--- a/project/validation.js
+++ b/project/validation.js
@@ -12,6 +12,9 @@
     const startMinutes = parseTime(input.start);
     const nowMinutes = parseTime(input.now);
-    const duration = Number(input.durationMinutes);
-    if (startMinutes === null || nowMinutes === null || !Number.isInteger(duration) || duration <= 0) {
+    const durationInput = input.durationMinutes;
+    const durationTypeIsValid = typeof durationInput === 'number' ||
+      (typeof durationInput === 'string' && durationInput.trim() !== '');
+    const duration = Number(durationInput);
+    if (startMinutes === null || nowMinutes === null || !durationTypeIsValid || !Number.isInteger(duration) || duration <= 0) {
       return { reasonCode: 'invalid_time', message: 'Enter a valid time and a duration of at least 1 minute.' };
     }
--- a/project/tests.cjs
+++ b/project/tests.cjs
@@ -43,3 +43,7 @@
 test('test_R1_null_request_returns_invalid_time', () => {
   assert.equal(checkAvailability(null).reasonCode, 'invalid_time');
 });
+
+test('test_R2_boolean_duration_is_invalid', () => {
+  assert.equal(checkAvailability({ ...base, start: '11:30', durationMinutes: true }).reasonCode, 'invalid_time');
+});
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
> test
> node --test availability.test.js

✔ T1: a free interval is available (1.9331ms)
✔ T2: an overlapping interval is unavailable (0.2046ms)
✔ T3: a blocked room is unavailable (0.174ms)
✔ T4: zero duration is invalid (0.2183ms)
✔ T5: a duration over 120 minutes is too long (0.2073ms)
✔ T6: a past start is rejected (0.1572ms)
✔ T7: an interval touching B2 does not overlap (0.1707ms)
✔ T8: checks do not mutate the fixed bookings (1.6257ms)
✔ test_R1_null_request_returns_invalid_time (0.2788ms)
✔ test_R2_boolean_duration_is_invalid (0.291ms)
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 147.7891

> lint
> node --check validation.js && node --check availability.js && node --check ui.js

> build
> node build.cjs

Static app files are present; no compilation is required.

> start
> python -m http.server 8000

> (Invoke-WebRequest -Uri 'http://127.0.0.1:8000/' -UseBasicParsing).StatusCode
200
```

Tests and checks I did not run, and why:

Manual browser form submission was not run because the browser automation could not replace the address field; HTTP 200 confirms only that the page was served. CI and secret scanning were not run because no workflow or scanner is configured; dependency audit was not run because no third-party packages are declared. The SIS checker and submission validator are deferred until the remaining report sections and declaration are complete. Git status/diff were not run under the no-Git instruction.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 2 | 4 | 1 | 2 | 2 | `test_R1_null_request_returns_invalid_time` failed with a `TypeError` before the guard and passed after it. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | `test_R2_boolean_duration_is_invalid` expected `invalid_time` but got `available` before the type check; it passed after the change. |

**Remaining limitations and trade-offs:**

The input guard and duration type check preserve normal browser form values and the existing result format. The null request still receives the general `invalid_time` message. R3–R5 remain open: there is no automated form test, CI workflow or secret scanner; these controls need an owner if the project is maintained beyond this assignment. The form interaction was not manually exercised, so that behavior still needs direct browser verification.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add a small, dependency-free UI smoke test that submits a valid form request and checks the visible result fields, reducing R3. Do not change booking rules. |
| Isolation (branch or worktree) | Use a dedicated branch and worktree from the reviewed commit; keep it separate from the main working copy. |
| Allowed files | `project/availability.test.js` only. Request approval before changing any other file. |
| Commands | `npm test`, `npm run lint`, `npm run build`; `npm start` only if a manual browser check is needed. |
| Time limit | 30 minutes; stop and report blockers when the limit is reached. |
| Prohibited operations | Do not add dependencies, access the network, include real secrets/personal data, change booking rules, delete files, deploy, commit, push or merge. |
| Required artifacts | Short change summary, unified diff, test log, lint/build results, and notes on remaining risks or failed checks. |
| Human approval, failure and rollback | Student reviews the diff and logs before applying or merging. On failure, stop and preserve the isolated branch and artifacts; ask the student to decide whether to revise or discard the worktree. Never merge automatically. |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

The final test run passed all 10 tests, including `test_R1_null_request_returns_invalid_time` and `test_R2_boolean_duration_is_invalid`; `npm run lint` and `npm run build` passed, and `npm start` served HTTP 200. R1 and R2 were confirmed at score 4 before mitigation and now score 2 each, supported by tests that failed before their fixes. The remaining confirmed risks are R3 (no automated browser-form test, score 2), R4 (no CI, score 2), and R5 (no secret scanner, score 3). Readiness is Level 2: Levels 1 and 2 meet the 80% threshold, while Level 3 has only 2 of 4 rows. Keep release limited to the local fictional demo under the student’s review, with no real credentials or production deployment. The student owns the remaining UI check and safeguards, so this decision is conditional.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

I used the Codex desktop assistant; the exact model was not displayed. It received the SIS README and report template, the copied Week 12 app, the baseline hash, and the test and configuration files. I pasted the relevant `AGENTS.md` rules into chat after creating that file, so the assistant did not load it automatically. A useful suggestion was to check the public validation function with a null request. I reproduced the `TypeError`, then saw the new test fail before the guard and pass after it. The review also led me to test a boolean duration: JavaScript converted `true` to 1, and the availability function approved the request. Two weak suggestions were a possible HTML injection issue and a missing dependency lockfile. The UI writes with `textContent`, and `package.json` contains no third-party dependencies, so I marked those unsupported.

I checked the source locations, compared SHA-256 hashes before and after the read-only review, and recorded actual test, lint, build and server output. The two regression tests changed the risks from confirmed defects to lower residual risks; all ten tests now pass. `AGENTS.md` helped keep command names and forbidden actions visible, although I had to paste its instructions into chat. Next I would add a browser-level test, CI on each push, a human merge gate and secret scanning. The release is conditional because those controls and direct browser form verification are still missing.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex desktop assistant, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Read-only review of project files; suggest five concrete candidate risks across correctness, maintainability, security, dependency and agent operations. Do not run commands or modify files. |
| Output I used | Candidates: null input may throw; availability rules are combined in one function; check that UI messages are rendered as text; runtime versions are unpinned; no CI workflow exists. |
| Problems I found in it | The security concern was unsupported because `ui.js` uses `textContent`; the dependency concern was unsupported because there are no third-party dependencies. The other candidates were confirmed or kept as file/configuration gaps after independent checks. |
| Changes I made | Added prompt, answer and investigated findings to report §§5.1–5.2; no project files changed during the review. |
| How I verified it | Hashes for all nine project files matched before/after. Reproduced the null-input TypeError and inspected each cited location. Git status was not run under the no-Git instruction. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex desktop assistant, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Mitigate confirmed R1 with a minimal guard and a regression test that fails before the change. |
| Output I used | Add `test_R1_null_request_returns_invalid_time`; make `validateRequest` return the existing `invalid_time` result for null or non-object inputs. |
| Problems I found in it | No separate patch was proposed. A dependency or a new error contract would add unnecessary scope, so I kept the existing return shape. |
| Changes I made | Added the R1 test and early object guard in `validation.js`; recorded the pre-fix failure, change-only diff and residual score in §8.1. |
| How I verified it | The R1 test failed with a `TypeError` before the guard and passed afterward; `npm test` passed 9 tests, with lint and build checks passing. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Codex desktop assistant, 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Locate a maintainability problem and evaluate Strategy against it; implement no more than one focused refactor. |
| Output I used | `checkAvailability` combines validation, blocked-room and overlap decisions with result formatting. Strategy would separate rules, but only two fixed rules exist, so the pattern is not warranted. |
| Problems I found in it | No factual error found. The decision depends on the current fixed two-rule scope and should be revisited if room-specific or configurable rules are added. |
| Changes I made | Recorded the located problem, Strategy evaluation and no-pattern decision in §4; no source refactor was made. |
| How I verified it | Reran `npm test` (8 passed), `npm run lint` and `npm run build`; all passed. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L10 | The checker’s diff heuristic requires at least one removed and one added source line. R1’s real mitigation adds an early guard, so its valid unified diff is insertion-only; the before-fix test failure and after-fix pass are both recorded in §8.1. |
