# Defence Notes — CP1 Requirements

This guide explains the decisions recorded for Checkpoint 1. It is a study aid; the student should be able to restate and defend each choice in their own words.

## What CP1 establishes

CP1 creates a baseline before implementation. It identifies the intended visitors and their goals, sets the site's boundaries, and gives each requirement an ID so that later design and tests can refer back to it. It also records a content and privacy policy before any personal content is published.

## Baseline and requirements

- **Audience and goals:** classmates, instructors, and other interested visitors need to learn about the author's education and work, switch language, and find a safe contact route. These goals define what the site needs to provide.
- **Scope and exclusions:** the site is a small portfolio, rather than an account-based application. No login or visitor-data collection is needed for the stated goals. Excluding these features reduces implementation and security burden.
- **Functional requirements (FR):** these describe observable things a visitor can do or find: read the sections, switch language, and use the site on a phone or desktop.
- **Non-functional requirements (NFR):** these set quality constraints. The six rows cover all seven required qualities: responsiveness, usability, accessibility, privacy, security, performance, and maintainability. Measurable criteria make later checks less subjective.
- **Stories and acceptance criteria:** each story is a visitor goal. Given/When/Then states the starting condition, action, and observable result. Stable IDs let tests trace back to the original need.
- **Two iterations:** iteration 1 establishes requirements and verifies content/privacy; iteration 2 implements the portfolio. This puts content accuracy and design foundations before building.

## Content, privacy, and ethics

The inventory lists the essential content categories in all three required languages. Personal details are not invented here: the student must supply and verify biography, education, and project facts before publication. Student ID, address, phone number, grades, and documents are omitted because the assignment forbids or does not need them. A public professional contact route can serve visitors without exposing those details.

The five risk rows cover accidental disclosure, intellectual property, false claims, biased generated wording, and account security. The mitigations are practical checks tied to the risks: verify facts, record asset licences, review language, and keep credentials out of the repository.

## How to defend the requirements

Be ready to explain:

1. Which visitor goals led to each major section of the site?
2. How does AC-04 prove language switching preserves the visitor's place?
3. How will you check the 320-pixel responsive requirement and keyboard access?
4. Why are student ID, address, phone, grades, and documents excluded?
5. Which personal claims and contact details did you personally verify before release?

## Current limits

This checkpoint is a requirements and content policy, not a working website. The actual identity, verified biographical facts, chosen contact link, implementation, tests, screenshots, and deployment are future checkpoint work. Commit IDs are recorded only when the student supplies them because the student performs Git operations.

## CP2 design choices

- **Sitemap:** one page is organized into the sections already required by the baseline. A visitor can scan the section list and jump to the relevant information.
- **Desktop and mobile wireframes:** the desktop drawing uses a two-column arrangement for related sections; the phone drawing stacks them vertically so the content remains readable at narrow widths. These are low-fidelity layout plans, not finished visual styling.
- **Behaviour diagram:** the sequence shows how a visitor's language choice reads the selected strings, updates the page language, and preserves the current section. This makes the language requirement concrete for implementation and testing.
- **Component diagram:** the component map separates content, language behavior, navigation, and responsive styling. It describes responsibilities without requiring a framework or server.
- **Static storage:** content is shipped as files with the site, so no database or visitor-data storage is needed. The selected language can be represented in the URL or session as the implementation is finalized.
- **Trade-offs:** one page is straightforward to deploy and maintain but can become long; a shared translation object avoids duplicated markup but requires JavaScript for switching. These choices match the small scope and static-host constraint.

Be prepared to point to `design/wireframe-mobile.svg` and explain how its stacked sections address AC-05, then trace AC-04 through `design/behaviour.mmd`.

## CP3 prototype explanation

The first output was committed unchanged as `153cd10`; its purpose is to preserve a baseline before corrections. The subsequent cleanup removed text that implied a verified biography and a public contact channel existed when they had not been supplied. Artem has since supplied the updated profile: KBTU Computer Science, 11 years of secondary education, an iTransition .NET Developer internship, guitar/Rubik's Cube/gym interests, C#/.NET skills, databases and web APIs, a computer-components e-commerce app, and future plans as a .NET backend developer. He confirmed the updated section details are true. The previous school name and grades are omitted.

The page is plain HTML, CSS, and JavaScript. `index.html` supplies the semantic sections and language buttons; `styles.css` presents the sections in a vertical reading flow and keeps the section menu available while scrolling; `app.js` stores the three parallel translations in one object and applies them to the existing page. `setLanguage` changes the HTML `lang`, page title, description, labels, and active button. It updates text in place, so it does not navigate away from the current section. The optional `sessionStorage` preference lasts only for the browser session and falls back to Kazakh if storage is unavailable. There is no server-side code, database, form endpoint, or visitor-data collection. Artem reviewed and approved the Kazakh and Russian translations on 2026-12-09.

