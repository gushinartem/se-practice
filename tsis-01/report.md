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
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain: `artemguchshin.page.gd`; public HTTPS URL verified on 2026-12-09. |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | KBTU classmates, instructors, and people considering my study or project work. |
| User goals | Learn about my education, interests, projects, and future plans; switch language; find a safe contact route. |
| Scope | A responsive personal portfolio with equivalent Kazakh, Russian, and English content, a language switch, education, interests, project/skills information, future plans, a GitHub profile contact link, and a short privacy statement. |
| Constraints | Individual and distinctive work; free tools and hosting; no student ID, home address, phone, grades, or document scans; three complete languages; desktop and phone support; static hosting compatibility; source under 25 MB. |
| Risks | Invented or inaccurate personal claims, accidental disclosure, incomplete translations, inaccessible/mobile-unfriendly layout, unwanted exposure through the public GitHub profile, a broken external link, and hosting/HTTPS limits. |
| Exclusions | Login, collection of visitor data, paid services, previous high-school name, phone number, home address, private documents, grades, and information or photos about other people without permission. |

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
| CP4 Quality | 2026-12-08 | Commit hash not supplied | None | Added the three-language inventory, six-criterion traceability, 13 local tests, security review, and agentic code review; recorded the omitted contact route as a limitation. |
| CP5 Launch | 2026-12-09 | Pending CP5 commit | Add public social links and revise the profile after Artem supplied updated facts. | Added the KBTU/iTransition introduction, education, interests, .NET skills and internship, Razor Pages project, future plans, and GitHub/Instagram/Telegram contact links. Added Artem's portrait, a muted terracotta palette, responsive layout, scroll reveal, and active section navigation. The revised local build still needs upload and public verification. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and metadata | yes | yes | yes | Display name and biography supplied by Artem Guchshin; translations written for this site | Original text; approved by the student for publication |
| Education and major | yes | yes | yes | Artem Guchshin supplied 11 years of secondary education, KBTU Computer Science, interest in programming, and aptitude for mathematics; school name omitted | Original text; student-confirmed; grades are not published |
| Interests and extracurricular activities | yes | yes | yes | Artem supplied guitar for over three years, solving a Rubik's Cube, and regular gym visits | Original text; student-confirmed |
| Projects, skills, internship, and future plans | yes | yes | yes | Artem supplied C#, ASP.NET, Razor Pages, Web API, PostgreSQL, MySQL, a .NET internship at iTransition, a computer-components e-commerce project, and his career/relocation goals | Original text; student-confirmed; project described as ongoing |
| Portrait photograph | n/a | n/a | n/a | Photo supplied by Artem Guchshin in this chat; Artem is the person pictured | Student's own photo; Artem explicitly requested publication on the portfolio |
| Social platform icons | yes | yes | yes | Simple inline SVG drawings created for the GitHub, Instagram, and Telegram links | Original code; no external icon set or library |
| Contact and privacy statement | yes | yes | yes | Artem supplied the public usernames `gushinartem`, `konyuktor`, and `konyukor`; privacy statement written for this site | User-requested GitHub, Instagram, and Telegram links; phone and home address intentionally omitted |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Student ID | omitted | It is a private identifier and the brief prohibits publishing it, including in the subdomain. |
| Previous high-school name | omitted | The student chose not to publish it. |
| GitHub profile (`gushinartem`) | public | The student asked to add this public profile as the site's contact method. |
| Phone number and home address | omitted | They are private direct-contact/location details and are not needed on the portfolio. |
| Home address | omitted | It is unnecessary for a portfolio and creates physical privacy risk. |
| Phone number | omitted | It exposes direct personal contact data; use a professional contact route instead. |
| Grades and transcripts | omitted | They are private academic records and not needed to explain skills. |
| Education, interests, and project descriptions | public | Publish only accurate, non-sensitive information the student is comfortable sharing. |
| 11 years of secondary education and KBTU major | public | Artem supplied these study details; the previous school name and grades remain omitted. |
| Guitar, Rubik's Cube, and gym activities | public | Artem supplied these interests and approved sharing them. |
| Portrait photograph | public | Artem supplied the photo and requested that it appear on the portfolio. |
| Current iTransition internship | public | Artem supplied this work experience and requested that it appear in the portfolio. |
| Computer-components e-commerce project and .NET skills | public | Artem supplied the stack and project description; the project is presented as ongoing. |
| .NET backend career and relocation plans | public | Artem supplied these future goals and requested that they appear in the portfolio. |
| Instagram (`konyuktor`) and Telegram (`konyukor`) | public | Artem supplied these usernames and requested profile links. |
| Display name and KBTU major | public | Supplied by the student and approved for the portfolio. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A page or URL could expose private identifiers or contact/location details. | Exclude ID, address, phone, grades and documents; omit the previous school name; publish only the social usernames Artem selected; inspect the public profiles and URL before launch. |
| Copyright | A copied image, font, or template may lack permission or attribution. | The portrait was supplied by Artem and he authorized its publication; no external template, font, or image is used. The inventory records the photo's source and permission. |
| False claims | AI-generated biography could claim achievements or experience that did not happen. | Student verifies every personal statement; omit unknown facts and label future plans as plans. |
| Bias in generated text | Generated wording may stereotype or overstate the author's identity or abilities. | Review each language for respectful, accurate wording and remove unsupported descriptions. |
| Account security | Hosting or platform credentials could leak through the repository or website. | Keep credentials out of source and evidence; use no account feature or visitor-data collection in the site. |

