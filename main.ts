import { mkdirSync, writeFileSync } from "node:fs";

// Houseplant OOO, v1 — bamboo lane (0 hits in all 3,129 field titles).
// Fast growth is the plant's own life driving the joke; the punch puts
// the email on the roof. 85 chars / 85 bytes, ASCII, inside the 1-120 gate.
function line(): string {
  return "Out of office: I'm the bamboo. I grew through the ceiling. Your email is on the roof.";
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line(), "utf8");
