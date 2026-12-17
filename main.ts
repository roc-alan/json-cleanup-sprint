// JSON Cleanup Sprint entry: writes the solution program as the
// entry text (under the 1000-character gate). The solution keeps
// the first record per id in one Map pass, then sorts survivors
// by ascending numeric id.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: keep the first record for each id, then sort the
// survivors by ascending numeric id, preserving every field.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: a Map keyed by id, first occurrence wins. Later
// duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Numeric comparison, so negative and large safe-integer ids
// order by value rather than as strings.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(cleaned));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", program);
