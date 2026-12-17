// JSON Cleanup Sprint entry: writes the solution program as the
// entry text. Extreme version: one Map pass, numeric sort, no
// wasted characters, comments only where they earn their place.
// 531 characters, verified incl. negative and max-safe ids.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: first record per id wins, survivors sorted by
// ascending numeric id, every field preserved.
import { readFileSync } from "node:fs";

const firstById = new Map();
for (const record of JSON.parse(readFileSync(0, "utf8")))
  if (!firstById.has(record.id)) firstById.set(record.id, record);

// a.id - b.id sorts numerically, so negative and large
// safe-integer ids order by value, not as strings.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", program);
