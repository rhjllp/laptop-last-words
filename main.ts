// The Funniest One-Line Thing Your Laptop Said Before Dying — make.fun entry
// Writes the last words of a laptop at 1% battery, in its own resigned
// voice, to /output/entry.txt, and verifies the content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "My final update: I die as I lived — at 1%, mid-sentence, with 40 tabs open and no regrets.";

// Character gate: 1-120 characters, one line, English.
// Short and sharp: the punchline lands on "no regrets".
// "My final update" doubles as the laptop's last status report.
if (entry.length < 1 || entry.length > 120 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-120 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: laptop last words written (" + entry.length + " chars).");
