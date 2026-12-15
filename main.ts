import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text from a cheerful, faintly smug alarm clock at 5 A.M.:
// yesterday-you made the appointment, then vanished before it came due.
const line =
  "Good morning. Yesterday-you booked this 5 A.M. wake-up and fled; I am merely the cheerful debt collector they left behind.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
