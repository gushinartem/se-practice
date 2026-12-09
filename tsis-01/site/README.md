# Personal portfolio site

## Scope

A small static personal portfolio with Kazakh, Russian, and English text, section navigation, responsive layout, and a privacy note. The biography is based on facts supplied by Artem and must remain student-verified. The previous-school name and public contact details are intentionally omitted at his request. The site has no login, backend, or visitor-data collection.

## Run

Open `index.html` in a browser, or serve this folder with any local static HTTP server. No build step or package installation is required. Upload the contents of `site/` to the web root of a static host that supports HTTPS.

## Conventions

- Keep markup semantic and controls keyboard-operable.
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
