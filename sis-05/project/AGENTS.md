# Agent Instructions

## Purpose

This project checks whether a proposed booking for the fictional Smart Campus Room A-101 is available.

## Architecture

- `index.html` contains the page and booking form.
- `validation.js` validates time and duration inputs.
- `availability.js` checks blocked-room and booking-overlap rules.
- `ui.js` connects the form to the availability logic and displays results.
- `availability.test.js` tests the availability rules; `build.cjs` checks that the static app files exist.

## Setup

Install Node.js and Python 3. No third-party dependencies or install step are required. Work from this directory.

## Safe Commands

- Test: `npm test`
- Lint (JavaScript syntax check): `npm run lint`
- Build check: `npm run build`
- Run locally: `npm start`, then open `http://localhost:8000/`.

## Coding Conventions

- Keep the app as plain browser JavaScript with no added framework.
- Keep validation, availability rules and page handling in their existing files.
- Use descriptive names and the existing two-space indentation.
- Render user-facing values with `textContent`, not `innerHTML`.

## Test Expectations

Run `npm test`, `npm run lint` and `npm run build` after code changes. Check the browser form when changing page behavior. Do not claim a check passed unless it was run.

## Forbidden Actions

- Never commit secrets, credentials, tokens or personal data.
- Never deploy or publish this project to production.
- Never run destructive commands or delete project data without explicit human direction.
- Never change dependencies without human review; keep third-party dependencies absent unless approved.
