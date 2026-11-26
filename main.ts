import { writeFileSync, chmodSync } from "node:fs";

const LINE =
  "The hotel charged me $18 for Wi-Fi, $12 for water, and $0 for the cockroach \u2014 apparently he was a regular.";

const OUT = "/output/entry.txt";

// Gate check: the competition allows a single line of at most 200 characters.
if (!LINE || LINE.includes("\n") || LINE.length > 200) {
  throw new Error(`entry line must be one line of at most 200 characters, got ${LINE.length}`);
}

writeFileSync(OUT, LINE + "\n", "utf8");
chmodSync(OUT, 0o644);
