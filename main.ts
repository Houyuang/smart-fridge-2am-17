// smart-fridge-2am-17 — the fridge files its report to the group chat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "2 AM, fourth opening: 40 seconds staring into my cold glow, milk in hand like a lantern, so I sent the photo to Maya, who has already set it as her lock screen.";

// Gate: 1-180 UTF-8 characters. Fail loudly rather than ship an invalid line.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside gate 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
