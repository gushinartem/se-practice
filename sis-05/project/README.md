# Smart Campus Room Availability Checker

A small browser app that checks whether a proposed booking for fictional Room A-101 is available against two fixed bookings.

## Requirements

- Node.js for the automated tests.
- Python 3 for the optional local web server.

## Test

From this directory, run:

```sh
node --test tests.cjs
```

## Run

From this directory, start a local server:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. Enter a future start time and a duration, then choose **Check availability**.
