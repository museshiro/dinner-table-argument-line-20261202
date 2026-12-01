// The Dinner Table Argument Line
// Writes one unpopular food opinion to /output/entry.txt
// The line: the "finish everything" rule is a scam — the punchline is
// that leaving food is the only honest review the cook will ever get.
// (Revised after a mock-judge pairwise comparison: this line won 3-0
//  over the previous line about the mandatory family dish retiring.)
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The unwritten rule that you must finish everything is a scam; leaving food is sometimes the only honest review the cook will ever get.";

const outDir = "/output";
const outFile = "/output/entry.txt";

// The gate requires 1-180 characters of non-whitespace UTF-8 text.
// Fail loudly instead of writing an entry the scorer would reject.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  console.error(`Entry is ${LINE.length} characters; the gate needs 1-180.`);
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${outFile}`);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}
