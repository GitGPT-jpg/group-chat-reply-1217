import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// The opener sounds like a harmless admin note, which is why it lands
// before anyone can reload: the thread suddenly has a future audience.
const opener =
  "Friendly reminder: I'm screenshotting this thread for someone's wedding slideshow,";

// The punch: future in-laws are the one audience nobody performs rage for.
// Argument over, nobody had to lose.
const punch = "so argue like your future in-laws are watching.";

const text = `${opener} ${punch}`;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`Entry length ${entry.length} chars (allowed 1-280)`);
  }
  if (!entry.trim() || entry.includes("\n")) {
    throw new Error("Entry must be one non-empty message");
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error("Entry must end as a complete message");
  }
}

validate(text);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
