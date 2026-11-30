// Cat Hotel Review: One Line, No Mercy
// Writes a single-line hotel review, in a cat's voice, rating its human
// (food, bed, staff, service) to /output/entry.txt.
// Gate: UTF-8 text, 1 to 159 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Food: lukewarm, late. Bed: a warm laptop, now mine. Staff: one human who apologises to me. Service: slow — but the sunbeam is free. 4/5, would nap again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
