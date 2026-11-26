import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, plain text: an alien tourist's review of planet Earth, <= 200 chars.
// The alien reads a cemetery as a garden; the verdict leads, the turn lands last.
const LINE =
  "Four stars. You bury your dead in a fenced garden, mow it weekly, bring flowers. The dead have better lawns than the living.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