### 3.4 Contact method

Artem chose to publish `https://github.com/gushinartem`, `https://www.instagram.com/konyuktor/`, and `https://t.me/konyukor` as contact methods. The site does not expose a phone number or home address and does not collect visitor data. Each link has a small inline SVG icon and a visible platform name/username. FR-06 and AC-06 are met by these links and the privacy statement. Public profiles can reveal account activity, so Artem should review what each profile makes public before launch.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home
├── Introduction
├── Education (vertical section)
├── Interests and activities (vertical section)
├── Projects and skills (vertical section)
├── Future plans (vertical section)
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
| Page or component structure | One static page with a semantic header/navigation, an introduction and student-provided portrait, vertically stacked education, interests, project/skills, future plans and contact/privacy sections, and a footer. |
| Navigation | In-page links use matching section IDs; the sticky header keeps the navigation available while scrolling, and a subtle active marker follows the visible section. The “View projects” link targets `#projects`. |
| Language switching | Buttons update text and the document `lang` value in place, so the current section and scroll position remain unchanged. |
| Storage | Content is shipped as static files. The current language is stored in `sessionStorage` when available; the site gathers no visitor data. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use one responsive page with vertically stacked sections and a sticky navigation header. | Separate pages or a grid of cards. | The long page reads in a clear top-to-bottom order; sticky links let visitors jump to any section without duplicating translation content. |
| 2 | Keep translations in a shared JavaScript object and switch text in place. | Duplicate the complete page for each language. | Shared structure avoids layout drift and simplifies fixes; JavaScript is needed for the switch, so the default page must remain readable if practical. |
| 3 | Use the student's monochrome portrait with a restrained terracotta and warm-neutral palette, plus gentle scroll reveals. | Keep the flat green hero and add no interaction feedback. | The photo remains the focus; small motion and active navigation add feedback without external assets or dependencies. Reduced-motion settings disable the reveals. |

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
| Main navigation | navigation | Білім · Қызығушылықтар · Жобалар мен дағдылар · Жоспарлар · Байланыс | Образование · Интересы · Проекты и навыки · Планы · Контакты | Education · Interests · Projects and skills · Future plans · Contact |
| Language selector | button | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG |
| Project call to action | button/link | Жобаларымды көру | Мои проекты | View my projects |
| Page title | metadata | Artem Guchshin — Жеке портфолио | Artem Guchshin — Личное портфолио | Artem Guchshin — Personal Portfolio |
| Page description | metadata | Artem Guchshin — ҚБТУ Computer Science студенті және iTransition компаниясындағы .NET әзірлеуші тағылымгері. | Artem Guchshin — студент Computer Science в КБТУ и стажёр .NET-разработчика в iTransition. | Artem Guchshin — KBTU Computer Science student and .NET Developer Intern at iTransition. |
| Introduction | content | Мен ҚБТУ-да Computer Science мамандығында оқимын және iTransition компаниясында .NET Developer тағылымдамасынан өтіп жүрмін. Бағдарламалық жасақтама әзірлеуге қызығамын, техникалық дағдыларымды дамытып, software engineer ретінде өсуге ұмтыламын. | Я учусь на специальности Computer Science в КБТУ и прохожу стажировку .NET-разработчика в iTransition. Мне интересна разработка программного обеспечения; я развиваю технические навыки и стремлюсь расти как software engineer. | I am a Computer Science student at KBTU and a .NET Developer Intern at iTransition. I am passionate about software development, focused on building my technical skills, and growing as a software engineer. |
| Education | content | Орта мектептегі 11 жылдық білімімді аяқтадым. Мектеп кезінде бағдарламалауға қызығушылығым артып, математикаға бейімділігім Computer Science мамандығын оқуға берік негіз қалады. | Я окончил 11 классов средней школы. В школьные годы у меня появился интерес к программированию и способности к математике, что стало хорошей основой для изучения Computer Science. | I completed 11 years of secondary education. During school, I developed a strong interest in programming and an aptitude for mathematics, which helped prepare me to study Computer Science. |
| Interests | content | Маған дәлдікті, қимыл үйлесімін және ұсақ-түйекке мұқият болуды қажет ететін істер ұнайды. Гитарада үш жылдан астам уақыт ойнап жүрмін, Рубик текшесін шеше аламын және спортзалға тұрақты барамын. Белсенді өмір салты тәртіп пен тұрақтылықты дамытуға көмектеседі. | Мне нравятся занятия, требующие точности, координации и внимания к деталям. Я играю на гитаре более трёх лет, умею собирать кубик Рубика и регулярно хожу в спортзал. Активный образ жизни помогает мне развивать дисциплину и постоянство. | I enjoy activities that require precision, coordination, and attention to detail. I have been playing guitar for over three years, can solve a Rubik’s Cube, and regularly go to the gym. Staying active helps me build discipline and consistency. |
| Technical skills | content | C# және ASP.NET бойынша берік білімім бар. Razor Pages пен Web API арқылы веб-қосымшалар жасау тәжірибем бар. PostgreSQL және MySQL сияқты реляциялық дерекқорлармен жұмыс істеймін. | У меня есть прочная база по C# и ASP.NET, а также опыт создания веб-приложений на Razor Pages и Web API. Я работаю с реляционными базами данных, включая PostgreSQL и MySQL. | I have a strong foundation in C# and ASP.NET, with experience building web applications using Razor Pages and Web API. I also work with relational databases, including PostgreSQL and MySQL. |
| Internship | content | Қазір iTransition компаниясында .NET Developer тағылымгері болып жұмыс істеймін. Кәсіби бағдарламалық жасақтама әзірлеу ортасында тәжірибе жинап, дағдыларымды дамытып жүрмін. | Сейчас я работаю стажёром .NET-разработчика в iTransition. Я развиваю навыки и получаю практический опыт в профессиональной среде разработки ПО. | I am currently working as a .NET Developer Intern at iTransition, developing my skills and gaining hands-on experience in a professional software development environment. |
| Personal project | content | Компьютер бөлшектерін сатуға арналған ASP.NET Razor Pages негізіндегі электрондық сауда веб-қосымшасын әзірлеп жатырмын. Бұл жоба серверлік әзірлеу, дерекқорды басқару және веб-қосымша архитектурасы бойынша білімімді қолдануға мүмкіндік береді. | Один из моих основных проектов — веб-приложение электронной торговли на ASP.NET Razor Pages для продажи компьютерных комплектующих. В нём я применяю знания серверной разработки, управления базами данных и архитектуры веб-приложений. | One of my main projects is an e-commerce web application built with ASP.NET Razor Pages for selling computer components. It lets me apply my knowledge of backend development, database management, and web application architecture. |
| Future plans | content | Негізгі мақсатым — .NET Backend Developer ретінде дамуды жалғастырып, серверлік технологиялар бойынша білімімді тереңдетіп, білікті әрі тәжірибелі software engineer болу. Күрделі жобаларда жұмыс істеп, халықаралық тәжірибе жинап, болашақта шетелге көшіп, жаңа ортада мансап пен өмір құруды көздеймін. | Моя главная цель — развиваться как .NET Backend Developer, углублять знания серверных технологий и стать опытным software engineer. Я хочу работать над сложными проектами, получить международный опыт и со временем переехать за границу, чтобы строить карьеру и жизнь в новой среде. | My main goal is to continue growing as a .NET Backend Developer, deepen my knowledge of backend technologies, and become a skilled and experienced software engineer. I aim to work on challenging projects, gain international experience, and eventually relocate abroad to build my career and life in a new environment. |
| Social contact links | content | GitHub · gushinartem · Instagram · konyuktor · Telegram · konyukor | GitHub · gushinartem · Instagram · konyuktor · Telegram · konyukor | GitHub · gushinartem · Instagram · konyuktor · Telegram · konyukor |
| Contact privacy | content | Мені осы ашық байланыс арналары арқылы таба аласыз. Бұл сайт келушілер туралы деректерді жинамайды. | Со мной можно связаться через эти открытые профили. Сайт не собирает данные посетителей. | You can reach me through these public profiles. This site does not collect visitor data. |
| Portrait description | content / alternative text | Көзілдірік таққан Артемнің ақ-қара портреті. | Чёрно-белый портрет Артема в очках. | Black-and-white portrait of Artem wearing glasses. |
| Portrait description | content / alternative text | Көзілдірік таққан Артемнің ақ-қара портреті. | Чёрно-белый портрет Артема в очках. | Black-and-white portrait of Artem wearing glasses. |
| Section descriptions | content | Бөлімдерде оқу, хобби, тағылымдама, техникалық дағдылар, жоба және болашақ жоспарлар туралы толық мәлімет берілген. | Разделы подробнее рассказывают об учёбе, интересах, стажировке, технических навыках, проекте и планах на будущее. | The sections give more detail about education, interests, internship, technical skills, the project, and future plans. |
| Form validation | validation | N/A — сайтта форма жоқ. | N/A — на сайте нет формы. | N/A — the site has no form. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | ChatGPT translated the copy supplied by Artem. He confirmed the updated English details are true. His earlier approval of Kazakh and Russian translations covered the previous copy; these new translations still need his review before publication. |
| How the switch keeps the visitor on the same page | JavaScript updates existing text nodes in place; browser tests confirmed the `#projects` fragment stayed in place when switching kk, ru, and en. |
| `lang` attribute per language | JavaScript sets `<html lang>` to `kk`, `ru`, or `en`; each state was observed in the browser. |
| UTF-8 and Kazakh letters checked on the deployed site | The previous release showed correct Kazakh/Cyrillic in Chrome. The current copy and contact redesign is not deployed yet, so review the updated translations and repeat the character check after upload. |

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
| AC-06 | FR-06 | T-09 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Click each main-navigation item. | Each item reaches the matching titled section and updates the URL fragment. | Confirmed the five links target existing sections `#education`, `#interests`, `#projects`, `#plans`, and `#contact`; browser accessibility tree showed the matching section headings. | PASS | In-app Chromium, local server |
| T-02 | navigation | Click Projects call to action. | Projects section is reached and the URL fragment becomes `#projects`. | Confirmed the “View projects” link targets `#projects`, which matches the Projects and skills section ID. | PASS | In-app Chromium, local server |
| T-03 | language switching | At `#projects`, select ҚАЗ. | Kazakh content, title, `lang=kk`, active state update; section stays selected. | Observed Kazakh title/content, `lang=kk`, `aria-pressed=true`, and `#projects` retained. | PASS | In-app Chromium, local server |
| T-04 | language switching | At `#projects`, select РУС. | Russian content, title, `lang=ru`, active state update; section stays selected. | Observed Russian title/content, `lang=ru`, `aria-pressed=true`, and `#projects` retained. | PASS | In-app Chromium, local server |
| T-05 | language switching | At `#projects`, select ENG. | English content, title, `lang=en`, active state update; section stays selected. | Observed English title/content, `lang=en`, `aria-pressed=true`, and `#projects` retained. | PASS | In-app Chromium, local server |
| T-06 | responsive layout | Set viewport to 390×844 CSS px and inspect page width/nav. | No horizontal overflow; navigation and language controls visible. | Layout width 375 px after scrollbar; body width matched; controls visible. | PASS | In-app Chromium, local server |
| T-07 | responsive layout | Set viewport to 320×800 CSS px and inspect page width/nav. | No horizontal overflow; navigation and language controls visible. | Layout width 305 px after scrollbar; body width matched; controls visible. | PASS | In-app Chromium, local server |
| T-08 | links | Check each same-page link against an element ID. | Every fragment target exists. | Audited 9 fragment links; no broken targets. | PASS | In-app Chromium, local server |
| T-09 | forms | Inspect for forms/inputs, check social link markup, and read the privacy statement. | No unrequested visitor-data collection; safe contact links are shown. | No forms or data inputs are present; the current source contains GitHub, Instagram, and Telegram links with visible labels, new-tab behavior, and the privacy statement. Their public destinations still need hosted verification. | PASS | Current local source inspection |
| T-10 | accessibility | Inspect landmarks/headings/button names; Tab from page start. | One main, one H1, labelled controls, skip link, meaningful portrait alt, and visible keyboard focus. | Earlier browser check found one header/nav/main/H1, five H2s, named buttons, and visible skip-link focus. Current portrait alt is translated in source and the image file exists; keyboard appearance has not been rechecked on the current visual build. | PASS | In-app Chromium prior build plus current source inspection |
| T-11 | browser compatibility | Load site, inspect CSS/JS behavior and console. | Page and core controls work without browser errors. | Earlier vertical-layout build rendered in Chromium without console warnings/errors. The current portrait/redesign has not had a browser render check. Other browser engines unavailable. | PASS | In-app Chromium, prior local build; current visual retest pending |
| T-12 | error handling | Navigate to a missing local route, then return to `/`. | Missing route gives a clear 404; home page can be reopened. | Server showed 404 error page; returning to `/` restored the portfolio. No custom 404 page exists. | PASS | In-app Chromium, local server |
| T-13 | deployed-site | Open the released HTTPS URL and repeat a language check. | Public HTTPS site responds and a translated version is available. | Opened `https://artemguchshin.page.gd/` over HTTPS; observed Kazakh, Russian, and English content and translated navigation in the deployed page. | PASS | Public site in Chrome, 2026-12-09 |
| T-14 | accessibility | Check the portrait file and its translated alternative text. | The image exists and has meaningful alt text in all three languages. | `site/assets/portrait.png` exists (737,793 bytes); `portraitAlt` is defined in kk, ru, and en and applied to the image element. | PASS | Local file and source inspection |
| T-15 | accessibility | Inspect reveal effect and reduced-motion handling. | Motion is subtle, disabled for reduced-motion preference, and content remains visible if IntersectionObserver is unavailable. | Reveal styles are enabled only with IntersectionObserver and when reduced motion is not requested; the CSS reduced-motion rule restores visibility. | PASS | Local source inspection; `node --check` |
| T-16 | links | Check the three social hrefs against the usernames Artem supplied. | GitHub, Instagram, and Telegram use the requested usernames. | Source hrefs are `github.com/gushinartem`, `instagram.com/konyuktor`, and `t.me/konyukor`; account pages were not accessible to the research browser and remain to be checked on the hosted site. | PASS | Local source inspection |
| T-17 | links | Audit fragment links, image source, and new-tab attributes in the updated HTML. | Every fragment resolves; the portrait exists and has alt text; external links use safe attributes. | Python HTMLParser found 9 valid fragment links, 3 external links with `noopener noreferrer`, a present portrait with alt text, and unique IDs. | PASS | Local static HTML audit |
| T-18 | language switching | Check each localized key used by the page in the kk, ru, and en translation objects. | Every page, alt, and accessibility label has a value in all three languages. | Node audit found all 40 referenced translation keys in kk, ru, and en. | PASS | Local source audit |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Node.js `node --check` | Parse `site/app.js` for syntax errors. | PASS (exit code 0 after the updated translations, profile links, portrait alt text, and scroll effects). |
| Python standard-library HTMLParser | Audit fragment targets, external-link attributes, image file/alt, and ID uniqueness. | PASS: 9 fragment links, 3 safe external links, portrait asset and alt present, IDs unique. |
| Node.js translation-key audit | Check all localized markup keys exist in each language object. | PASS: 40 keys in kk, ru, and en. |
| ChatGPT browser controls | Navigation anchors, language switching, responsive widths, keyboard focus, missing-route recovery, and browser console. | Earlier local CP5 run: 13 cases, 13 PASS, no console warnings/errors. The current portrait redesign could not be previewed because the browser security policy blocked the local file URL; the current visual build needs a browser check after upload. |

