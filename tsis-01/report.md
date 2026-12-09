# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | ChatGPT; free plan. |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML, CSS, and JavaScript; no framework. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, and English. |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain planned; subdomain not selected and site not deployed yet. |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | KBTU classmates, instructors, and people considering my study or project work. |
| User goals | Learn about my education, interests, projects, and future plans; switch language; find a safe contact route. |
| Scope | A responsive personal portfolio with equivalent Kazakh, Russian, and English content, a language switch, education, interests, project/skills information, future plans, and a short privacy statement. A public contact method is excluded at the student's request. |
| Constraints | Individual and distinctive work; free tools and hosting; no student ID, home address, phone, grades, or document scans; three complete languages; desktop and phone support; static hosting compatibility; source under 25 MB. |
| Risks | Invented or inaccurate personal claims, accidental disclosure, incomplete translations, inaccessible/mobile-unfriendly layout, no public contact route, broken external links, and hosting/HTTPS limits. |
| Exclusions | Login, collection of visitor data, paid services, previous high-school name, public contact details, private documents, grades, and information or photos about other people without permission. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The home page presents a concise personal introduction in each supported language. |
| FR-02 | Visitors can find education and major information in each language. |
| FR-03 | Visitors can find interests, hobbies, and extracurricular information in each language. |
| FR-04 | Visitors can review truthful project, skill, or learning-portfolio entries. |
| FR-05 | Visitors can find future study or career plans. |
| FR-06 | A contact method and short privacy statement are available in each language. |
| FR-07 | A language control switches among Kazakh, Russian, and English while keeping the visitor on the corresponding page/section. |
| FR-08 | The site provides usable navigation and content at desktop and phone widths. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At 320 CSS pixels and wider, content has no horizontal page overflow and navigation remains usable. |
| NFR-02 | Usability | Each main content section is reachable from visible navigation, and the current language is identifiable. |
| NFR-03 | Accessibility | Semantic landmarks, keyboard-operable controls, visible focus, and meaningful alternative text are used. |
| NFR-04 | Privacy | The released site contains no student ID, home address, phone number, grades, or private documents. |
| NFR-05 | Security | The static site collects no visitor data and contains no credentials, secret keys, or unnecessary form endpoint. |
| NFR-06 | Performance; maintainability | The site uses a small static asset set and shared presentation/content structures; release size stays below 25 MB. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want a short introduction so that I can understand whose portfolio I am viewing. |
| US-02 | As a visitor, I want to read the education section so that I can understand the author's study background. |
| US-03 | As a visitor, I want to browse interests and projects so that I can understand the author's activities and skills. |
| US-04 | As a visitor, I want to switch language so that I can read the site comfortably. |
| US-05 | As a phone user, I want the content and navigation to fit my screen so that I can use the site without sideways scrolling. |
| US-06 | As a visitor, I want a safe contact route and privacy statement so that I know how to make contact and what data is published. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The home page is open | I view the introduction | A concise, verified introduction is displayed in the selected language. |
| AC-02 | US-02 | A language is selected | I navigate to education | Education and major information is available in that language. |
| AC-03 | US-03 | A language is selected | I navigate to interests/projects | The entries describe only verified activities and skills. |
| AC-04 | US-04 | I am viewing a page/section | I select another language | Equivalent content appears and I remain at the corresponding page/section. |
| AC-05 | US-05 | The viewport is 320 CSS pixels wide or wider | I navigate and read the page | Navigation and content are usable without horizontal page overflow. |
| AC-06 | US-06 | The site is open | I look for contact and privacy information | A contact route and concise privacy statement are available without exposing a private identifier. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements and content plan | FR-01–08, NFR-01–06, US-01–06 | must | 1 | Planned |
| Content verification and privacy review | FR-01–06, NFR-04–05 | must | 1 | Planned |
| Three-language responsive portfolio and navigation | FR-01–08, NFR-01–03, NFR-06 | must | 2 | Planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-08 | `b2acb3b` | None | Established baseline, requirements, stories, acceptance criteria, two-iteration backlog, and content/privacy inventory. |
| CP2 Design | 2026-12-08 | `dea4a5b` | None | Added sitemap, desktop/mobile wireframes, editable sequence and component diagrams, architecture, and design trade-offs. |
| CP3 Prototype | 2026-12-08 | First output: `153cd10`; CP3 refinement: `110e13f` | None | Committed the first output unchanged, then removed unsupported generic claims and added the student's supplied name, major, interest, project description, and career goal. |
| CP4 Quality | 2026-12-08 | Pending CP4 commit | None | Added the three-language inventory, six-criterion traceability, 13 local tests, security review, and agentic code review; recorded the omitted contact route and lack of deployment as limitations. |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and metadata | yes | yes | yes | Display name and biography supplied by Artem Guchshin; translations written for this site | Original text; approved by the student for publication |
| Education and major | yes | yes | yes | Artem Guchshin supplied KBTU and Computer Science; previous school name intentionally omitted | Original text; student-approved facts; school-name privacy choice |
| Interests and extracurricular activities | yes | yes | yes | Artem Guchshin supplied playing guitar | Original text; student-approved |
| Projects, skills, and future plans | yes | yes | yes | Artem Guchshin supplied an e-commerce project using ASP.NET and a database, and the goal of becoming a senior developer | Original text; description kept limited to facts supplied |
| Contact and privacy statement | yes | yes | yes | Privacy statement written for this site; student chose not to publish a contact method | Original text; contact detail intentionally omitted |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Student ID | omitted | It is a private identifier and the brief prohibits publishing it, including in the subdomain. |
| Previous high-school name | omitted | The student chose not to publish it. |
| Public contact details | omitted | The student chose not to publish a contact link or e-mail. |
| Home address | omitted | It is unnecessary for a portfolio and creates physical privacy risk. |
| Phone number | omitted | It exposes direct personal contact data; use a professional contact route instead. |
| Grades and transcripts | omitted | They are private academic records and not needed to explain skills. |
| Education, interests, and project descriptions | public | Publish only accurate, non-sensitive information the student is comfortable sharing. |
| Display name and KBTU major | public | Supplied by the student and approved for the portfolio. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A page or URL could expose private identifiers or contact/location details. | Exclude ID, address, phone, grades, documents, previous school name, and public contact details; inspect site content and chosen subdomain before launch. |
| Copyright | A copied image, font, or template may lack permission or attribution. | Prefer original text/assets or clearly licensed resources; record source, owner, and licence in the inventory. |
| False claims | AI-generated biography could claim achievements or experience that did not happen. | Student verifies every personal statement; omit unknown facts and label future plans as plans. |
| Bias in generated text | Generated wording may stereotype or overstate the author's identity or abilities. | Review each language for respectful, accurate wording and remove unsupported descriptions. |
| Account security | Hosting or platform credentials could leak through the repository or website. | Keep credentials out of source and evidence; use no account feature or visitor-data collection in the site. |

