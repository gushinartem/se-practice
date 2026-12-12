# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | ChatGPT; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | README.md Tasks 1–3, report.md template, user's stepwise checkpoint and no-Git instructions. |

### Prompt

```text
Prepare the CP1 planning materials for a small personal portfolio: define the requirements and acceptance criteria, organize the work into two iterations, record what personal information is public or omitted, and create concise defense notes that explain the decisions. Leave personal facts blank until Artem supplies them.
```

### Response

```text
CP1 is ready for your commit. I filled the requirements baseline, eight functional requirements, six non-functional requirements, six user stories and acceptance criteria, a two-iteration backlog, and the content and privacy sections in report.md. I also added defense-notes.md, explaining the decisions and giving you questions to practice for your defence.

I left your identity, personal facts, and contact details for you to supply and verify. I did not run tests: CP1 contains planning and report work, and the README’s checker is for later submission validation. No Git commands have been run.

Please commit this portion and open the draft PR required by the README:

git add report.md defense-notes.md
git commit -m "tsis-01: CP1 requirements"
git push -u origin tsis-01

Then open the draft PR from tsis-01 to main, titled TSIS 01 — Personal Website. Tell me when that’s done, and I’ll continue with CP2.
```

### My evaluation

The requested study guide was created and explains the requirements and privacy choices. The initial guide was expanded as implementation and review decisions became available. No personal details were invented at CP1.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | ChatGPT; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | README.md Tasks 3–4; report.md §4; design wireframes and diagrams; static hosting, privacy, language, and accessibility constraints. |

### Prompt

```text
Create the first usable portfolio prototype as a static page in Kazakh, Russian, and English. Use semantic HTML, CSS, and plain JavaScript; keep the current section when changing languages; support phone widths; avoid invented biography and external dependencies; and include concise run and maintenance notes with the site files.
```

### Response

```text
The first output creates a dependency-free static page in `site/` with semantic section navigation and one translation dictionary for Kazakh, Russian, and English. It also adds responsive CSS, keyboard focus styling, a privacy section, and scope, run, convention, and acceptance notes in the two site instructions files.

[... 207 lines of code omitted: the first prototype files in site/ as committed in 153cd10 ...]
```

### My evaluation

The output provided a static, dependency-free page, three language dictionaries, responsive CSS, semantic section navigation, and scope/acceptance notes. Inspection found generic wording that implied verified education/project details and an existing public contact channel. I committed the output unchanged first, then removed those unsupported statements and added only the personal facts supplied by the student. The public contact route remains omitted at the student's request, so FR-06 and AC-06 are not yet satisfied.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | ChatGPT browser controls; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Local site served from `site/`; CP4 test categories from README Task 6; tested same-page navigation and kk/ru/en switching at `#projects`. |

### Prompt

```text
Test the local portfolio in the browser. Visit each main section through its navigation link and confirm the matching section is reached. Then switch between Kazakh, Russian, and English while positioned at Projects; check that the page language, title, translated content, and selected language control update without losing that section.
```

### Response

```text
{
  "navigation": [
    {"category":"navigation","section":"education","hash":"#education","targetVisible":true,"axObserved":true},
    {"category":"navigation","section":"interests","hash":"#interests","targetVisible":true,"axObserved":true},
    {"category":"navigation","section":"projects","hash":"#projects","targetVisible":true,"axObserved":true},
    {"category":"navigation","section":"plans","hash":"#plans","targetVisible":true,"axObserved":true},
    {"category":"navigation","section":"contact","hash":"#contact","targetVisible":true,"axObserved":true},
    {"category":"navigation","section":"home","hash":"#home","targetVisible":true,"axObserved":true}
  ],
  "languageSwitch": {
    "beforeHash":"#projects",
    "results":[
      {"lang":"kk","hash":"#projects","title":"Artem Guchshin — Жеке портфолио","pressed":"true","intro":"Мен ҚБТУ-да Computer Science мамандығында оқимын, гитарада ойнағанды ұнатамын және болашақ"},
      {"lang":"ru","hash":"#projects","title":"Artem Guchshin — Личное портфолио","pressed":"true","intro":"Я учусь на Computer Science в КБТУ, люблю играть на гитаре и стремлюсь стать старшим разра"},
      {"lang":"en","hash":"#projects","title":"Artem Guchshin — Personal Portfolio","pressed":"true","intro":"I study Computer Science at KBTU, enjoy playing guitar, and aim to become a senior develop"}
    ]
  }
}
```

### My evaluation

All six section links reached visible targets. Switching languages changed the page `lang`, title, content, and pressed state while retaining `#projects`. I later reran the language check after translating the major label and aligning default metadata; Artem reviewed and approved the Kazakh and Russian translations on 2026-12-09.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | ChatGPT browser controls; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | The local browser test used DOM evaluation to audit same-page anchor targets, forms, accessibility structure, focus, and missing-route recovery. |

### Prompt