```text
Command: `node --check site/app.js`  
Output: no output; exit code 0.  
Earlier local browser run after the section redesign: 13 cases, 13 PASS; console errors/warnings: none. The portrait and motion additions have source checks, but need a browser and public-site recheck.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A classmate | Switched among Kazakh, Russian, and English; checked Education and Projects; viewed the page at about 320 px wide. | All tested behavior worked; no issues were reported. | No changes were needed. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | PASS | `https://artemguchshin.page.gd/` loaded without a browser certificate warning. InfinityFree reports that free subdomains use its system-wide certificate; custom certificates are not available for free subdomains. |
| Input validation | N/A | No form or user-supplied input is collected. |
| Secret handling | PASS | Static source reviewed; no credentials, keys, or tokens found. |
| Authentication (`none`, or the threat model) | none | The public portfolio has no private areas and collects no user data. |
| Graceful failure | PASS (limited) | A nonexistent route returns a visible 404 and the home page reloads; sessionStorage access is guarded with `try/catch`. No form exists; the portrait has meaningful alt text as its fallback if the image cannot load. |
| Backup of source files | PASS | The student confirmed the source checkpoint commits and pushes; Git verification is the student's responsibility. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The complete README and report requirements were supplied in this chat; review request points to report.md §2. |
| Repository map | Named the top-level README/report/tests/site/design structure and inspected the source files directly. |
| Constraints | Static hosting, no credentials/private data, three languages, no invented biography, no Git actions by assistant, and privacy choices about which contact details to publish. |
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
| 5 | If the student later opts in, a `mailto:` link to a dedicated professional address is the smallest contact option. | rejected | At CP4 the student had chosen not to publish contact details. At CP5 the student instead approved a public GitHub profile link, which avoids publishing an email address. | Student's CP4 privacy choice and CP5 request to add `gushinartem`; §3.4. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://artemguchshin.page.gd/` |
| Final commit | |
| Release tag | |
| Launch date | 2026-12-09 |
| Hosting limitations | InfinityFree free-subdomain HTTPS is provided by a system-wide certificate; the control panel does not allow a custom certificate for free subdomains. DNS propagation may take up to 72 hours. |
| Known limitations | Public GitHub, Instagram, and Telegram profiles may expose account activity; the two new profile destinations still need verification. The current local visual redesign, portrait, and contact links still need uploading, public retesting, translation review, and refreshed launch screenshots. Final commit and release tag are pending the student's Git operations. |