At the CP3 stage, the contact section had no public contact route; CP5 later addressed this with Artem's approved GitHub profile. The local smoke check proved the static server returned the page and script. CP4 browser tests verified language switching and phone-width layouts. The earlier public HTTPS release was checked; the current redesigned release still needs its own live verification.

## CP4 quality explanation

The language switch keeps one HTML structure and replaces translated text, the page title, metadata description, and `lang` value. The original major name is retained in parentheses beside its Kazakh and Russian translation to reduce ambiguity. The browser tests cover section anchors, language switching while staying at `#projects`, 390 px and 320 px layouts, link targets, keyboard focus, browser-console errors, and recovery after a missing route. The earlier public release passed an HTTPS check; the final CP5 redesign still needs a hosted retest.

The independent code review found the contact requirement unmet and two consistency fixes. The page and README now describe the supplied biography and intentional privacy choices. The review also confirmed that a public `mailto:` link would expose an address; I rejected that option because Artem chose not to publish an email address. At CP5 he selected GitHub, Instagram, and Telegram links instead. Artem reviewed and approved the earlier Kazakh and Russian translations on 2026-12-09; the newest expanded translations should also be reviewed before release. A classmate switched languages, checked Education and Projects, and viewed the page at about 320 px wide. Everything worked, so no changes were needed.

## CP5 launch explanation

- **Hosting destination:** the previous static release (`index.html`, `app.js`, and `styles.css`) was uploaded into the InfinityFree account's `/htdocs` directory. The web root serves `index.html` as the home page. The current local version also includes `assets/portrait.png`; it must be uploaded with the other updated files before it can appear publicly.
- **Public URL and HTTPS:** the site is available at `https://artemguchshin.page.gd/`. The browser opened the HTTPS address without a certificate warning. InfinityFree says free subdomains use a system-wide certificate and do not accept custom certificates; this is a provider limitation, not a certificate error seen in the browser.
- **Live language check:** the deployed page was opened in Chrome and the Kazakh, Russian, and English versions were observed. Navigation labels and the main profile content changed with the selected language. The language buttons update the existing document, so the visitor stays on the same page.
- **Navigation and assets:** the prior deployed page showed section links for Education, Interests, Projects, Plans, and Contact pointing to matching page fragments. The current local page includes the supplied portrait with translated alt text; it has no external fonts, forms, or other third-party assets.
- **Evidence:** the existing launch screenshots show the prior deployed version. After the revised design and portrait are uploaded, refresh the desktop, phone-width, and three-language screenshots so they show the final hosted version.
- **Vertical reading flow:** the content is split into real HTML sections with IDs matching the sticky navigation links. The “View projects” call to action uses `href="#projects"`, the same target as the Projects navigation item. Separate borders and spacing divide sections while keeping them in one top-to-bottom page.
- **Supporting text:** the expanded descriptions give more context about education, guitar, the in-progress e-commerce project, and the senior-developer goal. Project details are phrased as current learning focus and plans, not as completed features.
- **Expanded section copy:** Artem asked for fuller first-person explanations and confirmed that the added education, guitar, project, and career details are true. The project is still described as in progress rather than as a completed feature set.
- **Photo and visual design:** Artem supplied and approved his portrait for the portfolio. The image has a translated alternative description. Warm stone surfaces and muted terracotta accents complement the monochrome photo; the small reveal and active-navigation effects use CSS/IntersectionObserver and respect reduced-motion settings.
- **Social contacts:** Artem requested GitHub `gushinartem`, Instagram `konyuktor`, and Telegram `konyukor`. Each link has a hand-written inline icon, a visible platform/username label, and safe new-tab attributes. His phone number, home address, and grades stay unpublished. The supplied social profile destinations should be checked on the hosted release.
- **Remaining deployment step:** the updated local files and `assets/portrait.png` still need to be uploaded to InfinityFree and checked at the public URL. Review the new Kazakh and Russian translations, verify the social links, and refresh all launch screenshots after upload.
- **Release record:** the final commit hash and `tsis-01-release` tag are entered only after Artem performs the Git operations and provides the final commit information. Git commands belong to Artem.
- **Defence questions:** be ready to explain why InfinityFree uses a shared certificate, how the three language versions were checked live, why the site has no form, and which screenshots still need to be captured. The student must write the 400–600 word reflection personally.
