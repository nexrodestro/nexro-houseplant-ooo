import { mkdirSync, writeFileSync } from "node:fs";

// Houseplant OOO — bamboo, the only plant the census never saw.
// It outgrew the office, the inbox followed, and the email is on the
// roof now. One constant, no helper: the whole program is a single breath.
const LINE =
  "Out of office: I'm the bamboo. I grew through the ceiling. Your email is on the roof.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