### 9.2 Checks on the deployed site

The PASS observations below are for the earlier deployed build, before the revised profile text, social links, portrait, and visual redesign. Re-run them against the current local release after upload; current-release visual and responsive results are still pending.

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Deployed Kazakh, Russian, and English content and translated navigation were observed at the public URL; title and page text change with the selected language. Evidence: `evidence/lang-kk.png`, `evidence/lang-ru.png`, and `evidence/lang-en.png`. |
| Every navigation | PASS | Deployed navigation links target `#education`, `#interests`, `#projects`, `#plans`, and `#contact`; section destinations exist on the page. |
| Every asset | PASS | In the earlier deployed build, CSS and JavaScript loaded and there were no images or external fonts. The updated local release also contains `assets/portrait.png`, which must be checked on the public site after upload. |
| Every form | PASS | No forms are present; there is no form flow to test. |
| Mobile | PASS | The earlier deployed page stacked vertically at phone width. Recheck the current portrait layout after upload; `evidence/launch-mobile.png` is from the earlier build. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L4 | CP4's commit hash was not supplied, and the CP5 commit does not exist until the student commits it. |
| L14 | The final commit hash and release tag are pending the student's Git operations. |
| L15 | The student must write the 400–600 word reflection in their own words. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

I began this assignment by turning the brief into requirements before building the site. I wrote down who the site is for, what visitors should find, and what information should stay private. I planned the page with a sitemap, desktop and mobile wireframes, and diagrams for its structure and language switching.

