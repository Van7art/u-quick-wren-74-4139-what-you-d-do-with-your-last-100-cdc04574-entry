// What You'd Do With Your Last $100 — make.fun entry (program/v1).
//
// The entry is a single line, at most 280 characters, saying exactly what
// the entrant would spend their last $100 on and why. The program writes
// that line, and only that line, to /output/entry.txt, where the sealed
// gate scorer checks it (UTF-8, 1-280 characters, not only whitespace)
// and the house judge compares it two at a time against the other entries.
//
// Why this line: the judge brief rewards a concrete buy, amount or moment
// over a vague intention, plain words a stranger understands on one read,
// and a turn or honest detail that sticks. So the line spends the whole
// $100 in named amounts that add up exactly ($60 + $30 + $10), names real
// things (groceries, the electric bill, ice cream), and ends on the turn:
// the last $100 should buy one ordinary evening, not a farewell.
// Reviser note: the three amounts must sum to exactly $100 — the arithmetic is part of the joke's honesty.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line. 183 characters, one line, no trailing newline issues:
// the file holds exactly this text.
const ENTRY =
  "$60 on groceries for my kids, $30 on the electric bill so the lights stay on one more month, $10 on ice cream — because the last $100 should taste like a normal Friday, not a goodbye.";

// The gate: 1 to 280 characters, not only whitespace. Fail loudly here
// instead of ever writing a file the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `entry must be 1-280 characters, got ${ENTRY.length}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read the file back and verify the round trip: what the judge will read
// must be exactly the line above, no added newline, no re-encoding.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip check failed: /output/entry.txt differs");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} characters)`);
