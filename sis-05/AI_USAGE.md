# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop assistant | not displayed | Read-only risk review (Task 4); project hashes compared before and after. | None during the review. |
| Codex desktop assistant | not displayed | Baseline copy, setup, `AGENTS.md`, pattern decision, risk register, audit, mitigations, checks and release safeguards. | `project/availability.js` (copied unchanged); `project/index.html` (copied unchanged); `project/ui.js` (copied unchanged); `project/README.md`; `project/AGENTS.md`; `project/package.json`; `project/build.cjs`; `project/validation.js`; `project/tests.cjs`; `report.md`. |
| Codex desktop assistant | not displayed | Drafted the reflection and this AI usage disclosure. | `report.md`; `AI_USAGE.md`. |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no — it was read-only and all project hashes matched, but Git commands were prohibited, so `git status` was not run.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — Codex inspected each cited file or ran the reproduction command; I have not independently repeated the checks.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no — Codex reviewed the changes; I have not independently reviewed every diff.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted relevant sections into the conversation after creating the file.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — Codex drafted them from inspected evidence; I have not independently rewritten them.

**Every output in report.md was pasted from a real run, unedited:** yes — test, lint, build and HTTP status outputs are from actual commands; the browser form itself was not submitted.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no — the required student name is in `report.md`; the app contains no credentials or confidential data.

**Anything I accepted from the AI without fully understanding it:**
The guard and duration type check in `project/validation.js`; I have not independently reviewed every implementation detail.

Signed: Artem Guchshin
Date: 2026-12-06