### 3.4 Contact method

The student chose not to publish a contact link or e-mail. The site does not expose a phone number or home address and does not collect visitor data. This protects contact privacy but leaves FR-06 and AC-06 unmet until the student chooses a safe public contact route.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home
├── Introduction
├── Education
├── Interests and activities
├── Projects and skills
├── Future plans
└── Contact and privacy
    └── Language switch: kk / ru / en (available on every view)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` |
| Mobile | `design/wireframe-mobile.svg` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | `design/behaviour.mmd` (sequence) |
| Structure | component or class | `design/components.mmd` (component) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One static page with semantic header/navigation, introduction, education, interests, project/skills, future plans, contact/privacy, and footer sections. |
| Navigation | In-page links use section IDs; one compact navigation menu links to the main sections. |
| Language switching | Buttons update text and the document `lang` value in place, so the current section and scroll position remain unchanged. |
| Storage | Content is shipped as static files. The current language is stored in `sessionStorage` when available; the site gathers no visitor data. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use one responsive static page with in-page sections. | Separate pages for every section. | A single page keeps navigation and language parity simple and works on static hosting; very long pages can take more scrolling. |
| 2 | Keep translations in a shared JavaScript object and switch text in place. | Duplicate the complete page for each language. | Shared structure avoids layout drift and simplifies fixes; JavaScript is needed for the switch, so the default page must remain readable if practical. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No external templates, frameworks, icon sets, fonts, or libraries are planned. | Not applicable |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `153cd10` (`tsis-01: first AI output, unchanged`).

The exact initial prompt:

```text
Read README.md Tasks 3 and 4, report.md §4, and files in design/. Generate the first usable local prototype in site/ as a static one-page personal portfolio in Kazakh, Russian, and English. Use semantic HTML, CSS, and plain JavaScript, preserve section position when switching language, support 320px+ screen widths, use no external dependencies or invented personal claims, and add site/README.md and site/AGENTS.md with scope, commands, conventions, and acceptance criteria.
```

The prototype is local and not deployed. Remaining risks: the previous school name and a public contact method are intentionally omitted; the Kazakh and Russian translations were reviewed and approved by Artem on 2026-12-09; hosted HTTPS behavior and cross-device rendering remain unchecked. The local smoke check returned HTTP 200 for the page and JavaScript, and `node --check site/app.js` exited successfully. These checks do not verify interaction or visual layout.

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Inspected HTML hooks and JavaScript selectors/handlers; none identified. |
| Placeholder text | Found generic claims about verified studies, completed projects, and a contact channel; after preserving the first output, replaced them with Artem's supplied name, major, guitar interest, ASP.NET/database project detail, career goal, and an accurate statement that he chose not to publish contact details. |
| Fabricated claims | No achievement details were invented. The unsupported claim that a public professional channel was already in use was removed. |
| Exposed secrets | Source review found no credentials, keys, or tokens; none removed. |
| Unnecessary packages | No dependencies or package manager files were present; none removed. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Main navigation | navigation | Білім · Қызығушылықтар · Жобалар · Жоспарлар · Байланыс | Образование · Интересы · Проекты · Планы · Контакты | Education · Interests · Projects · Plans · Contact |
| Language selector | button | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG |
| Project call to action | button/link | Жобаларды көру | Посмотреть проекты | View projects |
| Page title | metadata | Artem Guchshin — Жеке портфолио | Artem Guchshin — Личное портфолио | Artem Guchshin — Personal Portfolio |
| Page description | metadata | Artem Guchshin-нің үш тілдегі жеке портфолиосы. | Личное портфолио Artem Guchshin на трёх языках. | A three-language personal portfolio by Artem Guchshin. |
| Introduction | content | Мен ҚБТУ-да компьютерлік ғылымдар (Computer Science) мамандығында оқимын, гитарада ойнағанды ұнатамын және болашақта аға әзірлеуші болуды мақсат етемін. | Я учусь на специальности «Компьютерные науки» (Computer Science) в КБТУ, люблю играть на гитаре и стремлюсь стать старшим разработчиком. | I study Computer Science at KBTU, enjoy playing guitar, and aim to become a senior developer. |
| Education | content | Мен ҚБТУ-да компьютерлік ғылымдар (Computer Science) мамандығында оқимын. Бұрынғы мектебімнің атауын жарияламауды таңдадым. | Я учусь на специальности «Компьютерные науки» (Computer Science) в КБТУ. Название предыдущей школы я решил не публиковать. | I study Computer Science at KBTU. I have chosen not to publish the name of my previous school. |
| Interests | content | Мен гитарада ойнағанды ұнатамын. | Мне нравится играть на гитаре. | I enjoy playing guitar. |
| Project | content | Электрондық сауда жобасында ASP.NET және дерекқормен жұмыс істеймін. | В проекте электронной торговли я работаю с базой данных и использую ASP.NET. | I am working on an e-commerce project with a database and ASP.NET. |
| Career goal | content | Мақсатым — аға бағдарламалық жасақтама әзірлеушісі болу. | Моя цель — стать старшим разработчиком программного обеспечения. | My goal is to become a senior software developer. |
| Contact and privacy | content | Жеке байланыс деректерін жарияламауды таңдадым. Бұл сайт телефон нөмірін, мекенжайды немесе келушілер туралы деректерді жарияламайды. | Я решил не публиковать личные контактные данные. Сайт не публикует номер телефона, адрес или данные посетителей. | I have chosen not to publish personal contact details. This site does not publish a phone number, home address, or visitor data. |
| Form validation | validation | N/A — сайтта форма жоқ. | N/A — на сайте нет формы. | N/A — the site has no form. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | ChatGPT assisted with the translations; Artem reviewed and approved the Kazakh and Russian text on 2026-12-09. Live switching was checked in the local Chromium preview. |
| How the switch keeps the visitor on the same page | JavaScript updates existing text nodes in place; browser tests confirmed the `#projects` fragment stayed in place when switching kk, ru, and en. |
| `lang` attribute per language | JavaScript sets `<html lang>` to `kk`, `ru`, or `en`; each state was observed in the browser. |
| UTF-8 and Kazakh letters checked on the deployed site | The HTML declares UTF-8 and Kazakh/Cyrillic rendered correctly in the local browser preview. The site is not deployed yet, so the deployed-site character check is pending. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-03–T-05 | PASS |
| AC-02 | FR-02 | T-01, T-03–T-05 | PASS |
| AC-03 | FR-03, FR-04 | T-02–T-05 | PASS |
| AC-04 | FR-07 | T-03–T-05 | PASS |
| AC-05 | FR-08, NFR-01 | T-06, T-07 | PASS |
| AC-06 | FR-06 | T-09 | FAIL |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Click Education in the main navigation. | Education section is reached. | URL fragment became `#education`; section visible. | PASS | In-app Chromium, local server |
| T-02 | navigation | Click Projects call to action. | Projects section is reached. | URL fragment became `#projects`; section visible. | PASS | In-app Chromium, local server |
| T-03 | language switching | At `#projects`, select ҚАЗ. | Kazakh content, title, `lang=kk`, active state update; section stays selected. | Observed Kazakh title/content, `lang=kk`, `aria-pressed=true`, and `#projects` retained. | PASS | In-app Chromium, local server |
| T-04 | language switching | At `#projects`, select РУС. | Russian content, title, `lang=ru`, active state update; section stays selected. | Observed Russian title/content, `lang=ru`, `aria-pressed=true`, and `#projects` retained. | PASS | In-app Chromium, local server |
| T-05 | language switching | At `#projects`, select ENG. | English content, title, `lang=en`, active state update; section stays selected. | Observed English title/content, `lang=en`, `aria-pressed=true`, and `#projects` retained. | PASS | In-app Chromium, local server |
| T-06 | responsive layout | Set viewport to 390×844 CSS px and inspect page width/nav. | No horizontal overflow; navigation and language controls visible. | Layout width 375 px after scrollbar; body width matched; controls visible. | PASS | In-app Chromium, local server |
| T-07 | responsive layout | Set viewport to 320×800 CSS px and inspect page width/nav. | No horizontal overflow; navigation and language controls visible. | Layout width 305 px after scrollbar; body width matched; controls visible. | PASS | In-app Chromium, local server |
| T-08 | links | Check each same-page link against an element ID. | Every fragment target exists. | Audited 9 fragment links; no broken targets. | PASS | In-app Chromium, local server |
| T-09 | forms | Inspect for forms/inputs and read privacy statement. | No unrequested visitor-data collection; safe contact information is shown. | No forms or input controls; privacy text is present, but no public contact method exists. | FAIL | In-app Chromium, local server |
| T-10 | accessibility | Inspect landmarks/headings/button names; Tab from page start. | One main, one H1, labelled controls, skip link and visible keyboard focus. | One header/nav/main/H1, five H2s, named buttons, no images, first Tab focused skip link with 3 px outline. | PASS | In-app Chromium, local server |
| T-11 | browser compatibility | Load site, inspect CSS/JS behavior and console. | Page and core controls work without browser errors. | Rendered in Chromium-based in-app browser; CSS/JS loaded and no console warnings/errors. Other browser engines unavailable. | PASS | In-app Chromium, local server; limited to one engine |
| T-12 | error handling | Navigate to a missing local route, then return to `/`. | Missing route gives a clear 404; home page can be reopened. | Server showed 404 error page; returning to `/` restored the portfolio. No custom 404 page exists. | PASS | In-app Chromium, local server |
| T-13 | deployed-site | Open the released HTTPS URL and repeat a language check. | Public HTTPS site responds. | No site URL or deployment exists yet. | FAIL | Local project; not deployed |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Node.js `node --check` | Parse `site/app.js` for syntax errors. | PASS (exit code 0 after CP4 metadata and translation updates). |
| ChatGPT browser controls | Navigation anchors, language switching, responsive widths, keyboard focus, missing-route recovery, and browser console. | 13 observed cases: 11 PASS, 2 FAIL (contact requirement omitted; not deployed); no console warnings/errors. |