```text
Audit the local site for broken section links, unexpected forms or inputs, missing accessible names or image text, and keyboard focus. Test an unknown route and then return to the home page. The browser evaluation failed because `decodeURIComponent` was unavailable in that sandbox; make the smallest correction to the fragment audit and rerun the checks before recording results.
```

### Response

```text
TypeError: decodeURIComponent is not a function

After replacing that call with `h.substring(1)`, the retry completed. It found 9 internal links and 0 broken targets, 0 forms and 0 inputs, one header/nav/main/H1, five H2s, named language buttons, and no images without alt text. The first Tab focused the skip link with a solid 3 px outline. A missing route returned a clear 404 page; navigating back to `/` restored the portfolio. The browser console had no warnings or errors.
```

### My evaluation

The browser's page-evaluation sandbox did not expose that helper. I changed the fragment audit to remove the leading `#` with `substring(1)` and reran the full check. The retry found 9 valid internal links, no forms or inputs, the expected semantic structure, a visible 3 px keyboard focus outline on the skip link, a clear 404 page for an unknown route, and a working return to the home page. No retry used stale element indexes.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | ChatGPT; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | `site/app.js`; asked for a minimal refactoring review while preserving the simple no-framework design. |

### Prompt

```text
Review `site/app.js` for a simpler way to keep the three translations together and switch page text, title, and language. Suggest only a small refactor that improves the code without adding abstraction; if the current dictionary and `setLanguage()` are already simplest, recommend leaving them unchanged.
```

### Response

```text
Leave `site/app.js` as is. The shared translation object and single `setLanguage()` function keep the multilingual content together and update the page consistently. Moving translations into per-element HTML attributes would spread the content across markup; wrapping the two guarded storage calls in a helper would add complexity without a meaningful simplification. I found no useful minimal refactor.
```

### My evaluation

I accepted the recommendation to leave the code as written. It already has one translation dictionary and one small function for changing page text and metadata. Extracting helpers or duplicating strings into HTML would make the site more complicated without solving a current problem.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | ChatGPT; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | README.md CP4 Task 7, report.md §2, and site/ source; requested read-only review of requirements, privacy/security, accessibility, and maintainability. |

### Prompt

```text
Review the portfolio source against its recorded requirements. Check privacy and security, accessibility, maintainability, and whether the site offers a contact method. Return prioritized findings with file evidence and minimal fixes; flag any suggestion that would add complexity without solving a real problem. Keep the review read-only and state what static inspection cannot verify.
```

### Response

```text
The static review found one requirement blocker and two minor consistency issues:

1. Contact requirement unmet: The site has no contact method, and the report records that choice. Keep FR-06/AC-06 as FAIL unless Artem later supplies a public contact route; don’t add a nonfunctional form or invented link.
2. Fallback metadata: `site/index.html` still has a generic title and description, while the header and JavaScript metadata identify Artem. Align the static fallback with the Kazakh metadata.
3. Outdated README wording: `site/README.md` says the biography and contact details must be supplied before publication. The biography is now supplied; contact is intentionally omitted. Update the wording to reflect that.

The implementation has semantic landmarks, a skip link, visible keyboard focus, labeled language buttons, responsive CSS, and guarded `sessionStorage` use. I found no obvious secret, private identifier, external dependency, or mismatched section anchor. Artem reviewed and approved the Kazakh and Russian translations on 2026-12-09. The required classmate test is still pending; static review cannot verify deployment or HTTPS.
```

### My evaluation

The contact finding was verified against the user's explicit choice and remains documented as unmet. I accepted the two consistency fixes: the static `<title>` and description now agree with the default Kazakh view, and the README reflects the facts supplied and details omitted. I also retained the skip link, language dictionary, focus styling, guarded session preference, and no-backend design; browser checks confirmed the keyboard focus and switching behavior. The review's limitations are accurate: it cannot substitute for a classmate test or deployed HTTPS checks. Artem reviewed and approved the Kazakh and Russian translations on 2026-12-09.

---

## Exchange 7

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | ChatGPT; model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Follow-up to the read-only review; user has chosen not to publish contact details. |

### Prompt

```text
The contact section currently has no public route, and Artem chose not to publish personal contact details. Assess whether a `mailto:` link to a dedicated professional address would be an appropriate minimal option. Explain the privacy trade-off and do not add it without Artem's approval.
```

### Response

```text
Recommendation: do not add a `mailto:` link now. Artem explicitly chose to omit public contact details, and no dedicated address has been supplied or approved. Keep FR-06/AC-06 documented as unmet.

If he later opts in, a `mailto:` link to a dedicated professional address is the simplest option: no backend or visitor-data collection, but it makes the address public and vulnerable to spam. Do not infer approval from the assignment requirement.
```

### My evaluation

The conditional `mailto:` option is technically simple, but it would expose a personal address and contradict the student's current choice. I rejected it for this release, kept the privacy statement, and recorded FR-06/AC-06 as unmet instead of inventing a contact route.
