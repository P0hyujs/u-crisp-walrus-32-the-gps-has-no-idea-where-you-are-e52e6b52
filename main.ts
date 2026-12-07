import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS Has No Idea Where You Are — one line of GPS dialogue to a lost driver.
// The joke: the most iconic GPS sentence ("You have arrived...") followed by the
// device cheerfully admitting it has no idea where "here" is either.
const LINE =
  "You have arrived at your destination. I have no idea where this is either, but the view is lovely.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });

const text = LINE + "\n";
// Gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 200 characters, one line.
if (LINE.includes("\n")) throw new Error("entry must be a single line");
const chars = [...text.trim()].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
