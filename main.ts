// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// Writes one recipe line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Browned butter, three eggs, flaky salt. Crisp the edges, salt last. Tastes like a $40 brunch.";

// Validate the entry before writing: one line, 1-160 chars, no stray
// whitespace, and it must end on its punchline (a period).
function validateEntry(text: string): void {
  const checks: Array<[boolean, string]> = [
    [text.length >= 1 && text.length <= 160, `entry is ${text.length} chars, must be 1-160`],
    [!text.includes("\n") && !text.includes("\r"), "entry must be a single line"],
    [text === text.trim(), "entry has leading or trailing whitespace"],
    [text.endsWith("."), "entry must end with a period"],
  ];
  for (const [ok, message] of checks) {
    if (!ok) {
      throw new Error(message);
    }
  }
}
validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
