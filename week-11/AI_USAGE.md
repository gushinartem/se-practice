# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai web chat, a fresh chat) | Claude Haiku 5.5, effort low | the feature: mock adapter, explain.ts, the button (Task 3) | I pasted its answer into `app/src/booking.ts` (`availabilityReason`, `canBook` delegating to it), `app/src/explain.ts` (new) and `app/src/App.tsx` (button, checkbox, generated label). I accepted all three after the old tests, typecheck, build and lint passed. |
| Claude (claude.ai web chat, a fresh chat for each prompt) | Claude Haiku 5.5, effort low | the three prompts compared (Task 4): answers to the same three JSON inputs | none — a fresh chat per prompt |
| Claude (claude.ai web chat, a fresh chat with pasted files) | Claude Haiku 5.5, effort low | read-only agentic review (Task 6) | none — "Do not edit files"; `git status` was empty afterwards |
| Claude (claude.ai web chat, the assignment-assistant conversation) | Claude Sonnet 5.5 | step-by-step guidance through the lab; drafting the lab report sections, the three candidate instructions, the verification steps and the reflection; writing the test files `explain.test.ts` (E1–E9 and extras) and `fixes.test.ts`; writing the two fixes (V1, V2) and adding `SYSTEM_INSTRUCTION` to `explain.ts` (Tasks 2, 4, 5 and 7) | `app/src/explain.test.ts` (new), `app/src/fixes.test.ts` (new, first named `explain.fixes.test.ts`), `app/src/explain.ts` (V1 fix, V2 fix, `SYSTEM_INSTRUCTION`), `lab-report.md`, `AI_USAGE.md` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Guchshin Artem
Date: 2026-11-28
