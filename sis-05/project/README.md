# Smart Campus Room Availability Checker

A small browser app that checks whether a proposed booking for fictional Room A-101 is available against two fixed bookings.

## Setup

- Node.js for the automated tests.
- Python 3 for the local web server.
- No third-party packages need to be installed.

## Test

From this directory, run:

```sh
npm test
```

## Lint and build check

```sh
npm run lint
npm run build
```

## Run

From this directory, start a local server:

```sh
npm start
```

Then open `http://localhost:8000/` in a browser. Enter a future start time and a duration, then choose **Check availability**.
