# Personal portfolio site

## Scope

A small static personal portfolio with Kazakh, Russian, and English text, section navigation, a vertically scrolling responsive layout, and a privacy note. The biography is based on facts supplied and confirmed by Artem. The previous-school name, grades, phone number, and home address are omitted. The Contact section links to the public profiles `github.com/gushinartem`, `instagram.com/konyuktor`, and `t.me/konyukor`. The student's supplied portrait is stored at `assets/portrait.png`. The site has no login, backend, or visitor-data collection.

## Run

Open `index.html` in a browser, or serve this folder with any local static HTTP server. No build step or package installation is required. Upload the contents of `site/` to the web root of a static host that supports HTTPS.

## Conventions

- Keep markup semantic, images meaningfully described in alt text, and controls keyboard-operable.
- Put presentation in `styles.css` and translated interface text in the `translations` object in `app.js`.
- Keep the three language entries structurally equivalent; update `document.documentElement.lang` when the language changes.
- Do not publish unverified personal claims, private identifiers, home address, phone number, grades, credentials, or documents.
- Use only original or properly licensed assets and record their source and licence.

## Acceptance criteria

- The page renders at 320 CSS pixels and wider without horizontal page overflow.
- Navigation reaches each major section.
- The language controls update translated text, the page title, metadata, and `lang` attribute while retaining the current section.
- Keyboard users can reach links and buttons and see focus.
- No personal or visitor data is collected or stored beyond an optional session language preference.
