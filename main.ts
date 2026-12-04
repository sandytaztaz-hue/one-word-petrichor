import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// petrichor: the scent of rain on dry earth. One word carrying a whole
// memory — picked to win pairwise on beauty and strangeness, not length.
const sentence = "petrichor";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
