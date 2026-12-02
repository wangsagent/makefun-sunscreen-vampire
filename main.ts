import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells sunscreen to a vampire: the sun is the one hunter
// that never misses, and SPF 100 turns it back into ordinary weather.
const line =
  "The sun is the only hunter that's never missed — SPF 100, and it's just weather again.";

// The gate: 1 to 199 characters, one line, not only whitespace.
if (line.length < 1 || line.length > 199 || line.includes("\n") || !line.trim()) {
  throw new Error(`entry line fails the gate (${line.length} chars)`);
}

mkdirSync("/output", { recursive: true });
// Byte-exact: no trailing newline, so the file is exactly the line.
writeFileSync("/output/entry.txt", line, "utf8");
