# Instructions for work in `site/`

## Scope

Maintain a lightweight static personal portfolio in Kazakh, Russian, and English. The page presents education, interests, activities, projects, skills, future plans, contact, and privacy information. Do not invent personal details; ask the student to verify them.

## Commands

- Run locally by opening `index.html` in a browser or using a local static HTTP server.
- No package installation or build command is required.
- The repository-level checks are `python tests/check_tsis.py` and `python tests/validate_submission.py`.

## Conventions

- Use semantic HTML, responsive CSS, and plain JavaScript.
- Keep all three translations in sync in `app.js` and use UTF-8.
- Preserve visible keyboard focus, meaningful labels, and reduced-motion support.
- Keep the student-provided portrait's translated alternative text and retain reduced-motion behavior for scroll effects.
- Do not add credentials, private personal data, unnecessary dependencies, or unlicensed assets.

## Acceptance criteria

- All essential sections are present and navigable.
- Language switching updates translated copy, metadata, and the HTML language declaration.
- The layout works at phone and desktop widths.
- Personal statements and external contact details are verified by the student before release.