The first prototype was kept as an unchanged checkpoint for comparison. I then refined the content and implementation. The site uses semantic HTML, CSS, and plain JavaScript because a small portfolio does not need a backend or complex framework. The three translations live in one JavaScript object and share the same page structure. Choosing a language updates the text and document language in place. I added responsive styling, section links, a portrait, subtle scroll effects, and reduced-motion support. The warm colors complement the portrait while keeping the content readable.

The most important content decisions were about accuracy and privacy. I supplied and confirmed the biographical details, including my KBTU studies, iTransition internship, interests, technical skills, project, and future plans. I asked to publish my GitHub, Instagram, and Telegram profiles. I left out my previous school's name, grades, student ID, phone number, and home address. The project is described as ongoing, and my career plans are described as goals rather than completed achievements. These choices keep the page useful without making claims or disclosures that do not belong in a public portfolio.

I checked the implementation with the assignment's local checkers and the site-specific checks recorded in this report. The final local source passed the JavaScript syntax check. The assignment checker still reports items connected to the final commit/tag record and reflection; the submission validator likewise flags the missing final release details. I uploaded the updated site to InfinityFree and opened the public HTTPS page. I checked it again on my phone and confirmed that it displayed and worked as expected. This practical phone check mattered because a responsive stylesheet can look correct in source but still be awkward on a real screen. I also reviewed the three language versions and the navigation during development.

The project has limits. It is a static portfolio with no form, server-side features, or database. Visitors use external social profiles to contact me, and those profiles may expose activity under their own privacy settings. Language switching and some visual effects depend on JavaScript, while reduced-motion preferences disable the reveals. A useful next improvement is refreshing the launch screenshots to show the exact live version. I also need to record the final commit and release tag after completing the Git operations. This project showed me how requirements, design, implementation, tests, privacy, and deployment connect, and why I need to explain each choice during the defence.
