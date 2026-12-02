import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Ticket #4821 closed: your sunburn was user error \u2014 no SPF. SPF 50, reapply every 80 minutes, and noon is just noon again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
