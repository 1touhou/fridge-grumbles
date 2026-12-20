// What the Fridge Grumbles at 2 AM
//
// Drafts considered:
// 1. "It is 2 AM; close my door and stop staring at the cheese like it owes you money."
//    Clear fridge voice, but the cheese grudge is fairly stock and the turn is soft.
// 2. "It's 2 a.m.; stop sniffing the milk and putting it back like I'm the one who lied about the date."
//    Specific ritual, but milk-sniffing is a familiar fridge joke.
// 3. "It's 2 a.m. and the baking soda that absorbed your 2019 breakup is still on duty; give it a pension."
//    Fresh long-held grudge, though the fridge itself is less directly put upon.
// 4. "It's 2 a.m. and you're visiting your ex's hot sauce in my door again; I do preservation, not resurrection."
//    A repeated 2 a.m. ritual, a petty specific grudge, and a cold punchline turn.
//
// Revision note: after running the cheese draft, replaced it with draft 4.
// The ex's hot sauce is a fresher, pettier grudge than staring at cheese,
// "visiting ... again" makes it a repeated 2 a.m. ritual, and
// "preservation, not resurrection" gives the cold fridge a real punchline
// turn: it can keep the sauce, but it cannot revive the relationship.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's 2 a.m. and you're visiting your ex's hot sauce in my door again; I do preservation, not resurrection.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 139) {
    throw new Error(`LINE must be 1-139 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("LINE must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("LINE must be printable ASCII only");
  }
  if (line !== line.trim()) {
    throw new Error("LINE must not have leading or trailing spaces");
  }
  if (line.includes("  ")) {
    throw new Error("LINE must not contain double spaces");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
const expected = `${LINE}\n`;
writeFileSync(outputPath, expected, "utf8");

const actual = readFileSync(outputPath, "utf8");
if (actual !== expected) {
  throw new Error("Read-back verification failed for entry.txt");
}

console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
console.log(LINE);
