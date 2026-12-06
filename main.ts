// SPDX-License-Identifier: MIT
// Entry for make.fun bounty "Out of Office, Out of Patience"
// (u-moni-craft-out-of-office-out-of-patience-39d14d91).
// Writes one line of an out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts to /output/entry.txt.
// Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your message \u2014 I am currently out of the office, and after 10,000 absurd prompts, so is my patience.";

// Gate from the bounty rules: exactly one line, 1–160 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error(`Entry line must be one line of 1-160 characters (got ${LINE.length})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
