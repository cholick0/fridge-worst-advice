// Your Fridge's Worst Advice — one line of terrible advice from the fridge.
// The fridge, earnestly trying to help its owner hide the cake from everyone
// (including itself), suggests the one place in the house nobody ever opens.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Put the cake behind the frozen peas — nobody in this house has looked in there since 2019, not even me.";

// The gate requires 1 to 280 non-whitespace characters; fail loudly
// rather than shipping an entry the scorer would refuse.
if (LINE.trim().length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
