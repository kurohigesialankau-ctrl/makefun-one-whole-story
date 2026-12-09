// One Line, One Whole Story
// Writes one line that holds a complete tiny story — someone in it,
// something changing, an ending that lands — 1 to 240 characters,
// to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
// Revision: validate the line before writing it — exactly one line,
// 1 to 240 characters, no trailing whitespace — so a bad edit fails
// loudly here instead of failing the gate on the server.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He practised his goodbye for a year, then opened the door, saw her holding two coffees, and forgot all of it.";

if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`line must be 1-240 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error("line must be exactly one trimmed line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
