# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex  | not displayed | Read-only risk review (Task 4); project hashes compared before and after. | None during the review. |
| Codex  | not displayed | Baseline copy, setup, `AGENTS.md` | `project/availability.js` (copied unchanged); `project/index.html` (copied unchanged); `project/ui.js` (copied unchanged);  `project/package.json`; `project/build.cjs`; `project/validation.js`; `project/availability.test.js` (renamed from baseline `tests.cjs`); |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted it

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Artem Guchshin
Date: 2026-12-06
