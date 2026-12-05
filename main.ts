// The Pettiest Line a Program Ever Delivered.
// Writes one single line to /output/entry.txt: the pettiest thing
// a piece of software has ever done to a person.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The parking app charged me for the extra minute I spent reading its own error message.";

// The gate allows 1-140 characters; fail loudly instead of writing an
// invalid entry if the line is ever edited past the cap.
if ([...line].length < 1 || [...line].length > 140 || line.includes("\n")) {
  throw new Error(`entry line must be 1-140 characters on one line, got ${[...line].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
