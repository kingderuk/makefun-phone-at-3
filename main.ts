// Your Phone at 3%: the phone has dimmed itself, killed the apps
// and stopped judging the brightness. This is it helping.
// One short line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "i've dimmed myself, killed your apps, and stopped judging " +
  "your brightness. this is me helping. charge me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