```text
Command: `node --check site/app.js`  
Output: no output; exit code 0.  
Local browser run: 13 cases, 11 PASS and 2 FAIL; console errors/warnings: none.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A classmate | Switched among Kazakh, Russian, and English; checked Education and Projects; viewed the page at about 320 px wide. | All tested behavior worked; no issues were reported. | No changes were needed. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | FAIL — not deployed | No public URL or certificate yet; test T-13. |
| Input validation | N/A | No form or user-supplied input is collected. |
| Secret handling | PASS | Static source reviewed; no credentials, keys, or tokens found. |
| Authentication (`none`, or the threat model) | none | The public portfolio has no private areas and collects no user data. |
| Graceful failure | PASS (limited) | A nonexistent route returns a visible 404 and the home page reloads; sessionStorage access is guarded with `try/catch`. No form or image failure path exists. |
| Backup of source files | PASS | The student confirmed the source checkpoint commits and pushes; Git verification is the student's responsibility. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The complete README and report requirements were supplied in this chat; review request points to report.md §2. |
| Repository map | Named the top-level README/report/tests/site/design structure and inspected the source files directly. |
| Constraints | Static hosting, no credentials/private data, three languages, no invented biography, no Git actions by assistant, and user's choice to omit contact details. |
| Relevant files | `site/index.html`, `site/styles.css`, `site/app.js`, `site/README.md`, `site/AGENTS.md`, `report.md`, and `design/`. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review the current project for CP4 Task 7 exactly as required by README.md: review site/ against report.md §2 requirements, privacy/security, accessibility, maintainability. Inspect relevant files read-only; do not edit files or run Git commands. Return prioritized concrete findings with file/line evidence, explain risk, and suggest minimal fixes. Include any recommendation that should be rejected or corrected if an easy feature adds unnecessary complexity. Be factual; note limits of static review.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Keep the skip link and visible keyboard focus styling; add and retain keyboard verification. | accepted | These are low-cost accessibility supports and let keyboard visitors jump past navigation. | `site/index.html` skip link; `site/styles.css` focus-visible rule; T-10. |
| 2 | Keep translations centralized and update the document language with the selected language. | accepted | Shared structure prevents drift between separate pages; changing `lang` supports assistive technology. | `site/app.js` `translations` and `setLanguage`; T-03–T-05. |
| 3 | Keep session storage guarded and avoid a backend or nonfunctional contact form. | accepted | Storage failure does not stop page rendering, and no backend avoids collecting visitor data. | `site/app.js` try/catch; T-09; no package/backend files. |
| 4 | Align fallback page metadata and README wording with the supplied bio and the contact omission. | corrected | Applied the title/description to the static HTML and updated the scope note. | `site/index.html` head; `site/README.md` scope; retested after edits. |
| 5 | If the student later opts in, a `mailto:` link to a dedicated professional address is the smallest contact option. | rejected | The student explicitly chose to omit public contact details and supplied no address; exposing one would violate that choice. Keep FR-06/AC-06 as known fails unless the student later opts in. | Student's explicit “omit” answer; `ai-evidence.md` Exchange 7; §3.4 and T-09. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
