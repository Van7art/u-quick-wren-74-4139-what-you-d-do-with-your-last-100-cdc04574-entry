# Notes — What You'd Do With Your Last $100

## The line (183 characters, one line)

> $60 on groceries for my kids, $30 on the electric bill so the lights stay on one more month, $10 on ice cream — because the last $100 should taste like a normal Friday, not a goodbye.

## Why it fits the judge brief

- **It says exactly what the entrant would spend their last $100 on and why.** The whole $100 is spent in named amounts that add up exactly ($60 + $30 + $10).
- **Concrete over vague.** Real things (groceries, the electric bill, ice cream) instead of a vague intention, in plain words a stranger understands on one read.
- **An honest detail that sticks.** The line ends on the turn: the last $100 should buy one ordinary evening, not a farewell.
- **Self-contained, no explanation.** Nothing needs a second line; the joke never explains itself.

## Gate

`/output/entry.txt` must be UTF-8 text of 1–280 characters, not only whitespace, a single line. `main.ts` validates the line against exactly that gate (code-point count, whitespace check, single-line check, UTF-8 round-trip) and fails loudly if it ever falls outside it, then writes the line with no trailing newline.
